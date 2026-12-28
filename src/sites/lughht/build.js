// Guessed: rears. Sale posters are left out.
import { white } from '../front.js';
import { street } from '../streetfront.js';
import { drawLogo } from '../logo.js';

export const logos = ['tgdd-full-c'];
export default kit => {
  const { root, box, panel, quad, text, at, roof, pane, pack } = street(kit), amber = '#dd9a22', red = '#c8143c';
  const grid = g => { g.strokeStyle = '#3b3f45'; g.lineWidth = 1.5; for (let x = 0; x < 640; x += 46) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 400); g.stroke(); } for (let y = 0; y < 300; y += 46) { g.beginPath(); g.moveTo(0, y); g.lineTo(640, y); g.stroke(); } };
  const main = kit.paint(560, 200, g => { g.fillStyle = '#26282c'; g.fillRect(-3, -3, 566, 206); grid(g); if (drawLogo(kit, g, 'tgdd-full-c', [36, 40, 488, 120])) return; g.fillStyle = '#f2b72c'; g.beginPath(); g.arc(94, 100, 56, 0, 7); g.fill(); g.fillStyle = '#26282c'; for (const [x, y] of [[94, 76], [78, 90], [110, 90], [94, 100], [70, 118], [118, 118], [84, 130], [104, 130]]) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); } g.fillStyle = '#f2b72c'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = 'italic bold 62px "Helvetica Neue", Arial, sans-serif'; g.fillText('thegioididong', 166, 104, 370); });
  const wing = kit.paint(260, 200, g => { g.fillStyle = '#26282c'; g.fillRect(-3, -3, 266, 206); grid(g); g.fillStyle = '#f2b72c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'italic bold 52px "Helvetica Neue", Arial, sans-serif'; g.fillText('BÁN', 130, 66, 220); g.fillText('TRẢ GÓP', 130, 134, 226); });
  box(-9.4, .2, -.4, 8.3, -14.4, -4, '#d8d5cc'); box(-9.4, 0, 4.2, 8.3, -4, -1, amber); panel(-9, -.5, 4.7, 7.9, -.97, white, { cell: main, glow: .7 });
  const face = (l, r, y0, y1, d, col, o) => { const f = (a, b) => { const [p, q] = [[-.4, -1.1], [2.5, 1]], m = v => [p[0] + (q[0] - p[0]) * v, p[1] + (q[1] - p[1]) * v], A = m(a), B = m(b); return [A, B]; }, [A, B] = f(l, r); quad([A[0] - d, y0, A[1] + d], [B[0] - d, y0, B[1] + d], [B[0] - d, y1, B[1] + d], [A[0] - d, y1, A[1] + d], col, o); };
  face(0, 1, 0, 8.3, 0, amber); face(.1, .92, 4.7, 7.9, .04, white, { cell: wing, glow: .7 }); face(.12, .9, 1.2, 3.8, .04, '#e9e2cf', { glow: .4 });
  box(-9.4, .1, 3.75, 4.2, -4, -.95, '#e8c21f'); panel(-9.2, -4.8, 3.5, 4.15, -.92, '#f0d21f', { glow: .6 }); panel(-4.7, -.4, 3.5, 4.15, -.92, '#dfe3e6', { glow: .6 }); for (const x of [-9.4, -4.7, -.4]) box(x, x + .4, -.4, 3.8, -4, -1, amber); panel(-9, -.3, .05, 3.7, -1.6, '#39424a', { glow: .55 });
  const wares = kit.paint(256, 128, g => { g.fillStyle = '#46505a'; g.fillRect(-3, -3, 262, 134); for (let i = 0; i < 48; i++) { g.fillStyle = ['#8d969b', '#a48a52', '#6d8290', '#97605a', '#39424a'][(i * 7) % 5]; g.fillRect((i % 12) * 21 + 4, 30 + (i / 12 | 0) * 25, 14, 15); } g.fillStyle = '#f3f4f2'; for (let i = 0; i < 5; i++) g.fillRect(14 + i * 50, 8, 34, 5); });
  for (const [a, b] of [[-8.9, -6.7], [-6.6, -4.8]]) panel(a, b, .15, 3.4, -1.5, white, { cell: wares, glow: .6 }); panel(-3.9, -.8, .1, 3.3, -1.5, white, { cell: wares, glow: .6 });
  // LUG
  box(.3, 11.6, 4.2, 7, -14.5, -.2, '#b9bcbd'); box(.3, 11.6, -.4, 4.2, -14.5, -5, '#d8d9d8'); box(2.6, 11.6, 5, 7, -.6, .3, red); panel(2.6, 11.6, 4.95, 5.15, .32, '#1c1c1e'); text('LUG.vn', 7.6, 5.35, .34, 4.6, 1.35, white, { on: '#c4102f', glow: .8 });
  const brands = kit.paint(420, 32, g => { g.fillStyle = '#e9ebea'; g.fillRect(-3, -3, 426, 38); for (let i = 0; i < 12; i++) { g.fillStyle = '#c3c7c8'; g.fillRect(i * 35, 0, 1.5, 32); g.fillStyle = i % 5 === 4 ? '#3f9a5a' : '#50565a'; g.fillRect(i * 35 + 9, 12, 18, 6 + i % 3 * 2); } }); box(2.6, 11.6, 4.2, 4.95, -.6, .15, '#dfe1e0'); panel(2.6, 11.6, 4.2, 4.95, .17, white, { cell: brands, glow: .5 });
  box(2.5, 3.5, 4.3, 9.8, .3, .75, red); panel(3.52, 3.6, 4.3, 9.8, .5, '#8f0f2a'); const L = kit.paint(48, 256, g => { g.fillStyle = red; g.fillRect(-3, -3, 54, 262); g.fillStyle = white; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 40px "Helvetica Neue", Arial, sans-serif'; ['L', 'U', 'G'].forEach((t, i) => g.fillText(t, 24, 70 + i * 52)); }); panel(2.5, 3.5, 4.3, 9.8, .77, white, { cell: L, glow: .7 });
  panel(.3, 11.5, .02, 4.2, -4.9, '#c9ccca', { glow: .7 }); for (const x of [2.7, 5.7, 8.7, 11.2]) box(x, x + .3, -.4, 4.2, -.7, -.1, red); for (const [a, b] of [[3, 5.7], [6, 8.7], [9, 11.2]]) panel(a, b, .12, 4.15, -.45, white, { cell: wares, glow: .7 }); box(2.7, 11.5, -.4, .14, -5, .1, '#b9b8b2');
  panel(6.1, 8.6, 1.9, 2.25, -.42, red, { glow: .6 }); panel(9.3, 10.9, .7, 3, -.42, red, { glow: .6 }); text('LUG', 10.1, 1.9, -.4, 1.1, .5, white, { on: '#c4102f', glow: .6 });
  // brick gate next door
  const brick = kit.paint(64, 96, g => { g.fillStyle = '#a8785c'; g.fillRect(-3, -3, 70, 102); for (let j = 0; j < 12; j++) for (let i = 0; i < 4; i++) { g.fillStyle = ['#8f4f38', '#a35f42', '#7d4532'][(i + j * 2) % 3]; g.fillRect(i * 18 - (j % 2) * 8, j * 8, 16, 6.6); } });
  for (const x of [12.4, 15.7]) { box(x, x + .6, -.4, 2.9, -.9, -.3, '#935840'); panel(x, x + .6, 0, 2.9, -.28, white, { cell: brick, su: .6, sv: .9 }); } box(12.2, 16.5, 2.9, 3.1, -1.2, 0, '#6b4030'); roof(12, 16.7, -1.5, .3, 3.1, .75, '#8f4d38', { inset: 0, under: '#6b4030' }); const gate = kit.paint(96, 96, g => { g.fillStyle = '#55623f'; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#4a6fa5'; for (let x = 4; x < 96; x += 9) g.fillRect(x, 0, 3, 96); g.fillRect(-2, 2, 100, 5); g.fillRect(-2, 60, 100, 36); }); panel(14.2, 15.7, .05, 2.2, -.5, white, { cell: gate }); box(16.6, 17, -.4, 1.6, -.8, -.6, '#a9b4ba');
  return pack();
};
