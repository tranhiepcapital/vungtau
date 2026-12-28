// Three French bays, stone arcade, small dark rails and arched crown. Rear, height and balcony profiles estimated.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, panel, slab, pane, arch, rail, post, pic, sign } = front(kit);
  const cream='#e2dcd0', marble=pic.stone([164,157,147],42,'#ae9c8b');
  box(-8.1,2.5,-1,20.6,-24.9,-1.4,white);
  pane(-8,2.4,.2,3.7,-1.36);
  for(const x of [-7.8,-4.45,-1.15,2.2]){
    box(x-.26,x+.26,-1,4,-.88,-.32,'#91887e');
    panel(x-.26,x+.26,0,4,-.29,white,{cell:marble,su:.6});
    post(x,-.6,.36);
    box(x-.19,x+.19,4,17.6,-1.48,-1.05,cream);
    for(const y of [4,7.2,17.4,18]) box(x-.32,x+.32,y,y+.23,-1.5,-.92,white);
  }
  for(const y of [4,7.2,17.56,18.08,20.6]) box(-8.26,2.66,y,y+.22,-25,y===4?.05:-.68,cream);
  for(const x of [-6.1,-2.8,.5]){
    for(const y of [4.4,7.7,11,14.3,18.3]){
      pane(x-.88,x+.88,y,1.98,-1.34);
      panel(x-.045,x+.045,y,y+1.99,-1.28,ink);
      if(y>14){
        slab(arch(x,1.76,y+1.95,.79),-1.41,-1.29,'#526573',{glow:.21});
        slab([...arch(x,1.76,y+1.95,.79),...arch(x,2.19,y+1.95,1).reverse()],-1.44,-1.06,cream);
      }
      box(x-1.16,x+1.16,y-.19,y,-1.45,-.51,white);
      rail(x-1.11,x+1.11,y,-.56,.84,ink);
    }
  }
  for(const w of [3.1,2.63,2.16]) slab(arch(-2.8,w,20.76,w*.46),-4,-.4-w*.09,w===2.63?cream:white);
  sign('STELLA HOTEL',-5.4,-.2,4.32,.8,-.42,'#5b503b','#f2d58a');
  return root;
};
