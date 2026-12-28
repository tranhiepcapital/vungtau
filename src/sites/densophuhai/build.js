// Seen: cream corner house, red DENSO board with white stripes and a row of car makers' plates, white jutting side towards Phùng Chí Kiên with nothing on it, orange vietjetAir.com cloth
// with a yellow PHÚ HẢI strip at the corner, brown shutters behind the balconies, red Vietjet Air band and poster frames at street level; next door the white lattice screen with a slate blue side
// over the black Hanoi Barber Shop board; then ĐÈN ANH HUY in red on white under a yellow board. Guessed: backs, heights to half a metre, the plates (left plain: too small to tell apart).
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const T = street(kit), { box, panel, quad, beam, stop, pack, at } = T, cream = '#efdcae', red = '#b3202c', brown = '#6a3a30', L = -3.2, R = 3.3, J = .95;
  // body and street level
  box(L, R, -.5, 13.2, -16, -1, cream); box(L, R, -.5, 3.6, -1, -.05, '#8f2a2c');
  const poster = kit.paint(256, 160, g => { g.fillStyle = '#9c2529'; g.fillRect(-3, -3, 262, 166); g.fillStyle = '#e9edef'; for (const x of [10, 60, 206]) for (const y of [16, 62, 108]) { g.fillStyle = '#e4e9ec'; g.fillRect(x, y, 40, 40); g.fillStyle = '#4f8fb9'; g.fillRect(x + 7, y + 9, 18, 14); g.fillStyle = '#c8a24a'; g.fillRect(x + 18, y + 24, 14, 9); } g.fillStyle = '#5a666c'; g.fillRect(112, 14, 82, 148); g.fillStyle = '#c9d2d3'; g.fillRect(151, 14, 4, 148); g.fillRect(112, 14, 82, 4); });
  panel(L, R, .05, 2.9, -.03, white, { cell: poster }); panel(L, R, 2.9, 3.6, .0, white, { glow: .4, cell: kit.sign('Vietjet Air', { w: 700, h: 76, bg: red, fg: '#f0c94a', fit: .4 }) });
  // first floor juts out over the pavement: white on the side, DENSO on the front
  box(L - .75, R, 3.6, 6.35, -11, J, '#eeedea'); box(L - .02, R, 3.55, 3.65, -.9, J, '#b9b6ae');
  box(L - .8, R + .05, 3.7, 6.45, J, J + .15, '#a01c28');
  panel(L - .77, R + .02, 3.73, 6.42, J + .16, white, { glow: .55, cell: kit.paint(768, 296, g => {
    g.fillStyle = '#c01f30'; g.fillRect(-4, -4, 776, 304); g.fillStyle = white; g.beginPath(); g.moveTo(-4, -4); g.lineTo(40, -4); g.quadraticCurveTo(52, 150, 118, 300); g.lineTo(-4, 300); g.fill(); g.fillStyle = '#c01f30'; g.beginPath(); g.moveTo(12, -4); g.lineTo(24, -4); g.quadraticCurveTo(34, 150, 88, 300); g.lineTo(70, 300); g.quadraticCurveTo(18, 150, 12, -4); g.fill();
    g.fillStyle = white; g.textAlign = 'center'; g.font = 'bold 32px Arial, sans-serif'; g.fillText('CÔNG TY TNHH TM&DVDL PHÚ HẢI', 438, 46, 600); g.font = '900 132px Arial, sans-serif'; g.fillText('DENSO', 436, 170, 560);
    for (let i = 0; i < 6; i++) { g.fillStyle = '#f1f0ee'; g.fillRect(150 + i * 98, 200, 82, 76); g.fillStyle = '#9a9ea3'; g.beginPath(); g.ellipse(191 + i * 98, 232, 25, 15, 0, 0, 7); g.fill(); g.fillStyle = '#f1f0ee'; g.beginPath(); g.ellipse(191 + i * 98, 232, 17, 9, 0, 0, 7); g.fill(); g.fillStyle = '#9a9ea3'; g.fillRect(168 + i * 98, 258, 46, 7); }
  }) });
  // second floor behind its balcony, then the cloth, then the top floor
  const shut = kit.paint(128, 96, g => { g.fillStyle = '#e8d3a2'; g.fillRect(-3, -3, 134, 102); g.fillStyle = brown; g.fillRect(12, 8, 104, 90); g.fillStyle = '#4c2822'; for (let y = 12; y < 96; y += 7) g.fillRect(12, y, 104, 2); g.fillStyle = '#c9a878'; for (const x of [36, 62, 88]) g.fillRect(x, 8, 3, 90); });
  panel(L + .15, R - .1, 6.4, 8.6, -.97, white, { cell: shut, su: 3.1, sv: 2.2 }); for (const x of [L + .2, .05, R - .2]) box(x - .2, x + .2, 6.35, 8.6, -1, J - .15, cream);
  box(L - .6, R, 8.5, 8.75, -9, J, '#e3cc98'); box(L - .6, R, 8.75, 11.2, -9, J, cream);
  box(L - .68, R + .06, 8.65, 11.3, J, J + .08, '#d9632a'); const seam = L + 1.35;
  panel(L - .66, seam, 8.68, 11.27, J + .09, white, { glow: .4, cell: kit.paint(200, 260, g => { g.fillStyle = '#e8c545'; g.fillRect(-4, -4, 208, 268); g.fillStyle = '#7b5a1c'; g.textAlign = 'center'; g.font = 'bold 50px Arial, sans-serif'; g.fillText('PHÚ HẢI', 100, 118, 176); g.fillRect(24, 34, 152, 9); g.fillRect(34, 158, 132, 8); g.fillRect(44, 184, 112, 8); }) });
  panel(seam, R + .04, 8.68, 11.27, J + .09, white, { glow: .5, cell: kit.paint(560, 290, g => { g.fillStyle = '#e06a2c'; g.fillRect(-4, -4, 568, 298); g.fillStyle = '#e9b63f'; g.beginPath(); g.moveTo(180, 298); g.quadraticCurveTo(420, 268, 568, 196); g.lineTo(568, 298); g.fill(); g.fillStyle = white; g.textAlign = 'center'; g.font = 'italic 900 104px Arial, sans-serif'; g.fillText('vietjetAir.com', 276, 172, 500); }) });
  panel(L + .15, R - .1, 11.35, 12.9, -.97, white, { cell: shut, su: 3.1, sv: 1.6 }); box(L - .7, R + .1, 13.1, 13.45, -16, J + .2, '#f1dfb4'); box(L - .5, R, 11.2, 11.3, -9, J, '#e3cc98');
  box(L + .1, R - .4, 13.45, 14.6, -14, -5, cream); T.roof(L - .2, R - .1, -14.4, -4.6, 14.6, 1.1, '#c4683f', { inset: 1.6, under: cream });
  // side towards Phùng Chí Kiên
  at(L, 0, 0, -Math.PI / 2, () => {
    panel(-9, -.2, 2.2, 3.55, .06, white, { glow: .4, cell: kit.paint(900, 138, g => { g.fillStyle = '#a3262b'; g.fillRect(-4, -4, 908, 146); g.fillStyle = '#c23a2c'; g.beginPath(); g.moveTo(520, 142); g.quadraticCurveTo(700, 20, 908, 30); g.lineTo(908, 142); g.fill(); g.fillStyle = '#f0c94a'; g.textAlign = 'center'; g.font = 'italic bold 62px Arial, sans-serif'; g.fillText('Vietjet Air', 430, 66, 420); g.font = 'bold 40px Arial, sans-serif'; g.fillText('GIÁ ƯU ĐÃI', 640, 120, 320); }) });
    panel(-15.8, -.2, -.1, 2.2, .04, '#e6e4de'); panel(-15.8, -9.1, 2.2, 3.55, .04, '#e9ddbd');
    const w = T.window(cream, { glass: '#5d6a6c', w: .42, h: .5 }); panel(-15, -6, 6.4, 8.5, .03, white, { cell: w, su: 3, sv: 2.1 }); panel(-15, -9.2, 8.9, 11, .03, white, { cell: w, su: 2.9, sv: 2.1 }); panel(-15, -1, 11.4, 13, .03, white, { cell: w, su: 2.8, sv: 1.6 });
    panel(-8.6, -.2, 8.75, 11.2, .63, '#c3ccd0');       // bare metal sheet beside the yellow strip
    box(-3.4, -2.5, 6.6, 7.3, .02, .4, '#dfe1de', { fine: true });
  });
  stop(L, -16, R, -16, R, 0, L, 0);

  // Hanoi Barber Shop under the lattice screen
  const a = R + .05, b = 8.4; box(a, b, -.5, 9.6, -15, -1.1, '#dedcd5'); box(a, b, -.5, 3.2, -1.1, -.9, '#2b2d31'); panel(a + .5, b - .5, .05, 2.8, -.88, '#4d5a60', { kind: 'gloss' }); for (const x of [a, b - .35]) box(x, x + .35, -.4, 3.2, -.9, -.2, '#3a3c41');
  box(a, b, 3.1, 5.7, -1.1, .95, '#17181b');
  panel(a + .03, b - .03, 3.15, 5.65, .96, white, { glow: .55, cell: kit.paint(512, 256, g => { g.fillStyle = '#141518'; g.fillRect(-4, -4, 520, 264); g.fillStyle = '#d99a2c'; g.font = 'italic bold 112px Georgia, serif'; g.fillText('Hanoi', 26, 158, 250); g.fillStyle = '#e9eaea'; g.font = 'bold 56px Arial, sans-serif'; g.fillText('BARBER', 286, 112, 206); g.fillText('SHOP', 286, 166, 206); }) });
  const net = kit.paint(128, 128, g => { g.strokeStyle = '#f4f5f3'; g.lineWidth = 6; for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(i * 16, -4); g.lineTo(i * 16 + 136, 132); g.stroke(); g.beginPath(); g.moveTo(i * 16 + 128, -4); g.lineTo(i * 16 - 8, 132); g.stroke(); } });
  panel(a, b, 5.9, 10.2, -.75, '#7f9a9d'); panel(a, b, 5.9, 10.2, .75, white, { cell: net, kind: 'cut', su: 1.7, sv: 1.45 });
  box(b - .06, b, 5.9, 10.25, -4, .77, '#8494a4'); box(a, b, 10.2, 10.3, -4, .79, '#e4e6e4'); box(a, b, 5.7, 5.9, -1.1, .8, '#d9d6cc');

  // ĐÈN ANH HUY
  const c = 8.45, d = 12.2; box(c, d, -.5, 5.3, -15, -1, '#d8d5cb'); box(c, c + .3, -.4, 3.1, -1, -.2, '#8c8f92'); box(d - .3, d, -.4, 3.1, -1, -.2, '#8c8f92'); panel(c + .3, d - .3, .05, 2.9, -.97, '#3a3d40');
  quad([c, 2.65, 1.75], [d, 2.65, 1.75], [d, 3.2, .6], [c, 3.2, .6], white, { su: 1, sv: 1.4, cell: kit.paint(64, 32, g => { g.fillStyle = '#dfe5df'; g.fillRect(-3, -3, 70, 38); g.fillStyle = '#8fb3a4'; for (const x of [6, 28, 50]) g.fillRect(x, -3, 9, 38); }) }); quad([c, 3.18, .6], [d, 3.18, .6], [d, 2.63, 1.75], [c, 2.63, 1.75], '#a9b5ae');
  box(c, d, 3.2, 4.95, -1, .75, '#e8e9e6'); panel(c + .02, d - .02, 3.22, 4.93, .76, white, { glow: .5, cell: kit.paint(480, 220, g => { g.fillStyle = '#eef0ee'; g.fillRect(-4, -4, 488, 228); g.fillStyle = '#c4252e'; g.textAlign = 'center'; g.font = 'bold 84px Arial, sans-serif'; g.fillText('ĐÈN ANH HUY', 240, 116, 440); g.fillStyle = '#2a62a8'; g.fillRect(-4, 160, 488, 64); g.fillStyle = '#dfe8f2'; g.fillRect(40, 178, 400, 8); g.fillRect(70, 198, 340, 7); }) });
  box(c, d, 4.95, 6.15, -.1, .6, '#e2a92c');
  stop(a, -15, d, -15, d, -.3, a, -.3);
  return pack();
};
