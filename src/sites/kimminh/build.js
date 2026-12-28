// Brown arcade, paired glazing, Highlands Coffee boards and projecting oval entrance hood.
// Estimated mansard, upper floor spacing and return onto Trần Hưng Đạo.
import { front, white, ink } from '../front.js';
import { logoBoard } from '../logo.js';

export const logos = ['highlands-full-w'];

export default kit => {
  const T = front(kit), { root, box, pane, arch, slab, plan, at, cyl, text, post, rail } = T;
  const sand='#b3957e', stone='#795d51', cream='#e6e2da';
  const outline=[[-30.6,-22.35],[5,-22.35],[5,-5.85],[-24.6,-5.85],[-30.6,-10.2]];
  plan(outline,-1,5.6,stone);
  plan(outline,5.6,23.2,cream);
  plan(outline,23.2,24.82,'#696977');
  box(-16.9,5.1,-.9,16,-28.45,-22.55,'#d8d4ca');
  box(5.1,8,-.9,16,-26.4,-9.6,'#d8d4ca');
  for(let y=2;y<16;y+=3.3) pane(5.4,7.7,y,2,-9.55);
  for(let i=0;i<4;i++) {
    box(-6,5,.04,.22+i*.15,-4.45,-2.9-i*.35,'#827975');
  }
  at(5,0,-5.85,Math.PI/2,()=>{
    for(let j=0;j<4;j++) for(const x of [3,8,13]) pane(x-1,x+1,9.4+3.4*j,2.09,.06);
  });
  function bays(n,w) {
    const end=n*w;
    for(let i=0;i<n;i++) {
      const x=(i+.5)*w,l=x-w/2+.24,r=x+w/2-.24;
      pane(l,r,.12,4.78,.055,i>=n-3 ? .66:.24);
      slab([...arch(x,r-l,3.2,1.6),[r,5.6],[l,5.6]],.1,1.52,sand);
      for(const u of [l-.11,r+.11]) {
        box(u-.12,u+.12,-.5,5.6,.08,1.52,stone);
        box(u-.18,u+.18,3.05,3.26,.05,1.6,sand);
        post(u,1.34,.26);
      }
      for(let j=0;j<5;j++) {
        const y=6.07+j*3.41,b=j?1.02:.69;
        pane(x-b,x+b,y,j?2.32:1.26,.045,(i+2*j)%4 ? .14:.59);
        box(x-b-.12,x+b+.12,y-.13,y,.01,.29,white);
        if(!kit.small&&j) rail(x-b,x+b,y,.26,.63,ink);
      }
      box(l-.36,l-.06,8.3,22.96,0,.32,white);
    }
    for(const y of [5.56,5.9,8.15,22.72,23.1]) box(0,end,y,y+.21,0,y<6?1.65:.62,white);
  }
  at(-24.6,0,-5.85,0,()=>bays(8,3.7));
  at(-30.6,0,-10.2,-.627,()=>bays(2,3.7));
  at(-30.6,0,-22.35,-Math.PI/2,()=>bays(3,4.05));
  for(const x of [-6.25,4.49]) {
    cyl(x,0,.69,-3.25,.31,.46,8,'#553d38');
    post(x,-3.25,.47);
    for(let i=0;i<3;i++) cyl(x,.71+i*.33,1.18+i*.33,-3.25,.56-.08*i,.34,8,'#57703c');
  }
  // Highlands Coffee, on the arches left of the hood: long board and round one
  box(-19.4,-11.2,3.6,4.75,-4.3,-4.02,'#a51f2d');
  text('HIGHLANDS COFFEE',-15.3,4.18,-4,7.7,.95,white,{glow:1});
  logoBoard(T,kit,'highlands-full-w','HIGHLANDS',-10.3,-8.7,3.4,1.6,-3.98,'#a51f2d','#ffffff',[.92,.92]);
  const rim=Array.from({length:21},(_,i)=>[-.65+5.32*Math.cos(i*Math.PI/20),-4.4+2.64*Math.sin(i*Math.PI/20)]);
  plan(rim,5.15,6.42,ink);
  text('KIM MINH HOTEL',-.65,5.88,-1.71,7.6,1,'#e9cb8d',{glow:1,face:'Georgia'});
  for(const x of [-4,-2,0,2]) cyl(x,5.08,5.15,-3.6,.15,.15,8,'#ffdd99',{glow:1});
  return root;
};
