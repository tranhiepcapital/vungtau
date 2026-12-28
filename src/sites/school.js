import { front, white } from './front.js';

// A sliding steel gate, folding grille and short run of painted perimeter wall.
export function school(kit) {
  const T = front(kit), { box, panel, beam, stop, pane, land } = T;
  function fence(l,r,z,h,col) {
    box(l,r,-1,h,z-.25,z,col);
    stop(l,z-.25,r,z-.25,r,z,l,z);
  }
  function gate(l,r,z,col,fold=false) {
    const y=land((l+r)/2,z);
    fence(l,r,z,y+.28,col);
    const n=Math.ceil((r-l)/(fold?.48:.16)), w=(r-l)/n;
    for(let i=0;i<n;i++) {
      const x=l+i*w;
      panel(x,x+.045,y+.27,y+2,z+.03,col);
      if(fold) for(const a of [.32,1.1]) for(const d of [0,1])
        beam([x,y+a+d*.8,z],[x+w,y+a+.8-d*.8,z],.035,.035,col);
    }
    for(const a of [.3,1,1.97]) box(l,r,y+a,y+a+.065,z-.05,z+.05,col);
  }
  function window(l,r,y,z) {
    pane(l,r,y,1.75,z);
    box(l-.16,r+.16,y+1.75,y+1.94,z-.12,z+.4,white);
    for(let x=l;x<r;x+=.42) panel(x,x+.044,y,y+1.76,z+.04,white);
  }
  function flags(l,r,y,z) {
    const colors=['#bd2634','#f5bd32','#309daf','#dc4263','#5b9d47'];
    for(let i=0;i<16;i++) {
      const x=l+(r-l)*i/15;
      box(x,x+.024,y,y+1.16,z,z+.02,'#95989a');
      T.slab([[x,y+1.16],[x+.35,y+1.05],[x+.25,y+.44],[x,y+.52]],z,z+.03,colors[i%5]);
    }
  }
  return { ...T, fence, gate, window, flags };
}
