// Seen: grey-green house with white balconies and a tall blank grey wall towards Quang Trung, white board with a gold edge "Foot and Body Mây", printed awnings, the sugar cane stall NƯỚC MÍA, a brick wall, rusty sheets and stacked bricks.
// The telephone number on the board is left out. Guessed: depth, rear.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { box, panel, quad, bars, window, stop, pack } = street(kit);
  box(-3.8, 3.4, 2.9, 13.4, -17, -.9, '#b7c3b4'); box(3.4, 3.6, -.6, 13.7, -17, 0, '#858b8e'); box(-3.8, -3.6, -.6, 13.4, -17, 0, '#c9cfc8'); box(-3.8, 3.4, -.6, 2.9, -17, -2.6, '#3a3633');
  const rail = bars('#f4f5f2', 22); for (let f = 0; f < 3; f++) { const y = 6.6 + f * 3.2; box(-3.7, 3.5, y - .3, y, -.9, .3, '#e6eae4'); panel(-3.5, 3.4, y, y + 2.7, -.87, white, { cell: window('#b7c3b4', { w: .8, h: .72, glass: '#5f7178' }), su: 3.45, sv: 2.7 }); panel(-3.6, 3.5, y, y + 1, .28, white, { cell: rail, kind: 'cut', su: 1.6, sv: 1 }); }
  box(-3.8, 3.6, 13.3, 13.7, -17.1, .1, '#dfe3dd');
  const board = kit.paint(640, 300, g => {
    g.fillStyle = '#c9a63a'; g.fillRect(-4, -4, 648, 308); g.fillStyle = '#f1f1ec'; g.fillRect(12, 12, 616, 276); g.textBaseline = 'middle'; g.fillStyle = '#b28a1e'; g.font = 'bold 50px Arial, sans-serif'; g.fillText('FOOT AND BODY', 106, 50, 390);
    g.fillStyle = '#20231f'; g.beginPath(); g.ellipse(66, 62, 15, 17, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(52, 80); g.quadraticCurveTo(96, 130, 62, 210); g.lineTo(46, 210); g.quadraticCurveTo(62, 130, 40, 96); g.fill(); g.font = 'italic bold 128px "Snell Roundhand", "Times New Roman", serif'; g.fillText('Mây', 130, 136, 280);
    g.fillStyle = '#3a2620'; g.fillRect(434, 78, 180, 112); g.fillStyle = '#d99a78'; g.beginPath(); g.ellipse(500, 140, 48, 30, .5, 0, 7); g.fill(); g.beginPath(); g.ellipse(560, 126, 42, 28, -.4, 0, 7); g.fill();
    g.fillStyle = '#2b2d2a'; g.font = 'bold 27px Arial, sans-serif'; g.fillText('CHUYÊN GỘI ĐẦU NAM, NỮ - MASSAGE CỔ VAI GÁY', 28, 222, 580); g.font = '24px Arial, sans-serif'; g.fillText('196 THỐNG NHẤT - TP. VŨNG TÀU', 28, 260, 400);
  });
  box(-3.7, 3.5, 3.5, 6.5, .3, .5, '#c9a63a'); panel(-3.7, 3.5, 3.5, 6.5, .52, white, { cell: board, glow: .6 }); panel(-3.4, 3.2, .05, 2.8, -2.57, '#2a2725', { glow: .3 });
  const may = kit.paint(320, 48, g => { g.fillStyle = '#e9e8dc'; g.fillRect(-3, -3, 326, 54); g.fillStyle = '#b9bf4a'; g.font = 'italic bold 40px "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Mây', 160, 24); g.fillStyle = '#c8b06a'; g.fillRect(-3, 44, 326, 6); });
  const awn = (l, r, y, d, col) => { quad([l, y - .6, d], [r, y - .6, d], [r, y, .1], [l, y, .1], col); quad([r, y - .62, d], [l, y - .62, d], [l, y - .02, .1], [r, y - .02, .1], '#6a665a'); panel(l, r, y - 1.15, y - .58, d + .01, white, { cell: may }); };
  awn(-3.7, 3.5, 3.4, 1.7, '#e4dfcb');
  // sugar cane stall under its tiled sheet
  box(3.6, 10, -.6, 2.6, -6.2, -5.8, '#3f3a36'); for (const x of [3.8, 9.9]) box(x - .07, x + .07, -.5, 2.8, -.1, .04, '#4f4c48'); quad([3.6, 2.7, .3], [10.2, 2.7, .3], [10.2, 3.5, -6], [3.6, 3.5, -6], '#b07a3e'); quad([10.2, 2.68, .3], [3.6, 2.68, .3], [3.6, 3.48, -6], [10.2, 3.48, -6], '#5a4630'); panel(3.7, 9, 2.15, 2.72, .33, white, { cell: may });
  const mia = kit.sign('NƯỚC MÍA', { w: 192, h: 64, bg: '#f2d71e', fg: '#1d7a34' }); box(4.2, 6.6, -.2, 1.1, -1, -.2, '#e9cf28'); panel(4.2, 6.6, .3, 1, -.18, white, { cell: mia }); box(4.4, 5.3, 1.1, 2, -.9, -.4, '#7cae3a');
  // yard walls
  const brick = kit.paint(128, 64, g => { g.fillStyle = '#b9a08c'; g.fillRect(-3, -3, 134, 70); for (let r = 0; r < 8; r++) for (let x = -16; x < 128; x += 32) { g.fillStyle = ['#a4482f', '#b2553a', '#98402b'][(x / 16 + r) % 3 < 0 ? 0 : Math.floor((x / 16 + r + 3) % 3)]; g.fillRect(x + (r % 2) * 16, r * 8, 30, 6.6); } });
  box(10.2, 16, -.5, 1.7, -.2, 0, '#a4482f'); panel(10.2, 16, -.3, 1.7, .02, white, { cell: brick, su: 2.4, sv: 1 }); stop(10.2, -.2, 16, -.2, 16, .1, 10.2, .1);
  const rust = kit.paint(128, 64, g => { for (let x = 0; x < 128; x += 8) { g.fillStyle = ['#8a6a52', '#9ba39f', '#7b5a45', '#a48b78', '#8d9a94'][(x / 8 * 3) % 5]; g.fillRect(x - 1, -3, 9, 70); } });
  panel(-8.2, -3.9, -.3, 2.2, .05, white, { cell: rust, su: 4.3, sv: 2.5 }); box(-8, -5.2, -.3, 1.3, .7, 1.5, '#a4482f'); panel(-8, -5.2, -.3, 1.3, 1.52, white, { cell: brick, su: 2.4, sv: 1 }); stop(-8.2, -.1, -3.9, -.1, -3.9, .1, -8.2, .1);
  return pack();
};
