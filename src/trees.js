import * as THREE from 'three';
import { TREES } from './plants-models.js';
import { bake, loadAtlas, makeFarMaterial, makeLeafMaterial, shared, still } from './plants-shade.js';
import { makePlace } from './plants-place.js';
import { makeGround, send, write } from './plants-ground.js';
import { freed } from './facadeMesh.js';
import { makeHills } from './hills.js';
import { Q, small } from './quality.js';

// All trees share one set of instanced meshes: per model a full and a light mesh round the eye, and per tile one mesh of pictures for the rest.
const NAMES = Object.keys(TREES), FADE = 4, STEP = 2.4, atlas = loadAtlas(); atlas.catch(() => {});        // reported in build()
export const planted = [];                               // x, y, z, kind of the trees that seafront.js sets by hand; the workers hand them out with their tiles
export function plantTrees(flat, height) { for (let i = 0; i < flat.length; i += 3) planted.push(flat[i], height(flat[i], flat[i + 1]), flat[i + 1], flat[i + 2]); return new THREE.Group(); }
export function makeTrees(ctx, world) {
  const group = new THREE.Group(), tiles = new Map(); group.name = 'trees'; let far = null, last = null;
  world.layer({ kind: 'trees', channel: 3, weight: 1.15, extra: NAMES, reach: high => Q.trees[high], wants: t => far && (t.trees > 0 || t.houses > 0 || t.high),
    add(t, d) {
      const n = d.rows.length / 8, blocks = []; for (let i = 0; i < d.blocks.length; i += 6) blocks.push({ s: new THREE.Sphere(new THREE.Vector3(d.blocks[i], d.blocks[i + 1], d.blocks[i + 2]), d.blocks[i + 3]), from: d.blocks[i + 4], to: d.blocks[i + 5] });
      if (!n) { tiles.set(t.n, { T: d.rows, blocks, mesh: null }); return; }
      const g = new THREE.InstancedBufferGeometry(); for (const k of ['position', 'normal']) g.setAttribute(k, far.quad.attributes[k]); g.setIndex(far.quad.index);
      const buf = new THREE.InstancedInterleavedBuffer(d.rows, 8); g.setAttribute('aSpot', new THREE.InterleavedBufferAttribute(buf, 4, 0)); g.setAttribute('aLook', new THREE.InterleavedBufferAttribute(buf, 4, 4)); g.instanceCount = n;
      const b = new THREE.Box3(); for (const q of blocks) b.union(q.s.getBoundingBox(new THREE.Box3())); g.boundingBox = b; g.boundingSphere = b.getBoundingSphere(new THREE.Sphere());
      const mesh = new THREE.Mesh(g, far.mat); Object.assign(mesh, { castShadow: true, receiveShadow: true, customDepthMaterial: far.depth, name: 'far' }); group.add(mesh); tiles.set(t.n, { T: d.rows, blocks, mesh }); if (last) last.p.x = 1e9;
    },
    // the square is shared by all tiles: it must outlive this geometry
    drop(t) { const q = tiles.get(t.n); if (!q) return; if (q.mesh) { const g = q.mesh.geometry; group.remove(q.mesh); g.deleteAttribute('position'); g.deleteAttribute('normal'); g.setIndex(null); g.dispose(); } tiles.delete(t.n); } });
  let run = null; build(ctx, world, group, tiles).then(r => { far = r.far; run = r.run; last = r.last; }).catch(e => console.error('Trees:', e));
  return { group, update() { run?.(); } };
}

const rest = () => new Promise(r => setTimeout(r));
async function build({ renderer, scene, camera, city, land, indoors }, world, group, tiles) {
  const map = await atlas, P = makePlace(city, land, indoors); await rest();
  for (const t of world.tiles) t.high = t.trees > 0 || [0, 125, 250, 375, 500].some(a => [0, 125, 250, 375, 500].some(b => land(t.x + a, t.z + b) > 3));       // undergrowth on hills without mapped trees
  const full = [], light = [];
  for (const n of NAMES) { full.push(TREES[n](0)); light.push(TREES[n](1)); await rest(); }

  const layer = (geos, from, to, soft, cap) => {
    const { mat, depth } = makeLeafMaterial(map, from, to, soft);
    return geos.map((g, k) => {
      const m = new THREE.InstancedMesh(g, mat, cap); m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3);
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor.setUsage(THREE.DynamicDrawUsage);
      Object.assign(m, { count: 0, visible: false, frustumCulled: false, castShadow: true, receiveShadow: true, customDepthMaterial: depth, name: `${from ? 'light' : 'full'}-${NAMES[k]}` }); group.add(m); return m;
    });
  };
  const near = () => Q.leaf[0], middle = () => Q.leaf[1], A = layer(full, 0, near, FADE, small ? 90 : 260), B = layer(light, near, middle, FADE, small ? 500 : 1400), pictures = bake(renderer, map, full);

  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const f = makeFarMaterial(pictures, full, middle, FADE, world.state, city.tile), far = { quad: g, mat: f.mat, depth: f.depth };
  const hills = makeHills({ quad: g, pictures, full, names: NAMES, city, land, world }); group.add(hills.group);
  const ground = makeGround(P, map); group.add(ground.group);

  const last = { p: new THREE.Vector3(1e9, 0, 0), d: new THREE.Vector3() }, dir = new THREE.Vector3(), fr = new THREE.Frustum(), pm = new THREE.Matrix4(), ball = new THREE.Sphere(), cA = new Uint16Array(NAMES.length), cB = new Uint16Array(NAMES.length);
  let sun = null, seek = 0;
  function pick(camera) {                                // which trees need geometry; the picture layer sorts itself out on the graphics card
    const e = camera.position; cA.fill(0); cB.fill(0);
    fr.setFromProjectionMatrix(pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    // Beyond the fade band plus one camera step the shader discards the
    // whole tree in both colour and depth passes, even before the next pick.
    const pad = FADE + STEP, nA = Q.leaf[0] + pad, nB = Q.leaf[1] + pad, from = Q.leaf[0] - pad, mA = small ? 90 : 260, mB = small ? 500 : 1400;
    for (const { T, blocks } of tiles.values()) for (const { s, from: i0, to } of blocks) {
      const d = s.center.distanceTo(e); if (d > nB + s.radius) continue;
      ball.center.copy(s.center); ball.radius = s.radius + 14 + d * .12; if (!fr.intersectsSphere(ball)) continue;   // wide enough for shadows and small turns
      for (let i = i0; i < to; i++) {
        const o = i * 8, x = T[o], y = T[o + 1], z = T[o + 2], q = Math.hypot(x - e.x, y - e.y, z - e.z), k = Math.round(T[o + 5]), width = 1 + 4 * (T[o + 5] - k);
        if (q >= nB) continue;
        // Apply the same shadow and turn margin to both levels. A block
        // straddling the camera can otherwise submit a whole grove behind it.
        ball.center.set(x, y + 4, z); ball.radius = 20 + q * .12;
        if (!fr.intersectsSphere(ball)) continue;
        if (q < nA && cA[k] < mA) write(A[k].instanceMatrix.array, A[k].instanceColor.array, cA[k]++, x, y, z, T[o + 4], T[o + 3], T[o + 6], T[o + 7], width);
        if (q > from && cB[k] < mB) write(B[k].instanceMatrix.array, B[k].instanceColor.array, cB[k]++, x, y, z, T[o + 4], T[o + 3], T[o + 6], T[o + 7], width);
      }
    }
    for (const [L, c] of [[A, cA], [B, cB]]) for (let k = 0; k < L.length; k++) { L[k].count = c[k]; L[k].visible = c[k] > 0; send(L[k].instanceMatrix, c[k] * 16); send(L[k].instanceColor, c[k] * 3); }
  }
  let first = true;
  return { far, last, run() {
    if (!still) shared.uPTime.value = performance.now() / 1000 % 3600;
    shared.uCam.value.copy(camera.position); camera.getWorldDirection(dir);
    if (!sun && !(seek++ % 60)) scene.traverse(o => { if (o.isLight && o.castShadow && (o.isDirectionalLight || o.isSunLight)) sun ??= o; });
    if (sun) shared.uSun.value.copy(sun.position).sub(sun.target?.position ?? last.d.set(0, 0, 0)).normalize();
    if (last.p.distanceTo(camera.position) > STEP || dir.dot(last.d) < .9985) { last.p.copy(camera.position); last.d.copy(dir); pick(camera); }
    hills.update(camera); const e = camera.position; ground.update(e, Q.plants > 0 && e.y - Math.max(P.land(e.x, e.z), 0) < 45, first ? 30 : 1); first = false;
  } };
}
