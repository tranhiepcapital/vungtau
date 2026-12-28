// Seen: mint wings of three storeys with an open top floor under a dark sheet roof on trusses, blank ends to the street, mint wall, curved low part between the wings, blue-green gate, white house with pink edges and a red fence with white bars.
// Guessed: length of the wings (from the map), the rear, spacing of the windows; no name board is legible, so none is shown.
import { yard } from '../yardwall.js';
import { white } from '../front.js';

export default kit => {
  const T = yard(kit), { root, box, panel, run, pic, side, beam, land } = T, mint = '#a5dfc3', dark = '#59666c', red = '#a5402f', pink = '#d92f68';
  const bay = T.bay({ wall: mint, frame: '#eef4f0', k: 4, sill: '#8fcdb0', lo: .34, hi: .82, l: .1, r: .9 });
  function wing(l,r,b,f,rows) {
    const y = land((l+r)/2,f); box(l,r,y-1,y+9.8,b,f,mint); for (const x of [[l-.03,-1],[r+.03,1]]) side(b,f-1.4,y+.3,y+9.6,...x,bay,3.1,3.1);
    // open top floor: rail, posts, trusses, sheet roof
    for (const [p,q] of [[[l,f],[r,f]],[[l,b],[l,f]],[[r,f],[r,b]]]) { beam([p[0],y+10.75,p[1]],[q[0],y+10.75,q[1]],.12,.12,mint); beam([p[0],y+10.25,p[1]],[q[0],y+10.25,q[1]],.05,.7,'#8c989b'); }
    const m = (l+r)/2; for (let i=0;i<=rows;i++) { const z = b+(f-b)*i/rows; for (const x of [l+.15,r-.15]) box(x-.15,x+.15,y+9.8,y+12.4,z-.15,z+.15,mint); if (i%2 === 0 || !T.small) { beam([l,y+12.4,z],[r,y+12.4,z],.1,.1,dark); beam([l,y+12.4,z],[m,y+13.9,z],.09,.09,dark); beam([r,y+12.4,z],[m,y+13.9,z],.09,.09,dark); if (!T.small) for (const s of [-1,1]) beam([m+s*(r-l)*.22,y+12.4,z],[m,y+13.8,z],.05,.05,dark,{ fine: true }); } }
    for (const s of [-1,1]) { const x = s < 0 ? l-.5 : r+.5; T.quad(...(s < 0 ? [[x,y+12.3,b],[x,y+12.3,f+.6],[m,y+14,f+.6],[m,y+14,b]] : [[x,y+12.3,f+.6],[x,y+12.3,b],[m,y+14,b],[m,y+14,f+.6]]),'#79868b',{ kind: 'cut' }); }
  }
  wing(10.4,19.4,-27,-6.6,5); wing(-18,-6.2,-38,-4.4,7);
  const y = land(2,-12); box(-6.2,10.4,y-1,y+9.4,-27,-13,mint); T.face(-6,10.3,y+.3,y+9.5,-12.96,bay,3.3,3.1);
  T.slab([[-5,y-.5],[9.6,y-.5],[9.6,y+4.2],...T.arch(2.3,14.6,y+4.2,1.7).reverse()],-13,-8.6,'#98d6b8');
  // mint wall along the street, gate between the wings
  run([[-18,0],[-1.6,0]],{ base: 2.3, col: '#aee5ca', cap: '#d5efe2', bay: 4 }); run([[4.8,0],[20,0]],{ base: 2.5, col: '#aee5ca', cap: '#d5efe2', bay: 4 });
  const g = land(1.6,0); for (const x of [-1.6,4.8]) { box(x-.3,x+.3,g-.4,g+3,-.4,.2,mint); box(x-.38,x+.38,g+3,g+3.12,-.48,.28,'#eef4f0'); T.post(x,-.1,.4); }
  T.at(-1.3,g,-.1,0,() => { for (const h of [.15,1.2,2.4]) box(0,5.8,h,h+.07,-.03,.03,'#3f9d9b'); panel(0,5.8,.15,1.25,.01,'#5bb3b0'); for (let i=0;i<=24;i++) box(i*.241-.02,i*.241+.02,.1,2.5,-.02,.02,'#3f9d9b'); }); T.stop(-1.3,-.2,4.5,-.2,4.5,0,-1.3,0);
  box(6.6,8.4,g+.7,g+2.1,.02,.1,'#2f7fb5'); panel(6.75,8.25,g+.85,g+1.95,.12,'#dfeaf0');
  // nursery school: white with pink edges, red fence with white bars
  const n = land(25,-5); box(20.6,29.4,n-1,n+11,-13,-4.6,'#f1f0ee'); box(20.3,29.7,n+11,n+11.25,-13.3,-4,'#6e6a6c');
  box(20.55,21.2,n+.5,n+11,-4.62,-4.5,pink); box(28.8,29.45,n+.5,n+11,-4.62,-4.5,pink);
  for (let f=0;f<3;f++) { for (const x of [22.3,25.7]) { T.pane(x,x+1.5,n+1.3+f*3.4,1.6,-4.55,.35); box(x-.2,x+1.7,n+3.1+f*3.4,n+3.22+f*3.4,-4.6,-4.35,pink); } if (f) for (let i=0;i<5;i++) box(21.9+i*1.45,22.25+i*1.45,n+.35+f*3.4,n+.7+f*3.4,-4.6,-4.52,pink); }
  run([[20.2,0],[29.8,0]],{ base: .75, col: red, cap: '#bb5542', fence: 1.55, bay: 3.2, cell: () => pic.bars('#f4f3f1',14,7), post: { w: .5, h: .25, col: red, cap: '#bb5542' } });
  return root;
};
