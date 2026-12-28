// Seen: dark blue edge with the name in white, copper band below, dark blue columns, inner board, blue price board with the mark of Thành Châu Phát, white house with battlements, green billboard, open forecourt.
// Guessed: length of the canopy to the right (outside the pictures), depth, the shop, numbers of dispensers.
import { station, board } from '../fuel.js';
import { white } from '../front.js';

export default kit => {
  const blue = '#1c4f96';
  const T = station(kit, { apron: [[-14.5,-6.2],[11.5,-6.2],[11.5,10.4],[-14.5,10.4]], floor: '#7f7e7b',
    canopy: { l: -10.7, r: 10.7, b: -7.2, y: 4.9, ribs: true, soffit: '#cfd3d4', bands: [[.62,'#a5613d'],[1.35,blue,.06]] },
    columns: { xs: [-5.4,1.4,8.4], zs: [-2.2,-6.4], w: .55, col: '#23508f' },
    pumps: { at: [[-2,-2.6],[5,-2.6]], n: 3, face: '#1f59a8' },
    shop: { l: -9.5, r: 10.7, b: -13, f: -7.3, h: 6, wall: '#e4e2dc' } });
  const { root, box, panel, sign } = T;
  const mark = kit.paint(96,96,g => { g.fillStyle = '#f7f6f0'; g.fillRect(-4,-4,104,104); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = blue; g.font = 'bold 58px Arial, sans-serif'; g.fillText('TP',48,58); g.strokeStyle = '#d63a2b'; g.lineWidth = 8; g.beginPath(); g.arc(50,58,26,.5,3.4); g.stroke(); g.fillStyle = '#ef8a2b'; g.beginPath(); g.moveTo(24,30); g.quadraticCurveTo(16,16,28,6); g.quadraticCurveTo(38,18,30,30); g.fill(); });
  panel(-10.3,-9.2,5.68,6.72,.09,'#ffffff',{ cell: mark, glow: .85 }); sign('CỬA HÀNG XĂNG DẦU NGỌC PHƯƠNG LINH 02',-8.8,7.6,5.66,.96,.09,blue);
  box(-5.1,8.1,3.5,4.7,-2.36,-2.1,blue); sign('CỬA HÀNG XĂNG DẦU NGỌC PHƯƠNG LINH 02',-4.4,7.8,3.68,.8,-2.07,blue);
  // price board at the kerb by the far end
  const face = kit.paint(200,384,g => { g.fillStyle = '#1d63b8'; g.fillRect(-4,-4,208,392); g.fillStyle = '#f7f6f0'; g.beginPath(); g.roundRect?.(58,20,84,84,10); g.fill(); g.fillStyle = blue; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 44px Arial, sans-serif'; g.fillText('TP',100,64); g.fillStyle = '#fff'; g.font = 'bold 27px "Helvetica Neue", Arial, sans-serif'; ['RON 95-III','DO 0,05S-II','DẦU NHỚT'].forEach((t,i) => g.fillText(t,100,156+i*48)); g.fillRect(24,124,152,3); g.fillRect(24,284,152,3); g.fillText('6h00 - 20h30',100,318); });
  T.pylon({ x: -8.2, z: 9.2, w: 1.5, y0: 2, y1: 5, cell: face, frame: '#d9dcdd', turn: Math.PI/2 });
  // white house beyond the canopy: its wall towards the station is what one sees
  const a = kit.site.at, t = kit.site.turn, L = (x,z) => { const u = x-a[0], v = z-a[1]; return [u*Math.cos(t)-v*Math.sin(t),u*Math.sin(t)+v*Math.cos(t)]; };
  const ring = kit.site.houses[1].ring, p = []; for (let i=0;i<ring.length;i+=2) p.push(L(ring[i],ring[i+1]));
  T.plan(p,-.4,10,'#f1f1ee'); const wall = (q,r) => { const n = [r[0]-q[0],r[1]-q[1]], l = Math.hypot(...n), at = Math.atan2(-n[1],n[0]); T.at(q[0],0,q[1],at,() => {
    for (let i=0;i<Math.round(l/.9);i+=2) box(i*.9,i*.9+.9,10,10.5,-.2,.04,'#f1f1ee'); for (let f=0;f<3;f++) for (let i=0;i<Math.max(1,Math.round(l/2.6));i++) { const m = (i+.5)*l/Math.max(1,Math.round(l/2.6)); T.pane(m-.5,m+.5,1.2+f*3.1,1.3,.03,.3); } }); };
  const area = p.reduce((s,q,i) => { const r = p[(i+1)%p.length]; return s+q[0]*r[1]-r[0]*q[1]; },0), o = area > 0 ? [...p].reverse() : p; o.forEach((q,i) => wall(q,o[(i+1)%o.length]));
  // green billboard and low fence closing the yard on the far side
  box(-13.4,-13.3,1.2,3.4,-5.4,-1.2,'#2d6a45'); T.at(-13.28,0,-3.3,Math.PI/2,() => panel(-2.05,2.05,1.25,3.35,0,'#2f7a4c')); for (const z of [-5,-1.6]) { box(-13.42,-13.3,-.3,1.3,z-.05,z+.05,white); }
  T.stop(-13.5,-6,-13.2,-6,-13.2,1.5,-13.5,1.5); for (let i=0;i<16;i++) box(-13.38,-13.34,0,1.15,-6+i*.5,-5.95+i*.5,'#dfe5e2'); box(-13.4,-13.32,1.1,1.18,-6,1.5,'#dfe5e2');
  return root;
};
