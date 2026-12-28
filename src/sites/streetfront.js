import { front, white } from './front.js';

// Parts shared by the landmarks along Trương Công Định: painted window grids, railings and tiled roofs as single pictures, so that a whole front costs a few hundred triangles.
export function street(kit) {
  const T = front(kit), { box, panel, quad, at, stop } = T, turn = kit.site.turn ?? 0, [X, Z] = kit.site.at;
  const local = ([x, z]) => { const c = Math.cos(turn), s = Math.sin(turn), a = x - X, b = z - Z; return [c * a - s * b, s * a + c * b]; };
  // f(l, r) with +z towards the viewer; p, q: world ends from left to right
  const on = (p, q, f, y = 0) => { const [a, b] = local(p), [c, d] = local(q), L = Math.hypot(c - a, d - b) / 2; return at((a + c) / 2, y, (b + d) / 2, Math.atan2(b - d, c - a), () => f(-L, L)); };
  // one window per picture: wall colour, frame, glass; band: colour of the strip under the window
  const window = (wall, { glass = '#5f8290', frame = white, w = .56, h = .52, band, rail, bars = 1 } = {}) => kit.paint(96, 96, g => {
    g.fillStyle = wall; g.fillRect(-3, -3, 102, 102); if (band) { g.fillStyle = band; g.fillRect(-3, 84, 102, 15); }
    const a = 48 - 48 * w, W = 96 * w, H = 96 * h, b = 20; g.fillStyle = frame; g.fillRect(a - 3, b - 3, W + 6, H + 6); g.fillStyle = glass; g.fillRect(a, b, W, H);
    g.fillStyle = '#ffffff30'; g.beginPath(); g.moveTo(a, b + H); g.lineTo(a + W * .6, b); g.lineTo(a + W * .85, b); g.lineTo(a + W * .25, b + H); g.fill();
    g.fillStyle = frame; for (let i = 1; i <= bars; i++) g.fillRect(a + W * i / (bars + 1) - 1.2, b, 2.4, H); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(a, b, W, 3);
    if (rail) { g.fillStyle = rail; g.fillRect(4, 56, 88, 3); g.fillRect(4, 82, 88, 3); for (let x = 5; x < 92; x += 5) g.fillRect(x, 56, 1.6, 28); }
  });
  const slats = (col, line, step = 12) => kit.paint(128, 96, g => { g.fillStyle = col; g.fillRect(-3, -3, 134, 102); g.fillStyle = line; for (let y = 0; y < 96; y += step) g.fillRect(-3, y, 134, 2); });
  const bars = (col, step = 9, top = true) => kit.paint(128, 96, g => { g.fillStyle = col; for (let x = step / 2; x < 128; x += step) g.fillRect(x - 1.3, 0, 2.6, 96); g.fillRect(-2, 6, 132, 4); if (top) g.fillRect(-2, 82, 132, 4); });
  const tile = kit.paint(96, 96, g => { g.fillStyle = '#ffffff'; g.fillRect(-3, -3, 102, 102); for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { g.fillStyle = ['#00000018', '#00000008', '#0000'][(i * 5 + j * 3) % 3]; g.fillRect(i * 16, j * 16, 16, 16); g.fillStyle = '#00000055'; g.fillRect(i * 16, j * 16 + 13, 16, 3); g.fillRect(i * 16, j * 16, 1.6, 16); } });
  // hipped (inset > 0) or gabled roof over l..r, b..f
  const roof = (l, r, b, f, y, rise, col, { inset = (f - b) / 2, under = white } = {}) => {
    const m = (b + f) / 2, o = { cell: tile, su: 2.4, sv: 2.4 }, a = l + inset, c = r - inset;
    quad([l, y, f], [r, y, f], [c, y + rise, m], [a, y + rise, m], col, o); quad([r, y, b], [l, y, b], [a, y + rise, m], [c, y + rise, m], col, o);
    quad([r, y, f], [r, y, b], [c, y + rise, m], [c, y + rise, m], inset ? col : under, inset ? o : {}); quad([l, y, b], [l, y, f], [a, y + rise, m], [a, y + rise, m], inset ? col : under, inset ? o : {});
    box(l, r, y - .16, y + .02, b, f, under);
  };
  // low wall, posts and a see-through railing along l..r at z
  const fence = (l, r, z, { base = .6, h = 1.9, post = 3.2, w = .32, col = white, cap = col, wall = col, cell, solid, ph = h + .15 } = {}) => {
    box(l, r, -.5, base, z - .12, z + .12, wall); const n = Math.max(1, Math.round((r - l) / post)), d = (r - l) / n;
    for (let i = 0; i <= n; i++) { const x = l + i * d; box(x - w / 2, x + w / 2, -.5, ph, z - w / 2, z + w / 2, col); box(x - w * .7, x + w * .7, ph, ph + .1, z - w * .7, z + w * .7, cap); }
    if (cell) panel(l, r, base, h, z, white, { cell, kind: solid ? 'matt' : 'cut', su: d, sv: h - base }); stop(l, z - .15, r, z - .15, r, z + .15, l, z + .15);
  };
  const flag = (x, y, z, h = 5, star = true) => { T.cyl(x, y, y + h, z, .04, .03, 5, '#c9cccc'); panel(x, x + 1.1, y + h - .85, y + h - .1, z, '#d3202a'); if (star) panel(x + .42, x + .68, y + h - .6, y + h - .34, z + .012, '#f4d13a', { fine: true }); };
  // y: lower edge of the letters, as for the boards
  // on: the colour behind the letters; such a board shares the draw call of the walls
  const board = (t, x, y, z, w, h, col, { on, font = 'bold', face = '"Helvetica Neue", Arial, sans-serif', glow = 0 }) => { const l = [t].flat(), H = Math.min(96, 64 * l.length), W = Math.max(16, Math.min(420, Math.round(H * w / h))); panel(x - w / 2, x + w / 2, y, y + h, z, white, { glow, cell: kit.paint(W, H, g => { g.fillStyle = on; g.fillRect(-3, -3, W + 6, H + 6); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; const e = H / l.length; l.forEach((s, i) => { let q = e * .84; g.font = `${font} ${q}px ${face}`; q *= Math.min(1, W * .94 / Math.max(1, g.measureText(s).width)); g.font = `${font} ${q}px ${face}`; g.fillText(s, W / 2, e * (i + .53)); }); }) }); };
  const text = (t, x, y, z, w, h, col, o) => o?.on ? board(t, x, y, z, w, h, col, o) : T.text(t, x, y + h / 2, z, w, h, col, o);
  return { ...T, text, local, on, window, bars, slats, tile, roof, fence, flag };
}
