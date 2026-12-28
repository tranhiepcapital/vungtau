import { circleOf, unsignalled } from './circles.js';
import { CYCLE } from './props-clock.js';
import { hash } from './props-hash.js';
import { realOf } from './streets-real.js';

// What the street furniture needs to know about whole streets, worked out once: junctions, roads joined into long runs, signals.
// `indoors` answers from the box round each house (far.bin), because no tile is loaded yet.
const add = (m, k, v) => { const l = m.get(k); l ? l.push(v) : m.set(k, [v]); }, on = { x: 0, z: 0, dx: 0, dz: 0 };
export const walk = (r, s) => { let i = 1; while (i < r.s.length - 1 && r.s[i] < s) i++; const t = (s - r.s[i - 1]) / (r.s[i] - r.s[i - 1] || 1), p = r.p, l = r.s[i] - r.s[i - 1] || 1, a = i * 2 - 2; on.dx = (p[a + 2] - p[a]) / l; on.dz = (p[a + 3] - p[a + 1]) / l; on.x = p[a] + (p[a + 2] - p[a]) * t; on.z = p[a + 1] + (p[a + 3] - p[a + 1]) * t; return on; };

export function makePlanOfStreets(city, land, roads, indoors) {
  // --- junctions, and roads joined into long runs
  const arms = new Map(), at = (x, z) => Math.round(x * 2) * 200003 + Math.round(z * 2);
  city.roads.forEach(([, w, p], id) => { if (w < 5) return; const n = p.length; for (let i = 0; i < n; i += 2) for (const d of [-2, 2]) { const j = i + d; if (j < 0 || j >= n) continue; const l = Math.hypot(p[j] - p[i], p[j + 1] - p[i + 1]) || 1; add(arms, at(p[i], p[i + 1]), { x: p[i], z: p[i + 1], dx: (p[j] - p[i]) / l, dz: (p[j + 1] - p[i + 1]) / l, w, id, out: d > 0 }); } });
  const nodes = [...arms.values()].filter(a => a.length > 2); for (const n of nodes) { n.x = n[0].x; n.z = n[0].z; n.w = Math.max(...n.map(a => a.w)); }
  const ends = new Map(), used = new Set(), runs = [];
  city.roads.forEach(([c, w, p], id) => { if (w < 3.5 || c === 'track' || c === 'steps' || c === 'pedestrian') return; add(ends, at(p[0], p[1]), id); add(ends, at(p.at(-2), p.at(-1)), id); });
  city.roads.forEach(([c, w, p], id) => {
    if (w < 3.5 || used.has(id) || c === 'track' || c === 'steps' || c === 'pedestrian') return; used.add(id); let q = p.slice();
    for (let turn = 0; turn < 2; turn++) {
      for (;;) { const n = q.length, ex = q[n - 2], ez = q[n - 1], dx = ex - q[n - 4], dz = ez - q[n - 3], l = Math.hypot(dx, dz); let next = null;
        for (const o of ends.get(at(ex, ez)) ?? []) { if (used.has(o) || city.roads[o][1] !== w || city.roads[o][3] !== city.roads[id][3]) continue; const r = city.roads[o][2], fw = at(r[0], r[1]) === at(ex, ez), k = fw ? r : r.reduce((a, _, i) => (i % 2 ? a : [r[i], r[i + 1], ...a]), []), vx = k[2] - k[0], vz = k[3] - k[1]; if ((vx * dx + vz * dz) / (l * Math.hypot(vx, vz) || 1) > .8) { next = [o, k]; break; } }
        if (!next) break; used.add(next[0]); q = q.concat(next[1].slice(2)); }
      if (!turn) q = q.reduce((a, _, i) => (i % 2 ? a : [q[i], q[i + 1], ...a]), []);        // grow the other end, then turn back
    }
    q = q.reduce((a, _, i) => (i % 2 ? a : [q[i], q[i + 1], ...a]), []);
    const s = [0]; for (let i = 2; i < q.length; i += 2) s.push(s.at(-1) + Math.hypot(q[i] - q[i - 2], q[i + 1] - q[i - 1])); runs.push({ p: q, s, len: s.at(-1), w, c, id, real: realOf(city.roads[id][3]) });
  });

  // halves of a divided road can be narrower than 8 m, but alleys side by side have no median between them
  const avenue = (c, w) => w >= 8 || w >= 5 && /^(primary|secondary|tertiary)$/.test(c);
  const { probe } = roads, best = (x, z) => { const f = probe(x, z); let b = -1; for (let i = 0; i < f.n; i++) if (b < 0 || f.d[i] < f.d[b]) b = i; return b; };
  // Side of the road: +1 is to the right when walking along the run. Returns the median width if another carriageway runs alongside.
  const median = (x, z, dx, dz, side, w) => { const f = roads.probeState; for (let g = 1; g < 16; g += 1.5) { const u = x - dz * side * (w / 2 + g), v = z + dx * side * (w / 2 + g), b = best(u, v); if (b >= 0 && f.d[b] < .3 && avenue(roads.streets[f.id[b]].cls, roads.streets[f.id[b]].w)) { median.gap = g + f.d[b]; return Math.abs(f.ux[b] * dx + f.uz[b] * dz) > .94 ? g : 0; } } return 0; };
  const coast = (x, z) => { for (let a = 0; a < 8; a++) if (land(x + Math.cos(a * .785) * 75, z + Math.sin(a * .785) * 75) < .1) return true; return false; };
  const park = new Set(), pk = (x, z) => Math.floor(x / 8) * 100003 + Math.floor(z / 8);
  for (const r of city.seafront.ribbons) for (const [x, z, a, b, w] of r) for (let d = -30; d <= w; d += 5) park.add(pk(x + a * d, z + b * d));
  const [qx, qz, qa] = city.seafront.square, inPark = (x, z) => { if (park.has(pk(x, z))) return true; const dx = x - qx, dz = z - qz, u = dx * Math.cos(qa) - dz * Math.sin(qa), v = dx * Math.sin(qa) + dz * Math.cos(qa); return Math.abs(u) < 110 && v > -51 && v < 48; };
  // `dc` counts the rounded corners of junctions, which belong to the carriageway but to no single road.
  const clear = (x, z, r, gap = r) => { const b = best(x, z); if (b >= 0 && roads.probeState.d[b] < gap || roads.probeState.box < gap || roads.probeState.dc < Math.min(gap, .3) || inPark(x, z) || land(x, z) < .6 || indoors(x, z)) return false; for (let a = 0; a < 6; a++) if (indoors(x + Math.cos(a * 1.047) * r, z + Math.sin(a * 1.047) * r)) return false; return true; };

  const signals = [];
  const big = []; for (const n of nodes) { const narrow = Math.hypot(n.x - 3666, n.z + 6920) < 15, wide = n.filter(a => a.w >= (narrow ? 6 : 8)); if (wide.length < 3 || n.w < 10 && !narrow || inPark(n.x, n.z)) continue; const near_ = big.find(b => Math.hypot(b.x - n.x, b.z - n.z) < 46); if (near_) { near_.parts.push(n); continue; } big.push({ x: n.x, z: n.z, parts: [n] }); }
  for (const b of big) {
    b.x = b.parts.reduce((s, n) => s + n.x, 0) / b.parts.length; b.z = b.parts.reduce((s, n) => s + n.z, 0) / b.parts.length;
    if (unsignalled(b.x, b.z)) continue;
    // 633280079124421: the westbound and eastbound halves here are unequal.
    const narrow = Math.hypot(b.x - 3666, b.z + 6920) < 15;
    const all = b.parts.flat().filter(a => a.w >= (narrow ? 6 : 8)), axis = all.reduce((m, a) => a.w > m.w ? a : m), heads = [], R = Math.max(...b.parts.map(n => Math.hypot(n.x - b.x, n.z - b.z))) + 10;
    for (const a of all) {
      if (b.x > 200 && b.x < 210 && Math.abs(b.z + 1978) < 5 && circleOf(city.roads[a.id][2])) continue;
      if (Math.hypot(a.x + a.dx * 12 - b.x, a.z + a.dz * 12 - b.z) < Math.hypot(a.x - b.x, a.z - b.z)) continue;   // runs between two parts of the same junction
      const twin = median(a.x + a.dx * 24, a.z + a.dz * 24, -a.dx, -a.dz, -1, a.w, a.id) || median(a.x + a.dx * 24, a.z + a.dz * 24, -a.dx, -a.dz, 1, a.w, a.id); if (twin && a.out) continue;     // leaving side of a divided road
      for (let d = a.w / 2 + 7; d < a.w / 2 + 19; d += 2) { const rx = a.dz, rz = -a.dx, x = a.x + a.dx * d + rx * (a.w / 2 + .75), z = a.z + a.dz * d + rz * (a.w / 2 + .75);   // right-hand kerb of the traffic coming in
        if (!clear(x, z, .35, .5, .9) || heads.some(h => Math.hypot(h.x - x, h.z - z) < 7)) continue;
        heads.push({ x, z, dx: -a.dx, dz: -a.dz, group: Math.abs(a.dx * axis.dx + a.dz * axis.dz) > .7 ? 0 : 1, w: a.w }); break; }
      // Giếng Nước: both divided streets bend just before the junction, so follow them round the bend (1722853768317857, 1071062098318667).
      if (b.x === 44.1 && b.z === -3501.8 && !a.out && (a.id === 1033 || a.id === 4798)) {
        const l = city.roads[a.id][2], n = l.length / 2, at = i => [l[2 * (n - 1 - i)], l[2 * (n - 1 - i) + 1]]; let gone = 0, found = false;
        for (let i = 0; i + 1 < n && !found && gone < 60; i++) { const [x0, z0] = at(i), [x1, z1] = at(i + 1), e = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / e, uz = (z1 - z0) / e;
          for (let t = 0; t < e && !found; t += 2) { if (gone + t < a.w / 2 + 16) continue; const x = x0 + ux * t + uz * (a.w / 2 + .75), z = z0 + uz * t - ux * (a.w / 2 + .75);
            if (!clear(x, z, .35, .5)) continue; heads.push({ x, z, dx: -ux, dz: -uz, group: Math.abs(ux * axis.dx + uz * axis.dz) > .7 ? 0 : 1, w: a.w }); found = true; } gone += e; } }
    }
    if (heads.length < 3) continue;
    const id = signals.length, offset = Math.floor(hash(b.x, b.z) * CYCLE); signals.push({ id, x: b.x, z: b.z, radius: R, offset, axis: [axis.dx, axis.dz], heads });
  }

  const known = new Map();                               // on which side the poles stand, and whether there are any
  function info(r) {
    let I = known.get(r.id); if (I) return I;
    const alley = r.w < 5, m = walk(r, r.len / 2), seed = hash(r.p[0], r.p[1], 1); let side = seed < .5 ? 1 : -1;
    const divided = avenue(r.c, r.w) && [.25, .5, .75].some(t => { const q = walk(r, r.len * t); return median(q.x, q.z, q.dx, q.dz, 1, r.w, r.id) || median(q.x, q.z, q.dx, q.dz, -1, r.w, r.id); });
    const buried = r.real?.med === 5 && !r.real.poles || r.real?.wires ? false : r.real?.buried || r.w >= 20 || r.real?.fork || divided || r.w >= 11 && coast(m.x, m.z) || inPark(m.x, m.z), tall = r.w >= 8;     // boulevards and the seafront have their cables underground
    let bare = false;
    if (!buried) {
      const count = q => { let n = 0; for (let s = 9; s < r.len - 6; s += 32) { const o = walk(r, s), g = r.w / 2 + .42; if (clear(o.x - o.dz * q * g, o.z + o.dx * q * g, .2, .22)) n++; } return n; };
      if (count(-side) > count(side) * 1.25) side = -side;
      if (alley) { let homes = 0; for (let s = 8; s < r.len; s += 24) { const o = walk(r, s); let h = 0; for (const q of [-1, 1]) for (const d of [3.5, 7, 11]) h ||= indoors(o.x - o.dz * q * d, o.z + o.dx * q * d) ? 1 : 0; homes += h; } bare = homes < r.len / 24 * .5; }
    }
    // Cable bundles run along the west pavement in the Võ Thị Sáu views.
    if (r.real?.on[0] === 'Võ Thị Sáu') side = walk(r, r.len / 2).dz > 0 ? 1 : -1;
    // Power line between kerb and red parapet (927563775457180).
    if (r.real?.on[0] === 'Trần Phú' && r.w === 9) side = 1;
    if (r.real?.half) side = 1;                          // the left side is the strip between the halves
    known.set(r.id, I = { alley, seed, side, divided, buried, tall, bare }); return I;
  }
  const boxes = runs.map(r => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < r.p.length; i += 2) { a = Math.min(a, r.p[i]); b = Math.max(b, r.p[i]); c = Math.min(c, r.p[i + 1]); d = Math.max(d, r.p[i + 1]); } return [a, b, c, d]; });
  const runsNear = ({ x, z, size }) => runs.filter((r, i) => boxes[i][0] < x + size + 110 && boxes[i][1] > x - 110 && boxes[i][2] < z + size + 110 && boxes[i][3] > z - 110);
  const edge = (x, z) => probe(x, z).dc;                // to the kerb, rounded corners of junctions included
  return { nodes, runs, median, signals, edge, info, at, runsNear, inPark };
}
