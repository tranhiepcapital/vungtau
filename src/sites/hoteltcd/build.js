// The hotel's full name is half hidden (HOTEL D'MEL...), so only HOTEL is written. Guessed: rears, the north side's small windows.
import { white } from '../front.js';
import { street } from '../streetfront.js';
import { logoBoard } from '../logo.js';

export const logos = ['gs25-full-w'];

export default kit => {
  const { root, at, box, panel, plan, sign, text, window, bars, roof, cyl, pack } = street(kit), w = '#eeece4', trim = '#f8f6ef';
  const room = kit.paint(128, 128, g => { g.fillStyle = w; g.fillRect(-3, -3, 134, 134); g.fillStyle = '#26282b'; g.fillRect(30, 22, 68, 76); g.fillStyle = '#7d98a8'; g.fillRect(34, 26, 28, 70); g.fillRect(66, 26, 28, 70); g.fillStyle = '#cfdbe0'; g.fillRect(38, 26, 9, 70); g.fillRect(82, 26, 8, 70); g.fillStyle = '#d9d6cb'; g.fillRect(10, 100, 108, 12); g.fillStyle = '#1f2022'; g.fillRect(14, 68, 100, 3); g.fillRect(14, 98, 100, 3); for (let x = 14; x < 114; x += 6) g.fillRect(x, 68, 2, 31); });
  const iron = bars('#1f2022', 11);
  box(-9.5, 5, -.6, 16.2, -15, 0, w); panel(-9.1, 4.7, 3.4, 15.8, .02, white, { cell: room, su: 3.45, sv: 3.1 }); for (const y of [3.3]) box(-9.7, 5, y, y + .25, 0, .35, trim); box(-10, 5.2, 16.2, 16.6, -15.4, .6, trim); box(-10.4, 5.4, 16.6, 17.2, -15.8, 1, trim); text('HOTEL', -3.6, 16.25, 1.03, 3.6, .8, '#4b4d4f');
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = -7.4 + i * 3.45, y = 3.4 + j * 3.1 + .72; box(x - 1.35, x + 1.35, y - .28, y, 0, .75, trim); panel(x - 1.35, x + 1.35, y, y + .85, .74, white, { cell: iron, kind: 'cut', su: 2.7, sv: .85 }); }
  at(-9.52, 0, -7.5, -Math.PI / 2, () => { panel(-7.5, 7.5, 3.4, 15.8, 0, white, { cell: window(w, { w: .2, h: .3, glass: '#5f7480', frame: '#26282b' }), su: 5, sv: 3.1 }); panel(4, 7, 3.4, 15.8, .02, white, { cell: room, su: 3, sv: 3.1 }); for (let j = 0; j < 4; j++) { const y = 4.12 + j * 3.1; box(4.2, 6.8, y - .28, y, 0, .7, trim); panel(4.2, 6.8, y, y + .85, .69, white, { cell: iron, kind: 'cut', su: 2.6, sv: .85 }); } });
  // lift and wing
  box(5, 10.3, -.6, 20, -12, -.2, w); box(4.6, 10.7, 20, 21, -12.4, .5, trim); box(4.9, 10.4, 17.2, 17.5, -12, .2, trim); cyl(6.5, .3, 17, -.2, 1.25, 1.25, 12, '#8fb3bd', { glow: .25 }); for (let y = 2.6; y < 17; y += 2.4) cyl(6.5, y, y + .16, -.2, 1.3, 1.3, 12, trim); for (let y = 3.4; y < 19; y += 3.1) { panel(8.3, 9.9, y + .5, y + 2.4, -.17, '#5f7480'); box(8, 10.2, y + .3, y + .5, -.2, .5, trim); panel(8, 10.2, y + .5, y + 1.3, .5, white, { cell: iron, kind: 'cut', su: 2.2, sv: .8 }); }
  // ground floor, awnings, corner shop
  panel(-6, 4.8, .1, 3.1, .03, '#3f3a34', { glow: .6 }); for (const x of [-6.2, -2.6, 1, 4.4]) box(x, x + .5, -.5, 3.3, 0, .2, trim); for (const x of [-4.2, 2.7]) box(x - 1.5, x + 1.5, 2.6, 2.9, .1, 1.5, '#232427'); box(-1.9, .9, 2.7, 3.3, .1, 1.8, '#232427'); text('HOTEL', -.5, 2.8, 1.83, 1.7, .4, white, { glow: .6 });
  box(-10, -6.8, -.5, 3.6, 0, 3.4, '#26282b'); panel(-9.8, -7, .5, 2.8, 3.43, '#c9a25a', { glow: .7 }); sign('XING FU TANG', -10, -6.8, 2.85, .75, 3.44, '#e6dfcd', '#3a3630');
  // the board of GS25 on the mapped house next door, 7.7 m from the middle of the road
  box(10.1, 14.9, 2.85, 4.35, 5.25, 5.6, '#483c3c'); logoBoard({ panel }, kit, 'gs25-full-w', 'GS25', 10.3, 14.7, 2.95, 1.3, 5.63, '#483c3c', white, [.6, .8]);
  // tiled house on the west corner; seen from the street x runs north
  at(-21.3, 0, 24.6, Math.PI, () => { const b = '#e9e7e0', old = '#8d6650', br = kit.paint(96, 64, g => { g.fillStyle = b; g.fillRect(-3, -3, 102, 70); g.fillStyle = '#c4c1b8'; for (let j = 0; j < 8; j++) { g.fillRect(-3, j * 8, 102, 1.2); for (let i = 0; i < 6; i++) g.fillRect(i * 16 + (j % 2) * 8, j * 8, 1.2, 8); } });
    box(-7.2, 5, -.6, 6.4, -12.8, -1.4, b); plan([[5, -1.4], [6.4, -2], [7.2, -3.4], [7.2, -12.8], [5, -12.8]], -.6, 6.4, b); panel(-7.2, 5, 3.5, 6.3, -1.37, white, { cell: br, su: 2.4, sv: 1.4 }); for (const x of [-5.6, -1, 2.6]) panel(x - .8, x + .8, 4, 5.9, -1.34, '#4b5a60'); roof(-8, 8, -13.4, -.2, 6.4, 2.2, old); roof(1, 7.8, -6, .8, 6.5, 1.7, old, { inset: 2.4 });
    roof(-7.4, 7.6, -2, 1.4, 2.9, .8, '#b5523a', { inset: .4 }); panel(-7, 6.8, .1, 2.8, .1, '#3a3a38'); panel(-7, 6.8, .1, 2.8, .16, white, { cell: bars('#1f2022', 16), kind: 'cut', su: 2.2, sv: 1.4 }); box(-6.8, -2, 0, .7, 1.4, 2, '#e4e2da'); at(7.22, 0, -8, Math.PI / 2, () => { panel(-4.8, 4.4, 3.6, 6.2, 0, white, { cell: br, su: 2.4, sv: 1.4 }); for (const x of [-4, 0]) panel(x - .8, x + .8, 4, 5.9, .03, '#4b5a60'); }); });
  return pack();
};
