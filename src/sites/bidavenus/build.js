// Seen: black hall with a brown chevron BILLIARDS CLUB and a planet, three pictures of stars, a glazed ground floor behind pale blue awnings, blue letters on the roof
// (the middle of the first word is behind a tree in every photograph: "Ven..", read as Venus from the planets); white gable, iron sheets, slate-clad house with a cream shutter. Guessed: rears.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { box, panel, quad, text, cyl, beam, pack } = street(kit), black = '#14171e', brown = '#9a6238', H = 7.6;
  box(-13.5, 15, -.6, H, -16, 0, black);
  const stars = kit.paint(1536, 256, g => {
    g.fillStyle = '#0b1a63'; g.fillRect(-4, -4, 1544, 264); for (const [x, y, r, c] of [[210, 110, 230, '#1a5fd0'], [560, 160, 260, '#142a96'], [980, 100, 260, '#1c3fb0'], [1350, 150, 220, '#26308f']]) { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    const n = g.createRadialGradient(200, 110, 0, 200, 110, 95); n.addColorStop(0, '#ffffff'); n.addColorStop(.25, '#8fe0ff'); n.addColorStop(1, '#3a9cf000'); g.fillStyle = n; g.fillRect(90, 0, 220, 220);
    for (let i = 0; i < 160; i++) { g.fillStyle = i % 3 ? '#a9c8ff' : '#ffffff'; g.fillRect(i * 379 % 1536, i * 97 % 256, 2, 2); } for (const [x, y, r, a, b] of [[760, 130, 34, '#b9d2f0', '#4d6fa8'], [1130, 150, 46, '#f0b060', '#8d4a22'], [1330, 90, 26, '#d8b090', '#6a4030']]) { const q = g.createRadialGradient(x - r * .4, y - r * .4, 1, x, y, r); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  });
  panel(.1, 14.9, 4, 7.1, .05, white, { cell: stars, glow: .7 });
  const club = kit.paint(512, 320, g => {
    g.fillStyle = black; g.fillRect(-4, -4, 520, 328); g.fillStyle = brown; g.beginPath(); g.moveTo(26, 26); g.lineTo(250, 116); g.lineTo(508, 20); g.lineTo(508, 214); g.lineTo(250, 300); g.lineTo(26, 206); g.fill(); g.strokeStyle = '#00000022'; for (let x = 28; x < 508; x += 7) { g.beginPath(); g.moveTo(x, 24); g.lineTo(x, 300); g.stroke(); } g.fillStyle = black; g.beginPath(); g.moveTo(26, 14); g.lineTo(250, 116); g.lineTo(508, 8); g.fill(); g.beginPath(); g.moveTo(20, 206); g.lineTo(250, 300); g.lineTo(512, 214); g.lineTo(512, 330); g.lineTo(20, 330); g.fill();
    const q = g.createRadialGradient(375, 118, 6, 398, 148, 62); q.addColorStop(0, '#f3dcae'); q.addColorStop(.6, '#b98b52'); q.addColorStop(1, '#5a3c22'); g.fillStyle = q; g.beginPath(); g.arc(398, 148, 58, 0, 7); g.fill(); g.strokeStyle = '#ffffff44'; g.lineWidth = 5; for (const y of [120, 138, 160, 178]) { g.beginPath(); g.moveTo(350, y); g.quadraticCurveTo(398, y + 10, 446, y - 3); g.stroke(); }
    g.save(); g.translate(172, 178); g.rotate(.31); g.fillStyle = '#ffd21e'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'italic bold 40px Arial, sans-serif'; g.fillText('BILLIARDS CLUB', 0, 0, 280); g.fillStyle = '#d8e6f2'; g.fillRect(-135, 27, 270, 8); g.restore();
  });
  panel(-13.4, 0, .5, 7.3, .05, white, { cell: club, glow: .5 }); if (!kit.small) text('Venus BILLIARDS CLUB', 7.8, H + .15, .1, 12, 1.35, '#1e63d8', { glow: .8 }); for (const x of [2.4, 7.8, 13]) beam([x, H - .2, -1.4], [x, H + 1.2, 0], .06, .06, '#5a6066');
  // glazed ground floor behind the awnings
  const glass = kit.paint(128, 96, g => { g.fillStyle = '#26343a'; g.fillRect(-3, -3, 134, 102); g.fillStyle = '#4f6d74'; g.fillRect(3, 4, 58, 88); g.fillRect(67, 4, 58, 88); g.fillStyle = '#ffffff22'; g.fillRect(12, 4, 10, 88); g.fillRect(88, 4, 14, 88); }); panel(1, 14.8, .1, 3.7, .06, white, { cell: glass, su: 2.8, sv: 3.6, glow: .35 });
  const cloth = kit.paint(128, 64, g => { g.fillStyle = '#8fd3dc'; g.fillRect(-3, -3, 134, 70); g.fillStyle = '#b9e8ec'; for (let x = 0; x < 128; x += 16) g.fillRect(x, -3, 7, 70); });
  for (const [l, r, y] of [[-3, 2.4, 2.9], [2.6, 7, 2.85], [7.2, 10.4, 2.8], [8.4, 12.4, 3.3], [12.4, 15, 2.8]]) { quad([l, y - .7, 3], [r, y - .7, 3], [r, y, .4], [l, y, .4], white, { cell: cloth, su: 2.6 }); quad([r, y - .72, 3], [l, y - .72, 3], [l, y - .02, .4], [r, y - .02, .4], '#6fb4be'); panel(l, r, y - .95, y - .7, 3.01, '#a9dfe5'); } for (const x of [-2.9, 2.5, 7.1, 12.3]) { cyl(x, -.2, 2.9, .9, .05, .05, 5, '#3f9b45'); beam([x, 0, 1.6], [x, 1, .9], .05, .05, '#3f9b45'); beam([x, 0, .3], [x, 1, .9], .05, .05, '#3f9b45'); }
  // white gable, iron sheets, slate house
  box(-24, -13.7, -.6, 7.2, -15, -1.2, '#e8eaea'); box(-44, -24.2, -.6, 6.6, -15, -1, '#54575a');
  const ribs = kit.paint(64, 32, g => { g.fillStyle = '#ffffff'; g.fillRect(-2, -2, 68, 36); g.fillStyle = '#00000030'; for (let x = 0; x < 64; x += 8) g.fillRect(x, -2, 3, 36); }); panel(-26, -11.6, -.3, 2.5, 1.2, '#a9b3b2', { cell: ribs, su: 1.6, sv: 3 }); panel(-15, -11.6, -.3, 2.7, 1.24, '#a7a294', { cell: ribs, su: 1.6, sv: 3 });
  const slate = kit.paint(128, 128, g => { g.fillStyle = '#26282b'; g.fillRect(-3, -3, 134, 134); g.strokeStyle = '#6e6a62'; g.lineWidth = 1.4; for (let i = 0; i < 16; i++) { g.beginPath(); g.moveTo(i * 41 % 128, 0); g.lineTo(i * 67 % 128, 70); g.lineTo(i * 23 % 128, 131); g.stroke(); } }); panel(-42, -28.6, 0, 6.6, -.96, white, { cell: slate, su: 3.4 }); panel(-34.4, -29.6, .1, 3.7, -.9, '#1c2124', { glow: .3 }); panel(-40.6, -36, .1, 3.7, -.9, '#cdb46a', { cell: ribs, su: 9, sv: .8 }); panel(-40.6, -29.6, 4.6, 5.3, -.9, '#44494c');
  return pack();
};
