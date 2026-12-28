import { block } from './caotang.js';
// Shared by the hotels along Phan Chu Trinh. Middle line of the street from Nguyễn Trường Tộ to Võ Thị Sáu, world metres: it tells which wall of a footprint is the front.
const LINE = [-482, -314.5, -429.3, -253.1, -400.8, -224.3, -378.8, -189.1, -339.3, -91.5, -312.5, -57.6, -234, 26, -175.7, 90.3, -145.4, 147.1, -133.7, 197.2, -129.5, 322.9, -126.6, 404.1, -119.4, 449.8, -106, 503.8, -78.6, 589.7, -57.3, 630.7, -38.6, 650.8, -8.2, 666.7, 35.1, 684.1, 53.6, 694.4, 140.2, 726.6, 205.6, 751.8];
export function hotels(kit) {
  const B = block(kit), { T, local, walls } = B, [X, Z] = kit.site.at, { hypot } = Math;
  const foot = (x, z) => { let m = 1e9, q = null; for (let i = 0; i + 3 < LINE.length; i += 2) { const [a, b, c, d] = LINE.slice(i, i + 4), l = hypot(c - a, d - b), t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / l / l)), u = a + (c - a) * t, v = b + (d - b) * t, e = hypot(x - u, z - v); if (e < m) { m = e; q = [u - x, v - z, (c - a) / l, (d - b) / l]; } } return { m, q }; };
  const pick = (p, score) => { let A = 0; p.forEach(([a, b], i) => { const [c, d] = p[(i + 1) % p.length]; A += a * d - c * b; }); const s = A > 0 ? 1 : -1;
    return walls(p).map((e, i) => { const [a, b] = e.a, [c, d] = e.b, n = [s * (d - b) / e.w, s * (a - c) / e.w], f = foot(X + (a + c) / 2, Z + (b + d) / 2); return { e, v: score(n, f, e.w) }; }).sort((a, b) => b.v - a.v)[0].e; };
  const front = (p, f) => pick(p, (n, { m, q }, w) => w < 2.4 ? -9 : (n[0] * q[0] + n[1] * q[1]) / hypot(q[0], q[1]) * 2 - m / 20).on(f), east = (p, f) => pick(p, (n, { q }, w) => (n[0] * q[2] + n[1] * q[3]) * 2 + w / 20).on(f);
  // a board standing out from the wall at x, seen from both ways along the street
  const blade = (x, y0, y1, out, cell, col, glow = .85, z = .3) => { T.box(x - .13, x + .13, y0 - .08, y1 + .08, z - .06, z + out + .06, col); T.at(x + .15, 0, 0, Math.PI / 2, () => T.panel(-z - out, -z, y0, y1, 0, '#ffffff', { cell, glow })); T.at(x - .15, 0, 0, -Math.PI / 2, () => T.panel(z, z + out, y0, y1, 0, '#ffffff', { cell, glow })); };
  // rows: [text, x, y, size, colour, font]; every picture is w x h dots
  const board = (w, h, bg, rows = [], more) => kit.paint(w, h, g => { g.fillStyle = bg; g.fillRect(-4, -4, w + 8, h + 8); more?.(g); g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [t, x, y, z, c = '#fff', f = 'bold'] of rows) { g.fillStyle = c; g.font = `${f} ${z}px "Helvetica Neue", Arial, sans-serif`; g.fillText(t, x, y, w * .95); } });
  const upright = (t, bg, fg, { w = 48, step = 44, font = 'bold', more, top = 0, tail = 0 } = {}) => { const l = [...t]; return board(w, l.length * step + top + tail, bg, l.map((c, i) => [c, w / 2, top + (i + .54) * step, step * .92, fg, font]), more); };
  const put = (l, r, b, t, z, cell, glow = .8) => T.panel(l, r, b, t, z, '#ffffff', { cell, glow });
  // a storey of French windows behind a balcony: one picture per bay
  const bay = (wall, rail, dark = '#4d565c', frame = '#eceae4') => B.pic(72, 64, wall, [frame, 12, 8, 48, 50], [dark, 15, 11, 42, 47], ['#7f909a', 17, 13, 17, 24], [frame, 35, 11, 2, 47], [rail, 2, 38, 68, 3], ...Array.from({ length: 12 }, (_, i) => [rail, 3 + i * 6, 40, 1.8, 22]), [rail, 2, 60, 68, 4]);
  const pane = (wall, w = 26, h = 34, c = '#566a76') => B.pic(64, 64, wall, ...B.glass(32 - w / 2, 14, w, h, c));
  const lit = B.pic(96, 64, '#d9b67c', ['#c9965a', 0, 40, 96, 24], ['#e9cf9d', 6, 6, 24, 30], ['#e9cf9d', 36, 6, 24, 30], ['#e9cf9d', 66, 6, 24, 30], ['#5a4634', 0, 0, 96, 3], ['#5a4634', 31, 0, 3, 64], ['#5a4634', 62, 0, 3, 64]);
  // box of a house: every wall windowed, floors from y0 up; the ground floor stays plain for the shop
  const house = (ring, h, col, cell, su, sv, { y0 = 4, skip, least = 3, cap = col, rise = .9 } = {}) => { const p = local(ring); T.plan(p, -1, h, col); for (const [i, e] of walls(p).entries()) if (e.w > least && !skip?.includes(i)) e.on(w => T.panel(-w / 2, w / 2, y0, y0 + sv * Math.floor((h - y0) / sv), .05, '#ffffff', { cell, su, sv, glow: .18 })); if (rise) T.plan(B.out(p, .18), h, h + rise, cap); return p; };
  let base = 0; const lamp = (x, y, z, r = 5, warm = true) => { const [a, b] = T.world([x, z]); kit.lamp(a, base + y, b, r * .7, warm); };
  const stand = (ring, f) => { const p = local(ring); base = T.land(p.reduce((s, q) => s + q[0] / p.length, 0), p.reduce((s, q) => s + q[1] / p.length, 0)); T.at(0, base, 0, 0, () => f(p)); base = 0; };
  return { ...B, T, stand, front, east, blade, board, upright, put, bay, pane, lit, house, lamp };
}
