// Open corridors bridging the entrance, perforated spine, white wing and grille fence.
// Depth, rear connection and room divisions inferred from the mapped wings.
import { front, ink, white } from '../front.js';

export default kit => {
  const { root, at, box, panel, pane, sign, rail, stop, drape } = front(kit);
  const sand = '#e7c7b2', rose = '#b68470', cream = '#f0e1d2';
  const lattice = kit.paint(96,96,g => {
    g.fillStyle=cream; g.fillRect(-4,-4,104,104);
    g.fillStyle='#564540';
    for (const x of [24,72]) for (const y of [24,72]) {
      g.beginPath(); g.arc(x,y,18,0,Math.PI*2); g.fill();
    }
    g.fillRect(37,37,22,22);
  });
  drape([[-20,-22],[29,-22],[29,10],[-20,10]],.07,'#a49d92');
  box(-20.5,-11.8,-1,16,-22,-6.9,cream);
  // 883908243894915, hàng rào trắng trước sân, lùi lõi thang ngang hành lang.
  box(-2.7,2.6,-1,15.65,-16,-6.7,cream);
  box(2.6,28,-1,15,-22,-11,white);
  for (const x of [-11.8,-2.7]) at(x,0,-12,x< -5?Math.PI/2:-Math.PI/2,() => {
    for (let i=0;i<4;i++) {
      const y=i*3.8;
      for (let j=-4;j<5;j+=3) pane(j,j+2.4,y+.45,2.45,.03);
      box(-5,5,y+3.54,y+3.8,0,1.22,sand);
      if (i) rail(-5,5,y,1.18,.96,cream);
    }
  });
  for (let i=0;i<4;i++) {
    const y=i*3.72;
    // Leave the ground level between the two wings open.
    box(-12,-2.65,y+3.5,y+3.74,-10,-7,cream);
    box(-12,-2.65,y+3.16,y+3.53,-7.2,-6.92,rose);
    if (i) {
      box(-12,-2.6,y,y+.72,-7.22,-7,sand);
      rail(-12,-2.6,y+.72,-6.97,.32,cream);
    }
    for (let x=3;x<27;x+=4) {
      pane(x,x+3.4,y+.35,2.8,-10.96);
      box(x,x+.23,y,y+3.72,-11,-9,white);
    }
    box(2.6,28,y+3.4,y+3.72,-11,-8.9,cream);
    if (i) rail(2.6,28,y,-9,.98,ink);
  }
  panel(-2.59,2.49,.18,14.52,-6.64,white,{cell:lattice,su:1.02});
  sign('PHƯƠNG NAM Hotel',-2.65,2.55,14.55,1.06,-6.61,cream,'#913d4b');
  for (const [l,r] of [[-20.5,-9],[-3.7,28]]) {
    box(l,r,-.6,1.29,9.3,9.56,white);
    panel(l,r,.26,1.22,9.58,white,{cell:lattice,su:.56});
    for(let x=l;x<r;x+=3) box(x,x+.22,0,1.5,9.25,9.62,white);
    box(l,r,1.29,1.4,9.22,9.65,white);
    stop(l,9.3,r,9.3,r,9.6,l,9.6);
  }
  for(const x of [-9,-3.7]) box(x-.21,x+.21,0,3,9.16,9.72,white);
  box(-3.5,1.4,.12,3.2,9.38,9.54,'#7dabb2');
  for(let i=0;i<5;i++) panel(-3.34+i*.92,-2.54+i*.92,.26,1.45,9.63,'#c7d8e4');
  for(let i=0;i<4;i++) for(let j=0;j<3;j++) pane(-11.6+j*3,-9.4+j*3,i*3.7+.32,2.86,-21.8);
  box(-11.8,-2.7,-.6,15,-22,-21.9,cream);
  return root;
};
