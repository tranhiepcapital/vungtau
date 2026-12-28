// Guessed: number of islands, rear of the shop. The bank's name on the cash machine cannot be read: left out. The yellow steel frames round the parked cars are left out.
import { station, petrolimex, board } from '../fuel.js';
import { drawLogo } from '../logo.js';

export const logos = ['petrolimex-mark-c', 'petrolimex-stack-c', 'petrolimex-full-c'];
export default kit => {
  const P = petrolimex(kit), navy = '#1b2a5e', W = '#f2f3f2';
  const T = station(kit, { apron: [[-5.6, -14.2], [4.9, -14.2], [4.9, 1], [-5.6, 1.1]], floor: '#6b6b6b',
    canopy: { l: -4.75, r: 4.75, b: -11.8, y: 5.4, ribs: true, bands: [[.34, '#e0672b', .02], [1.2, W, .04]] },
    columns: { xs: [-3.4, 3.4], zs: [-2.2, -9.6], w: .55, parts: [[.9, W], [.35, '#1d4fa5'], [1.5, W], [.4, '#1d4fa5'], [.9, W], [2, navy]] },
    pumps: { at: [[0, -2.2], [0, -9.6]], n: 3, logo: P }, shop: { l: -4.6, r: 4.8, b: -21.5, f: -14.25, h: 4, wall: '#efeeea' } });
  const { root, box, panel, sign, at } = T;
  const edge = m => kit.paint(560, 72, g => { g.fillStyle = W; g.fillRect(-3, -3, 566, 78); if (m) { g.fillStyle = '#1d4fa5'; g.beginPath(); g.moveTo(-3, 14); g.quadraticCurveTo(90, 20, 210, 75); g.lineTo(-3, 75); g.fill(); g.fillStyle = '#e0672b'; g.beginPath(); g.moveTo(40, 75); g.quadraticCurveTo(120, 10, 230, 2); g.quadraticCurveTo(190, 40, 250, 75); g.fill(); }
    const a = m ? 270 : 190; g.fillStyle = navy; g.fillRect(a, 8, 58, 56); drawLogo(kit, g, 'petrolimex-mark-c', [a + 8, 12, 42, 48]); g.fillStyle = navy; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = 'bold 42px "Helvetica Neue", Arial, sans-serif'; g.fillText('PETROLIMEX', a + 66, 38, m ? 218 : 290); });
  const south = edge(false), long = edge(true), y0 = 5.74, y1 = 6.94;
  panel(-4.79, 4.79, y0, y1, .06, '#ffffff', { cell: south, glow: .8 }); at(-4.79, 0, -5.9, -Math.PI / 2, () => panel(-5.94, 5.94, y0, y1, .02, '#ffffff', { cell: long, glow: .8 })); at(4.79, 0, -5.9, Math.PI / 2, () => panel(-5.94, 5.94, y0, y1, .02, '#ffffff', { cell: long, glow: .8 }));
  for (const z of [-2.2, -9.6]) { box(-3.4, 3.4, 4.35, 5.1, z - .2, z + .2, navy); sign('CỬA HÀNG XĂNG DẦU', -2.9, 2.9, 4.45, .55, z + .22, navy, '#dfe6f4'); }
  box(-4.7, 4.9, 3.2, 4.1, -14.3, -14.1, W); panel(-4.7, 4.9, 3.2, 3.5, -14.08, '#e0672b'); panel(-4.7, .5, 3.5, 4.1, -14.08, '#1d4fa5'); panel(1, 4, 3.55, 4.05, -14.06, '#c4264a', { glow: .4 });
  // price pylon and cash machine near the corner
  const rows = ['95-III', 'E5 RON 92-II', 'DO 0,001S-V', 'DO 0,05S-II'];
  const cell = kit.paint(110, 300, g => { g.fillStyle = navy; g.fillRect(-3, -3, 116, 306); g.fillStyle = '#26397c'; g.fillRect(18, 10, 74, 88); if (!drawLogo(kit, g, 'petrolimex-mark-c', [26, 14, 58, 80])) { g.fillStyle = '#ef7a22'; g.fillRect(36, 26, 30, 54); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = W; g.font = 'bold 15px "Helvetica Neue", Arial, sans-serif'; g.fillText('PETROLIMEX', 55, 112, 96);
    rows.forEach((t, i) => { const y = 128 + i * 42; g.fillStyle = i % 2 ? '#7cc9c4' : '#d8653a'; g.fillRect(6, y, 44, 32); g.fillStyle = '#0f1a18'; g.fillRect(54, y, 50, 32); g.fillStyle = '#49c25a'; g.font = 'bold 20px "Helvetica Neue", Arial, sans-serif'; g.fillText('88.88', 79, y + 17, 44); g.fillStyle = '#ffffff'; g.font = 'bold 10px "Helvetica Neue", Arial, sans-serif'; g.fillText(t, 28, y + 17, 40); }); });
  T.pylon({ x: 1.3, z: 13.7, w: 1.5, y0: 3.5, y1: 7.4, frame: navy, cell, turn: -.35 });
  at(4.3, 0, 19.4, -.35, () => { box(-1.25, 1.25, -.3, 2.55, -.75, .5, '#234f8e'); box(-1.35, 1.35, 2.5, 3.2, -.85, .75, W, { glow: .3 }); for (const s of [0, Math.PI]) at(0, 0, 0, s, () => { panel(-.55, -.35, 2.72, 2.98, s ? .87 : .77, '#2b7f94', { glow: .5 }); panel(-.9, .9, .5, 2.4, s ? .77 : .52, '#1a3a6c', { glow: .3 }); panel(-.4, .4, 1, 1.8, s ? .79 : .54, '#8fb3d6', { glow: .5 }); }); }); T.post(4.3, 19.4, 1.2);
  return root;
};
