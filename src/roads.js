// The road field: one exact description of every road, used three times with the same formulas.
//  - ground.js (shader): each pixel looks up the few road segments of its 8 m cell and works out the exact distance to
//    kerbs and markings. Edges stay sharp at any distance, cost no texture memory, and hug the hills because they are
//    drawn on the terrain itself.
//  - streets.js: real raised pavements and kerbs near the camera are cut from the same distances.
//  - ground(x, z) and roadInfo(x, z): the walking height and queries for other parts.
// Strips of geometry alone would need a polygon union for clean junctions; a baked distance texture rounds everything
// smaller than its 1 m texels. Exact segments give both: junctions are a union of distances, corners a round blend of it.

import { circleOf } from './circles.js';
import { realOf, REAL_ROWS } from './streets-real.js';

export const LAID = 20, CELL = 8, KERB = .15, MAXG = 6;
export const paveWidth = w => w >= 8 ? 3 : w >= 5 ? 1.5 : 0;
const cornerR = w => w >= 8 ? 5 : w >= 5 ? 3.5 : 1.5, CAP = 2.75;
// A junction of a divided road is one open box (scripts/crossings.mjs): a segment of its own kind that is no street. STRIPE: how far the strip between the halves stays back, for the zebra.
export const ROUND = 1 << 22; // above the two five-bit pavement codes
export const BOX = REAL_ROWS.length - 1, STRIPE = 4.6;
export const hash = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
// kinds: 0 asphalt, 1 concrete lane, 2 tiled footway, 3 earth, 4 steps. Kinds 2 and up lie on the ground and never cut a kerb.
const KIND = { service: 1, pedestrian: 2, footway: 2, path: 3, track: 3, steps: 4 };

// What the pavement of a piece is laid with (scripts/paving.mjs): right side + 32 x left side, as numbers of world.json `paving`; 0 nothing known.
const turned = c => c.map(v => v >> 5 | (v & 31) << 5).reverse();
// Join OSM ways that continue each other, so that dashes, slabs and tiles run on without a break.
const apron = new Map([[-341, 4.1], [8090, 3], [3016, 1.5], [1655, 1.6]]);
function streetsOf(roads) {
  const ends = new Map(), used = new Uint8Array(roads.length), out = [], key = (x, z) => `${Math.round(x * 5)},${Math.round(z * 5)}`;
  roads.forEach(([, , p], i) => { for (const k of new Set([key(p[0], p[1]), key(p[p.length - 2], p[p.length - 1])])) ends.has(k) ? ends.get(k).push(i) : ends.set(k, [i]); });
  const dir = (p, a, b) => { const x = p[b * 2] - p[a * 2], z = p[b * 2 + 1] - p[a * 2 + 1], l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
  const flip = p => { const q = []; for (let i = p.length - 2; i >= 0; i -= 2) q.push(p[i], p[i + 1]); return q; };
  const laid = i => { const n = roads[i][2].length / 2 - 1, c = roads[i][4]; return Array.isArray(c) ? c : new Array(n).fill(c ?? 0); };
  roads.forEach(([cls, w, p0, real = 0], i) => {
    if (used[i]) return;
    used[i] = 1; let p = p0, t = laid(i);
    for (let turn = 0; turn < 2; turn++) {
      for (;;) {
        const n = p.length / 2, d = dir(p, n - 2, n - 1), k = key(p[n * 2 - 2], p[n * 2 - 1]);
        let best = .8, pick = -1, add, more;
        for (const j of ends.get(k) ?? []) {
          const [c2, w2, q0, r2 = 0] = roads[j];
          if (used[j] || c2 !== cls || w2 !== w || r2 !== real) continue;
          if (circleOf(p0) !== circleOf(q0)) continue;
          const head = key(q0[0], q0[1]) === k;
          if (w >= 8 && head !== !turn) continue;        // keep the direction of traffic on big roads
          const q = head ? q0 : flip(q0), e = dir(q, 0, 1), c = d[0] * e[0] + d[1] * e[1];
          if (c > best) { best = c; pick = j; add = q; more = head ? laid(j) : turned(laid(j)); }
        }
        if (pick < 0) break;
        used[pick] = 1; p = p.concat(add.slice(2)); t = t.concat(more);
      }
      p = flip(p); t = turned(t);
    }
    const q = [p[0], p[1]], c = [];                              // drop points closer than half a metre
    for (let a = 2; a < p.length; a += 2) if (Math.hypot(p[a] - q[q.length - 2], p[a + 1] - q[q.length - 1]) > .5) { q.push(p[a], p[a + 1]); c.push(t[a / 2 - 1]); }
    if (q.length < 4) return;
    // Keep the outside kerb and the traffic path. The paved apron extends
    // inwards to a much smaller island at Xóm Vườn.
    const circle = circleOf(p0), inset = circle && apron.get(circle[0]) || 0;
    if (inset) for (let k = 0; k < q.length; k += 2) {
      const dx = circle[0] - q[k], dz = circle[1] - q[k + 1], scale = inset / Math.hypot(dx, dz);
      q[k] += dx * scale; q[k + 1] += dz * scale;
    }
    out.push({ cls, sourceWidth: w, w: w + inset * 2, p: q, kind: KIND[cls] ?? 0, real, laid: c, round: !!circle });
  });
  return out;
}

// The numbers of the field: plain arrays and records, worked out once in a worker (world-field.js) and opened by whoever needs them.
export function computeRoads(city) {
  const { x0, z0, nx, nz, step } = city.grid, streets = streetsOf(city.roads), boxes = city.boxes ?? [];
  const cw = Math.ceil((nx - 1) * step / CELL), ch = Math.ceil((nz - 1) * step / CELL);
  let total = 0; for (const s of streets) total += s.p.length / 2 - 1;
  const S = new Float32Array(Math.ceil((total + boxes.length) * 2 / 1024) * 4096);        // ax az bx bz | width flags station street; flags: kind, 8 and 16 loose ends, 32 one of two halves, 64 x row of streets-real.js, 4096 x what both pavements are laid with
  const lists = new Array(cw * ch);
  // Keep street IDs stable for seeded scenery even when an apron grows inward.
  streets.sort((a, b) => (b.kind < 2) - (a.kind < 2) || b.sourceWidth - a.sourceWidth);
  boxes.forEach(([ax, az, bx, bz, w], i) => {            // first in every list, so that none is cut off
    const k = total + i, ex = bx - ax, ez = bz - az, l2 = ex * ex + ez * ez, m = w / 2 + 12; S.set([ax, az, bx, bz, w, BOX * 64, 0, streets.length + i], k * 8);
    for (let u = Math.max(Math.floor((Math.min(ax, bx) - m - x0) / CELL), 0); u <= Math.min(Math.floor((Math.max(ax, bx) + m - x0) / CELL), cw - 1); u++)
      for (let v = Math.max(Math.floor((Math.min(az, bz) - m - z0) / CELL), 0); v <= Math.min(Math.floor((Math.max(az, bz) + m - z0) / CELL), ch - 1); v++) (lists[v * cw + u] ??= []).push(k);
  });
  let n = 0;
  streets.forEach((st, id) => {
    const { p, w } = st, m = w / 2 + (w >= 6 ? 10 : w >= 5 ? 5.5 : 3.5); let s = 0; st.at = [];
    for (let i = 2; i < p.length; i += 2, n++) {
      const ax = p[i - 2], az = p[i - 1], bx = p[i], bz = p[i + 1], ex = bx - ax, ez = bz - az, l = Math.hypot(ex, ez);
      S.set([ax, az, bx, bz, w, st.kind + (i === 2 ? 8 : 0) + (i === p.length - 2 ? 16 : 0) + st.real * 64 + st.laid[i / 2 - 1] * 4096, s, id], n * 8);
      st.at.push(s); s += l;
      const r = m + CELL * .71;
      for (let u = Math.max(Math.floor((Math.min(ax, bx) - m - x0) / CELL), 0); u <= Math.min(Math.floor((Math.max(ax, bx) + m - x0) / CELL), cw - 1); u++)
        for (let v = Math.max(Math.floor((Math.min(az, bz) - m - z0) / CELL), 0); v <= Math.min(Math.floor((Math.max(az, bz) + m - z0) / CELL), ch - 1); v++) {
          const cx = x0 + (u + .5) * CELL - ax, cz = z0 + (v + .5) * CELL - az, t = Math.min(Math.max((cx * ex + cz * ez) / (l * l), 0), 1);
          if ((cx - ex * t) ** 2 + (cz - ez * t) ** 2 < r * r) (lists[v * cw + u] ??= []).push(n);
        }
    }
    st.len = s; st.last = n; st.first = n - st.at.length;
  });
  const cells = new Uint32Array(cw * ch);
  let q = 0; for (const l of lists) q += l?.length ?? 0;
  const list = new Uint32Array(Math.ceil(q / 1024) * 1024); q = 0;
  // A point knows MAXG streets at most, widest first. Where more meet, the ring of a roundabout must not be the one left out.
  const owner = k => k < total ? S[k * 8 + 7] : -1, rank = k => k >= total ? 0 : streets[owner(k)].round ? 1 : 2;
  lists.forEach((l, i) => { if (!l) return; if (l.length >= MAXG && new Set(l.map(owner)).size >= MAXG && l.some(k => rank(k) === 1)) l.sort((a, b) => rank(a) - rank(b));
    cells[i] = q * 256 + Math.min(l.length, 255); for (const v of l) list[q++] = v; });
  const data = { streets, S, cells, list, cw, ch, x0, z0 }; halves(openRoads(data), S);
  return data;
}

export function openRoads(data) {
  const { streets, S, cells, list, cw, ch, x0, z0 } = data;

  // --- the same field as in the shader. Results land in `f`, nothing is allocated.
  const f = { n: 0, box: 1e3, dc: 1e3, dp: 1e3, near: -1, own: -1, d: new Float64Array(MAXG), ux: new Float64Array(MAXG), uz: new Float64Array(MAXG), s: new Float64Array(MAXG), t: new Float64Array(MAXG), id: new Int32Array(MAXG) };
  function probe(x, z) {
    f.n = 0; f.dc = f.dp = f.box = 1e3; f.near = f.own = -1;
    const u = Math.floor((x - x0) / CELL), v = Math.floor((z - z0) / CELL);
    if (u < 0 || v < 0 || u >= cw || v >= ch) return f;
    const c = cells[v * cw + u], from = Math.floor(c / 256), to = from + c % 256;
    let g = -1;
    for (let i = from; i < to; i++) {
      const o = list[i] * 8, ex = S[o + 2] - S[o], ez = S[o + 3] - S[o + 1], l = Math.sqrt(ex * ex + ez * ez), ux = ex / l, uz = ez / l;
      const qx = x - S[o], qz = z - S[o + 1], al = qx * ux + qz * uz, t = qz * ux - qx * uz, hw = S[o + 4] / 2, fl = S[o + 5], id = S[o + 7];
      if (fl === BOX * 64) { f.box = Math.min(f.box, Math.max(Math.abs(t) - hw, Math.max(-al, al - l) - STRIPE)); continue; }
      const over = al < 0 ? -al : al - l; let d, lat = t;
      if (over <= 0) d = Math.abs(t) - hw;
      else if (fl & (al < 0 ? 8 : 16)) { const a = Math.abs(t) - hw, b = over - Math.min(hw, CAP); d = Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)); }
      else { const r = Math.hypot(over, t); d = r - hw; lat = t < 0 ? -r : r; }
      if (g < 0 || f.id[g] !== id) { if (g === MAXG - 1) break; g++; } else if (d >= f.d[g]) continue;
      f.id[g] = id; f.d[g] = d; f.ux[g] = ux; f.uz[g] = uz; f.t[g] = lat; f.s[g] = S[o + 6] + Math.min(Math.max(al, 0), l);
    }
    f.n = g + 1;
    for (let i = 0; i <= g; i++) {
      const st = streets[f.id[i]]; if (st.kind > 1) break;
      const d = f.d[i], pw = realOf(st.real)?.verge ? 3.2 : paveWidth(st.w);
      if (pw) f.dp = Math.min(f.dp, d - pw);
      if (f.near < 0) { f.near = i; f.dc = d; } else {
        const c = Math.abs(f.ux[i] * f.uz[f.near] - f.uz[i] * f.ux[f.near]), k = Math.min(Math.max((c - .25) / .45, 0), 1);
        const r = Math.min(cornerR(st.w), cornerR(streets[f.id[f.near]].w)) * k * k * (3 - 2 * k), old = f.dc;
        f.dc = r > .01 ? Math.max(r, Math.min(old, d)) - Math.hypot(Math.max(r - old, 0), Math.max(r - d, 0)) : Math.min(old, d);
        if (d < old) f.near = i;
      }
      if (f.own < 0 && d < 0) f.own = i;
    }
    if (f.dc > 0 && f.near >= 0 && realOf(streets[f.id[f.near]].real)?.med === 5) for (let i = 0, n = f.near; i <= g; i++)      // halves with only a fence between them are one surface
      if (i !== n && realOf(streets[f.id[i]].real)?.med === 5 && f.ux[i] * f.ux[n] + f.uz[i] * f.uz[n] < -.7 && f.d[i] + f.d[n] < 3.5 && f.t[i] < 0 && f.t[n] < 0) f.dc = -.05;
    f.dc = Math.min(f.dc, f.box);
    if (f.own < 0) f.own = f.near;
    return f;
  }
  const point = (st, s) => {                             // place on a street: [x, z, ux, uz]
    let i = 0; while (i < st.at.length - 1 && st.at[i + 1] <= s) i++;
    const o = (st.first + i) * 8, ex = S[o + 2] - S[o], ez = S[o + 3] - S[o + 1], l = Math.hypot(ex, ez), k = (s - st.at[i]) / l;
    return [S[o] + ex * k, S[o + 1] + ez * k, ex / l, ez / l];
  };
  const oneWay = (st, s) => { let i = 0; while (i < st.at.length - 1 && st.at[i + 1] <= s) i++; return st.w === 11 || !!st.half[i]; };

  return {
    streets, probe, probeState: f, point, oneWay, cw, ch, x0, z0,
    S, cells, list,
  };
}

function halves({ streets, probe, probeState: f, point }, S) {
  // Two one-way halves of a big road: no centre line, and traffic only along the drawn direction. Decided piece by piece.
  streets.forEach((st, id) => {
    st.half = new Uint8Array(st.at.length);
    if (st.round || realOf(st.real)) {
      if (st.round || realOf(st.real).half) for (let i = 0; i < st.at.length; i++) {
        st.half[i] = 1;
        S[(st.first + i) * 8 + 5] += 32 + (st.round ? ROUND : 0);
      }
      return;
    }
    if (st.w < 7 || st.kind || st.w >= 20) return;
    const hits = [];
    for (let s = 2; s < st.len; s += 6) {
      const [x, z, ux, uz] = point(st, s); let hit = 0;
      for (const side of [-1, 1]) for (let d = st.w / 2 + 1; d < 26 && !hit; d += 3) {
        const a = x - uz * d * side, b = z + ux * d * side; probe(a, b);
        for (let i = 0; i < f.n; i++) if (f.id[i] !== id && f.d[i] < 0 && streets[f.id[i]].w >= 7 && !streets[f.id[i]].kind && f.ux[i] * ux + f.uz[i] * uz < -.8) hit = 1;
      }
      hits.push(hit);
    }
    for (let i = 0; i < st.at.length; i++) {
      const mid = (st.at[i] + (st.at[i + 1] ?? st.len)) / 2, k = Math.round((mid - 2) / 6); let two = 0, all = 0;
      for (let j = Math.max(k - 8, 0); j <= Math.min(k + 8, hits.length - 1); j++, all++) two += hits[j];
      if (two > all * .45) { st.half[i] = 1; S[(st.first + i) * 8 + 5] += 32; }
    }
  });
}

// Real roads are level from side to side: shape the terrain under them on the hills, along a smoothed profile.
export function levelRoads(city, h, land, roads) {
  const { x0, z0, nx, nz, step } = city.grid, sum = new Float32Array(h.length), wt = new Float32Array(h.length), top = new Float32Array(h.length), under = new Uint8Array(h.length);
  for (const st of roads.streets) {
    if (st.kind > 1 && st.kind !== 3) continue;
    const n = Math.max(Math.round(st.len / 5), 1), P = [], y = [];
    let high = 0;
    for (let i = 0; i <= n; i++) { const q = roads.point(st, st.len * i / n); P.push(q); y.push(land(q[0], q[1])); high = Math.max(high, y[i]); }
    // Hạ Long and Trần Phú run along steep slopes even below 7 m.
    const coast = realOf(st.real)?.coast;
    // A low street is left alone, except where the terrain tilts it from side to side or breaks it: there it is levelled like the others.
    const rough = P.map(([x, z, ux, uz]) => {
      if (coast || st.w < 7) return 0;
      const e = st.w / 2, l = land(x + uz * e, z - ux * e), r = land(x - uz * e, z + ux * e), c = land(x, z), a = land(x - ux * 6, z - uz * 6), b = land(x + ux * 6, z + uz * 6);
      return Math.min(l, r, c, a, b) < .8 ? 0 : Math.min(Math.max(Math.abs(l - r) / st.w / .04 - .75, Math.abs(a + b - 2 * c) / .3 - .75, 0), 1);
    }), even = i => { let m = 0; for (let k = -4; k <= 4; k++) m = Math.max(m, (rough[i + k] ?? 0) * Math.min((5 - Math.abs(k)) / 3, 1)); return m; };
    if (!coast && high < 7.5 && !rough.some(Boolean)) continue;
    for (let i = 0; i <= n; i++) {
      // On the climb to the cape the terrain waves by 5 m every 200 m: only a long smoothing takes that out.
      const span = coast ? realOf(st.real).on[0] === 'Hạ Long' && P[i][0] > -480 && P[i][0] < 196 && P[i][1] > 900 ? 30 : 12 : 6;
      let a = 0, b = 0;
      for (let k = -span; k <= span; k++) { const j = Math.min(Math.max(i + k, 0), n), g = Math.exp(-4 * k * k / (span * span)); a += y[j] * g; b += g; }
      const v = a / b, need = coast ? 1 : even(i); if (!coast && v < 7 && !need) continue;
      const [x, z, ux, uz] = P[i];
      // Every grid point that carries a piece of the carriageway or its pavement takes the full height, or the edge sinks.
      if (need > .99) for (let e = -st.w / 2 - 3; e <= st.w / 2 + 3; e += 2) for (const o of [0, 2.5]) {
        const u = (x - uz * e + ux * o - x0) / step, w = (z + ux * e + uz * o - z0) / step, a0 = Math.floor(u), b0 = Math.floor(w); if (a0 < 0 || b0 < 0 || a0 >= nx - 1 || b0 >= nz - 1) continue;
        const k = b0 * nx + a0; under[k + 1] = under[k + nx] = 1; under[u - a0 + w - b0 < 1 ? k : k + nx + 1] = 1;
      }
      const R = st.w / 2 + 17;
      for (let v0 = Math.max(Math.ceil((z - R - z0) / step), 1); v0 <= Math.min(Math.floor((z + R - z0) / step), nz - 2); v0++) for (let u = Math.max(Math.ceil((x - R - x0) / step), 1); u <= Math.min(Math.floor((x + R - x0) / step), nx - 2); u++) {
        const d = Math.hypot(x0 + u * step - x, z0 + v0 * step - z), k = v0 * nx + u; if (d > R) continue;
        // Let the main road set the grade where steep side lanes join it.
        const g = Math.exp(-d * d / 60) * (st.w + 1) * (coast ? 60 : 1); sum[k] += v * g; wt[k] += g;
        // Fade out at the waterline to preserve the beach.
        const strength = coast ? Math.max(0, (h[k] - .15) / .6) : Math.max((v - 7) / 2, need);
        top[k] = Math.max(top[k], Math.min((R - d) / 8, 1) * Math.min(strength, 1));
      }
    }
  }
  for (let k = 0; k < h.length; k++) if (wt[k]) h[k] += (sum[k] / wt[k] - h[k]) * (under[k] ? 1 : top[k]);
}

// Flat things on the surface: covers, drains, patches, arrows, tree pits, fallen leaves. [x, z, angle, half length, half width, layer]
export const STAMP = { manhole: 0, cover: 1, drain: 2, oil: 3, patch: 4, trench: 5, ahead: 6, left: 7, right: 8, pit: 9, seal: 10, leaves: 11, roundPit: 12, gore: 13, hatch: 14, crossing: 15, stop: 16, rumble: 17 };
export const SGRID = 64, SMAX = 2048, SLIST = 4096;             // per tile: cells each way, room for stamps and for cell entries
// `tile` { x, z, size }: only what touches it. `ids`: streets that come near it. trees: flat [x, z, kind] in and just round it.
export function makeStamps(roads, tile, ids, trees, small) {
  const out = [], { probe, point, oneWay } = roads, far = (x, z, m) => x < tile.x - m || z < tile.z - m || x > tile.x + tile.size + m || z > tile.z + tile.size + m;
  const put = (x, z, a, l, w, kind) => { if (!far(x, z, Math.hypot(l, w))) out.push([x, z, a, l, w, STAMP[kind]]); };
  // Measured approach headings. Paint in the same terrain layer as lane arrows.
  // Xóm Vườn (2293373337676252), Nguyễn An Ninh (1511614649541417),
  // 30 Tháng 4 (1239888287546708), Lê Hồng Phong (572076122465289).
  put(-328.4, -907.7, 2.08, 6.1, 1.32, 'gore');
  put(1170.1, -2875.3, -2.47, 6.3, .89, 'hatch');
  put(78, -3529, 2.61, 7, .85, 'hatch');
  put(1499, -978.7, .69, 1.65, 6.5, 'crossing');
  // 580651151082390 across the service lane, 3791155031133777 on the through lanes only.
  put(4995.43, -5118.49, 2.5, .48, 2.26, 'rumble');
  put(4546.3, -4774.0, 2.501, .48, 3.33, 'rumble');
  // Lê Lai, 750385477317514. Arrows from left to right on Thống Nhất.
  put(-428.9, -1078, -.365, .18, 5, 'stop');
  for (const [i, turn] of ['left','ahead','right'].entries())
    put(-435 + (i-1)*1.24, -1075.6 + (i-1)*3.24, -.365, 2, .94, turn);
  ids.forEach(id => {
    const st = roads.streets[id];
    if (st.kind > 1) return;
    const hw = st.w / 2, at = (s, t) => { const [x, z, ux, uz] = point(st, s); return [x - uz * t, z + ux * t, Math.atan2(uz, ux)]; };
    const free = (x, z, pad) => { const f = probe(x, z); for (let i = 0; i < f.n; i++) if (f.id[i] !== id && f.d[i] < pad && roads.streets[f.id[i]].kind < 2) return false; return f.dc < 0; };
    const near = s => { const [x, z] = point(st, s); return !far(x, z, 40); }, each = (gap, from, fn) => { for (let k = 0, s = gap * hash(id, from); s < st.len; k++, s += gap * (.6 + .8 * hash(id + k, from))) if (near(s)) fn(s, hash(id * 3 + k, from + .3), hash(id * 7 + k, from + .7), k); };
    if (st.kind === 1) {
      each(30, 1, (s, a) => { const n = a > .45 ? 3 : 1; for (let k = 0; k < n; k++) { const [x, z, r] = at(s, n > 1 ? (k - 1) * .92 : (a - .2) * 1.2); if (free(x, z, .6)) put(x, z, r, .42, .45, 'cover'); } });   // often a row of slabs across the lane
      each(38, 2, (s, a, b) => { const [x, z, r] = at(s, (a - .5) * hw); if (free(x, z, 1)) put(x, z, r + (b - .5) * .2, .6 + a, .5 + b * .4, 'patch'); });
      return;
    }
    each(34, 1, (s, a, b) => { const [x, z, r] = at(s, (a > .5 ? 1 : -1) * hw * (.25 + b * .35)); if (free(x, z, .8)) put(x, z, r, b > .35 ? .52 : .55, b > .35 ? .52 : .55, b > .35 ? 'manhole' : 'cover'); });
    each(24, 2, s => { for (const e of realOf(st.real)?.med === 5 ? [1] : [-1, 1]) { const [x, z, r] = at(s, e * (hw - .24)); const f = probe(x, z); if (Math.abs(f.dc + .24) < .03 && f.n) put(x, z, r, .45, .22, 'drain'); } });
    each(15, 3, (s, a, b) => { if (a > (st.real ? .07 : .55)) return; const [x, z, r] = at(s, (b - .5) * (st.w - 3)); if (free(x, z, 2)) put(x, z, r + (a - .3) * .06, .7 + a * 3, .5 + b * .9, 'patch'); });
    each(70, 4, (s, a) => { if (st.real && a > .3) return; const [x, z, r] = at(s, 0); if (free(x, z, 1.5)) put(x, z, r + Math.PI / 2 + (a - .5) * .15, hw - .3, .32 + a * .2, 'trench'); });
    each(13, 5, (s, a, b) => { if (a > (st.real ? .25 : .6)) return; const [x, z] = at(s, (b - .5) * (st.w - 2)); if (free(x, z, 1)) put(x, z, a * 9, .35 + b * .6, .3 + a * .6, 'oil'); });
    each(30, 6, (s, a, b) => { if (a > (st.real ? .15 : .5)) return; const [x, z, r] = at(s, (b - .5) * (st.w - 3)); if (free(x, z, 2)) put(x, z, r + (a - .25), 1.8 + b, 1.2 + a, 'seal'); });
    if (st.round || st.w < 10) return;                               // arrows ahead of junctions with other real streets
    let was = false;
    const row = (s, dir) => {
      if (s < 0 || s > st.len) return;
      const q = realOf(st.real), one = oneWay(st, s), lanes = q ? q.half ? q.lane : q.lane ? 2 : 1 : one ? st.w === 13 ? 4 : 3 : st.w >= 20 ? 3 : st.w >= 13 ? 2 : 1;
      if (one && dir < 0) return;
      for (let l = 0; l < lanes; l++) {
        const lw = one ? st.w / lanes : hw / lanes, t = one ? -hw + lw * (l + .5) : dir * lw * (l + .5), [x, z, r] = at(s, t);
        if (Math.hypot(x+435,z+1075.6)>9 && free(x, z, 3)) put(x, z, dir > 0 ? r : r + Math.PI, 2, .8, l === lanes - 1 ? 'right' : l === 0 && lanes > 1 ? 'left' : 'ahead');
      }
    };
    for (let s = 0; s < st.len; s += 2) {
      if (!near(s)) { s += 20; was = false; continue; }
      const [x, z, ux, uz] = point(st, s), f = probe(x, z); let hit = false;
      for (let i = 0; i < f.n; i++) if (f.id[i] !== id && roads.streets[f.id[i]].w >= 6 && f.d[i] < 5 && Math.abs(f.ux[i] * uz - f.uz[i] * ux) > .6) hit = true;
      if (hit && !was) row(s - 10, 1);
      if (!hit && was) row(s + 10, -1);
      was = hit;
    }
  });
  for (let i = 0; i < trees.length; i += 3) {            // street trees stand in pits, and drop leaves
    const x = trees[i], z = trees[i + 1], f = probe(x, z), q = x * 3.1 + z;
    if (f.near < 0) continue;
    const r = Math.atan2(f.uz[f.near], f.ux[f.near]);
    const pit = trees[i + 2] >= 100 ? (trees[i + 2] - 100) >> 4 : 0;
    if (pit !== 2 && f.dc > .75 && f.dp < -.5) put(x, z, r, .62, .62, pit ? 'roundPit' : 'pit');
    if ((trees[i + 2] === 0 || trees[i + 2] >= 100 && hash(q, 3) < .5) && f.dc < 6 && !small) for (let k = 0; k < 2; k++) put(x + (hash(q, k) - .5) * 5, z + (hash(q, k + 5) - .5) * 5, hash(q, k + 9) * 6.3, 1.7, 1.7, 'leaves');
  }
  if (out.length > SMAX) out.length = SMAX;
  const C = tile.size / SGRID, lists = new Array(SGRID * SGRID), D = new Float32Array(Math.ceil(out.length * 2 / 1024) * 4096), cells = new Uint32Array(SGRID * SGRID), list = [];
  out.forEach(([x, z, a, l, w, k], i) => {
    D.set([x, z, Math.cos(a), Math.sin(a), l, w, k, hash(x, z)], i * 8);
    const c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)), rx = l * c + w * s, rz = l * s + w * c;
    for (let u = Math.max(Math.floor((x - rx - tile.x) / C), 0); u <= Math.min(Math.floor((x + rx - tile.x) / C), SGRID - 1); u++) for (let v = Math.max(Math.floor((z - rz - tile.z) / C), 0); v <= Math.min(Math.floor((z + rz - tile.z) / C), SGRID - 1); v++) (lists[v * SGRID + u] ??= []).push(i);
  });
  lists.forEach((l, i) => { if (!l || list.length + l.length > SLIST) return; cells[i] = list.length * 256 + Math.min(l.length, 255); list.push(...l); });
  const L = new Uint16Array(Math.ceil(list.length / 1024) * 1024); L.set(list);
  return { D, cells, list: L };                          // indices count from the start of the tile's own rows
}
