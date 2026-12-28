// Flared white cornice, blue arches, black stone plinth and alternating round and square balconies.
// Fourteen upper rows estimated from below. Hotel depth follows the map; the rear wing is in src/sites/thuytien.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, panel, arch, slab, sign, at, cyl, quad } = front(kit);
  const ivory='#f2f0e9', blue='#4278ac', stone='#cbb298';
  box(-7,6,-1,52,-42,-23,ivory);
  box(-11,11,-1,11,-23,-1,stone);
  box(-11,11,-.5,2.2,-23,0,ink);
  function lobby(x,w) {
    box(x-w/2,x+w/2,2.2,6,-1,0,stone);
    box(x-w/2,x+w/2,5.9,6.16,-1,.18,'#988063');
    for (const [d,col] of [[0,white],[.22,'#72604c'],[.36,'#3985b4']]) {
      const a=w*.66-d;
      slab([[x-a/2,1.7],...arch(x,a,5.9,2.55-d),[x+a/2,1.7]],0,.08+d*.3,col,{glow:d>.3?.55:0});
    }
    for(const j of [-1,0,1]) panel(x+j*w*.11-.03,x+j*w*.11+.03,1.7,7.86,.22,ink);
  }
  box(-11,11,6,11,-1,0,ivory);
  for(const x of [-8.7,-3.7,6.9]) lobby(x,4.3);
  lobby(1.6,6);
  at(-11,0,-12,-Math.PI/2,()=>{for(const x of [-7,-2,3,8]) lobby(x,4.8);});
  // Concave sweep under the projecting terrace.
  for(let i=0;i<6;i++) {
    const p=(x,t)=>[x,8.5+t*2.4,3.3*t*t];
    quad(p(-6,i/6),p(10,i/6),p(10,(i+1)/6),p(-6,(i+1)/6),ivory);
  }
  box(-6,10,10.88,11.43,-3,3.34,white);
  box(-6,10,11.43,12.3,3.23,3.31,'#8fabbb');
  box(.1,6.6,0,2.69,0,.61,white);
  sign('OYSTER BAY',.55,6.15,1,1.04,.64,white,'#756558');
  box(-10,10,11,56,-23,-1.4,ivory);
  for(const x of [-6,-2.7,2.7,6]) box(x-.51,x+.51,11,56,-1.4,-.3,white);
  for(let i=0;i<14;i++) {
    const y=11.45+3.15*i;
    for (const x of [-8,-4.4,-1,1,4.4,8]) {
      const w=Math.abs(x)===8?1.4:.96;
      panel(x-w,x+w,y,y+2.92,-1.35,blue,{glow:(i+x)%3===0?.6:.17});
      panel(x-.04,x+.04,y,y+2.92,-1.32,'#374456');
      if (w>1) {
        box(x-w,x+w,y,y+.33,-1.4,.09,white);
        panel(x-w,x+w,y+.33,y+1.19,.1,'#84a3b3');
      } else if(Math.abs(x)>3) cyl(x,y,y+.59,-1.39,1,1,kit.small?7:12,white);
    }
    for(const s of [-1,1]) at(s*10,0,-12,s*Math.PI/2,()=>{
      for(let j=-9;j<10;j+=3) {
        panel(j-1.22,j+1.22,y,y+2.8,.02,blue,{glow:(i+j)%4===0?.52:.12});
        if (kit.small) panel(j-1.27,j+1.27,y,y+.4,1,white);
        else box(j-1.27,j+1.27,y,y+.4,0,1,white);
        panel(j-1.27,j+1.27,y+.4,y+1.15,1.01,'#b2ccdc');
      }
    });
  }
  box(-10.5,10.5,55.6,56.35,-23.4,-.3,white);
  // Penthouse and pointed emblem on the roof: 2362173304129961.
  box(-6,6,56.3,60.7,-21,-3,ivory); box(-6.6,6.6,60.7,61.3,-21.6,-2.4,white); box(-6.1,6.1,57.7,59.7,-20,-4,blue);
  slab([[-2.6,61.3],[2.6,61.3],[1,63.7],[0,65.9],[-1,63.7]],-3.6,-3.1,white);
  return root;
};
