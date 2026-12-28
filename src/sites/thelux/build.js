// Narrow white hotel, projecting balconies, square lift shaft and dark roof lettering. Rear and floor heights estimated.
import { front, white } from '../front.js';

export default kit => {
  const { root, box, pane, sign, at, slab, stop, cyl, turned } = front(kit);
  const cream='#ded9ca', dark='#363338';
  box(-3,3,-6,13.28,-11,-1.6,white);
  pane(-2.8,2.8,-1,3.66,-1.55,.6);
  for(let j=0;j<4;j++) {
    const y=2.95+3.34*j;
    box(-3.11,3.11,y-.27,y,-4,.4,white);
    box(-3.15,3.15,y-.3,y-.21,-4,.46,cream);
    if(j<3) {
      pane(-2.67,2.67,y+.02,2.77,-1.54,j===1?.2:.5);
      box(-.13,.13,y,y+3.12,-1.6,-1.33,white);
    }
    for(const x of [-2.87,2.87]) box(x-.18,x+.18,y,y+1.08,-1.66,.28,white);
    for(const h of [y,y+.88]) box(-3,3,h,h+.13,-.03,.32,white);
    for(let x=-2.54;x<2.7;x+=.32) {
      if(kit.small) slab([[x-.1,y+.11],[x-.05,y+.37],[x-.11,y+.6],[x-.06,y+.91],[x+.06,y+.91],[x+.11,y+.6],[x+.05,y+.37],[x+.1,y+.11]],.06,.2,white);
      else turned([[.1,.1],[.1,.18],[.052,.32],[.12,.56],[.07,.79],[.1,.91]],x,y,.14,7,white);
    }
    for(const x of [-1.7,1.7]) cyl(x,y-.34,y-.3,-.46,.13,.13,8,'#ffdeb0',{glow:1});
  }
  box(-3,.42,13.1,16.7,-8,-2,white);
  sign('The Lux',-2.88,.31,15.21,1.12,-1.96,white,dark);
  at(-3.04,0,-4,-Math.PI/2,()=>sign('The Lux',-1.5,1.5,15.21,1.12,0,white,dark));
  at(-2.7,0,0,-Math.PI/2,()=>{
    box(-1,1,1,3.6,-.09,.09,dark);
    sign('The Lux',-.98,.98,1.8,.86,.11,dark);
  });
  for (let i=0;i<7;i++) {
    box(-2.84,2.84,-2,-.09-i*.17,-1.6+i*.35,-1.25+i*.35,cream);
  }
  stop(-3,-1.65,3,-1.65,3,-1.4,-3,-1.4);
  return root;
};
