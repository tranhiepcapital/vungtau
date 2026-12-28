import * as THREE from 'three';
import { EXTRA } from './vehicles.js';
import { farBike } from './vehicles-bikes.js';
import { car } from './vehicles-cars.js';
import { dressBike, dressCar, rnd } from './vehicles-wear.js';
import { freeAfterUpload } from './textures.js';
import { Q } from './quality.js';

// The rest of the city's traffic: long drives over the lane graph, sampled every 8 m into a texture. Each vehicle keeps
// circling its drive in the vertex shader, so thousands move without any work per frame.
const HOP = 8, W = 256;
export function* makeRoutes({ net: { lanes, at }, material, sim, share, clock, small }) {
  const seen = new Float32Array(lanes.length), P = [0, 0, 0, 0, 0, 0], Q = [0, 0, 0, 0, 0, 0], data = [], runs = [], flow = l => (l.bikes + l.cars * 2) * (l.e.rank > 1 ? 1 : 0);
  let work = 0;
  const order = lanes.filter(l => l.e.rank > 1 && l.e.len > 20).sort((a, b) => flow(b) - flow(a) || a.id - b.id);
  for (let pass = 0; pass < 2; pass++) for (const start of order) {
    if (seen[start.id] > pass * .5 * (start.e.rank > 3)) continue;
    let l = start, len = 0, lane = 0; const from = data.length / 4, pts = []; const mine = new Set();
    while (l && len < 1500 && !mine.has(l.e.id)) {
      mine.add(l.e.id); seen[l.id]++;
      for (let s = lane; s < l.e.len; s += HOP) { at(l, s, 0, P); pts.push(P[0], P[1], P[2], (l.lo < 0 ? -1 : 1) * (Math.round(l.hi * 10) * 10 + Math.min(Math.abs(l.lo), 9.9))); len += HOP; lane = s + HOP - l.e.len; }
      lane = Math.max(lane, 0); at(l, l.e.len, 0, P); let best = null, top = -9;
      for (const n of l.to.out) { if (n.e === l.e || n.e.rank < 2) continue; at(n, 0, 0, Q); const s = (P[3] * Q[3] + P[4] * Q[4]) * 1.5 + n.e.rank * .3 - seen[n.id] * .8; if (s > top) { top = s; best = n; } }
      l = best;
    }
    if (++work % 8 === 0) yield;
    if (pts.length < 32) continue;
    runs.push({ from, len: (pts.length / 4 - 3) * HOP, w: Math.min(flow(start), .11), rank: start.e.rank, sea: start.e.w === 22 }); for (const v of pts) data.push(v);
  }
  const H = Math.ceil(data.length / 4 / W) || 1, buf = new Float32Array(W * H * 4); buf.set(data);
  const map = new THREE.DataTexture(buf, W, H, THREE.RGBAFormat, THREE.FloatType); freeAfterUpload(map).needsUpdate = true; data.length = 0; yield;
  const link = { uPath: { value: map }, uClock: clock, uShare: share, uSim: sim }, group = new THREE.Group(), mat = material.make(new THREE.Vector4(-2, -1, 1e5, 1e6), link);
  const FULL = [4200, 760, 600, 360], total = runs.reduce((s, r) => s + r.w * r.len, 0), N = small ? [1700, 300, 240, 150] : FULL, sum = N.reduce((a, b) => a + b), runsOf = [], one = new THREE.Matrix4(), all = [];
  let r = 0, acc = 0; const wide = [];                   // spread every kind evenly over the drives
  const place = i => { let q = ((i * .6180339 + .137) % 1) * total; for (const u of runs) { q -= u.w * u.len; if (q <= 0) return u; } return runs.at(-1); };
  for (const [k, [make, kind]] of [[() => farBike(false, true), 'bike'], [() => car('suv', .1), 'suv'], [() => car('sedan', .1), 'sedan'], [() => car('van', .1), 'van']].entries()) {
    yield;
    const g = make(), n = N[k], m = new THREE.InstancedMesh(g, mat, n), D = new Float32Array(n * EXTRA), A = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { if (i % 200 === 199) yield;
      const u = place(i + k * 777), h = rnd(i * 3.3 + k * 51), v = kind === 'bike' ? dressBike(i * 9.7, false, 0) : dressCar(kind === 'sedan' && h < .5 ? 'taxi' : kind, i * 7.1, false);
      D.set(v.far, i * EXTRA); const lat = kind === 'bike' ? .4 + h * .55 : h < .5 ? .25 : .55, turn = rnd(i * 1.9 + k * 7);
      D[i * EXTRA + 9] = lat; D[i * EXTRA + 10] = turn; A.set([u.from, u.len, rnd(i * 5.1 + k) * u.len, (kind === 'bike' ? 7 : 7.5) + rnd(i * 2.3) * 3], i * 4); m.setMatrixAt(i, one);
      all.push([...A.subarray(i * 4, i * 4 + 4), lat, turn, kind === 'bike' ? 0 : 1]);
    }
    const b = new THREE.InstancedInterleavedBuffer(D, EXTRA); ['aC1', 'aC2', 'aC3'].forEach((q, i) => g.setAttribute(q, new THREE.InterleavedBufferAttribute(b, 3, i * 3))); g.setAttribute('aState', new THREE.InterleavedBufferAttribute(b, 4, 9));
    g.setAttribute('aRun', new THREE.InstancedBufferAttribute(A, 4)); m.frustumCulled = false; m.receiveShadow = false; m.name = `far ${kind}`; group.add(m);
  }
  return { group, all, link, runs: runs.length, thin(on) { group.children.forEach((m, i) => { m.count = Math.min(FULL[i] * Q.carsFar * (on ? .3 : 1), N[i]) | 0; m.visible = m.count > 0; }); } };   // houses hide most of them from the street
}
