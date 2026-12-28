// Green porch and fence with dark stone joints, red pitch and double gate.
// Estimated court depth and unseen back. No legible school name.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, pane, beam, rail, post, stop, at, slab, panel, drape } = front(kit);
  const green='#86bd43', plaster='#dae8a4', tile='#b65c53';
  box(-12.9,12.7,-.86,3.91,-20,-2,plaster);
  at(0,0,-10,Math.PI/2,()=>slab([[-11,3.8],[0,6.38],[10,3.8]],-12.94,12.78,tile));
  box(-13,13,3.68,3.85,-2,1,white);
  for(let j=0;j<8;j++) {
    const x=-12.7+j*3.2;
    pane(x+.29,x+2.95,.5,2.62,-1.94,.25);
    box(x,x+.21,-.32,3.73,.24,.46,plaster);
    post(x+.1,.35,.18);
  }
  drape([[-4.9,-2],[.9,-2],[.9,22],[-4.9,22]],.13,'#9b9791');
  for(const [l,r] of [[-13,-5],[1,13]]) {
    box(l,r,-1,.89,22.1,22.46,green);
    rail(l,r,.88,22.2,1.36,ink);
    box(l,r,.86,.99,22,22.53,ink);
    stop(l,22,r,22,r,22.53,l,22.53);
    for(let x=l;x<r;x+=4) box(x-.13,x+.13,0,2.46,22,22.53,green);
    for(let x=l;x<r;x+=.5) {
      for(const s of [-1,1]) beam([x,.45,22.48],[x+.23,.45+s*.36,22.48],.038,.036,ink);
      panel(x,x+.5,.44,.48,22.5,ink);
    }
  }
  for(const x of [-5,1]) {
    box(x-.25,x+.25,-.55,2.81,22,22.67,green);
    box(x-.31,x+.31,2.81,2.98,21.94,22.75,white);
  }
  rail(-5,1,.12,22.15,1.94,ink);
  stop(-5.25,22,1.25,22,1.25,22.65,-5.25,22.65);
  for (const [x,z] of kit.site.garden) post(x,z,.25);
  return root;
};
