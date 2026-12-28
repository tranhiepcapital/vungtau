// White arcade, gold lettering on solid central panel, planting trough and shaded dining room.
// Estimated depth, bay spacing and furnishings behind the openings.
import { front, white } from '../front.js';

export default kit => {
  const { root, box, panel, slab, arch, sign, beam, cyl } = front(kit);
  const plaster = '#eeeae2', gold = '#78562d', brass = '#b7a067';
  box(-19.6,17.9,-1,.64,-10,.74,'#aa9074');
  box(-19.6,17.9,.64,4.2,-10,-9.7,'#42392f',{glow:.18});
  box(-19.6,17.9,4.12,4.34,-10,-.4,'#6e725e');
  box(-3.3,3.3,.64,4.52,-.6,.18,white);
  sign('LAM DUONG',-2.72,2.72,2.89,1.09,.21,white,gold);
  box(-2.68,2.68,2.76,2.86,.18,.29,brass);
  sign('RESTAURANT',-1.54,1.54,2.01,.68,.21,white,'#463528');
  for (const [start,end,count] of [[-19.6,-3.3,5],[3.3,17.9,5]]) {
    const w=(end-start)/count;
    box(start,end,.64,1.5,-.53,.16,plaster);
    box(start,end,.64,.97,.15,.74,'#b6a084');
    for (let i=0;i<count;i++) {
      const l=start+w*i, r=l+w, x=(l+r)/2;
      slab([[l,1.5],[l+.22,1.5],...arch(x,w-.44,2.95,1.16),[r-.22,1.5],[r,1.5],[r,4.52],[l,4.52]],-.6,.18,plaster);
      box(x-.08,x+.08,.64,4.13,-5,-4.82,'#4d4234');
      box(x-.88,x+.88,1.44,1.53,-4,-2.7,'#81593a');
      for(const a of [-.65,.65]) box(x+a-.07,x+a+.07,.64,1.44,-3.5,-3.35,'#4a3629');
      cyl(x,3.34,3.63,-3,.26,.12,8,'#ffdb9f',{glow:1});
      for(let j=0;j<13;j++) {
        const u=l+.14+j*(w-.28)/12;
        beam([u,.95,.42],[u+.15*Math.sin(j),1.4+.44*Math.sin(7*j)**2,.54],.085,.07,j%2?'#596134':'#334832');
      }
    }
  }
  return root;
};
