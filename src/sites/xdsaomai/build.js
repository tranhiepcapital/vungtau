// Seen: pale blue canopy edge over an orange line, mark on a white square, columns blue below and white above, board with orange letters, cream shop, red banner, flag on the roof, wide concrete forecourt, shed with a blue strip on the left.
// Guessed: depth of the shop and of the canopy, rear side, second line of the shed's sign.
import { station, petrolimex } from '../fuel.js';

export const logos = ['petrolimex-mark-c'];
export default kit => {
  const P = petrolimex(kit);
  const T = station(kit, { apron: [[-14,-8.6],[14,-8.6],[14,6.2],[-14,8.2]], floor: '#73716c',
    canopy: { l: -5.2, r: 5.2, b: -8.6, y: 4.3, ribs: true, soffit: '#d9dcda', bands: [[.2,'#e8752a',.03],[1,'#78b2d3']] },
    columns: { xs: [-3.6,2.6], zs: [-1.3,-7], w: .5, parts: [[2.3,'#2c7fc0'],[.35,'#f2f1ed'],[2,'#2c7fc0']] },
    pumps: { at: [[-1,-2.4],[-1,-5.8]], n: 2, logo: P },
    shop: { l: -4.6, r: 6.6, b: -13, f: -8.6, h: 3.4, wall: '#efd99a', trim: '#e6d5a4', door: 3 } });
  const { root, box, panel, sign, land } = T;
  panel(-5.1,-4.2,4.62,5.42,.02,'#ffffff',{ cell: P, glow: .8 }); T.at(5.21,0,-.6,Math.PI/2,() => panel(-.42,.42,4.62,5.42,.02,'#ffffff',{ cell: P, glow: .8 }));
  sign('CỬA HÀNG XĂNG DẦU SAO MAI',-3.35,2.35,3.35,.72,-1.2,'#f4efe6','#dd5a1c'); box(-3.35,2.35,3.35,4.07,-1.4,-1.23,'#eee9df');
  box(2.9,5.6,3,3.8,-8.5,-8.4,'#b3202a'); box(-4.4,-1.2,2.6,3.2,-8.5,-8.42,'#c7262e');
  box(.4,.46,5.5,8.4,-4,-3.94,'#b9bcbd'); box(.46,1.7,7.5,8.3,-3.98,-3.96,'#c8202a');
  // shed on the left with the long strip, roofed bay on the right
  const y = land(-10,-5); box(-14,-6.9,y+2.5,y+3.2,-4.6,-4.4,'#2f73b5'); sign('CỬA HÀNG XĂNG DẦU SAO MAI',-13.8,-7.1,y+2.55,.6,-4.37,'#2f73b5');
  box(-14,-6.9,y+2.95,y+3.05,-9.5,-4.4,'#a9b2b5'); for (const x of [-13.8,-10.4,-7.1]) { box(x-.06,x+.06,y-.3,y+2.6,-4.6,-4.48,'#8d979b'); T.post(x,-4.5,.15); } box(-14,-6.9,y-.3,y+2.8,-9.6,-9.4,'#c9c6bd');
  const q = land(10,-9); T.slab([[8,q+3.1],[12.6,q+3.6],[12.6,q+3.68],[8,q+3.18]],-10,-5,'#a7a9a6'); for (const x of [8.3,12.3]) { box(x-.06,x+.06,q-.3,q+3.3,-7.6,-7.5,'#8d979b'); T.post(x,-7.5,.15); }
  // white neighbour with wide windows on the right (its use cannot be read in the pictures)
  const a = kit.site.at, t = kit.site.turn, L = (x,z) => { const u = x-a[0], v = z-a[1]; return [u*Math.cos(t)-v*Math.sin(t),u*Math.sin(t)+v*Math.cos(t)]; };
  for (const h of kit.site.houses.slice(1)) { const p = []; for (let i=0;i<h.ring.length;i+=2) p.push(L(h.ring[i],h.ring[i+1])); T.plan(p,-.5,h.h,'#eeece3'); T.plan(p.map(([x,z]) => [x,z]),h.h,h.h+.18,'#d9d8d0'); }
  const strip = (p,q,h,n) => { const l = Math.hypot(q[0]-p[0],q[1]-p[1]); T.at(p[0],0,p[1],Math.atan2(p[1]-q[1],q[0]-p[0]),() => { for (let i=0;i<n;i++) for (let y=.9;y<h-1.4;y+=2.9) T.pane(l*(i+.08)/n,l*(i+.92)/n,y,1.9,.04,.3); }); };
  strip(L(-2396.6,-5542.5),L(-2400.3,-5508.5),6.7,9); strip(L(-2400.3,-5508.5),L(-2395.3,-5508),6.7,2); strip(L(-2395.5,-5506.1),L(-2388.2,-5505.6),4.4,2);
  return root;
};
