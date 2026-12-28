// Sandy render, broad glazing, centre arch, pierced cornice and steel shade. Rear and roof post spacing estimated.
import { front, ink } from '../front.js';

export default kit => {
  const { root, post, box, panel, pane, sign, rail, slab, arch } = front(kit);
  const sand='#d8c8ad', rim='#ece0c9';
  box(-9.5,8,-4,8.9,-10,-.52,sand);
  box(-9.5,8,-4,3.79,-.6,-.35,sand);
  for(const [l,r] of [[-9.2,-2.17],[1.36,7.73]]) {
    pane(l,r,-1.4,4.38,-.31,.53);
    pane(l,r,3.85,4.08,-.46,.48);
    panel(l,r,6.49,6.58,-.36,ink);
    rail(l,r,3.79,.34,.86,ink);
  }
  for(const x of [-9.35,-2,1.18,7.82]) {
    box(x-.17,x+.17,-3,8.39,-.57,0,sand);
    box(x-.065,x+.065,5,5.72,.01,.09,'#ffdda0',{glow:1});
  }
  for(const y of [-1,3.81]) {
    slab([[-1.67,y],...arch(-.4,2.54,y+2.46,1.26),[.87,y]],-.52,-.19,'#495464',{glow:.55});
    panel(-1.67,.87,y+2.38,y+2.47,-.14,ink);
  }
  box(-9.5,8,2.78,3.84,-1,.45,sand);
  sign('BOT',-1.77,.98,2.82,.98,.51,sand,ink);
  box(-9.5,8,7.9,8.25,-1,.36,rim);
  for(let x=-9.48;x<8;x+=.46) box(x,x+.24,8.2,9.12,-.46,-.08,sand);
  box(-9.54,8.12,9,9.24,-.63,.07,rim);
  for(const x of [-8,-2,4]) box(x,x+.29,8.85,11.38,-2.3,-2,sand);
  box(-9,5,11.32,11.49,-9,-1.29,'#515859');
  for(let x=-9;x<=5;x++) box(x,x+.06,11.19,11.34,-9,-1.3,ink);
  for (const [x,z] of kit.site.garden) post(x,z,.21);
  return root;
};
