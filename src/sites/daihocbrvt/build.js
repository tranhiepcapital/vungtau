// University: white frame round a blue glass wall with the gold emblem, orange and navy fan-shaped canopy, dark board, sliding gate. Next door the education office with its round glass bay and blue board.
// Guessed: rear, roof, the drawing inside the emblem.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, at, box, panel, sign, text, quad, cyl, plan, bars, window, flag, pack } = street(kit), navy = '#1d2f66', orange = '#e88a26', gold = '#d9b23c', gate = bars('#a9adad', 6);
  const glass = kit.paint(192, 128, g => { g.fillStyle = '#2f9ed0'; g.fillRect(-3, -3, 198, 134); for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { g.fillStyle = ['#ffffff20', '#00406018', '#0000', '#ffffff10'][(i * 3 + j * 5) % 4]; g.fillRect(i * 24, j * 32, 24, 32); } g.fillStyle = '#1b6f9c'; for (let i = 0; i < 8; i++) g.fillRect(i * 24, -3, 1.6, 134); for (let j = 0; j < 4; j++) g.fillRect(-3, j * 32, 198, 1.6); });
  box(-9, 13, -.6, 14.5, -46, -11.2, '#eef0f1'); box(-9, 13, 13.2, 15, -11.4, -10.2, white); box(-9, -7.6, 0, 15, -11.4, -10.2, white); box(11.6, 13, 0, 15, -11.4, -10.2, white); panel(-7.6, 11.6, 4.8, 13.2, -10.9, white, { cell: glass, su: 9.6, sv: 8.4, glow: .25 }); panel(-7.6, 11.6, .1, 4.4, -10.9, '#5d686c', { glow: .35 });
  at(-9.02, 0, -28.6, -Math.PI / 2, () => panel(-17.4, 17.4, .6, 14, 0, white, { cell: window('#eef0f1', { w: .7, glass: '#3f94b8' }), su: 3.5, sv: 3.4 }));
  const emblem = kit.paint(128, 128, g => { g.clearRect(-3, -3, 134, 134); g.strokeStyle = gold; g.fillStyle = gold; g.lineWidth = 7; g.beginPath(); g.arc(64, 66, 32, 0, 7); g.stroke(); for (let i = 0; i < 18; i++) { const a = .5 + i * .32; if (a > 4.3 && a < 5.1) continue; g.beginPath(); g.arc(64 + 48 * Math.cos(a), 66 + 48 * Math.sin(a), 8, 0, 7); g.fill(); } g.fillRect(48, 52, 32, 26); g.beginPath(); g.moveTo(50, 22); g.lineTo(64, 6); g.lineTo(78, 22); g.fill(); });
  panel(.2, 3.8, 8.7, 12.3, -10.8, white, { cell: emblem, kind: 'cut' }); text(['BA RIA VUNG TAU', 'UNIVERSITY'], 2, 7.2, -10.8, 6, 1.3, gold, { glow: .4 });
  // canopy: rays from the door outwards
  for (let i = 0; i < 16; i++) { const a = i / 16, b = (i + 1) / 16, c = i & 1 ? navy : orange, x = t => -6 + 20 * t, u = t => -2 + 8 * t; quad([x(a), 4.5, -3.6], [x(b), 4.5, -3.6], [u(b), 6.2, -10.8], [u(a), 6.2, -10.8], c); quad([u(a), 6.18, -10.8], [u(b), 6.18, -10.8], [x(b), 4.48, -3.6], [x(a), 4.48, -3.6], c); panel(x(a), x(b), 3.9, 4.5, -3.58, c); }
  box(-6, 14, 6, 6.15, -3.8, -3.65, '#2458a8'); for (const x of [-5.8, 13.8]) box(x - .1, x + .1, 0, 6.1, -3.8, -3.6, '#2458a8'); sign('TRƯỜNG ĐẠI HỌC BÀ RỊA - VŨNG TÀU', -3, 9.5, 3.3, .75, -4.2, '#7a1a20', '#f4d23a');
  box(-7.6, -2.1, -.5, 2.2, -.25, .05, '#2b2f31'); text(['ĐẠI HỌC BÀ RỊA - VŨNG TÀU'], -4.8, 1.25, .09, 5, .42, '#dfe3e4', { fine: true }); for (const [l, r] of [[-2.1, -1.1], [11.2, 13]]) box(l, r, -.5, 2.1, -.3, .1, '#e9eaea'); panel(6.4, 11.2, .05, 1.7, -.1, white, { cell: gate, kind: 'cut', su: 1.6, sv: 1.65 }); box(5.8, 6.5, 0, 1.6, -.4, .1, '#a9adad'); for (let i = 0; i < 4; i++) flag(-7 + i * 1.25, 0, -1.4, 7.4, i === 1);
  // side gate and guardhouse
  box(-9.2, -5.6, -.5, 2.7, -6, -3, '#eceded'); box(-9.3, -5.5, .0, .7, -6.1, -2.95, '#2c2e30'); panel(-8.6, -6.2, 1.1, 2.1, -2.93, '#4d5b61', { glow: .4 }); box(-9.6, -5.2, 2.7, 2.95, -6.4, -2.6, white); box(-13.8, -9.2, 3.3, 3.55, -4.6, -4, '#dcdcd8'); box(-13.8, -13.4, 0, 3.4, -4.5, -4.1, '#dcdcd8'); panel(-13.4, -9.6, .05, 1.8, -4.2, white, { cell: bars('#f1f3f3', 9), kind: 'cut', su: 1.9, sv: 1.7 });
  // education office
  box(-20.5, -15.6, -.5, 2.5, -.2, .1, '#6fb6d8'); box(-20.2, -15.9, .3, 2.2, .1, .13, '#8accE8');    // the education office beside it: src/sites/phonggiaoduc
  return pack();
};
