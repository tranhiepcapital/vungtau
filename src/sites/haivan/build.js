// Stepped granite, pale border strips, tiled portal with raised corners. Stair rise, concealed landing and roof depth estimated.
import { front, white } from '../front.js';

export default kit => {
  const { root, box, panel, sign, beam, quad, land, pic } = front(kit);
  const rock='#70685e', edge='#dccdad', tile='#4f635f', stone=pic.stone([121,117,109],53,'#56534e');
  for(let i=0;i<12;i++) {
    const x=-33+4*i, h=land(x+2,0)+5.91-i*.2;
    box(x,x+4,-7,h,-1.38,0,rock);
    panel(x,x+4,-6,h,.03,white,{cell:stone,su:2});
    for(const y of [h-2.12,h-.3]) box(x,x+4,y,y+.14,-.21,.19,edge);
    box(x,x+.16,h-2.14,h,-.26,.16,edge);
    box(x,x+4,h-.14,h+.12,-.5,.26,'#948878');
  }
  for(let i=0;i<12;i++) {
    const z=-i*.26, y=-.9+i*.23;
    box(15,22,-4,y,z-.26,z,rock);
    box(15,22,y-.036,y+.03,z-.24,z+.03,edge);
  }
  for(const x of [15.3,21.7]) {
    box(x-.38,x+.38,-3,5.11,-1,0,edge);
    box(x-.46,x+.46,-3,1.18,-1.12,.12,rock);
    box(x-.57,x+.57,4.36,4.87,-1.11,.13,edge);
    beam([x,.42,0],[x,3.04,-3.1],.23,.28,edge);
  }
  box(14.6,22.4,4.8,5.75,-1.46,.22,edge);
  sign('CHÙA HẢI VÂN',16,21,4.89,.77,.26,'#354545','#f7d580');
  for(let i=-8;i<8;i++) {
    const point=(j,t)=>[18.5+j*(.65-t*.19),5.66+.84*t+.68*(j/8)**6,-.61+2*(1-t)];
    for(const s of [-1,1]) {
      const p=(j,t)=>point(j,t).map((v,k)=>k===2?-.61+s*(v+.61):v);
      quad(p(i,0),p(i+1,0),p(i+1,1),p(i,1),tile,{kind:'cut'});
      beam(p(i,0),p(i,1),.08,.09,'#8d9a91');
      beam(p(i,0),p(i+1,0),.12,.12,edge);
    }
  }
  for(let i=0;i<5;i++) {
    const x=22+i*1.5,h=3.83-.48*i;
    box(x,x+1.5,-5,h,-1.38,0,rock);
    panel(x,x+1.5,-5,h,.025,white,{cell:stone,su:1.7});
    box(x,x+1.5,h,h+.71,-.5,.01,white);
    box(x,x+1.5,h+.71,h+.83,-.55,.13,edge);
  }
  return root;
};
