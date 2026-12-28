// Glazed stair drum, three floors, folding gate, canopy, guard room. Rear and playground depth estimated.
import { school } from '../school.js';
import { white, ink } from '../front.js';

export default kit => {
  const { root, box, cyl, panel, sign, fence, gate, window, slab } = school(kit);
  const teal='#196269', red='#692a30', sand='#f1e4c7';
  box(-15.4,15.3,-1,11.8,-23.8,-1.8,sand);
  slab([[-15.5,11.8],[-11,13.4],[11,13.4],[15.4,11.8]],-24,-1.65,'#ae6458');
  for(const y of [3.7,7.7,11.7]) box(-15.6,15.5,y,y+.22,-24,-1.36,white);
  for(const x of [-14,-1,3.4,7.8,12]){
    box(x-.48,x-.18,0,11.86,-1.8,-1.45,white);
    for(const y of [1,5,9]) window(x,x+2.95,y,-1.74);
  }
  for(const x of [-10,-4]) for(const y of [1,5,9])
    for(let k=0;k<12;k++) panel(x,x+1.9,y+k*.16,y+k*.16+.12,-1.72,ink);
  cyl(-6.1,0,12,-1.8,1.87,1.87,24,'#206658',{glow:.24});
  for(const y of [3.9,7.9,11.9]) cyl(-6.1,y,y+.12,-1.8,1.91,1.91,24,teal);
  for(let i=-4;i<=4;i++) cyl(-6.1+1.88*Math.sin(i*.37),0,12,-1.8+1.88*Math.cos(i*.37),.04,.04,5,ink);
  cyl(-6.1,12,12.35,-1.8,2.24,2.24,24,white);
  fence(-15.4,-5,5.8,2.22,sand);
  fence(7,15.3,5.8,2.22,sand);
  for(const x of [-10.6,-5,2.3,7,11,15]) fence(x-.25,x+.25,6,3.24,x<3?red:white);
  gate(-5,2.3,5.7,'#9a9c92',true);
  gate(2.3,3.8,5.7,teal);
  box(-10.8,4,3.2,3.47,1.8,6.1,teal);
  box(-5.5,7.3,3.47,3.78,1,6.18,white);
  box(3.8,7,-1,3.48,2,5.9,white);
  window(4.45,6.25,1.1,5.96);
  sign('TRƯỜNG MẦM NON PHƯỜNG 3',-10.38,-5.26,.65,1.39,5.88,red,'#f9c260');
  return root;
};
