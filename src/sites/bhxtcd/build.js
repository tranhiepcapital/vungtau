import { white } from '../front.js';
import { street } from '../streetfront.js';
import { drawLogo } from '../logo.js';

export const logos = ['bhx-full-w'];
export default kit => {
  const s = street(kit), { root, box, panel, text, bars, beam, slab, pack } = s, green = '#0b8a43', yel = '#f6d500';
  const board = kit.paint(640, 270, g => { const c = g.createLinearGradient(0, 0, 0, 270); c?.addColorStop(0, '#a3b233'); c?.addColorStop(.45, '#7f9f3a'); c?.addColorStop(1, '#2f7f45'); g.fillStyle = c; g.fillRect(-3, -3, 646, 276); g.fillStyle = 'rgba(20,60,30,.35)'; for (let x = 0; x < 640; x += 64) g.fillRect(x, -3, 2, 276); for (let y = 0; y < 270; y += 68) g.fillRect(-3, y, 646, 2);
    if (!drawLogo(kit, g, 'bhx-full-w', [26, 60, 588, 130])) { g.fillStyle = yel; g.font = 'bold 74px Arial, sans-serif'; g.fillText('Bách hóa XANH', 40, 160); } });
  box(-5, 6.4, -.6, 7.4, -14, -.6, '#e4e6de'); box(-5, 6.4, 3.2, 8, -.6, 0, green); panel(-5, 6.4, 3.2, 8, .03, white, { cell: board, glow: .6 });
  box(-5, 6.4, 2.95, 3.2, -.6, 1.5, green); panel(-5, 6.4, 2.6, 3, 1.52, green); panel(-4.7, 6.1, .05, 2.95, -.55, '#c9d8cc', { glow: .7 }); for (const x of [-5, -1.3, 2.4, 6]) box(x, x + .4, -.5, 3.2, -.6, -.3, yel); for (const x of [-4.2, 3]) panel(x, x + 2.9, .1, 1.2, -.5, '#d8462c', { glow: .4 });
  box(6.6, 11.6, -.6, 5, -7.4, -.6, '#d9cfb8'); box(6.6, 11.6, 3.1, 5.6, -.6, -.2, '#f1e6c4'); text('BIA HƠI HÀ NỘI', 9.1, 4.85, -.15, 4.6, .65, '#c4242c', { glow: .5 }); text('QUÁN NHÀ', 9.1, 4.05, -.15, 4, .75, '#24408c', { glow: .5 }); text('MÓN NHẬU TƯƠI NGON', 9.1, 3.55, -.15, 4.4, .42, '#2f8a94');
  slab([[6.6, 2.95], [11.6, 2.95], [11.6, 3.1], [6.6, 3.1]], -.4, 1.6, '#2f8a4a'); panel(6.6, 11.6, 2.6, 3, 1.62, '#2f8a4a'); panel(6.7, 11.5, .05, 2.9, -.55, '#4a3a2e', { glow: .4 }); for (const x of [6.7, 9, 11.4]) box(x, x + .2, -.4, 3, -.4, -.2, '#d9cfb8');
  return pack();
};
