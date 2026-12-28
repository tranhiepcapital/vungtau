// The boards are seen in 2024 only; trees hide them in the photos of 22/6/2025. Second source that the bank is still here: data/raw/places.json, SeABank at 270 Lê Lợi, seen 7/12/2026.
// Seen: rounded glass front, maroon ground floor, white band with the logo repeated, maroon poster band (its advertisement of 2022 is left out), red and white bands, set back top floor under a flat rim, sign on the roof.
// Guessed: heights (scaled to the mapped 14.5 m), what trees hide on Lê Lợi, the back.
import { white } from '../front.js';
import { street } from '../streetfront.js';
import { drawLogo, logoCell } from '../logo.js';
import { CURVE } from './plan.js';
export const logos = ['seabank-full-c', 'seabank-full-w'];

export default kit => {
  const T = street(kit), { box, panel, beam, plan, stop, pack, at, V } = T, red = '#9c2338', maroon = '#40191c', silver = '#a9adae', { hypot } = Math;
  // the front cut into equal steps, with the way out at each point
  const len = [0]; for (let i = 1; i < CURVE.length; i++) len.push(len[i - 1] + hypot(CURVE[i][0] - CURVE[i - 1][0], CURVE[i][1] - CURVE[i - 1][1]));
  const N = 24, L = len.at(-1), P = Array.from({ length: N + 1 }, (_, k) => { const s = L * k / N, i = Math.min(len.findLastIndex(v => v <= s), CURVE.length - 2), t = (s - len[i]) / (len[i + 1] - len[i]); return [0, 1].map(q => CURVE[i][q] + (CURVE[i + 1][q] - CURVE[i][q]) * t); });
  const out = P.map((_, i) => { const a = P[Math.max(i - 1, 0)], b = P[Math.min(i + 1, N)], l = hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }), off = (i, d) => [P[i][0] + out[i][0] * d, P[i][1] + out[i][1] * d];
  // upright strip a..b of the front, d outside it; the picture covers k steps
  const band = (y0, y1, d, col, { a = 0, b = N, k = 1, d1 = d, ...o } = {}) => { const Q = [], U = []; for (let i = a; i < b; i++) { const [p, q] = [off(i, d), off(i + 1, d)], [r, s] = [off(i, d1), off(i + 1, d1)], u = ((i - a) % k) / k, v = u + 1 / k; Q.push(V(p[0], y0, p[1]), V(q[0], y0, q[1]), V(s[0], y1, s[1]), V(p[0], y0, p[1]), V(s[0], y1, s[1]), V(r[0], y1, r[1])); U.push(u, 0, v, 0, v, 1, u, 0, v, 1, u, 1); } T.tris(Q, col, o, U); };
  const outline = (d, a = 0) => [...P.slice(a).map((_, i) => off(i + a, d)), [6.5 + Math.max(d, 0), P[a][1]]], flat = (y0, y1, d, col, a) => plan(outline(d, a), y0, y1, col);
  const facing = (i, d, f) => { const a = off(i, d), b = off(i + 1, d); at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), f); };

  flat(-.6, 3.5, -.35, maroon); flat(3.5, 13.3, -.06, silver); flat(13.3, 14.2, -1.6, '#46655f'); flat(14.2, 14.65, .45, '#e9ebea'); box(-6.6, 6.6, -.6, 13.3, -24.1, -23.9, silver);
  // ground floor: windows in white frames, red pillars and awning at the door, cash machine beside it
  const win = kit.paint(140, 200, g => { g.fillStyle = maroon; g.fillRect(-3, -3, 146, 206); g.fillStyle = '#e8e8e4'; g.fillRect(12, 52, 116, 96); g.fillStyle = '#7f979b'; g.fillRect(18, 58, 104, 84); g.fillStyle = '#c4ced0'; for (let x = 22; x < 120; x += 8) g.fillRect(x, 58, 4, 84); g.fillStyle = '#c6a98a'; g.fillRect(-3, 184, 146, 20); });
  band(0, 3.5, -.3, white, { cell: win, glow: .2 }); band(-.5, .2, -.22, '#b79b7e');
  facing(18, -.3, () => {
    box(-1.75, 1.75, -.5, .3, 0, 1.5, '#5e2427'); box(-2.05, 2.05, -.5, .12, 0, 1.9, '#5e2427'); panel(-1.3, 1.3, .3, 2.75, .06, '#aeb2b1'); for (let y = .5; y < 2.7; y += .3) panel(-1.3, 1.3, y, y + .05, .07, '#7f8484', { fine: true });
    for (const s of [-1.55, 1.55]) box(s - .28, s + .28, .3, 3.3, 0, .75, '#a82a30'); T.quad([-1.7, 2.75, 1.5], [1.7, 2.75, 1.5], [1.7, 3.35, .3], [-1.7, 3.35, .3], '#eceeec'); panel(-1.7, 1.7, 2.45, 2.78, 1.5, white, { cell: logoCell(kit, 'seabank-full-c', 'SeABank', { w: 420, h: 48, bg: '#eceeec', fg: '#33353b' }) });
    box(-3.05, -1.95, .1, 2.6, 0, .45, '#8e262c'); panel(-2.95, -2.05, .5, 1.1, .46, white); panel(-2.95, -2.05, 1.15, 2, .46, '#24272b'); panel(-3.05, -1.95, 2.6, 3, .48, white, { glow: .6, cell: logoCell(kit, 'seabank-full-c', 'SeABank', { w: 220, h: 80, bg: '#ecebe6', fg: '#33353b' }) });
  });
  // white band with the logo, four steps to each, over a thin red one
  band(3.32, 3.56, .3, red); band(3.56, 4.6, .3, white, { k: 4, glow: .8, d1: .22, cell: kit.paint(760, 142, g => { g.fillStyle = '#eef0ef'; g.fillRect(-4, -4, 768, 150); if (!drawLogo(kit, g, 'seabank-full-c', [90, 14, 580, 114])) { g.fillStyle = '#33353b'; g.font = 'bold 90px Georgia, serif'; g.fillText('SeABank', 170, 104); } }) });
  band(3.32, 3.32, 0, red, { d1: .3 }); band(4.6, 4.6, .22, white, { d1: 0 });
  // poster band: only its colour is kept, and the logo at its eastern end
  band(4.6, 6.6, .06, '#3d1d20', { a: 9, b: 21 }); band(4.6, 6.6, .06, white, { a: 21, k: 3, glow: .3, cell: kit.paint(400, 180, g => { g.fillStyle = '#452026'; g.fillRect(-4, -4, 408, 188); drawLogo(kit, g, 'seabank-full-w', [100, 50, 200, 60]); }) });
  // glass, one pane to a step
  const glass = kit.paint(128, 220, g => { const v = g.createLinearGradient(0, 0, 128, 220); v.addColorStop(0, '#a9c9c0'); v.addColorStop(.35, '#5f8f86'); v.addColorStop(.62, '#3f6a62'); v.addColorStop(1, '#7faea3'); g.fillStyle = v; g.fillRect(-3, -3, 134, 226); g.fillStyle = '#1f554c66'; g.fillRect(30, 60, 26, 170); g.fillRect(80, 40, 14, 190); g.fillStyle = '#d5efe555'; g.fillRect(58, -3, 16, 230); g.fillStyle = '#2b443f'; for (const y of [0, 70, 146]) g.fillRect(-3, y, 134, 3); g.fillRect(0, -3, 3, 226); });
  const louvre = kit.paint(96, 128, g => { g.fillStyle = '#55786f'; g.fillRect(-3, -3, 102, 134); g.fillStyle = '#c9cdcd'; for (let x = 0; x < 96; x += 16) g.fillRect(x, -3, 6, 134); });
  for (const y of [6.6, 9.15]) band(y, y + 2.55, .04, white, { a: 9, cell: glass, kind: 'gloss', glow: .25 }); for (const y of [4.6, 7.1, 9.6]) band(y, y + 2.5, .04, white, { b: 9, cell: louvre, glow: .2 });
  band(11.7, 12.25, .2, red); band(12.25, 13.3, .2, '#e6e8e8'); band(11.7, 11.7, 0, red, { d1: .2 }); band(13.3, 13.3, .2, '#e6e8e8', { d1: -1.6 });
  band(13.3, 14.2, -1.55, white, { cell: glass, glow: .25 }); for (let i = 2; i < N; i += 3) { const [x, z] = off(i, -.05); box(x - .14, x + .14, 13.3, 14.2, z - .14, z + .14, '#e9ebea'); }
  // east side: grey metal sheets, cooling machines at its foot
  box(6.45, 6.75, -.5, 13.6, -24, -.6, '#a4a8aa'); for (let y = 1.5; y < 13.5; y += 2) box(6.75, 6.77, y, y + .05, -24, -.6, '#7f8587', { fine: true }); for (const y of [2.1, 3.1, 4.1]) box(6.75, 7.1, y, y + .75, -2.4, -1.5, '#d5d7d4');
  // sign on the roof
  if (kit.logos?.get('seabank-full-c')) panel(-3.2, 5.6, 15.5, 17.35, -1.6, white, { kind: 'cut', glow: .7, cell: kit.paint(760, 160, g => { g.clearRect(-2, -2, 764, 164); drawLogo(kit, g, 'seabank-full-c', [2, 2, 756, 156]); }) });
  else T.text('SeABank', 1.2, 15.7, -1.6, 8, 1.4, '#33353b');
  for (let x = -2.6; x < 5.6; x += 1.6) { beam([x, 14.6, -1.7], [x, 17, -1.7], .06, .06, '#8d9294'); beam([x, 14.6, -3.2], [x, 16.8, -1.7], .05, .05, '#8d9294', { fine: true }); } for (const y of [15.8, 16.8]) box(-3, 5.4, y, y + .06, -1.74, -1.68, '#8d9294');
  const ring = outline(-.3); stop(...ring.filter((_, i) => i % 3 === 0 || i === ring.length - 1).flat());
  return pack();
};
