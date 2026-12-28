// Blue curved canopy, lattice ribs, gold name and dark open bays. Estimated truss spacing and kitchen depth.
import { front, ink } from '../front.js';

export default kit => {
  const { root, box, pane, sign, beam, post, quad, cyl } = front(kit);
  const blue='#2889b1', gold='#ffc85b', metal='#41494b';
  box(-5,5,-2,4.28,-14,-5,metal);
  pane(-4.8,4.8,.5,3.16,-4.93,.41);
  box(-5,5,-2,.18,-5,.05,'#a39280');
  const p=(i,z)=>[5.3*Math.sin(i*Math.PI/24),4.06+2.3*Math.cos(i*Math.PI/24),z];
  for(let i=-12;i<12;i++) {
    quad(p(i,.5),p(i+1,.5),p(i+1,-14),p(i,-14),i%4?blue:'#3596bd');
    quad(p(i,-14),p(i+1,-14),p(i+1,.5),p(i,.5),'#32404a');
    for(const z of (kit.small ? [.54] : [.54,-3,-7])) {
      const q=k=>p(k,z).map((v,j)=>j===1?v-.36:v);
      beam(p(i,z),p(i+1,z),.1,.1,metal);
      beam(q(i),q(i+1),.05,.05,'#999d96');
      beam(p(i,z),q(i+1),.04,.04,metal);
    }
  }
  for(const x of [-4.8,4.8]) for(const z of [-4,-.3]) {
    cyl(x,0,4.9,z,.13,.11,8,metal);
    post(x,z,.15);
  }
  for(const x of [-3,0,3]) {
    box(x-1,x+1,.91,1,-3,-2,'#987248');
    for(const u of [-.8,.8]) box(x+u-.04,x+u+.04,.16,.93,-2.6,-2.4,ink);
    cyl(x,3.73,4.2,-2,.26,.1,8,gold,{glow:1});
  }
  sign('TRẠM MỰC NƯỚNG',-3.72,3.72,5.96,.84,.6,metal,gold);
  sign('TRẠM MỰC NƯỚNG',-3.5,3.5,2.72,.78,-4.85,ink,gold);
  for (const [x,z] of kit.site.garden) post(x,z,.21);
  return root;
};
