import { circleOf } from './circles.js';
import { ONEWAY } from './vehicles-oneway.js';
import { realOf } from './streets-real.js';

// Streets as a graph of directed lanes. Drive on the right; one-way streets use their whole width.
const RANK = { primary: 5, secondary: 4, tertiary: 3, primary_link: 3, secondary_link: 3, residential: 2, unclassified: 2, service: 1 };
// scooters and cars per metre and direction on an ordinary busy hour
const FLOW = { 5: [.042, .013], 4: [.042, .008], 3: [.034, .0055], 2: [.011, .0016], 1: [.003, 0] };
export const STEP = 4;
const rnd = n => { const v = Math.abs(Math.sin(n * 12.9898 + 4.137) * 43758.5453); return v - Math.floor(v); };
export const parkShare = e => e.row?.kerbs ? 1 : e.w === 22 || e.w === 11 ? .95 : e.beach ? .7 : .42;

// A generator, so that the page can spread the work over frames. `skip`: streets with a house on them (a worker finds those with `indoors`).
export function* makeLanes({ city, height, indoors, skip, signals }) {
  const bad = []; let seq = 0, work = 0;
  const roads = city.roads.filter(r => RANK[r[0]]), use = new Map(), key = (p, i) => Math.round(p[i] * 10) * 1e6 + Math.round(p[i + 1] * 10);
  for (const [, , p] of roads) for (let i = 0; i < p.length; i += 2) { const k = key(p, i); use.set(k, (use.get(k) ?? 0) + (i && i < p.length - 2 ? 2 : 1)); }
  const nodes = new Map(), edges = [], lanes = [], [bx, bz] = city.marks.baitruoc;
  const node = k => { let n = nodes.get(k); if (!n) nodes.set(k, n = { out: [], edges: [] }); return n; };
  for (const [cls, w, p, real] of roads) {
    const round = !!circleOf(p), one = !!realOf(real)?.half || ONEWAY.has(`${Math.round(p[0] * 10)},${Math.round(p[1] * 10)},${Math.round(p[2] * 10)}`);
    for (let i = 2, from = 0; i < p.length; i += 2) if (i === p.length - 2 || use.get(key(p, i)) > 2) { add(cls, w, one, p.slice(from, i + 2), realOf(real), round); from = i; }
    if (++work % 60 === 0) yield;
  }
  function add(cls, w, one, p, row, round) {
    const no = seq++; if (skip?.[no]) return;
    let len = 0; const at = [0];
    for (let i = 2; i < p.length; i += 2) at.push(len += Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]));
    if (len < 1.5) len = Math.max(len, .5);
    const n = Math.max(2, Math.ceil(len / STEP)), X = new Float32Array(n + 1), Z = new Float32Array(n + 1);
    for (let k = 0, j = 1; k <= n; k++) { const s = len * k / n; while (j < at.length - 1 && at[j] < s) j++; const f = Math.min((s - at[j - 1]) / (at[j] - at[j - 1] || 1), 1), i = j * 2; X[k] = p[i - 2] + (p[i] - p[i - 2]) * f; Z[k] = p[i - 1] + (p[i + 1] - p[i - 1]) * f; }
    for (let t = 0; t < 2; t++) for (let k = 1, ax = X[0], az = Z[0]; k < n; k++) { const x = X[k], z = Z[k]; X[k] = (ax + 2 * x + X[k + 1]) / 4; Z[k] = (az + 2 * z + Z[k + 1]) / 4; ax = x; az = z; }
    if (indoors) for (let k = 0; k <= n; k++) if (indoors(X[k], Z[k])) { bad.push(no); return; }       // a house stands on it
    const NX = new Float32Array(n + 1), NZ = new Float32Array(n + 1);
    for (let k = 0; k <= n; k++) { const a = Math.max(k - 1, 0), b = Math.min(k + 1, n), dx = X[b] - X[a], dz = Z[b] - Z[a], l = Math.hypot(dx, dz) || 1; NX[k] = -dz / l; NZ[k] = dx / l; }
    const beach = w === 22 || w === 11 || cls === 'primary' && Math.hypot(X[0] - bx, Z[0] - bz) < 900, A = node(key(p, 0)), B = node(key(p, p.length - 2)), rank = RANK[cls];
    const e = { id: edges.length, cls, w, one, row, round, len, n, ds: len / n, X, Z, NX, NZ, Y: null, beach, rank, A, B, trimA: 0, trimB: 0, parkL: 0, parkR: 0 };
    if (!round && (w >= 10 || row) && w >= 8.5 && len > 30) for (const side of row && one ? [1] : row && w < 11 && !row.kerbs ? [rnd(e.id * 3.7) < .5 ? 1 : -1] : [1, -1]) if (rnd(e.id * 7.13 + side) < parkShare(e)) e[side > 0 ? 'parkR' : 'parkL'] = 1;      // cars at the kerb
    // seaward parking lane in the traffic graph as well as at the kerb.
    if (row?.coast && w >= 14 && len > 30 && (w === 14.5 && X[0] < -1870 || w === 14 && X[0] < -605 && X[n] > -735 && Z[n] > 680)) {
      e.quayOnly = !e.parkR;
      e.parkR = 1;
    }
    edges.push(e); A.edges.push(e); B.edges.push(e);
    const town = Math.hypot(X[0] + 500, Z[0] + 650) < 800 ? 1.35 : 1, [mb, mc] = FLOW[rank], sea = w === 22 || w === 11;
    for (const fwd of one ? [true] : [true, false]) {
      const l = { id: lanes.length, e, fwd, to: fwd ? B : A, lo: one ? -w / 2 + .7 : w > 6 ? .55 : .35, hi: w / 2 - .6, trim0: 0, trim1: 0, bikes: mb * town * (sea ? 1.15 : 1), cars: mc * town * (sea ? 2.6 : beach ? 1.6 : 1) };
      lanes.push(l); (fwd ? A : B).out.push(l);
    }
  }
  yield;
  for (const e of edges) for (const end of ['A', 'B']) {
    const o = e[end].edges.filter(q => q !== e), wide = Math.max(0, ...o.map(q => q.w / 2));
    e[`trim${end}`] = Math.min(e.len * .42, o.length > 1 ? wide + 1.8 : o.length ? 2 : 1);
  }
  // Junctions with signal posts (furniture.js) hold traffic: each arm belongs to the post group that faces it.
  for (const n of nodes.values()) {
    const e0 = n.edges[0], i0 = e0.A === n ? 0 : e0.n, x = e0.X[i0], z = e0.Z[i0];
    const s = signals.find(s => Math.hypot(s.x - x, s.z - z) < s.radius); if (!s) continue; n.light = s;
    for (const e of n.edges) {
      const a = e.A === n, k = a ? 0 : e.n, q = a ? Math.min(3, e.n) : Math.max(e.n - 3, 0), dx = e.X[q] - e.X[k], dz = e.Z[q] - e.Z[k];
      const out = (e.X[q] - s.x) * dx + (e.Z[q] - s.z) * dz < 0;      // runs between two parts of the same junction: never stop there
      e[a ? 'phaseA' : 'phaseB'] = out ? -1 : Math.abs(dx * s.axis[0] + dz * s.axis[1]) > .7 * Math.hypot(dx, dz) ? 0 : 1;
    }
  }
  yield;
  for (const l of lanes) { const e = l.e, R = l.fwd ? e.parkR : e.parkL, L = l.fwd ? e.parkL : e.parkR; if (R) l.hi -= 2.1; if (L && e.one) l.lo += 2.1; l.trim0 = l.fwd ? l.e.trimA : l.e.trimB; l.trim1 = l.fwd ? l.e.trimB : l.e.trimA; }

  // road surface across each station: left edge, middle, right edge. Filled when a lane is first used.
  function level(e) {
    const Y = e.Y = new Float32Array((e.n + 1) * 3), h = e.w / 2 - .6;
    for (let k = 0; k <= e.n; k++) for (let j = 0; j < 3; j++) Y[k * 3 + j] = height(e.X[k] + e.NX[k] * h * (j - 1), e.Z[k] + e.NZ[k] * h * (j - 1));
  }
  // point at distance s along lane l, `lat` metres right of the road's middle: out = [x, y, z, heading x, heading z, slope]
  function at(l, s, lat, out) {
    const e = l.e; if (!e.Y) level(e);
    const sg = l.fwd ? 1 : -1, f = Math.min(Math.max((l.fwd ? s : e.len - s) / e.ds, 0), e.n - 1e-4), i = f | 0, t = f - i, q = lat * sg;
    const nx = e.NX[i] + (e.NX[i + 1] - e.NX[i]) * t, nz = e.NZ[i] + (e.NZ[i + 1] - e.NZ[i]) * t, h = e.w / 2 - .6, c = Math.min(Math.abs(q) / h, 1), side = q < 0 ? 0 : 2, k = i * 3, Y = e.Y;
    const y0 = Y[k + 1] + (Y[k + side] - Y[k + 1]) * c, y1 = Y[k + 4] + (Y[k + 3 + side] - Y[k + 4]) * c;
    out[0] = e.X[i] + (e.X[i + 1] - e.X[i]) * t + nx * q; out[1] = y0 + (y1 - y0) * t; out[2] = e.Z[i] + (e.Z[i + 1] - e.Z[i]) * t + nz * q;
    out[3] = nz * sg; out[4] = -nx * sg; out[5] = (y1 - y0) / e.ds * sg;
    return out;
  }
  // distance test against every carriageway but `not`, for keeping parked things off the road
  const CELL = 24, cells = new Map(), ck = (i, j) => i * 100003 + j;
  for (const e of indoors ? [] : edges) { if (++work % 100 === 0) yield; for (let k = 0; k < e.n; k++) { const c = ck(Math.floor(e.X[k] / CELL), Math.floor(e.Z[k] / CELL)); cells.has(c) ? cells.get(c).push(e, k) : cells.set(c, [e, k]); } }
  function onRoad(x, z, margin, not) {
    const a = Math.floor(x / CELL), b = Math.floor(z / CELL);
    for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) {
      const c = cells.get(ck(i, j)); if (!c) continue;
      for (let q = 0; q < c.length; q += 2) { const e = c[q], k = c[q + 1]; if (e !== not && Math.abs((x - e.X[k]) * e.NX[k] + (z - e.Z[k]) * e.NZ[k]) < e.w / 2 + margin && Math.abs((x - e.X[k]) * e.NZ[k] - (z - e.Z[k]) * e.NX[k]) < e.ds + margin) return true; }
    }
    return false;
  }
  return { edges, lanes, at, onRoad, bad, count: seq };
}
