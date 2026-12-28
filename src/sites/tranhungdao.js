// Shared by the landmarks along Trần Hưng Đạo. s: metres along the street from its north end; d: metres from its middle line, sea side +, inland side -.
// Local frame of a site: x runs south along the street, +z towards the sea side, so an inland front looks at +z and a sea-side front at -z.
const base = s => s < 418 ? [160, -888.9, -1468.7, 160.8] : s < 516 ? [440, -796.7, -1204.3, 160.25] : [520, -769.6, -1129.1, 160.6];
export function frame(s0) {
  const [b0, X, Z, deg] = base(s0), b = deg * Math.PI / 180, u = Math.sin(b), v = -Math.cos(b), w = (s, d) => [X + (s - b0) * u - d * v, Z + (s - b0) * v + d * u];
  return { w, at: w(s0, 0), turn: Math.PI / 2 - b, ring: p => p.flatMap(([s, d]) => w(s, d)), box: (a, c, d, e) => [w(a, d), w(c, d), w(c, e), w(a, e)].flat() };
}
export const F = '"Helvetica Neue", Arial, sans-serif';
export function side(kit, T, s0) {
  const { root } = T, go = (s, z, ry, f) => { const x = s - s0; return T.at(x, T.land(x, z), z, ry, f); };
  const E = (s, d, f) => go(s, -d, 0, f), W = (s, d, f) => go(s, d, Math.PI, f), S = (s, d, f) => go(s, d, Math.PI / 2, f), N = (s, d, f) => go(s, d, -Math.PI / 2, f);
  // rows: [text, x, y, size, colour, longest, align, font]
  const board = (w, h, bg, rows = [], more) => kit.paint(w, h, g => { g.fillStyle = bg; g.fillRect(-4, -4, w + 8, h + 8); more?.(g); g.textBaseline = 'middle'; for (const [t, x, y, z, c = '#fff', m = w * .94, al = 'center', f = 'bold', face = F] of rows) { g.fillStyle = c; g.textAlign = al; g.font = `${f} ${z}px ${face}`; g.fillText(t, x, y, m); } });
  const put = (l, r, b, t, z, cell, glow = .8) => T.panel(l, r, b, t, z, '#ffffff', { cell, glow });
  const grid = (l, r, b, t, z, cell, su, sv, glow = .15) => T.panel(l, r, b, t, z, '#ffffff', { cell, su, sv, glow });
  const shut = kit.paint(32, 64, g => { g.fillStyle = '#a7aba9'; g.fillRect(-3, -3, 38, 70); g.fillStyle = '#7f8483'; for (let y = 0; y < 64; y += 6) g.fillRect(-3, y, 38, 1.6); });
  const wall = (s1, s2, d, h, col, t = .2) => T.at(0, T.land((s1 + s2) / 2 - s0, d), 0, 0, () => { T.box(s1 - s0, s2 - s0, -.6, h, d - t / 2, d + t / 2, col); T.stop(s1 - s0, d - t, s2 - s0, d - t, s2 - s0, d + t, s1 - s0, d + t); });
  const block = (p, y0, y1, col) => T.plan(p.map(([s, d]) => [s - s0, d]), y0, y1, col), local = p => p.map(([s, d]) => [s - s0, d]);
  // the planted strip between kerb and pavement: a clipped edge on both long sides, grass between; runs: [s1, s2], d < 0 inland
  const turf = kit.paint(64, 64, g => { g.fillStyle = '#465c33'; g.fillRect(-3, -3, 70, 70); for (let i = 0; i < 90; i++) { g.fillStyle = ['#51693a', '#3d522d', '#5a7340'][i % 3]; g.fillRect(i * 37 % 62, i * 23 % 61, 2, 4); } });
  const lawn = (runs, sg) => { for (const [a, b] of runs) for (let n = Math.ceil((b - a) / 9), i = 0; i < n; i++) { const s1 = a + (b - a) * i / n - s0, s2 = a + (b - a) * (i + 1) / n - s0, y = T.land((s1 + s2) / 2, sg * 6);
    const [p, q] = sg > 0 ? [4.85, 7.1] : [-7.1, -4.85]; T.at(0, y, 0, 0, () => { T.quad([s1, .24, q], [s2, .24, q], [s2, .24, p], [s1, .24, p], '#ffffff', { cell: turf, su: 1.6, sv: 1.6 }); for (const z of [p, q]) T.box(s1, s2, 0, .42, z - .17, z + .17, '#33491f'); }); } };
  const lamp = (x, y, z, r = 6, warm = true) => { const [a, b] = T.world([x, z]); kit.lamp(a, T.land(x, z) + y, b, r, warm); };
  return { root, lamp, lawn, E, W, S, N, board, put, grid, shut, wall, block, local };
}
