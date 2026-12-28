// Low pavilion with shallow arches, projecting ends, warm downlights. Depth and west return behind the trees estimated.
import { front, ink } from '../front.js';

export default kit => {
  const { root, post, box, panel, pane, sign, at, slab, arch, cyl } = front(kit);
  const sand='#ceba99', stone='#e6d2b6', brass='#775535', lit='#ffe3ad';
  box(-24,-15,-6,4.65,-12,-3,sand);
  pane(-24,-15,-1,5,-2.97,.46);
  box(-15,15,-7,5.62,-13,-1.66,sand);
  box(-15,15,-7,-.62,-1.66,0,brass);
  for(let x=-12.5;x<=12.5;x+=5) {
    pane(x-2.42,x+2.42,-1,5.83,-.64,.71);
    slab([[x-2.5,-2],[x-2.15,-2],...arch(x,4.3,3.41,.94),[x+2.15,-2],[x+2.5,-2],[x+2.5,5.46],[x-2.5,5.46]],-1.68,0,sand);
    for(const u of [x-2.25,x+2.25]) {
      box(u-.08,u+.08,-2,3.22,0,.13,stone);
      box(u-.15,u+.15,3.16,3.33,-.6,.21,stone);
    }
    for(const u of [x-1,x+1]) {
      box(u-.05,u+.05,-1,4.23,-.62,-.58,brass);
      cyl(u,1.52,2.04,-.44,.33,.22,8,lit,{glow:1});
      box(u-.023,u+.023,2,4.39,-.46,-.42,ink);
    }
  }
  for(const y of [4.7,5.09,5.64]) box(-15.27,15.27,y,y+.14,-13,.38,stone);
  for(let x=-15;x<15;x+=.45) box(x,x+.22,5.2,5.58,0,.16,brass);
  for(let x=-15;x<15;x+=1.25) panel(x,x+.23,4.74,4.84,.4,lit,{glow:1});
  for(const side of [-1,1]) {
    at(15*side,0,-6.5,side*Math.PI/2,()=>{
      pane(-5,5,-1,5,.04,.5);
      sign('KATINAT',-3.1,3.1,4.1,1,.12,brass);
    });
    box(side*14.7-.43,side*14.7+.43,-3,6.64,-1,.42,sand);
  }
  sign('KATINAT',-14.9,-10.1,4.42,.94,.45,brass);
  for (const [x,z] of kit.site.garden) post(x,z,.21);
  return root;
};
