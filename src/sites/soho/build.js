// Pink recessed arches, round-top glazing and projecting balcony. Width from the gap between plots, roof depth inferred.
import { front, ink } from '../front.js';

export default kit => {
  const { root, box, pane, sign, rail, slab, arch, post, cyl } = front(kit);
  const rose='#df9f97', blush='#f4c1ad';
  box(-8,8,-5,10.3,-7,-1.48,rose);
  for(let j=0;j<2;j++) {
    const y=-1.1+j*4.64;
    for(let x=-6;x<=6;x+=4) {
      slab([[x-2,y],[x-1.79,y],...arch(x,3.58,y+2.1,1.74),[x+1.79,y],[x+2,y],[x+2,y+4.65],[x-2,y+4.65]],-1.5,0,rose);
      pane(x-1.85,x+1.85,y,3.98,-1.45,.42);
      box(x-.044,x+.044,y,y+3.86,-1.39,-1.3,ink);
      if(j) rail(x-1.95,x+1.95,y,.18,.86,ink);
    }
    box(-8,8,y+4.35,y+4.66,-2,.42,blush);
  }
  box(-8,8,8.25,9.38,-1.55,.02,rose);
  rail(-8,8,9.4,0,.89,ink);
  sign('SOHO',-2,2,2.98,.71,.48,blush,'#67474a');
  for(let x=-7;x<=7;x+=3.5) {
    cyl(x,-2,2.46,1.26,.04,.04,6,ink);
    cyl(x,2.42,2.92,1.26,1.62,.08,8,'#d5b69c');
    post(x,1.26,.08);
  }
  for (const [x,z] of kit.site.garden) post(x,z,.21);
  return root;
};
