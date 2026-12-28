// Curved ribbon glazing, flared piers, cross rails and circular crown. Radius, driveway grade and rear estimated.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, pane, sign, at, slab, arch, beam, post, stop, plan, cyl, turned } = front(kit);
  const glass='#587586';
  box(-9,5,-4,7.9,-19,-4,white);
  box(-8.95,5.62,-3,3.75,-4,-.65,'#56595a');
  pane(-8.9,4.9,-.7,4.35,-.61,.5);
  for(let i=0;i<8;i++) {
    const x=-8.96+i*1.84;
    slab([[x,-2],[x+.17,-2],...arch(x+1,1.66,2.32,1.05).filter((_,j)=>!kit.small || j%2===0),[x+1.83,-2],[x+1.86,-2],[x+1.86,3.85],[x,3.85]],-4,.07,white);
  }
  // Quarter turns at both ends of the upper floor.
  const point = (a,x,r) => [x+r*Math.sin(a),-4+r*Math.cos(a)];
  const steps=kit.small ? 4 : 8;
  const outline = r => [[-9,-16],[6,-16],...Array.from({length:steps+1},(_,i)=>point((steps-i)*Math.PI/(steps*2),2.4,r)),
    ...Array.from({length:steps+1},(_,i)=>point(-i*Math.PI/(steps*2),-5.4,r))];
  plan(outline(3.6),3.73,4.33,white);
  plan(outline(3.18),4.33,7.69,glass,{glow:.38});
  for (const [y,r,h] of [[4.28,3.7,.16],[7.48,3.86,.44],[7.92,4,.21],[8.13,3.82,.19]]) plan(outline(r),y,y+h,white);
  const rim=outline(3.45);
  for(let i=2;i<rim.length-1;i++) {
    const [x,z]=rim[i],[u,v]=rim[i+1],n=Math.ceil(Math.hypot(x-u,z-v)/1.45);
    for(let j=0;j<n;j++) {
      const p=(t,y)=>[x+(u-x)*(j+t)/n,y,z+(v-z)*(j+t)/n];
      beam(p(0,4.4),p(0,7.58),.042,.042,ink);
      if (!kit.small) beam(p(0,6.78),p(1,6.78),.044,.044,ink);
      beam(p(0,8.3),p(0,9.26),.07,.07,white);
      if (!kit.small) for(const k of [0,1]) beam(p(k,8.34),p(1-k,9.23),.062,.062,white);
      beam(p(0,9.25),p(1,9.25),.09,.09,white);
    }
  }
  for(let i=0;i<8;i++) {
    const [x,z]=point(i*Math.PI/4,2.2,2.95);
    cyl(x,8.3,10.54,z,.084,.084,6,white);
  }
  turned([[3.3,10.3],[3.5,10.3],[3.5,10.46],[3.61,10.5],[3.61,10.67],[3.3,10.67],[3.3,10.3]],2.2,0,-4,kit.small ? 16 : 32,white);
  for(const side of [-1,1]) at(7.5,0,0,side*Math.PI/2,()=>{
    if(side===1) cyl(0,-2,2.5,0,.06,.06,6,ink);
    if (side===1) slab(Array.from({length:24},(_,i)=>[Math.cos(i*Math.PI/12),2.54+.62*Math.sin(i*Math.PI/12)]),-.1,.1,white);
    sign('ANANAS',-.83,.83,2.29,.52,.115,white,ink);
  });
  post(7.5,0,.12);
  stop(-9,0,6,0,6,-4,-9,-4);
  return root;
};
