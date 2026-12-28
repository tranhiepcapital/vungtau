import { shopHours, CLOSED, DAY } from './props-clock.js';
import { hash } from './props-hash.js';
import * as THREE from 'three';
import { makePropMaterial } from './props.js';
import { KINDS } from './props-kinds.js';
import { phase } from './props-place.js';
import { Q, changed } from './quality.js';
import { makeGlow, makeRibbons } from './props-wires.js';

const CELL = 40, SLACK = 6, NAMES = Object.keys(KINDS), STRIDE = 20;

// Known for the whole area from the start. signals: { id, x, z, radius, offset, axis, heads: [{ x, z, dx, dz, group }] },
// where (dx, dz) is the way the traffic that obeys the head drives.
export const signals = [];
export const KIND_NAMES = NAMES;
// Colour and seconds left for both directions of a junction; time is uniforms.uTime.value. Group 0 runs along `axis`, group 1 across it.
export function signalState(id, time) { const s = signals[id]; return s && [phase(s.offset, 0, time), phase(s.offset, 1, time)]; }

// add(t, data) and drop(t): the furniture of a tile, placed by props-place.js in a worker.
export function makeFurniture(ctx, { signals: found, lamps, tiles: state }) {
  const { camera, renderer, uniforms, small, still } = ctx, group = new THREE.Group(); group.name = 'furniture'; signals.push(...found);
  const { mat, depth, shared } = makePropMaterial(ctx); shared.uPix = { value: 800 };
  const tiles = new Map(), byCells = c => { const m = new Map(); for (let i = 0; i < c.length; i += 3) m.set(c[i], [c[i + 1], c[i + 2]]); return m; };

  // Shapes are made one after another in the first frames; a kind appears as soon as its shape is ready.
  const meshes = new Array(NAMES.length).fill(null), reach = new Float32Array(NAMES.length), cast = [];
  let made = 0;
  function makeKind() {
    const k = made++, [fn, shadow] = KINDS[NAMES[k]], g = fn(), cap = 700; g.setAttribute('aTint', new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(THREE.DynamicDrawUsage));
    const m = new THREE.InstancedMesh(g, mat, cap); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    Object.assign(m, { count: 0, visible: false, frustumCulled: false, castShadow: !!shadow && Q.n < 2, throws: !!shadow, receiveShadow: true, customDepthMaterial: depth, name: NAMES[k] }); reach[k] = g.userData.reach; group.add(m); meshes[k] = m; last.set(1e9, 0, 0);
  }

  // Cables and distant poles, 12 numbers each, sorted the same way
  const [near, far] = Q.wires, layers = [
    { key: 'wires', from: () => 0, far: () => Q.wires[0] + 20, span: () => [-2, -1, Q.wires[0] - 40, Q.wires[0]], view: makeRibbons(ctx, shared, { segments: small ? 9 : 16, span: [-2, -1, near - 40, near], capacity: small ? 3000 : 9000, cast: Q.cables }) },
    { key: 'thick', from: () => Q.wires[0] - 60, far: () => Q.wires[1] + 20, span: () => [Q.wires[0] - 40, Q.wires[0], Q.wires[1] * .6, Q.wires[1]], view: makeRibbons(ctx, shared, { segments: 5, span: [near - 40, near, far * .6, far], capacity: small ? 4000 : 26000 }) },
  ];
  for (const l of layers) group.add(l.view.mesh);
  const postSpan = [...Q.posts]; let postView = null; const glow = makeGlow(shared, small); group.add(glow.far(lamps, state));

  changed.push(() => {
    for (const l of layers) { l.view.uniforms.uSpan.value.set(...l.span()); l.view.mesh.castShadow = Q.cables && !!l.view.mesh.customDepthMaterial; }
    postView?.value.set(...Q.posts); for (const m of meshes) if (m) m.castShadow = m.throws && Q.n < 2; last.set(1e9, 0, 0); late = true;
  });
  function add(t, d) {
    const e = { t, table: d.things.table, kinds: d.things.kinds, byCell: byCells(d.things.cells), wires: { T: d.wires.T, cells: byCells(d.wires.cells) }, thick: { T: d.thick.T, cells: byCells(d.thick.cells) }, own: [] };
    if (d.posts.length) { const v = makeRibbons(ctx, shared, { segments: 1, span: postSpan, post: true, capacity: d.posts.length / 12 }); postView ??= v.uniforms.uSpan; v.data.set(d.posts); v.set(d.posts.length / 12); v.mesh.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(t.cx, d.posts[1], t.cz), 480); v.mesh.frustumCulled = true; e.own.push(v.mesh); }
    if (d.lamps.length) e.own.push(...glow.make(d.lamps)); for (const m of e.own) group.add(m);
    tiles.set(t.n, e); last.set(1e9, 0, 0);
  }
  function drop(t) { const e = tiles.get(t.n); if (!e) return; tiles.delete(t.n); for (const m of e.own) { group.remove(m); m.geometry.dispose(); } last.set(1e9, 0, 0); }

  const view = new THREE.Frustum(), pm = new THREE.Matrix4(), ball = new THREE.Sphere(), look = new THREE.Vector3(), lastLook = new THREE.Vector3();
  const seen = (x, y, z, r, d) => { ball.center.set(x, y, z); ball.radius = r + d * .13; return view.intersectsSphere(ball); };   // wide enough for shadows and small turns
  const last = new THREE.Vector3(1e9, 0, 0), lastFar = new THREE.Vector3(1e9, 0, 0), size = new THREE.Vector2(), counts = new Uint32Array(NAMES.length);
  const eachCell = (cells, e, R, fn) => { const i0 = Math.floor((e.x - R) / CELL), i1 = Math.floor((e.x + R) / CELL), j0 = Math.floor((e.z - R) / CELL), j1 = Math.floor((e.z + R) / CELL);
    if ((i1 - i0) * (j1 - j0) > cells.size) { for (const r of cells.values()) fn(r); return; } for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const r = cells.get((i + 500) * 1000 + j + 500); if (r) fn(r); } };
  const within = (t, e, R) => Math.abs(t.cx - e.x) < R + t.size / 2 && Math.abs(t.cz - e.z) < R + t.size / 2;
  const shop = NAMES.map(name => ['set', 'stack', 'cart'].includes(name) ? 2 :
    ['board', 'crates', 'gas', 'water', 'tyres', 'parasol'].includes(name) ? 1 : 0);
  let period = -1;
  function gather(e, grow) {
    counts.fill(0); let most = 0; for (const r of reach) most = Math.max(most, r); most = most * grow + SLACK;
    for (const { t, table, kinds, byCell } of tiles.values()) if (within(t, e, most)) eachCell(byCell, e, most, ([a, b]) => { for (let k = a; k < b; k++) { const q = kinds[k], m = meshes[q]; if (!m) continue; const s = k * STRIDE, d = Math.hypot(table[s + 12] - e.x, table[s + 13] - e.y, table[s + 14] - e.z); if (d > reach[q] * grow + SLACK || counts[q] >= m.instanceMatrix.count || !seen(table[s + 12], table[s + 13] + 3, table[s + 14], 12, d)) continue;
      if (shop[q] && (period === CLOSED || period === DAY && shop[q] === 2 && hash(table[s + 12], table[s + 14]) > .55)) continue;
      const n = counts[q]++, M = m.instanceMatrix.array, T = m.geometry.attributes.aTint.array; for (let j = 0; j < 16; j++) M[n * 16 + j] = table[s + j]; for (let j = 0; j < 4; j++) T[n * 4 + j] = table[s + 16 + j]; } });
    meshes.forEach((m, k) => { if (!m) return; m.count = counts[k]; m.visible = counts[k] > 0; for (const [a, w] of [[m.instanceMatrix, 16], [m.geometry.attributes.aTint, 4]]) { a.clearUpdateRanges(); a.addUpdateRange(0, counts[k] * w); a.needsUpdate = true; } });
  }
  function thread(l, e) {
    let n = 0; const D = l.view.data, cap = D.length / 12, R = l.far() + SLACK, near0 = l.from();
    for (const q of tiles.values()) { if (!within(q.t, e, R)) continue; const { T, cells } = q[l.key]; eachCell(cells, e, R, ([a, b]) => { for (let k = a; k < b && n < cap; k++) { const s = k * 12; const x = (T[s] + T[s + 4]) / 2, z = (T[s + 2] + T[s + 6]) / 2, d = Math.hypot(x - e.x, T[s + 1] - e.y, z - e.z); if (d > R || d < near0 || !seen(x, T[s + 1], z, 24, d)) continue; for (let j = 0; j < 12; j++) D[n * 12 + j] = T[s + j]; n++; } }); }
    l.view.set(n);
  }
  let late = false; const aim = () => { camera.updateMatrixWorld(); view.setFromProjectionMatrix(pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); };
  function update(dt = 0) {
    const next = shopHours(ctx.hour());
    if (period !== next) { period = next; last.set(1e9, 0, 0); }
    if (made < NAMES.length) { makeKind(); if (made < NAMES.length) makeKind(); }
    const e = camera.position; shared.uEye.value.copy(e); if (!still) shared.uWave.value = (shared.uWave.value + dt) % 6283;
    renderer.getDrawingBufferSize(size); shared.uPix.value = camera.projectionMatrix.elements[5] * size.y * .5;
    const grow = shared.uReach.value = (camera.fov < 50 ? 1.45 : 1) * Q.props;                                // the view from the air is a longer lens
    const dark = uniforms.uNight.value > .01; for (const g of glow.all) g.visible = dark;
    camera.getWorldDirection(look); const turned = look.dot(lastLook) < .9985;
    if (turned) late = true;
    if (last.distanceTo(e) > SLACK * .8 || turned) { aim(); last.copy(e); lastLook.copy(look); gather(e, grow); thread(layers[0], e); }
    else if (lastFar.distanceTo(e) > 18 || late) { aim(); late = false; lastFar.copy(e); thread(layers[1], e); }     // never both in one frame
  }
  return { group, update, signals, signalState, add, drop };
}
