// Seen: one long storey in lime green, peeling at the foot, cream brown posts standing out, green sheet roof on brackets, small barred windows, two tall barred doors,
// small blue board with white letters in the middle bay, a row of vent holes above it. The last figure of the name is cut off by a post in both photographs: only its round left edge shows,
// and the map has a Mầm Non 1/6. Guessed: the depth, the figure 6. The small second line is unreadable and left out.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const T = street(kit), { box, panel, quad, beam, stop, pack } = T, green = '#7fc03c', post = '#c3a693', H = 3.9;
  const wall = kit.paint(256, 128, g => { g.fillStyle = green; g.fillRect(-3, -3, 262, 134); g.fillStyle = '#74b234'; g.fillRect(-3, 0, 262, 10);
    for (const [x, w, h] of [[18, 34, 14], [70, 22, 9], [128, 46, 19], [196, 30, 11]]) { for (let k = 0; k < 9; k++) { g.fillStyle = ['#b9bdac', '#a4a99a', '#cfd1c4'][k % 3]; g.beginPath(); g.ellipse(x + w * (k * .37 % 1), 119 - h * (k * .61 % 1) * .8, w * .2, h * .22, k, 0, 7); g.fill(); } }
    g.fillStyle = '#6d7a52'; g.fillRect(-3, 122, 262, 9); });
  box(-7, 7, -.5, H, -5.5, -.02, green); panel(-7, 7, 0, H, 0, white, { cell: wall, su: 7, sv: H });
  for (const x of [-6.85, -3.75, -1.6, 2.15, 4.3, 6.85]) box(x - .17, x + .17, -.4, H, 0, .3, post);
  const grid = kit.paint(96, 96, g => { g.fillStyle = '#3c4a48'; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#f1f2ee'; for (let i = 0; i <= 6; i++) g.fillRect(i * 15.4, 0, 3, 96); for (const y of [0, 31, 62, 92]) g.fillRect(0, y, 96, 4); });
  const gate = kit.paint(96, 144, g => { g.fillStyle = '#4b5a45'; g.fillRect(-3, -3, 102, 150); g.fillStyle = '#7a5f42'; for (const x of [12, 38, 66]) g.fillRect(x, 26, 14, 118); g.fillStyle = '#eef0ea'; for (let i = 0; i <= 7; i++) g.fillRect(i * 13.2, 0, 3.4, 144); for (const y of [0, 70, 139]) g.fillRect(0, y, 96, 4); });
  const vents = kit.paint(128, 24, g => { g.fillStyle = '#3b4a24'; for (let i = 0; i < 6; i++) for (const y of [2, 13]) { g.fillRect(6 + i * 21, y, 5, 8); g.fillRect(13 + i * 21, y, 5, 8); } });
  for (const x of [-5.3, 5.55]) { panel(x - .6, x + .6, 1.1, 2.45, .03, white, { cell: grid }); panel(x - .75, x + .75, 2.85, 3.1, .03, white, { cell: vents, kind: 'cut', fine: true }); }
  for (const [l, r] of [[-3.55, -1.8], [2.35, 4.1]]) panel(l, r, .05, 2.75, .04, white, { cell: gate });
  panel(-1, 1.5, 3.02, 3.26, .03, white, { cell: vents, kind: 'cut', fine: true });
  box(-1.35, 1.95, 2.05, 2.92, .02, .09, '#1c5fa6');
  panel(-1.33, 1.93, 2.07, 2.9, .1, white, { glow: .35, cell: kit.paint(512, 130, g => { g.fillStyle = '#1c62ac'; g.fillRect(-4, -4, 520, 138); g.fillStyle = '#e8eef4'; g.textAlign = 'center'; g.font = 'bold 50px Georgia, serif'; g.fillText('TRƯỜNG MẦM NON 1 THÁNG 6', 256, 80, 484); }) });
  // sheet roof, low at the street, on brackets
  const sheet = kit.paint(96, 32, g => { g.fillStyle = '#dfe3de'; g.fillRect(-3, -3, 102, 38); g.fillStyle = '#aab3ac'; for (let i = 0; i < 6; i++) g.fillRect(i * 16, -3, 5, 38); });
  quad([-7.2, H + .02, .85], [7.2, H + .02, .85], [7.2, H + 1.1, -5.5], [-7.2, H + 1.1, -5.5], white, { cell: sheet, su: 2.4, sv: 3 }); quad([-7.2, H + 1.08, -5.5], [7.2, H + 1.08, -5.5], [7.2, H, .85], [-7.2, H, .85], '#7d8a80');
  box(-7.2, 7.2, H - .06, H + .08, .8, .9, '#3f7f56'); for (const x of [-6.85, -3.75, -1.6, 2.15, 4.3, 6.85]) beam([x, H - .55, .3], [x, H - .02, .8], .05, .05, '#4a4f4a');
  for (const x of [-7.02, 7.02]) quad(...(x < 0 ? [[x, H - .1, -5.5], [x, H - .1, 0], [x, H + .15, 0], [x, H + 1.08, -5.5]] : [[x, H - .1, 0], [x, H - .1, -5.5], [x, H + 1.08, -5.5], [x, H + .15, 0]]), green);
  stop(-7, -5.5, 7, -5.5, 7, .3, -7, .3);
  return pack();
};
