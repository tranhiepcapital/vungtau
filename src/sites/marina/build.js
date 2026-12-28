// Low white seafront hall, hip roof, pediment, blue umbrellas. Estimated pier depth and beach side.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, post, box, pane, sign, at, slab, arch, stop, quad, cyl } = front(kit);
  root.position.y=1.3;
  const rim='#d6d4c6', tile='#a27360', blue='#224976';
  box(-27,29,-12,.74,-25,.03,rim);
  stop(-27,0,29,0,29,-25,-27,-25);
  box(-27,29,.72,4.21,-21,-4,white);
  for (let x=-25;x<29;x+=4) {
    pane(x-1.74,x+1.74,1,2.62,-3.96,.49);
    box(x-1.96,x-1.7,.7,4,-4,-3.77,rim);
  }
  box(-27.3,29.3,4.09,4.39,-21.4,-3.51,white);
  quad([-27,4.4,-3.6],[29,4.4,-3.6],[23,6.78,-12],[-21,6.78,-12],tile);
  quad([29,4.4,-21],[-27,4.4,-21],[-21,6.78,-12],[23,6.78,-12],tile);
  for(const s of [-1,1]) at(1+s*28,0,-12,s*Math.PI/2,()=>{
    quad([-8.5,4.4,0],[8.5,4.4,0],[.02,6.78,-6],[-.02,6.78,-6],tile);
  });
  at(15,0,0,0,()=>{
    slab([[-4,.72],[-3,.72],...arch(0,6,2.58,1.63),[3,.72],[4,.72],[4,4.5],[0,6.13],[-4,4.5]],-4,-.34,white);
    for(const x of [-3.53,3.53]) {
      box(x-.51,x+.51,.74,3.27,-1,-.06,rim);
      box(x-.64,x+.64,3.17,3.34,-1,.03,white);
    }
    sign('EVENT GALLERY',-2.84,2.84,4.23,.89,-.26,white,ink);
  });
  for(let x=-22;x<11;x+=4.12) {
    cyl(x,.71,3.03,-1.47,.051,.051,6,ink);
    cyl(x,2.78,3.35,-1.47,2,.05,8,x>5?white:blue);
    cyl(x,2.64,2.8,-1.47,2,2,8,blue);
    cyl(x,1.36,1.46,-1.47,.75,.75,8,rim);
  }
  box(-18,-7,3.12,4.16,-4,-2.16,white);
  sign('MARINA',-17.5,-8,3.21,1.36,-2.1,white,'#483b33');
  for (const [x,z] of kit.site.garden) post(x,z,.21);
  return root;
};
