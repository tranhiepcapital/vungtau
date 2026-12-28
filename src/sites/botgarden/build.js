// Guessed: rears; the orange and green sign on the roof belongs to a house behind and cannot be read: left out.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, box, panel, quad, text, slats, cyl, roof, stop, pack } = street(kit), Z = -3.4, rust = '#6a3a2b', taupe = '#b8a188', script = '"Brush Script MT", "Snell Roundhand", cursive';
  // pavilion
  const ribs = kit.paint(256, 64, g => { g.fillStyle = rust; g.fillRect(-3, -3, 262, 70); g.fillStyle = '#532c21'; for (let x = 0; x < 256; x += 9) g.fillRect(x, -3, 2, 70); });
  box(10, 29, -.4, .35, -10.4, Z, '#a08470'); quad([10, 3.55, Z + .8], [29, 3.55, Z + .8], [29, 4.05, Z + .2], [10, 4.05, Z + .2], '#5e3226'); quad([10, 4.05, Z + .2], [29, 4.05, Z + .2], [29, 4.95, Z - .3], [10, 4.95, Z - .3], white, { cell: ribs, su: 4 }); box(10, 29, 3.5, 3.65, -10.4, Z + .8, '#5a4236'); box(10, 29, 4.8, 4.95, -10.4, Z - .3, rust); panel(29, 29.02, 3.6, 4.9, Z, rust);
  for (const x of [10, 14.6, 19.2, 23.8, 28.6]) for (const z of [Z - .1, -10.2]) box(x, x + .28, .3, 3.6, z, z + .28, '#5b3a2c');
  panel(10.2, 28.8, .35, 1.5, -10.1, '#4d7a39'); panel(10.2, 28.8, 1.5, 3.4, -10.15, '#b9ccc8', { glow: .3 });
  for (let i = 0; i < (kit.small ? 6 : 12); i++) { const x = 11.4 + (i % 6) * 3, z = i < 6 ? -5 : -7.8; box(x - .4, x + .4, 1, 1.05, z - .4, z + .4, white); box(x - .04, x + .04, .35, 1, z - .04, z + .04, '#d8d9d8'); for (const s of [-1, 1]) { box(x + s * .75 - .2, x + s * .75 + .2, .75, .8, z - .2, z + .2, white); box(x + s * .93 - .03, x + s * .93 + .03, .35, 1.2, z - .2, z + .2, white); } }
  for (const x of [12.6, 17.2, 21.8, 26.4]) { box(x - .8, x + .8, .3, .75, Z - .3, Z + .1, '#8a5540'); box(x - .7, x + .7, .75, 1.35, Z - .35, Z + .1, '#4f8a38'); }
  text('BOT Garden', 17.9, 4.9, Z - .5, 7.4, 1.9, '#ffffff', { glow: .8, font: 'bold', face: script, kind: 'cut' }); for (const x of [15, 17, 19, 21]) box(x, x + .05, 4.9, 6.2, Z - .62, Z - .57, '#8d8f8e');
  // gate and kiosk between
  box(4.4, 9.9, -.4, 1.6, Z - .3, Z - .05, '#e9e8e3'); box(4.4, 9.9, -.4, 3.5, -9, -7, '#d8d4c8'); box(4.2, 10, 3.35, 3.55, -9, Z + .2, '#5a5f60'); panel(4.8, 7.2, 1, 2.7, -6.95, '#4a5658', { glow: .4 });
  // long low house
  box(-29.3, 4.4, -.4, 4.5, -12.2, Z - .35, taupe); box(-29.4, 4.5, 3.75, 4.55, Z - .4, Z, taupe); box(-29.45, 4.55, 4.5, 4.62, Z - .45, Z + .06, '#a08a72'); roof(-28.5, 3.6, -12, Z - .8, 4.5, .9, '#a4c4c0', { inset: 1.5 });
  const pane = kit.paint(256, 96, g => { g.fillStyle = '#3c3f3c'; g.fillRect(-3, -3, 262, 102); g.fillStyle = '#8d9a90'; for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { g.fillStyle = ['#59645f', '#707d74', '#8e9a8a', '#4b5552'][(i * 3 + j * 5) % 4]; g.fillRect(i * 32 + 3, j * 32 + 3, 27, 27); } g.fillStyle = '#d9cfb4'; for (let i = 0; i <= 8; i += 2) g.fillRect(i * 32 - 2, 0, 5, 96); g.fillRect(-2, 30, 260, 3); g.fillRect(-2, 92, 260, 6); });
  const snake = kit.paint(256, 48, g => { g.fillStyle = '#eceae3'; g.fillRect(-3, -3, 262, 54); for (let i = 0; i < 34; i++) { const x = i * 7.6 + (i % 3) * 2, h = 16 + (i * 7) % 20; g.fillStyle = i % 2 ? '#4f7a3a' : '#7d9a4a'; g.beginPath(); g.moveTo(x, 48); g.lineTo(x + 2 - (i % 5), 48 - h); g.lineTo(x + 5, 48); g.fill(); } });
  const n = 7, w = (0 + 29.3) / n; for (let i = 0; i < n; i++) { const l = -29.3 + i * w; box(l, l + .4, -.4, 3.8, Z - .35, Z + .05, taupe); if (i === 4) { panel(l + .4, l + w, .05, 3, Z - .3, '#3b4541', { glow: .5 }); box(l + 1.5, l + 1.6, .05, 3, Z - .3, Z - .2, '#d9cfb4'); box(l + 3, l + 3.1, .05, 3, Z - .3, Z - .2, '#d9cfb4'); } else { box(l + .4, l + w, -.4, 1.2, Z - .35, Z - .05, '#eceae3'); panel(l + .4, l + w, .1, .85, Z - .03, white, { cell: snake }); panel(l + .4, l + w, 1.2, 3.05, Z - .3, white, { cell: pane, glow: .45 }); } quad([l + .15, 2.95, Z + 1], [l + w - .1, 2.95, Z + 1], [l + w - .1, 3.75, Z], [l + .15, 3.75, Z], '#6e3c2d', { cell: slats('#ffffff', '#c9b9b0', 12), su: 2 }); }
  box(0, .4, -.4, 3.8, Z - .35, Z + .05, taupe); box(.4, 4.4, -.4, 1.3, Z - .35, Z - .05, '#eceae3'); panel(.4, 4.2, 1.3, 2, Z - .3, '#3b4541', { glow: .4 }); panel(.4, 4.2, 2, 3, Z - .2, '#e9e7de'); box(4, 4.4, -.4, 3.8, Z - .35, Z + .05, taupe);
  text('BOT Garden', -15.5, 4.6, Z - .25, 7.4, 1.8, '#5b5954', { font: 'bold', face: script, kind: 'cut', glow: .5 }); text('Coffee - Milk Tea - Ice Cream', -7.4, 4.75, Z - .25, 7.6, .75, '#77756f', { font: 'bold', face: script, kind: 'cut', glow: .5 });
  for (const x of [-12.6, -9.2]) { cyl(x, 0, .6, Z + .5, .28, .2, 8, '#c9b48a'); cyl(x, .6, 1.7, Z + .5, .1, .35, 6, '#4f8a38'); }
  return pack();
};
