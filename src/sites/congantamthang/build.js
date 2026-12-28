// Seen: cream posts with sunk white panels and caps, grey iron gate with spikes, wall of white and cream panels under a toothed tile edge, navy XPAD board on the grey post at the east end;
// behind it a cream house of three storeys with peach piers, pale blue windows, white balconies, a middle bay under a pointed gable and a grey band over the ground floor.
// Guessed: the west part of the house behind the trees, its depth, the yard. Left out: slogans hung on the wall, flags. No board with the name of the police shows in any photograph, so none is made.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const T = street(kit), { box, panel, quad, stop, pack, post } = T, cream = '#f3e3c2', peach = '#e8b887', yellow = '#ecca86', L = -17, R = 7, F = -9, H = 10.6;
  // house
  box(L, R, -.5, H, -21, F, cream); box(L - .5, R + .5, H, H + .28, -21.4, F + .9, '#e2c79f'); box(L, R, 3.05, 3.75, F, F + .12, '#8f9499');
  const win = kit.paint(128, 128, g => { g.fillStyle = cream; g.fillRect(-3, -3, 134, 134); g.fillStyle = peach; g.fillRect(-3, -3, 13, 134); g.fillRect(118, -3, 13, 134); g.fillStyle = white; g.fillRect(24, 14, 80, 96); g.fillStyle = '#7fa7bb'; for (const x of [28, 48, 68, 87]) g.fillRect(x, 18, 14, 88); g.fillStyle = '#ffffff66'; g.fillRect(24, 44, 80, 3); });
  const mid = -5, half = 2.6;
  for (const [a, b, n] of [[L, mid - half, 3], [mid + half, R, 3]]) for (const y of [3.75, 7.15]) panel(a, b, y, y + 3.35, F + .03, white, { cell: win, su: (b - a) / n, sv: 3.35 });
  for (const [a, b, n] of [[L, mid - half, 3], [mid + half, R, 3]]) { panel(a, b, .1, 3.05, F + .03, white, { cell: win, su: (b - a) / n, sv: 3 }); }
  // balconies of the upper floors
  const rail = T.bars('#e9ebe6', 9); for (const [a, b] of [[L + .2, mid - half - .2], [mid + half + .2, R - .2]]) for (const y of [3.75, 7.15]) { box(a, b, y - .12, y + .06, F, F + .95, white); panel(a, b, y + .06, y + .95, F + .92, white, { cell: rail, kind: 'cut', su: 2, sv: .9 }); for (const x of [a, b]) box(x - .05, x + .05, y, y + .98, F, F + .95, white); }
  // middle bay with tall glass and pointed gable
  box(mid - half, mid + half, -.5, H + .3, F, F + 1.1, cream); for (const x of [mid - half, mid - .9, mid + .9, mid + half]) box(x - .2, x + .2, -.4, H + .2, F + 1.1, F + 1.28, peach);
  const tall = kit.paint(64, 192, g => { g.fillStyle = white; g.fillRect(-3, -3, 70, 198); g.fillStyle = '#6f9db6'; for (let i = 0; i < 6; i++) for (const x of [4, 35]) g.fillRect(x, 4 + i * 31, 25, 27); });
  for (const x of [mid - 1.75, mid, mid + 1.75]) panel(x - .62, x + .62, 3.9, 9.9, F + 1.13, white, { cell: tall, kind: 'gloss' }); panel(mid - .65, mid + .65, .05, 2.9, F + 1.13, '#53717f', { kind: 'gloss' });
  quad([mid - half - .5, H + .28, F + 1.4], [mid + half + .5, H + .28, F + 1.4], [mid, H + 2.5, F + 1.4], [mid, H + 2.5, F + 1.4], cream);
  quad([mid - half - .5, H + .28, F + 1.45], [mid, H + 2.55, F + 1.45], [mid, H + 2.55, F - 4], [mid - half - .5, H + .28, F - 4], '#dcae80'); quad([mid, H + 2.55, F + 1.45], [mid + half + .5, H + .28, F + 1.45], [mid + half + .5, H + .28, F - 4], [mid, H + 2.55, F - 4], '#dcae80');
  stop(L, -21, R, -21, R, F, L, F);

  // fence
  const pier = (x, h = 2.75) => { box(x - .27, x + .27, -.5, h, -.27, .27, yellow); box(x - .36, x + .36, h, h + .16, -.36, .36, white); box(x - .3, x + .3, h + .16, h + .27, -.3, .3, '#d9b06e'); panel(x - .15, x + .15, .7, h - .25, .28, white); panel(x - .22, x + .22, -.05, .45, .28, '#c98f63'); };
  const piece = (a, b) => { box(a, b, -.5, 2, -.11, .11, '#ece4d2'); box(a, b, -.5, .5, .11, .15, '#c98f63'); const n = Math.max(1, Math.round((b - a) / 1.7)), d = (b - a) / n; for (let i = 0; i < n; i++) panel(a + i * d + .15, a + (i + 1) * d - .15, .65, 1.8, .125, '#f7f4ec'); panel(a, b, 2, 2.3, .03, white, { cell: teeth, kind: 'cut', su: 1.2, sv: .3 }); panel(b, a, 2, 2.3, .03, white, { cell: teeth, kind: 'cut', su: 1.2, sv: .3 }); };
  const teeth = kit.paint(96, 24, g => { g.fillStyle = '#c9a06a'; g.fillRect(-3, 14, 102, 13); for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(i * 16 + 1, 15); g.lineTo(i * 16 + 8, 1); g.lineTo(i * 16 + 15, 15); g.fill(); } });
  for (const x of [8.5, 5.2, 1.6, -1.6, -5.2, -8.4, -11.8]) pier(x, x === 1.6 || x === -1.6 ? 3 : 2.75);
  for (const [a, b] of [[5.47, 8.23], [1.87, 4.93], [-4.93, -1.87], [-8.13, -5.47], [-11.53, -8.67], [-15.1, -12.07]]) piece(a, b);
  const iron = kit.paint(128, 128, g => { g.fillStyle = '#6f757b'; for (let i = 0; i < 12; i++) { g.fillRect(4 + i * 10.6, 12, 3, 116); g.beginPath(); g.moveTo(2 + i * 10.6, 14); g.lineTo(5.5 + i * 10.6, 1); g.lineTo(9 + i * 10.6, 14); g.fill(); } g.fillRect(-2, 26, 132, 5); g.fillRect(-2, 74, 132, 5); g.fillRect(-2, 120, 132, 6); });
  for (const z of [.02, -.02]) panel(z > 0 ? -1.33 : 1.33, z > 0 ? 1.33 : -1.33, .08, 2.5, z, white, { cell: iron, kind: 'cut' });
  stop(-18.3, -.15, 8.7, -.15, 8.7, .15, -18.3, .15);
  // XPAD board on the grey post of the east gate
  box(-15.9, -15.1, -.5, 3.1, -.35, .25, '#a4a7a9'); box(-18.3, -15.9, .55, 3.05, .05, .2, '#1b2340');
  panel(-18.27, -15.93, .58, 3.02, .21, white, { glow: .35, cell: kit.paint(256, 266, g => { g.fillStyle = '#1b2340'; g.fillRect(-4, -4, 264, 274); g.fillStyle = '#ccd2dc'; g.textAlign = 'center'; g.font = '600 74px Arial, sans-serif'; g.fillText('XPAD', 132, 128, 214); }) });
  box(-18.35, -18.05, -.5, 3.1, -.3, .05, '#a4a7a9');
  return pack();
};
