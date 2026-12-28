// Seen: yellow hall under the red and yellow HABECO board with GIÓ HÀ NỘI on its roof; yellow gate house QUÁN NHẬU THỐNG NHẤT with a shutter window; brown-awned shed with grey
// sheets and the second THỐNG NHẤT board, Budweiser; Ốc Sơn Béo's blue boards over dark glass; yellow shop with two green shutters. Guessed: depths, rears.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { box, panel, quad, sign, text, bars, cyl, beam, stop, pack } = street(kit), yellow = '#edb219', orange = '#ee8a1c', red = '#b3202a', steel = '#54595b';
  const ribs = kit.paint(64, 32, g => { g.fillStyle = '#ffffff'; g.fillRect(-2, -2, 68, 36); g.fillStyle = '#00000030'; for (let x = 0; x < 64; x += 8) g.fillRect(x, -2, 3, 36); });
  const scallop = (col, back) => kit.paint(64, 32, g => { g.fillStyle = back; g.fillRect(0, 0, 64, 12); g.fillStyle = col; for (let x = 0; x < 64; x += 16) { g.beginPath(); g.arc(x + 8, 12, 8, 0, 3.15); g.fill(); } });
  const bulbs = kit.paint(128, 32, g => { g.fillStyle = '#222'; g.fillRect(0, 2, 128, 1.5); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#d8261e' : '#fff0c0'; g.beginPath(); if (i % 2) { g.moveTo(i * 16, 3); g.lineTo(i * 16 + 14, 3); g.lineTo(i * 16 + 7, 24); } else g.arc(8 + i * 16, 9, 4, 0, 7); g.fill(); } });
  // letters standing on a frame, with a dark red edge
  const tall = (t, x, y, z, w, h, col = orange) => { text(t, x, y, z - .12, w, h, '#a8371a'); text(t, x + .05, y + .05, z, w, h, col, { glow: .7 }); for (const k of [-.36, 0, .36]) beam([x + k * w, y - .35, z - .2], [x + k * w, y + h * .5, z - .2], .05, .05, steel); };
  // Hà Nội beer
  box(18.6, 39.6, -.6, 4, -6, -3.4, yellow); for (const x of [22, 28, 34]) panel(x, x + 1.8, .1, 2.4, -3.36, '#7a4a24'); quad([18.4, 3.2, 1.2], [40, 3.2, 1.2], [40, 4.3, -6], [18.4, 4.3, -6], '#6e7476'); quad([40, 3.18, 1.2], [18.4, 3.18, 1.2], [18.4, 4.28, -6], [40, 4.28, -6], '#3f4648'); panel(18.4, 40, 2.8, 3.25, 1.22, white, { cell: scallop('#e8eaea', '#33383a'), kind: 'cut', su: 2.2, sv: .45 }); panel(18.6, 40, 2.35, 2.8, .9, white, { cell: bulbs, kind: 'cut', su: 4, sv: .5, glow: .5 });
  const habeco = kit.paint(960, 104, g => {
    g.fillStyle = '#f3dc1e'; g.fillRect(-4, -4, 968, 112); g.fillStyle = red; g.fillRect(-4, -4, 968, 11); g.fillRect(-4, 88, 968, 20); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#c9971a'; g.font = '30px serif'; g.fillText('★', 62, 34); g.fillStyle = '#7a4a12'; g.font = 'bold 21px Arial, sans-serif'; g.fillText('HABECO', 62, 66, 96);
    for (const o of [140, 760]) { g.fillStyle = '#6b3a14'; g.fillRect(o + 8, 32, 13, 52); g.fillRect(o + 12, 18, 5, 16); g.fillStyle = '#f6c040'; g.fillRect(o + 32, 38, 22, 46); g.fillStyle = '#ffffff'; g.fillRect(o + 30, 28, 26, 12); g.fillStyle = '#c8cdd0'; g.fillRect(o + 78, 20, 52, 64); g.fillStyle = red; g.fillRect(o + 78, 42, 52, 18); }
    g.fillStyle = red; g.font = 'bold 66px "Times New Roman", serif'; g.fillText('BIA HƠI HÀ NỘI', 520, 50, 440);
  });
  box(18.8, 40, 3.5, 5.1, .7, .9, red); panel(18.8, 40, 3.5, 5.1, .93, white, { cell: habeco, glow: .5 }); quad([40, 3.5, .9], [40, 3.5, -5], [40, 5.1, -5], [40, 5.1, .9], '#f3dc1e'); tall('GIÓ HÀ NỘI', 27, 5.5, .6, 8, 1.5);
  panel(18.6, 36, -.3, 1.2, .1, white, { cell: bars('#c9862a', 14), kind: 'cut', su: 2, sv: 1.5 }); panel(18.8, 22.4, -.3, 1.5, .5, '#a8663a'); for (const x of [18.8, 25.6, 32.6, 39.8]) cyl(x, -.4, 3.4, .8, .05, .05, 5, steel); stop(18.6, -.2, 36, -.2, 36, .3, 18.6, .3);
  // gate house
  box(17.4, 18.4, -.6, 6.2, -10, .5, yellow); box(12.4, 17.4, 3.2, 6.2, -10, -.4, yellow); box(12.2, 18.6, 6.2, 6.45, -10.2, .7, '#f6c63a'); box(12.4, 17.4, -.6, 3.2, -10, -6, '#5a3d22'); panel(14, 16, 3.9, 5.8, -.37, white, { cell: kit.paint(64, 64, g => { g.fillStyle = '#c98f14'; g.fillRect(-3, -3, 70, 70); g.fillStyle = '#9c6d0e'; for (let y = 4; y < 62; y += 6) { g.fillRect(5, y, 24, 2.4); g.fillRect(35, y, 24, 2.4); } }) });
  text('QUÁN ★ NHẬU', 15.3, 8.1, .3, 3.6, .55, '#d8452a', { glow: .6 }); tall('THỐNG NHẤT', 15.3, 6.85, .3, 5.6, 1.15); box(18.45, 18.6, 3.5, 5, .5, 1.5, '#8f1f24');
  // shed behind grey sheets
  quad([-9, 3.1, 1], [17.4, 3.1, 1], [17.4, 3.8, -3], [-9, 3.8, -3], '#4a3426'); quad([17.4, 3.08, 1], [-9, 3.08, 1], [-9, 3.78, -3], [17.4, 3.78, -3], '#2a211c'); box(-9, 12.2, 3.8, 4.2, -14, -3, '#4a3c34'); box(-9, 12.2, -.6, 3.8, -14, -8, '#3a3230'); panel(-9, 17.4, 2.7, 3.15, 1.02, white, { cell: scallop('#c8a274', '#3a2a20'), kind: 'cut', su: 2.2, sv: .45 }); panel(-9, 17.4, 1.95, 2.6, .8, white, { cell: bulbs, kind: 'cut', su: 3.4, sv: .7, glow: .5 });
  panel(-9, 17.3, -.3, 1.75, .3, '#8a9194', { cell: ribs, su: 9, sv: 3 }); for (const x of [-9, -2.4, 4.2, 10.8]) cyl(x, -.4, 3.8, .35, .06, .06, 5, '#26211e'); stop(-9, .1, 17.4, .1, 17.4, .4, -9, .4); text('BIA HƠI HÀ NỘI', .4, 6.1, .2, 5, .75, red, { glow: .6 }); tall('THỐNG NHẤT', .4, 4.5, .2, 8, 1.5);
  const bud = kit.paint(256, 128, g => { g.fillStyle = '#c8142a'; g.beginPath(); g.moveTo(4, 8); g.lineTo(128, 30); g.lineTo(252, 8); g.lineTo(252, 120); g.lineTo(128, 98); g.lineTo(4, 120); g.fill(); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'italic bold 46px "Times New Roman", serif'; g.fillText('Budweiser', 128, 66, 226); }); panel(5.4, 8.4, 4.2, 5.6, .4, white, { cell: bud, kind: 'cut', glow: .5 });
  // Ốc Sơn Béo
  box(-26.6, -9.4, -.6, 3.2, -12, -.5, '#8f979a'); const smoked = kit.paint(96, 96, g => { g.fillStyle = '#c4c9ca'; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#596164'; g.fillRect(4, 4, 88, 90); g.fillStyle = '#ffffff20'; g.fillRect(16, 4, 14, 90); }); panel(-26.4, -9.6, .05, 3.1, -.45, white, { cell: smoked, su: 2.8, sv: 3.1, glow: .25 });
  const snail = kit.paint(720, 180, g => {
    const q = g.createLinearGradient(0, 0, 0, 180); q.addColorStop(0, '#2c8ed6'); q.addColorStop(.7, '#8fd0ee'); q.addColorStop(1, '#e8f4f8'); g.fillStyle = q; g.fillRect(-4, -4, 728, 188); g.fillStyle = '#3f5a34'; g.beginPath(); g.arc(50, 74, 42, 0, 7); g.fill(); g.fillStyle = '#d8c8a0'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(28 + i % 3 * 22, 52 + (i / 3 | 0) * 22, 8, 0, 7); g.fill(); }
    g.strokeStyle = '#e2502a'; g.lineWidth = 11; g.beginPath(); g.arc(150, 62, 26, .3, 6); g.stroke(); g.fillStyle = '#d3281e'; for (const [x, y, r] of [[640, 40, .5], [676, 84, -.4], [610, 88, .2]]) { g.beginPath(); g.ellipse(x, y, 42, 16, r, 0, 7); g.fill(); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeStyle = '#ffffff'; g.lineJoin = 'round'; g.lineWidth = 10; g.font = 'bold 86px Georgia, "Times New Roman", serif'; g.strokeText('Sơn Béo', 372, 54, 350); g.fillStyle = '#d3201e'; g.fillText('Sơn Béo', 372, 54, 350); g.font = 'bold 40px Georgia, serif'; g.lineWidth = 6; g.strokeText('Ốc', 152, 62); g.fillText('Ốc', 152, 62); g.fillStyle = '#1b3a86'; g.font = 'bold 26px Arial, sans-serif'; g.fillText('(CHI NHÁNH 2)', 372, 112); g.font = 'bold 32px Arial, sans-serif'; g.fillText('CHUYÊN: ỐC - LẨU - HẢI SẢN TƯƠI SỐNG', 360, 150, 640);
  }); box(-26.6, -9.4, 3.2, 5.4, -.6, -.4, '#2c8ed6'); panel(-17.4, -9.5, 3.2, 5.4, -.37, white, { cell: snail, glow: .45 }); panel(-26.5, -18, 3.2, 5.4, -.37, white, { cell: snail, glow: .45 }); quad([-9.4, 3.2, -.4], [-9.4, 3.2, -8], [-9.4, 5.4, -8], [-9.4, 5.4, -.4], white, { cell: snail, glow: .4 });
  sign(['BIA HƠI', 'HÀ NỘI'], -13, -11, 1.9, 1.6, -.2, '#e07a24', '#ffffff');
  // yellow shop with two green shutters
  box(-35, -26.8, -.3, 2.1, -.3, -.1, '#b9b8b0'); box(-34.8, -27.6, 2.6, 5, -.5, -.3, '#1f6b47'); sign(['CAFE'], -29.8, -27.8, 3, 1.6, -.26, '#1d4a34', '#e8c23a');
  box(-47, -35, -.6, 5.8, -11, -.5, yellow); panel(-40.6, -35.6, .05, 2.8, -.46, '#2f8a62', { cell: ribs, su: 9, sv: .8 }); panel(-46.4, -41.4, .05, 2.8, -.46, '#2f8a62', { cell: ribs, su: 9, sv: .8 }); for (const [l, r] of [[-41, -35.2], [-46.8, -41.2]]) { quad([l, 2.6, 1], [r, 2.6, 1], [r, 3.3, -.5], [l, 3.3, -.5], '#3f86c4'); panel(l, r, 2.35, 2.6, 1.01, '#dfe8ee'); }
  sign(['Bò Xốt Phô Mai Cay'], -46.8, -37, 3.9, 1.7, -.42, '#4a1a1c', '#f2efe6');
  return pack();
};
