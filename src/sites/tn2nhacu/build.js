// Seen: a long low cream house, empty, with a grey corrugated roof, slits under the eaves and gaping doors; weeds and yellow flowers before it; a stump of wall; then an open grass field,
// two white houses with almost blind walls, a cream one with a hipped red roof, a grey wall behind the grass. Guessed: depths and the backs.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { box, panel, at, quad, roof, floor, stop, pack } = street(kit), cream = '#e3dfc4';
  const weeds = (col, dots) => kit.paint(256, 64, g => { for (let i = 0; i < 190; i++) { const x = i * 71 % 256, h = 18 + i * 37 % 40; g.strokeStyle = col[i % col.length]; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x, 65); g.lineTo(x + i % 9 - 4, 64 - h); g.stroke(); if (dots && i % 5 === 1) { g.fillStyle = i % 4 > 1 ? '#f0b429' : '#e8cf4a'; g.beginPath(); g.arc(x + i % 9 - 4, 64 - h, 2.6, 0, 7); g.fill(); } } });
  const green = weeds(['#5f8a35', '#7da548', '#4c7430']), yellow = weeds(['#6d9038', '#84a344', '#567c2f'], true);
  const lawn = kit.paint(128, 128, g => { g.fillStyle = '#7f9a4c'; g.fillRect(-3, -3, 134, 134); for (let i = 0; i < 200; i++) { g.fillStyle = ['#8fab57', '#6d8a3e', '#a39a66', '#9bb35e'][i % 4]; g.fillRect(i * 47 % 128, i * 29 % 128, 5, 3); } });
  floor(-50, 37, -26, -.4, .06, white, { cell: lawn, su: 6, sv: 6 });
  for (const [l, r, z, h, c] of [[13, 37, -1.6, .7, yellow], [13, 37, -3.4, .8, green], [-24, 12, -1, .7, green], [-50, -24, -2.4, .9, green], [-24, 12, -6.4, .9, green]]) panel(l, r, -.1, h, z, white, { cell: c, kind: 'cut', su: 4 });
  // long empty house
  box(14, 36, -.5, 3.1, -13, -7, cream); panel(14, 36, 0, 3.05, -6.96, white, { cell: kit.paint(256, 128, g => { g.fillStyle = cream; g.fillRect(-3, -3, 262, 134); g.fillStyle = '#8a8f8c'; for (const x of [12, 100, 190]) g.fillRect(x, 10, 48, 9); g.fillStyle = '#3a3d3b'; g.fillRect(20, 40, 36, 88); g.fillRect(104, 48, 44, 40); g.fillRect(200, 40, 34, 88); g.fillStyle = '#6a7a80'; g.fillRect(200, 40, 14, 88); g.fillStyle = '#6d6a5426'; for (let i = 0; i < 26; i++) g.fillRect(i * 67 % 256, 0, 4, 20 + i * 31 % 90); g.fillStyle = '#b3ab8e'; g.fillRect(-3, 112, 262, 20); }), su: 7.3, sv: 3.05 });
  const iron = kit.paint(128, 64, g => { g.fillStyle = '#9a9994'; g.fillRect(-3, -3, 134, 70); g.fillStyle = '#75746f'; for (let x = 0; x < 128; x += 8) g.fillRect(x, -3, 3.4, 70); g.fillStyle = '#5d5a5333'; g.fillRect(-3, 40, 134, 12); });
  quad([13.4, 3, -5.8], [36.6, 3, -5.8], [36.6, 4, -10], [13.4, 4, -10], white, { cell: iron, su: 4, sv: 5 }); quad([36.6, 3, -14], [13.4, 3, -14], [13.4, 4, -10], [36.6, 4, -10], '#8b8a85'); quad([36.6, 2.96, -5.8], [13.4, 2.96, -5.8], [13.4, 3.96, -10], [36.6, 3.96, -10], '#5f5d58');
  for (const x of [14, 36]) at(x, 0, -10, x > 20 ? Math.PI / 2 : -Math.PI / 2, () => quad([-3, 3, .02], [3, 3, .02], [0, 4, .02], [0, 4, .02], cream)); box(10.8, 13, -.3, 2.1, -8, -7.7, '#c8c2ae');
  // white houses, cream house with the red roof, grey wall
  box(-22, -9, -.5, 7.2, -26, -13, '#eceef0'); const blind = kit.paint(256, 128, g => { g.fillStyle = '#eceef0'; g.fillRect(-3, -3, 262, 134); g.fillStyle = '#8b9094'; g.fillRect(34, 30, 24, 28); g.fillStyle = '#3f464b'; g.fillRect(37, 33, 18, 22); g.fillStyle = '#d9dcde'; g.fillRect(110, 34, 26, 16); g.fillStyle = '#c4c8ca'; for (let i = 0; i < 6; i++) g.fillRect(i * 43, 90 + i * 7 % 20, 30, 1.4); }); panel(-22, -9, 0, 7.2, -12.96, white, { cell: blind }); at(-9, 0, -19.5, Math.PI / 2, () => panel(-6.5, 6.5, 0, 7.2, .03, white, { cell: blind }));
  const face = kit.paint(192, 96, g => { g.fillStyle = '#e8e0c2'; g.fillRect(-3, -3, 198, 102); g.fillStyle = '#b3ab90'; g.fillRect(-3, 42, 198, 3); g.fillStyle = '#4a4a42'; g.fillRect(120, 16, 24, 26); g.fillRect(56, 52, 20, 22); g.fillStyle = '#cfc7a8'; for (let x = 124; x < 144; x += 6) g.fillRect(x, 16, 1.6, 26); });
  box(-36, -24.5, -.5, 5.6, -23, -11, '#e8e0c2'); panel(-36, -24.5, 0, 5.6, -10.96, white, { cell: face }); at(-24.5, 0, -17, Math.PI / 2, () => panel(-6, 6, 0, 5.6, .03, white, { cell: face })); roof(-36.5, -24, -23.5, -10.5, 5.6, 2.8, '#c4503f');
  box(-50, -36, -.3, 2, -12, -11.8, '#a9aaa6'); stop(-50, -12.1, -36, -12.1, -36, -11.7, -50, -11.7);
  return pack();
};
