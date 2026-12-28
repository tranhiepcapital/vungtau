// Dark masonry, sloped buttresses, light caps, circular inset and framed name. Wall thickness and hidden landing estimated.
import { front, white } from '../front.js';

export default kit => {
  const { root, box, panel, sign, at, slab, stop, cyl, land, pic } = front(kit);
  const stone=pic.stone([97,92,82],46,'#403f39'), cap='#a49c87', rock='#635f59';
  for(let i=0;i<10;i++) {
    const x=-10+i*3.8, y=land(x+2,.1)+5.13;
    box(x,x+3.8,-7,y,-.43,0,rock);
    panel(x,x+3.8,-6,y,.034,white,{cell:stone,su:2});
    for(const h of [y-.1,y+.84]) box(x,x+3.8,h,h+.15,-.41,.14,cap);
    for(let j=0;j<10;j++) {
      const u=x+.18+j*.38;
      if (kit.small) panel(u-.073,u+.073,y,y+.9,.01,rock);
      else slab([[u-.1,y],[u-.06,y+.34],[u-.11,y+.61],[u-.06,y+.87],[u+.06,y+.87],[u+.11,y+.61],[u+.06,y+.34],[u+.1,y]],-.18,.04,rock);
    }
    box(x-.17,x+.17,y-.35,y+1.14,-.38,.12,cap);
    cyl(x,y+1.12,y+1.31,-.12,.28,.09,6,cap);
    if(i%3===0) at(x,0,0,-Math.PI/2,()=>{
      slab([[-.4,y-6],[1.12,y-6],[.16,y],[-.4,y]],-.34,.34,rock);
    });
  }
  const y=land(17,0)+2.18, gold='#ded29d';
  box(11,23,y-.21,y+2.34,0,.14,'#824839');
  sign('CHÙA HẢI VÂN',11.27,22.73,y+.03,1.87,.19,'#79604b',gold);
  for(const h of [y,y+1.96]) box(11,23,h,h+.08,.14,.23,gold);
  slab(Array.from({length:20},(_,i)=>[8.5+1.1*Math.cos(i*Math.PI/10),y+.92+1.1*Math.sin(i*Math.PI/10)]),0,.17,'#d5cfbc');
  stop(-10,0,28,0,28,1.1,-10,1.1);
  return root;
};
