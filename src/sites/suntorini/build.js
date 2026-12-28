// Stepped white wings, arches, external stair, blue pergola and X railings. Floor levels and back inferred on steep ground.
import { front, white } from '../front.js';

export default kit => {
  const { root, post, box, pane, sign, slab, arch, quad, beam, stop } = front(kit);
  const blue='#265895', trim='#deded6';
  for (const [l,r,z,y] of [[-25,-10,-5,-.4],[-10,2,-3,-1],[2,23,-2,0]]) {
    box(l,r,-9,y+10,-17,z,white);
    if (l===-25) {
      box(l,-15,-8,y+1.44,z,.05,trim);
      box(-11,r,-8,y+1.44,z,.05,trim);
    } else box(l,r,-8,y+1.44,z,.05,trim);
    for(let j=0;j<3;j++) {
      const h=y+1.48+j*2.85;
      for(let x=l;x<r-.5;x+=3) {
        if((!kit.small && j===2) || l===-25) slab([[x+.35,h],...arch(x+1.5,2.3,h+1.34,1),[x+2.65,h]],z,z+.07,'#516470',{glow:.35});
        else pane(x+.18,x+2.8,h,2.42,z+.05,.46);
      }
      box(l,r,h-.17,h,-6,z+1.48,white);
      if(j===2) continue;
      for(let x=l;x<r;x+=1.5) {
        for(const s of [0,1]) {
          const u=x+s*1.5, v=x+(1-s)*1.5, d=z+1.36;
          if (kit.small) quad([u-.06,h,d],[u+.06,h,d],[v+.06,h+1,d],[v-.06,h+1,d],blue);
          else beam([u,h,d],[v,h+1,d],.073,.07,blue);
        }
        if(!kit.small) box(x,x+.08,h,h+1,z+1.32,z+1.42,blue);
      }
      box(l,r,h+.94,h+1.05,z+1.3,z+1.45,blue);
    }
    box(l,r,y+9.9,y+10.26,-17,z+1.46,white);
    stop(l,0,r,0,r,z,l,z);
  }
  for(let i=0;i<18;i++) {
    const z=.8-i*.33;
    box(-15,-11,-5,-.68+i*.22,z-.33,z,white);
    box(-15,-11,-.76+i*.22,-.67+i*.22,z-.09,z,blue);
  }
  for(const x of [-15,-11]) {
    box(x-.15,x+.15,-6,6,-.62,-.24,white);
    beam([x,.32,.86],[x,4.12,-4.8],.08,.08,blue);
  }
  box(-15.3,-10.7,5.45,6,-5,-.16,white);
  sign('Suntorini',-15.6,-10.6,5.37,1,-.1,white,blue);
  sign('Suntorini Hotel',2,11,6.99,1.08,-.35,white,blue);
  for(let x=-10;x<=2;x+=2) {
    box(x,x+.11,10,12,-2.5,-2.38,blue);
    box(x,x+.12,12,12.14,-9,-1.8,blue);
  }
  box(-10,2,11.9,12.12,-2.52,-2.34,blue);
  for (const [x,z] of kit.site.garden) post(x,z,.21);
  return root;
};
