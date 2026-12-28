// Striped canopy, three paired dispensers and low office. Estimated pump spacing, rear and roof depth.
import { logoBoard } from '../logo.js';
import { front, white, ink } from '../front.js';

export const logos = ['pvoil-full-c'];
export default kit => {
  const { root, box, panel, pane, at, beam, stop, land } = front(kit);
  const blue='#105587', red='#a21643', sky='#3898ce';
  box(-4.5,13.6,-2,4.2,-10.3,-7.3,white);
  box(-4.5,13.7,4,4.85,-10.5,-7.1,sky);
  panel(-4.5,13.7,3.85,4,-7.08,red);
  for (const x of [-2,3,6,9,12]) pane(x-1,x+1,x===9?.1:1, x===9?2.9:2,-7.25);
  box(-13,12.5,5.7,6.7,-8,.42,sky);
  box(-13.04,12.54,5.52,5.81,-8.04,.46,red);
  box(-13,12.5,5.42,5.52,-8,.42,'#d6d8d7');
  logoBoard({ panel },kit,'pvoil-full-c','PV OIL',-12.6,-10.4,5.83,.84,.46,sky,'#841638',[1,.94]);
  at(-13,0,.42,-Math.PI/2,() => logoBoard({ panel },kit,'pvoil-full-c','PV OIL',-2.6,-.4,5.83,.84,.05,sky,'#841638',[1,.94]));
  if (!kit.small) for(let x=-13;x<12.5;x+=.17) box(x,x+.025,5.39,5.43,-8,.4,'#a4acb2');
  const y=land(0,0)+.04;
  box(-13.8,13.7,-1,y,-7.3,.48,'#b6b4af');
  for(const x of [-9,0,9]){
    box(x-2,x+2,y,y+.16,-4,-2.4,'#53535a');
    stop(x-2,-4,x+2,-4,x+2,-2.4,x-2,-2.4);
    box(x-.38,x+.38,y,5.48,-3.6,-2.8,blue);
    box(x-1.7,x+1.7,5.34,5.41,-3.5,-3,white,{glow:1});
    for(const u of [x-1.25,x+1.25]){
      box(u-.56,u+.56,y+.16,y+2.6,-3.55,-2.86,ink);
      panel(u-.51,u+.51,y+.25,y+1.18,-2.82,u<x?blue:'#81a935');
      panel(u-.47,u+.47,y+1.3,y+1.95,-2.82,white,{glow:.6});
      for(const a of [1.44,1.71]) panel(u-.3,u+.3,y+a,y+a+.14,-2.79,ink);
      for(const d of [-1,1]){
        const p=u+d*.54;
        beam([p,y+2.44,-3],[p+d*.18,y+.48,-2.74],.05,.05,ink);
        beam([p+d*.18,y+.48,-2.74],[p,y+.8,-2.7],.06,.06,ink);
      }
    }
  }
  return root;
};
