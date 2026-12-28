import { openStrip } from './ba-thang-hai.js';
import { blossoms, drawIslands } from './islands.js';
import { realOf } from './streets-real.js';
import { hash } from './roads.js';

// What grows (or stands) on the strips between the halves of the big streets: clipped hedges, shrubs with round bushes, a low steel fence.
// Worked out in the worker from the same field as the kerbs, so nothing reaches over them; a few triangles per metre, one mesh per tile.
const STEP = 3, KIND = { 1: [.6, [.12, .23, .035]], 2: [.42, [.04, .095, .024]], 3: [.52, [.17, .27, .045]], 7: [.5, [.2, .29, .04]] };      // height, colour (linear)
export function medians(roads, height, tile, ids, trees) {
  const pos = [], nor = [], uv = [], col = [], rings = [], { streets, probe, point } = roads;
  const inside = (x, z) => x >= tile.x && z >= tile.z && x < tile.x + tile.size && z < tile.z + tile.size;
  const put = (x, y, z, n, u, v, c, k) => { pos.push(x, y, z); nor.push(n[0], n[1], n[2]); uv.push(u, v); col.push(c[0] * k, c[1] * k, c[2] * k); };
  const quad = (a, b, c, d) => { for (const v of [a, b, c, a, c, d]) put(...v); };
  // the strip beside station s: null, or its middle and half its width
  function strip(id, s, side) {
    const st = streets[id], hw = st.w / 2, [x, z, ux, uz] = point(st, s), nx = -uz * side, nz = ux * side;
    for (let g = .5; g < 15; g += .5) {
      const f = probe(x + nx * (hw + g), z + nz * (hw + g)); let p = -1;
      for (let i = 0; i < f.n; i++) if (f.id[i] !== id && f.d[i] < 0 && streets[f.id[i]].kind < 2) { if (Math.abs(f.ux[i] * ux + f.uz[i] * uz) < .85 || !realOf(streets[f.id[i]].real)?.half) return null; p = i; }
      if (p < 0) continue;
      const other = f.id[p]; if (other < id) return null; const gap = g + f.d[p], mid = hw + gap / 2, a = realOf(st.real), b = realOf(streets[other].real), row = b.half === 2 ? b : a;
      if (gap < .35) return null; const cx = x + nx * mid, cz = z + nz * mid, m = probe(cx, cz); if (m.box < .7 || row.globes && openStrip(cx, cz)) return null;
      for (let i = 0; i < m.n; i++) if (m.id[i] !== id && m.id[i] !== other && streets[m.id[i]].kind < 2 && m.d[i] < (streets[m.id[i]].w >= 5 && Math.abs(m.ux[i] * ux + m.uz[i] * uz) < .8 ? 4 : .6)) return null;
      return { x: cx, z: cz, nx, nz, ux, uz, h: gap / 2, med: row.med, poles: row.poles, low: row.low, y: height(cx, cz), s };
    }
    return null;
  }
  const near = (x, z, r) => { for (let i = 0; i < trees.length; i += 3) if (Math.abs(trees[i] - x) < r && Math.abs(trees[i + 1] - z) < r) return true; return false; };
  function hedge(a, b, off, half, [H, c], loose = false) {              // side, top, side between two stations; `off` from the middle of the strip
    const P = (q, e, up) => { const k = q.x * 1.7 + q.z * 2.3 + e, w = half * (1 + (loose ? .31 : .07) * (hash(k, 1) - .5)) * (up ? (loose ? .78 : .94) : 1), o = off + e * w; return [q.x + q.nx * o, q.y + (up ? H * (1 + (loose ? .42 : .12) * (hash(k, 2) - .5)) : -.02), q.z + q.nz * o]; };
    const shade = q => .82 + .36 * hash(q.x, q.z), u0 = a.s * .9, u1 = b.s * .9, A = shade(a), B = shade(b);
    for (const e of [-1, 1]) { const n = [a.nx * e * .9, .43, a.nz * e * .9], w = [[...P(a, e, 0), n, u0, 0, c, A * .4], [...P(b, e, 0), n, u1, 0, c, B * .4], [...P(b, e, 1), n, u1, H * .9, c, B * .9], [...P(a, e, 1), n, u0, H * .9, c, A * .9]]; quad(...w); }
    const n = [0, 1, 0], v = half * 1.8; quad([...P(a, -1, 1), n, u0, 0, c, A], [...P(b, -1, 1), n, u1, 0, c, B], [...P(b, 1, 1), n, u1, v, c, B], [...P(a, 1, 1), n, u0, v, c, A]);
  }
  // Nguyễn An Ninh, ảnh 538644112559790: tán thấp, lá non sáng, mép lượn.
  // The side rows on 3 Tháng 2 sit just above the red and white kerb.
  const clipped = [.29, [.115,.205,.022]];
  const lime = [.44, [.32,.45,.045]];
  function bush(x, y, z, r, tall, c) {                   // a clipped ball or cone
    const at = (i, j) => { const a = i / 7 * 6.283, b = [-.5, .25, .9, 1.57][j], q = Math.cos(b), n = [Math.cos(a) * q, Math.sin(b), Math.sin(a) * q], w = tall > 1.2 ? [1, .8, .36, 0][j] / Math.max(q, .01) : 1; return [x + n[0] * r * w, y + r * tall * (n[1] + .3), z + n[2] * r * w, n, i * .6 * r, j * .5 * r, c, [.45, .8, 1, 1.05][j]]; };
    for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) quad(at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j));
  }
  function fence(a, b) {                                 // white posts with yellow caps, panels of bars; uv.y above 10 tells the shader to cut the bars out
    // red arches give way to plain bars, then return with cream caps.
    const red = a.x >= 2150 && a.x < 3190 || a.x >= 3820 && a.x < 5000;
    const w = red ? [.63, .60, .46] : [.49, .51, .49], cap = a.x >= 3820 && a.x < 5000 ? w : [.78, .46, .018];
    const n = [a.nx, .3, a.nz], L = Math.hypot(b.x - a.x, b.z - a.z), m = Math.max(1, Math.round(L / 2.8)), U = red ? -m : L;
    quad([a.x, a.y + .1, a.z, n, 0, 11, w, 1], [b.x, b.y + .1, b.z, n, U, 11, w, 1], [b.x, b.y + .92, b.z, n, U, 12, w, 1], [a.x, a.y + .92, a.z, n, 0, 12, w, 1]);
    for (let k = 0; k < m; k++) { const t = k / m, x = a.x + (b.x - a.x) * t, z = a.z + (b.z - a.z) * t, y = a.y + (b.y - a.y) * t, r = .075;
      const top = (p, q) => [x + (a.ux*p + a.nx*q)*r, y + 1.1, z + (a.uz*p + a.nz*q)*r, [0,1,0], 0, 20, cap, 1];
      quad(top(-1,-1), top(1,-1), top(1,1), top(-1,1));
      for (const [lo, hi, c] of [[0, .95, w], [.95, 1.1, cap]]) for (const [p, q] of [[a.ux, a.uz], [-a.ux, -a.uz], [a.nx, a.nz], [-a.nx, -a.nz]]) { const e = [x + (p - q) * r, z + (q + p) * r], f = [x + (p + q) * r, z + (q - p) * r]; quad([e[0], y + lo, e[1], [p, 0, q], 0, 20, c, .8], [f[0], y + lo, f[1], [p, 0, q], 0, 20, c, .8], [f[0], y + hi, f[1], [p, 0, q], 0, 20, c, 1], [e[0], y + hi, e[1], [p, 0, q], 0, 20, c, 1]); } }
  }
  function poles(a, b) {
    const up = [0, 1, 0], yellow = [.72, .42, .03], red = [.55, .02, .02], pale = [.75, .75, .72], P = (q, o) => [q.x + q.nx * o, q.y + .025, q.z + q.nz * o, up, 0, 20, yellow, .9];
    for (const o of [-.21, .21]) quad(P(a, o - .07), P(a, o + .07), P(b, o + .07), P(b, o - .07)); for (const o of [-.21, .21]) quad(P(a, o + .07), P(a, o - .07), P(b, o - .07), P(b, o + .07));
    if (Math.floor(a.s / STEP) % 2) return;
    for (const [lo, hi, r, c] of [[0, .05, .13, red], [.05, .5, .05, red], [.5, .58, .05, pale], [.58, .66, .05, red], [.66, .74, .05, pale], [.74, .82, .05, red]]) for (const [p, q] of [[a.ux, a.uz], [-a.ux, -a.uz], [a.nx, a.nz], [-a.nx, -a.nz]]) { const e = [a.x + (p - q) * r, a.z + (q + p) * r], f = [a.x + (p + q) * r, a.z + (q - p) * r], V = (v, y) => [v[0], a.y + y, v[1], [p, 0, q], 0, 20, c, 1]; quad(V(e, lo), V(f, lo), V(f, hi), V(e, hi)); }
  }
  for (const id of ids) {
    const st = streets[id], row = realOf(st.real); if (!row?.half || st.kind) continue;
    for (const side of [-1, 1]) {
      let last = null, rest = 0;
      for (let s = 1.5; s < st.len; s += STEP) {
        const [px, pz] = point(st, s); if (px < tile.x - 30 || pz < tile.z - 30 || px > tile.x + tile.size + 30 || pz > tile.z + tile.size + 30) { last = null; continue; }
        const q = strip(id, s, side), a = last; last = q; if (!a || !q || a.med !== q.med || !inside(a.x, a.z) || Math.abs(a.h - q.h) > 1.2) continue;
        const h = Math.min(a.h, q.h); if (a.poles) { if (h < 1.8) poles(a, q); continue; } if (a.med === 5) { if (h < 1.8) { fence(a, q); ring(a, q, 0, .1); } continue; }
        if (a.med === 6) { if (h < .9) continue; const w = Math.min(.34, h * .25), e = h - .3 - w; for (const off of [-e, e]) hedge(a, q, off, w, KIND[1]); hedge(a, q, 0, e - w + .04, KIND[7]); ring(a, q, 0, h - .3); continue; }
        const kind = a.low ? [a.low, KIND[a.med][1]] : KIND[a.med]; if (!kind || h < (row.lowShrubs ? .42 : .62)) continue;
        const wide = h > 2.3, w = wide ? .55 : h - (row.lowShrubs ? .27 : .44);
        for (const off of wide ? [-(h - 1), h - 1] : [0]) {
          if (row.lowShrubs) hedge(a, q, off, w, row.avenue ? clipped : lime, true);
          else hedge(a, q, off, w, kind);
          ring(a, q, off, w);
        }
        if (a.low) {                                       // white and yellow lilies stand just above the leaves
          for (let i = 0; i < 4; i++) { const k = hash(a.x + i, a.z), t = (i + k) / 4, o = (hash(a.z, a.x + i) - .5) * 1.5 * w, r = .05 + .05 * k, x = a.x + (q.x - a.x) * t + a.nx * o, z = a.z + (q.z - a.z) * t + a.nz * o, y = a.y + a.low + .02 + .12 * k, c = k > .72 ? [.85, .55, .03] : k < .14 ? [.7, .05, .05] : [.86, .86, .8];
            const pt = (m, n) => [x + a.ux * m * r, y + (n + 1) * r, z + a.uz * m * r, [a.nx * .3, .9, a.nz * .3], m, -3 + n, c, 1]; quad(pt(-1, 0), pt(0, 1), pt(1, 0), pt(0, -1)); }
          continue;
        }
        rest -= STEP; if (a.med === 3 || rest > 0 || h < .9) continue; const k = hash(a.x, a.z), r = Math.min(.48 + .3 * k, h - .25); rest = a.med === 2 ? 6 + 6 * k : 9 + 9 * k;
        if (!near(a.x, a.z, 1.6)) bush(a.x, a.y + (wide ? .1 : kind[0] * .8), a.z, r, k > .62 ? 1.7 : 1, [.05, .115, .025]);
      }
    }
  }
  function ring(a, b, off, w) { const p = (q, e) => [q.x + q.nx * (off + e * w), q.z + q.nz * (off + e * w)]; rings.push([...p(a, -1), ...p(b, -1), ...p(b, 1), ...p(a, 1)]); }
  blossoms(trees, inside, height, quad, hash);
  drawIslands({ inside, height, quad, bush, rings });
  return pos.length ? { pos: new Float32Array(pos), nor: Int8Array.from(nor, v => Math.max(Math.min(v * 127, 127), -127)), uv: new Float32Array(uv), col: new Float32Array(col), rings } : null;
}
