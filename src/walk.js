// The height one walks or rides on: terrain, raised pavements with their ramps, the paving of the Bãi Sau seafront, and decks over water.
// Pure numbers, so that workers and the page give the same answer.
import { KERB } from './roads.js';

export const RAMP = { d: .42, h: .13 };
const ringHas = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z !== p[j][1] > z && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };

// Paving level inside the park and the square of Bãi Sau, or null.
export function makePaving(front) {
  const [ox, oz, turn] = front.square, ca = Math.cos(turn), sa = Math.sin(turn);
  const areas = [...front.ribbons.map(r => [...r.map(v => [v[0], v[1]]), ...r.map(v => [v[0] + v[2] * v[4], v[1] + v[3] * v[4]]).reverse()]),
    [[-109, -50], [109, -50], [109, 31], [25, 32], [8, 47], [-8, 47], [-25, 32], [-109, 31]].map(([a, b]) => [ox + a * ca + b * sa, oz - a * sa + b * ca])];
  const C = 16, cells = new Set(), key = (i, j) => i * 100003 + j;        // rough cells first: most of the city is far from here
  const mark = (x, z) => { const u = Math.floor(x / C), v = Math.floor(z / C); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) cells.add(key(u + a, v + b)); };
  for (const r of front.ribbons) for (const [x, z, ax, az, w] of r) for (let d = 0; d < w + C; d += C) mark(x + ax * Math.min(d, w), z + az * Math.min(d, w));
  for (let i = -109; i <= 109; i += 8) for (let j = -50; j <= 48; j += 8) mark(ox + i * ca + j * sa, oz - i * sa + j * ca);
  return (x, z) => cells.has(key(Math.floor(x / C), Math.floor(z / C))) && areas.some(p => ringHas(p, x, z)) ? front.top : null;
}

// Distance to a flat line [x, z, ...]
export function toLine(r, x, z) {
  let best = 1e9;
  for (let i = 2; i < r.length; i += 2) { const ax = r[i - 2], az = r[i - 1], ex = r[i] - ax, ez = r[i + 1] - az, t = Math.min(Math.max(((x - ax) * ex + (z - az) * ez) / (ex * ex + ez * ez || 1), 0), 1); best = Math.min(best, Math.hypot(x - ax - ex * t, z - az - ez * t)); }
  return best;
}

// Roads over water that the map calls a bridge or a pier (`spans`) get a deck; dikes, and roads of which only the edge is wet, a low bank.
// Other roads that cross water stay as they are, under it: nobody knows how one gets across.
// Found along every street; returns [{ street, w, kind, low, pts: flat x, z, ux, uz, y every 2 m }].
// `tidal`: paths over the sea bed that people only walk at low tide (the rocks out to Hòn Bà). They get no deck.
export function findDecks(roads, land, { tidal, spans, dikes }) {
  const out = [], GAP = 2, DRY = .15;
  roads.streets.forEach((st, id) => {
    const n = Math.floor(st.len / GAP), P = [], mid = [], y = []; let any = false;
    for (let i = 0; i <= n; i++) { const p = roads.point(st, i * GAP), half = st.w / 2; P.push(p); mid.push(land(p[0], p[1])); y.push(Math.min(mid[i], land(p[0] - p[3] * half, p[1] + p[2] * half), land(p[0] + p[3] * half, p[1] - p[2] * half))); any ||= y[i] < DRY; }
    if (!any || tidal.some(r => P.filter(p => toLine(r, p[0], p[1]) < 3).length > P.length / 2)) return;
    const add = (a, b, low, top) => { if (b <= a) return; const pts = []; for (let k = a; k <= b; k++) pts.push(...P[k], top(k, (k - a) / (b - a))); out.push({ street: id, w: st.w, kind: st.kind, low, pts: Float32Array.from(pts) }); };
    for (let i = 0; i <= n; i++) {
      if (y[i] >= DRY) continue;
      let b = i, wet = 0; for (let k = i, dry = 0; k <= n && dry < 8; k++) if (y[k] < DRY) { b = k; dry = 0; if (mid[k] < 0) wet++; } else dry++;       // short dry stretches belong to it
      let a = i; const on = L => { let c = 0, m = 0; for (let k = i; k <= b; k++) if (mid[k] < 0) { m++; if (L.some(r => toLine(r, P[k][0], P[k][1]) < 2)) c++; } return c > m / 2; }, over = wet > 2, bridge = over && on(spans); if (over && !bridge && !on(dikes)) { i = b; continue; }
      const more = bridge ? 7 : 3; a = Math.max(a - more, 0); b = Math.min(b + more, n);
      if (bridge) {
        const base = st.w >= 5 ? 1.7 : 1.4, L = (b - a) * GAP, rise = st.w >= 5 ? Math.min(L * .025, 2.6) : Math.min(L * .012, .6), ya = a ? Math.max(mid[a], .5) : base, yb = b < n ? Math.max(mid[b], .5) : base;
        add(a, b, false, (k, t) => { const e = Math.min(1, a ? (k - a) / 7 : 1, b < n ? (b - k) / 7 : 1), q = e * e * (3 - 2 * e); return Math.max((ya + (yb - ya) * t) * (1 - q) + base * q + rise * Math.sin(Math.PI * t) ** 2, mid[k]); });
      } else add(a, b, true, k => { const e = Math.min(1, (k - a) / 3, (b - k) / 3); return mid[k] + (Math.max(mid[k], .55) - mid[k]) * e; });
      i = b;
    }
  });
  return out;
}

export function makeWalk({ roads, land, front, decks }) {
  const { probe } = roads, paving = makePaving(front), ramps = new Map(), rkey = (x, z) => Math.floor(x / 4) * 100003 + Math.floor(z / 4);
  const onFront = (x, z) => { const p = paving(x, z); return p !== null && p > land(x, z) + .01; };
  const over = new Map();                                 // deck samples by 8 m cell
  decks.forEach((d, n) => { for (let i = 0; i < d.pts.length; i += 5) { const r = d.w / 2 + 1; for (let a = Math.floor((d.pts[i] - r) / 8); a <= Math.floor((d.pts[i] + r) / 8); a++) for (let b = Math.floor((d.pts[i + 1] - r) / 8); b <= Math.floor((d.pts[i + 1] + r) / 8); b++) { const k = a * 100003 + b; over.has(k) ? over.get(k).push(n, i) : over.set(k, [n, i]); } } });
  // Height of a deck here, or -1e9
  function deck(x, z) {
    const l = over.get(Math.floor(x / 8) * 100003 + Math.floor(z / 8)); let best = -1e9; if (!l) return best;
    for (let q = 0; q < l.length; q += 2) { const { pts: p, w } = decks[l[q]], i = l[q + 1], dx = x - p[i], dz = z - p[i + 1], al = dx * p[i + 2] + dz * p[i + 3]; if (Math.abs(al) > 1.05 || Math.abs(dz * p[i + 2] - dx * p[i + 3]) > w / 2 + .35) continue;
      const j = al < 0 ? Math.max(i - 5, 0) : Math.min(i + 5, p.length - 5); best = Math.max(best, p[i + 4] + (p[j + 4] - p[i + 4]) * Math.min(Math.abs(al) / 2, 1)); }
    return best;
  }
  function height(x, z) {
    const top = paving(x, z), y = land(x, z); if (top !== null && top > y + .01) return top;
    const d = deck(x, z); if (d > y) return d;
    const f = probe(x, z);
    if (f.dc >= 0) return f.dp < 0 ? y + KERB : y;
    if (f.dc > -RAMP.d && f.dp < 0) for (const r of ramps.get(rkey(x, z)) ?? []) {
      const dx = x - r.x, dz = z - r.z, d = dx * r.nx + dz * r.nz;
      if (Math.abs(dx * r.ux + dz * r.uz) < r.w && d >= 0 && d < RAMP.d) return y + RAMP.h * (1 - d / RAMP.d);
    }
    return y;
  }
  const each = (list, f) => { for (const r of list) { const seen = new Set(); for (const q of [-r.w, 0, r.w]) { const c = rkey(r.x + r.ux * q, r.z + r.uz * q); if (!seen.has(c)) { seen.add(c); f(c, r); } } } };
  return { height, onFront, deck, paving,
    addRamps(list) { each(list, (c, r) => ramps.has(c) ? ramps.get(c).push(r) : ramps.set(c, [r])); },
    dropRamps(list) { each(list, (c, r) => { const l = ramps.get(c)?.filter(q => q !== r); l?.length ? ramps.set(c, l) : ramps.delete(c); }); } };
}
