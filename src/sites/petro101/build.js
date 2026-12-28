// Seen: white canopy edge with the mark and PETROLIMEX in blue on the front and the side, orange and blue slope below, deep blue columns, white shop with a brown hipped roof, tall price board with green figures, yellow barriers.
// Guessed: depth, number of dispensers; the figures of the price board stand for no real price.
import { drawLogo, logoBoard } from '../logo.js';
import { station, petrolimex } from '../fuel.js';

export const logos = ['petrolimex-mark-c', 'petrolimex-full-c'];
export default kit => {
  const P = petrolimex(kit,'#f4f5f5'), blue = '#1b4ea0';
  const T = station(kit, { apron: [[-11,-9],[17.4,-9],[17.4,3.2],[-11,3.2]], floor: '#807e7a',
    canopy: { l: -6.7, r: 6.7, b: -8.8, y: 4.75, soffit: '#e4e7e8', bands: [[.16,blue,-.35],[.16,'#ef7a22',-.15],[1.1,'#f4f5f5']] },
    columns: { xs: [-4.2,4.2], zs: [-2,-7], w: .62, col: '#263f8f' },
    pumps: { at: [[0,-2.4],[0,-6.6]], n: 3, logo: P, head: '#1b4ea0' },
    shop: { l: -6.4, r: 15, b: -16, f: -9, h: 3.6, wall: '#f0eeea', hip: [2.3,'#7a5344'] } });
  const { root, box } = T;
  const name = (l,r) => { logoBoard(T,kit,'petrolimex-full-c','PETROLIMEX',l,r,5.12,.92,.03,'#f4f5f5',blue,[.98,.96]); };
  name(-3.6,2.9); T.at(6.7,0,-4.4,Math.PI/2,() => name(-3.4,3)); T.at(-6.7,0,-4.4,-Math.PI/2,() => name(-3.4,3));
  const face = kit.paint(176,512,g => { g.fillStyle = blue; g.fillRect(-4,-4,184,520); g.fillStyle = '#f4f5f5'; g.fillRect(-4,-4,184,150); drawLogo(kit,g,'petrolimex-mark-c',[28,14,120,116]); g.textAlign = 'center'; g.textBaseline = 'middle';
    ['RON 95-V','RON 95-III','DO 0,05S'].forEach((t,i) => { const y = 176+i*108; g.fillStyle = '#fff'; g.font = 'bold 26px Arial, sans-serif'; g.fillText(t,88,y); g.fillStyle = '#0c1a16'; g.fillRect(18,y+18,140,52); g.fillStyle = '#55e07f'; g.font = 'bold 42px "Courier New", monospace'; g.fillText('88.88',88,y+46); }); });
  T.pylon({ x: -7.6, z: 2.7, w: 1.7, y0: 1, y1: 6.2, cell: face, frame: '#e9ecec', turn: Math.PI/2 });
  for (let i=0;i<3;i++) { const l = -10.4+i*1.7; T.at(l,0,-7.6,0,() => { for (const y of [.25,.95]) box(0,1.5,y,y+.07,-.04,.04,'#eeb620'); for (let k=0;k<5;k++) box(k*.36,k*.36+.05,0,1,-.03,.03,'#eeb620'); }); } T.stop(-10.4,-7.7,-5.5,-7.7,-5.5,-7.5,-10.4,-7.5);
  return root;
};
