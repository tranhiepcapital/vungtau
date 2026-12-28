// Red wraparound shop, green steel café and white villa with intersecting tile gables.
// Estimated back block, terrace cutout and gable depths.
import { logoBoard } from '../logo.js';
import { front, white, ink } from '../front.js';

export const logos = ['circlek-full-w', 'circlek-mark-w'];
export default kit => {
  const { root, box, at, plan, pane, slab, beam, rail, sign, arch, text, panel } = front(kit);
  const red='#a82438', pine='#265348', tile='#bc563b';
  box(-16.6,.8,-1,10,-31,-22.5,white);
  box(-11.4,5,-1,10.6,-22.5,-10,white);
  box(-11.4,-6,-1,10.6,-10,0,white);
  const corner=[[-6,-10],[5,-10],[5,-6],[3.9,0],[-6,0]];
  plan(corner,-.5,3.3,ink);
  plan(corner,3.3,3.51,pine);
  plan(corner,5.85,6.06,pine);
  function shop(w,coffee) {
    const n=Math.round(w/2);
    for(let j=0;j<n;j++) {
      const x=w*j/n;
      pane(x,x+w/n,.26,2.74,.04,.64);
      box(x,x+.11,.1,3.36,.05,.17,red);
      box(x,x+.13,3.5,6,0,.19,pine);
      if(j!==n-1) box(x,x+w/n,.18,.86,.06,.12,red);
    }
    box(0,w,2.97,4.15,0,.26,red);
    box(0,w,2.99,3.06,.26,.29,'#f4b348');
    logoBoard({ panel },kit,'circlek-full-w','CIRCLE K',w*.29,w*.71,3.1,.98,.3,red,white,[.96,.84]);
    rail(0,w,4.15,.13,.84,pine);
    if(coffee) {
      box(0,w,5.71,6.13,0,.23,pine);
      box(1,5.72,4.16,6.34,0,.3,ink);
      text(['CHOPPER','COFFEE'],3.4,5.25,.35,4.2,2,white,{glow:.96,py:156});
      for(let i=0;i<13;i++) box(i*.5,i*.5+.045,6,6.82,-2,.15,pine);
    }
  }
  at(-6,0,0,0,()=>shop(9.9,true));
  at(3.9,0,0,1.39,()=>shop(6.1,false));
  at(5,0,-6,Math.PI/2,()=>shop(4,false));
  function villa(w,d) {
    for(let x=1.42;x<w;x+=2.76) {
      slab([[x-1,7.4],...arch(x,2,9.15,.77),[x+1,7.4]],0,.08,'#414758',{glow:.29});
    }
    box(0,w,7,7.36,0,1.24,white);
    rail(0,w,7.33,1.1,1,white);
    for(let x=.2;x<w;x+=.34) box(x-.05,x+.05,7.35,8.3,1,1.17,white);
    slab([[0,10.4],[w*.5,13],[w,10.4]],-d,.7,white);
    for(const x of [-.32,w+.32]) {
      beam([x,10.4,-d/2],[w/2,13.1,-d/2],d+1.2,.19,tile);
      beam([x,10.4,.84],[w/2,13.1,.84],.26,.32,white);
    }
  }
  at(-11.4,0,0,0,()=>villa(5.4,10));
  at(-6,0,-10,0,()=>villa(11,12));
  at(5,0,-10,Math.PI/2,()=>villa(10,10));
  sign('Chopper Coffee',-11.3,-6.1,3.22,1.08,.1,pine);
  box(-6.9,-5.95,4.4,5.35,.12,.4,white); logoBoard({ panel },kit,'circlek-mark-w','K',-6.86,-5.99,4.44,.87,.41,'#d3222f',white,[.84,.84]);
  pane(-11,-6.2,.28,2.92,.08);
  return root;
};
