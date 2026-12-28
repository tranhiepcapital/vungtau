// Folded metallic screens, black arch, red hip and recessed doors. Hidden hall and screen motif estimated.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, panel, slab, arch, beam, sign, at } = front(kit);
  const metal=kit.paint(256,256,g=>{
    g.fillStyle='#414249'; g.fillRect(-2,-2,260,260);
    for(let i=0;i<32;i++) for(let j=0;j<32;j++){
      g.fillStyle=['#b1bac2','#777779','#ebece7','#979c9e'][Math.floor(kit.random()*4)];
      g.fillRect(i*8,j*8,7,7);
    }
  });
  box(-10,10,-1,8.7,-43,-2,'#262328');
  slab([[-10,8.7],[-2,10.8],[6,8.7]],-42,-1.7,'#963b32');
  box(5.5,10,-1,9.6,-2,0,ink);
  slab([[5.3,9.6],[7.8,10.85],[10.2,9.6]],-25,.3,'#6c3931');
  function screen(l,r,z,h){
    panel(l,r,3.48,h,z,white,{cell:metal,su:1.4,glow:.24});
    for(let x=l;x<r;x+=kit.small?.9:.46){
      box(x,x+.06,.12,3.45,z-.16,z,ink);
      panel(x,x+.036,3.5,h,z+.02,'#a2a3a6');
    }
    box(l,r,3.35,3.48,z-.35,z+.03,'#d5cfbf',{glow:.51});
  }
  screen(-10,-4.3,-1.74,8.68);
  screen(.3,5.5,-1.74,8.68);
  screen(5.5,10,.08,9.55);
  at(5.44,0,0,-Math.PI/2,()=>screen(-1.74,0,0,9.46));
  box(-4.3,.3,3.1,9.52,-2,-1.43,'#17161a');
  slab([...arch(-2,4.36,4.48,4.39),...arch(-2,4.48,4.48,4.46).reverse()],-1.43,-1.38,'#d1cebe',{glow:.5});
  sign('LOX',-4,0,3.7,1.75,-1.35,'#17161a','#d2b979');
  for(const x of [-4.3,.3]) box(x-.15,x+.15,0,3.45,-2,-1.4,white);
  for(const x of [-4,-2]){
    panel(x,x+1.96,.18,3,-1.93,'#34353a',{glow:.16});
    beam([x+1,1,-1.89],[x+1,2,-1.89],.05,.05,'#d2b979');
  }
  return root;
};
