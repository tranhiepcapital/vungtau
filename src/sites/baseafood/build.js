// Seen: glazed corner behind two steel columns, green glass, thin cream floors, broad cream band with the company's name, open yellow beams on the roof; white wing on Trưng Nhị with yellow letters, three bands of windows, green shop glass.
// Guessed: the two back sides, depth of the open corner. The yellow letters of the wing are only partly readable and are left out.
import { front, white } from '../front.js';
import plan from './plan.js';

export default kit => {
  const T = front(kit), { root, panel, box, sign, cyl, at, quad, land } = T, R = plan.houses[0].ring, P = []; for (let i=0;i<R.length;i+=2) P.push([R[i]-plan.at[0],R[i+1]-plan.at[1]]);
  const cream='#f6f4e8', gold='#e3bb49', H=16.4, y0=land(0,0);
  const cx=P.reduce((s,p)=>s+p[0],0)/P.length, cz=P.reduce((s,p)=>s+p[1],0)/P.length;
  // an edge as a frame: x to the right as seen from outside, +z outwards
  const edge = (p,q,f) => { let [a,b]=[p,q]; const n=(a,b)=>[-(b[1]-a[1]),b[0]-a[0]]; let [nx,nz]=n(a,b); if (nx*((a[0]+b[0])/2-cx)+nz*((a[1]+b[1])/2-cz)<0) { nx=-nx; nz=-nz; } const l=Math.hypot(nx,nz), t=Math.atan2(nx,nz), rx=Math.cos(t), rz=-Math.sin(t); if ((b[0]-a[0])*rx+(b[1]-a[1])*rz<0) [a,b]=[b,a]; at(a[0],y0,a[1],t,()=>f(l)); };
  const glass = kit.paint(192,192,g => { g.fillStyle='#1d5a50'; g.fillRect(-2,-2,196,196); for (let i=0;i<4;i++) for (let j=0;j<4;j++) { g.fillStyle=['#2f7f70','#27695e','#3a8e7d'][(i*2+j)%3]; g.fillRect(i*48+3,j*48+3,42,42); } });
  const wing = kit.paint(256,384,g => { g.fillStyle='#f1efe8'; g.fillRect(-2,-2,260,388); g.fillStyle='#3c4a50'; for (let i=0;i<5;i++) g.fillRect(20+i*46,28,18,16); for (let i=0;i<6;i++) g.fillRect(16+i*40,92,14,40); g.fillStyle='#8f9ba3'; g.fillRect(-2,146,260,26); g.fillStyle='#36474e'; g.fillRect(14,182,228,44); g.fillStyle='#f1efe8'; for (let x=52;x<240;x+=38) g.fillRect(x,182,4,44); g.fillStyle='#1f6b5e'; g.fillRect(10,250,236,48); g.fillRect(10,318,236,60); g.fillStyle='#f1efe8'; for (let x=68;x<240;x+=59) g.fillRect(x,250,7,130); });
  const E = P.map((p,i) => [p,P[(i+1)%P.length]]);
  E.forEach(([p,q],i) => edge(p,q,L => {
    if (i===1||i===2) { // the open corner
      panel(0,L,0,11.6,-.9,'#ffffff',{cell:glass,su:4.2,sv:3.9,glow:.3}); for (const y of [3.8,7.6]) box(0,L,y,y+.45,-.95,.1,cream); box(0,L,-1,.5,-1,.5,'#6a3f33');
      box(0,L,11.4,13.8,-1,.35,cream); box(0,L,13.8,14.05,-1.1,.6,gold); box(0,L,H-.5,H,-.6,.5,gold); for (let k=0;k<=3;k++) { const x=.3+(L-.6)*k/3; box(x-.25,x+.25,14,H-.4,-.5,0,'#b98a4a'); }
      for (const x of i===2?[3.2]:[1.6,L-1.6]) { cyl(x,-1,10.2,1,.62,.62,14,'#aeb4b6'); cyl(x,10.2,11.4,1,.24,.24,8,'#c6cacb'); cyl(x,9.7,10.5,1,.66,.86,14,'#8f9698'); T.post(x,1,.7); }
    } else if (i===3) { panel(0,L,0,H-.6,.02,'#ffffff',{cell:wing,su:10,sv:H-.6,glow:.2}); box(0,L,H-.6,H,-.5,.3,white); box(0,L,3.7,3.95,0,1.2,'#dfe5e2'); box(0,L,11.6,11.8,0,.3,cream); }
    else { panel(0,L,0,H-.6,0,'#ffffff',{cell:wing,su:10,sv:H-.6,glow:.15}); box(0,L,H-.6,H,-.4,.1,white); }
  }));
  // name on the band; it runs over both faces of the corner, broken where the photograph shows "BIẾN / XNK"
  const name=['CÔNG TY CP CHẾ BIẾN XNK','THỦY SẢN BÀ RỊA - VŨNG TÀU'];
  edge(...E[2],L => sign(name[0],.6,L-.4,12.2,1,.38,cream,'#b8862e')); edge(...E[1],L => sign(name[1],.4,L-.6,12.2,1,.38,cream,'#b8862e'));
  T.plan(P,y0+13.4,y0+13.8,'#cfcabb'); kit.wall(T.world(P.flat()));
  return root;
};
