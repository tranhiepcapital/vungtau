// Brick piers, diagonal steel gates, salmon fascia, flags and blue awning. Yard and booth depth estimated.
import { school } from '../school.js';
import { white, ink } from '../front.js';

export default kit => {
  const { root, box, panel, slab, sign, fence, flags, window, pic } = school(kit);
  const blue='#bed7dc', pink='#f0b6ab', brick=pic.stone([171,97,72],13,'#bb8674');
  box(-11,5,4.57,4.98,-6,-.9,pink);
  box(-11,5,4.5,4.57,-6,-.9,white);
  flags(-10.4,4.4,4.98,-1.2);
  box(-14,5,3.7,3.84,-16,-4,'#28517e');
  for(const x of [-10.3,-9.4,-1,3.1,4.9]){
    fence(x-.36,x+.36,-1.88,4.5,'#aa6049');
    panel(x-.36,x+.36,0,4.47,-1.85,white,{cell:brick,su:.8});
    for(const y of [.22,2.27,4.05]) box(x-.4,x+.4,y,y+.065,-2.3,-1.8,pink);
  }
  for(const [l,r] of [[-9,-1.35],[3.4,4.6]]){
    fence(l,r,-2.3,2.62,'#616978');
    for(let x=l;x<r;x+=kit.small?.22:.1) panel(x,x+.027,.15,2.61,-2.27,white);
    for(let y=.2;y<2.63;y+=.2) panel(l,r,y,y+.032,-2.26,white);
    slab([[l,0],[l,2.64],[(l+r)/2,.42],[r,2.64],[r,0]],-2.26,-2.2,'#dddfe1');
    for(let x=l+.3;x<r-.4;x+=.83) panel(x,x+.4,.4,.77,-2.15,ink);
  }
  box(-1,3.1,-1,1.92,-2.8,-2.3,'#986659');
  sign(['TRƯỜNG TIỂU HỌC','NGUYỄN THÁI HỌC'],-.38,2.55,.37,1.27,-2.24,'#995753','#f6cf8a');
  box(-1,5,3.35,4.5,-2.9,-2.38,'#d6b497');
  box(5,9.6,-1,3.4,-6,-1.35,blue);
  window(5.3,6.9,1,-1.29);
  for(const y of [.12,3.24]) box(5,9.7,y,y+.15,-6,-1.2,pink);
  fence(-14.6,-10.3,-2,1.95,blue);
  return root;
};
