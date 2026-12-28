// The land in patches of one tile: every 10 m near the viewer, coarser further out, one call per block of tiles in the distance.
// Beyond the north and east edge of the data the land goes on as its own mirror image and sinks away under the haze.
import * as THREE from 'three';
import { normalAtNode } from './height.js';
import { groundMaterial } from './ground.js';
import { freed } from './facadeMesh.js';
import { Q, small } from './quality.js';

const T = 50, BLOCK = small ? 8 : 4, REST = 5, NORTH = 5000, EAST = 2500, smooth = THREE.MathUtils.smoothstep;     // cells per tile, tiles per block, step of the far version
export function makeTerrain(city, h) {
  const { grid } = city, { x0, z0, nx, nz, step } = grid, group = new THREE.Group(), mat = groundMaterial(false), nn = [0, 0, 0]; group.name = 'terrain';
  const NI = city.tile.nx, NJ = city.tile.nz, x1 = x0 + (nx - 1) * step;
  // Grid numbers may lie outside: mirrored there.
  const level = (i, j) => {
    const e = Math.max(i - nx + 1, 0) * step, n = Math.max(-j, 0) * step; if (i > nx - 1) i = 2 * (nx - 1) - i; if (j < 0) j = -j;
    const y = h[Math.min(j, nz - 1) * nx + i], k = Math.max(smooth(e, EAST * .6, EAST * .95), smooth(n, NORTH * .7, NORTH * .95)); return y + (-9 - y) * k;
  };
  const facing = (i, j) => { const flipX = i > nx - 1, flipZ = j < 0; normalAtNode(grid, h, flipX ? 2 * (nx - 1) - i : i, Math.min(flipZ ? -j : j, nz - 1), nn); if (flipX) nn[0] = -nn[0]; if (flipZ) nn[2] = -nn[2]; return nn; };

  // Adds a square of cells to `out`, with a skirt that hangs down to hide the cracks between different steps.
  function square(out, i0, j0, i1, j1, s, drop) {
    const first = out.pos.length / 3, w = Math.ceil((i1 - i0) / s), d = Math.ceil((j1 - j0) / s), at = (a, b) => first + b * (w + 1) + a;
    const put = (i, j, down) => { i = Math.min(i, i1); j = Math.min(j, j1); const y = level(i, j); facing(i, j); out.pos.push(x0 + i * step, y - down, z0 + j * step); out.nor.push(nn[0] * 32767, nn[1] * 32767, nn[2] * 32767, 0); if (y > out.hi) out.hi = y; if (y < out.lo) out.lo = y; };
    for (let b = 0; b <= d; b++) for (let a = 0; a <= w; a++) put(i0 + a * s, j0 + b * s, 0);
    for (let b = 0; b < d; b++) for (let a = 0; a < w; a++) { const k = at(a, b), l = k + w + 1; out.ix.push(k, l, k + 1, k + 1, l, l + 1); }
    let m = out.pos.length / 3; const edge = [];
    for (let a = 0; a <= w; a++) edge.push([a, 0]); for (let b = 1; b <= d; b++) edge.push([w, b]); for (let a = w - 1; a >= 0; a--) edge.push([a, d]); for (let b = d - 1; b >= 0; b--) edge.push([0, b]);
    edge.forEach(([a, b], q) => { put(i0 + a * s, j0 + b * s, drop); if (q) { const p = at(...edge[q - 1]), c = at(a, b); out.ix.push(p, c, m + q - 1, c, m + q, m + q - 1); } });
  }
  function mesh(out) {
    const g = new THREE.BufferGeometry(), n = out.pos.length / 3, keep = (a, s, norm) => { const b = new THREE.BufferAttribute(a, s, norm); b.onUpload(freed); return b; };
    g.boundingBox = new THREE.Box3(new THREE.Vector3(1e9, out.lo - 12, 1e9), new THREE.Vector3(-1e9, out.hi, -1e9)); const B = g.boundingBox; for (let i = 0; i < n; i++) { const x = out.pos[i * 3], z = out.pos[i * 3 + 2]; B.min.x = Math.min(B.min.x, x); B.max.x = Math.max(B.max.x, x); B.min.z = Math.min(B.min.z, z); B.max.z = Math.max(B.max.z, z); }
    g.boundingSphere = B.getBoundingSphere(new THREE.Sphere());
    g.setAttribute('position', keep(new Float32Array(out.pos), 3)); g.setAttribute('normal', keep(new Int16Array(out.nor), 4, true));
    g.setIndex(keep(new Uint16Array(out.ix), 1)); const m = new THREE.Mesh(g, mat); m.receiveShadow = m.castShadow = true; m.renderOrder = 1; group.add(m); return m;       // after the houses: hidden ground costs nothing
  }
  const fresh = () => ({ pos: [], nor: [], ix: [], lo: 1e9, hi: -1e9 });

  // far version, always there: a block leaves out the tiles that are drawn finely
  const blocks = [], tiles = [];
  for (let v = 0; v < NJ; v += BLOCK) for (let u = 0; u < NI; u += BLOCK) {
    const out = fresh(), parts = [];
    for (let j = v; j < Math.min(v + BLOCK, NJ); j++) for (let i = u; i < Math.min(u + BLOCK, NI); i++) {
      const from = out.ix.length, lo = out.lo, hi = out.hi; out.lo = 1e9; out.hi = -1e9; square(out, i * T, j * T, Math.min(i * T + T, nx - 1), Math.min(j * T + T, nz - 1), REST, 14);
      const deep = out.hi < -7, t = { i, j, x: x0 + (i + .5) * T * step, z: z0 + (j + .5) * T * step, y: Math.max(out.hi, 0), deep, step: REST, mesh: null, block: blocks.length }; parts.push([t, from, out.ix.length]); tiles.push(t); out.lo = Math.min(lo, out.lo); out.hi = Math.max(hi, out.hi);
    }
    const all = new Uint16Array(out.ix), m = mesh(out); m.geometry.index.onUploadCallback = () => {}; blocks.push({ m, parts, all, stale: false });
  }
  function trim(b) { const ix = b.m.geometry.index; let n = 0; if (!ix.array.length) return; for (const [t, a, e] of b.parts) if (!t.mesh && !t.deep && !t.outside) { ix.array.set(b.all.subarray(a, e), n); n += e - a; } b.m.geometry.setDrawRange(0, n); b.m.visible = n > 0; ix.needsUpdate = true; b.stale = false; }
  blocks.forEach(trim);
  { // the mirrored rim
    const e = nx - 1 + Math.round(EAST / step), n = -Math.round(NORTH / step), S = 10, B = 200;
    const strip = (i0, j0, i1, j1) => { for (let j = j0; j < j1; j += B) for (let i = i0; i < i1; i += B) { const out = fresh(); square(out, i, j, Math.min(i + B, i1), Math.min(j + B, j1), S, 14); if (out.hi > -8.5) mesh(out); } };
    strip(0, n, e, 0); strip(nx - 1, 0, e, nz - 1);
  }

  let li = 1e9, lj = 1e9, ly = 1e9; const queue = [];
  function build(t, s) {
    if (t.mesh) { group.remove(t.mesh); t.mesh.geometry.dispose(); t.mesh = null; }
    t.step = s; if (s !== REST) { const out = fresh(); square(out, t.i * T, t.j * T, Math.min(t.i * T + T, nx - 1), Math.min(t.j * T + T, nz - 1), s, s * 3); t.mesh = mesh(out); }
    trim(blocks[t.block]);
  }
  // A distant block spans several kilometres. Reuse its existing index
  // buffer to skip off-screen tiles. Keep nearby ground for both shadow maps.
  const frustum = new THREE.Frustum(), matrix = new THREE.Matrix4(), ball = new THREE.Sphere();
  let clipped = false;
  function clip(camera) {
    const riding = Q.n === 2 && camera.fov >= 50;
    if (!riding && !clipped) return;
    clipped = riding;
    if (riding) frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for (const t of tiles) {
      if (t.deep) continue;
      ball.center.set(t.x, 0, t.z); ball.radius = 360 + t.y;
      const outside = riding && ball.center.distanceToSquared(camera.position) > 1600 ** 2 && !frustum.intersectsSphere(ball);
      if (outside !== !!t.outside) { t.outside = outside; blocks[t.block].stale = true; }
    }
    for (const b of blocks) if (b.stale) trim(b);
  }
  // Called every frame; changes at most one patch each time, the first call all of them.
  function update(eye, all) {
    if (all || Math.hypot(eye.x - li, eye.z - lj) > 60 || Math.abs(eye.y - ly) > 100) {
      li = eye.x; lj = eye.z; ly = eye.y; queue.length = 0; const [R1, R2] = Q.land;
      for (const t of tiles) { if (t.deep) continue; const d = Math.hypot(Math.max(Math.abs(t.x - eye.x) - 250, 0), Math.max(Math.abs(t.z - eye.z) - 250, 0), Math.max(eye.y - t.y, 0)), slack = t.step === 1 ? 1.15 : 1, slack2 = t.step < REST ? 1.12 : 1, s = d < R1 * slack ? 1 : d < R2 * slack2 ? 2 : REST; if (s !== t.step) queue.push([d, t, s]); }
      queue.sort((a, b) => a[0] - b[0]);
    }
    do { const q = queue.shift(); if (!q) return; build(q[1], q[2]); } while (all);
  }
  return { group, update, clip, busy: () => queue.length };
}
