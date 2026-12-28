// Two open floors, black mesh fascia, bulb strings, pale planter and two names.
// Estimated interior tables, stairs, back wall and roof.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, panel, sign, rail, beam, cyl } = front(kit);
  const dark='#27272c', cream='#d9d2c6';
  const grille = kit.paint(128,128,g=>{
    g.fillStyle=dark; g.fillRect(-4,-4,136,136);
    g.strokeStyle='#76777c'; g.lineWidth=2;
    for(let x=-128;x<256;x+=10) {
      g.beginPath(); g.moveTo(x,0); g.lineTo(x+128,128);
      g.moveTo(x,0); g.lineTo(x-128,128); g.stroke();
    }
  });
  box(-14.5,7.8,-.32,.19,-11.6,-.5,'#886553');
  box(-14.5,7.8,.19,7.8,-11.6,-11.2,'#494342');
  box(-14.5,7.8,3.64,3.9,-11.6,-.5,cream);
  box(-14.5,7.8,7.29,7.58,-11.6,-.48,ink);
  for (const x of [-14.3,-10,-5.7,-1.4,3,7.58]) {
    box(x-.18,x+.18,.19,3.67,-1.05,-.65,white);
    box(x-.09,x+.09,3.9,9.08,-.72,-.47,dark);
    for(const y of [.19,3.9]) for(const z of [-4,-8]) {
      box(x-.15,x+.15,y,y+3.4,z-.16,z+.16,cream);
      if(x>7) continue;
      box(x+1,x+3,y+.75,y+.86,z-.6,z+.6,'#926544');
      box(x+1.91,x+2.09,y,y+.76,z-.1,z+.1,ink);
      for(const a of [1.3,2.7]) cyl(x+a,y,y+.44,z+.94,.21,.16,6,'#354982');
    }
  }
  rail(-14.45,7.77,3.9,-.43,1.23,ink);
  panel(-14.5,7.8,7.23,9,-.42,white,{cell:grille,su:2});
  for(const y of [7.22,9]) box(-14.5,7.8,y,y+.09,-.68,-.32,ink);
  sign('ỐC TỰ NHIÊN 3',-8.5,2.4,7.48,1.46,-.38,dark);
  box(-2,3.7,0,1.25,-1.3,.45,'#c7b592');
  box(-2,3.7,1.25,1.58,-1.1,.38,'#495f27');
  sign('ỐC TỰ NHIÊN 3',-1.95,3.68,1.45,2.22-1.45,.4,'#37412c');
  for(let i=0;i<28;i++) {
    const x=-14.5+i*.79, h=j=>6.29+.47*Math.cos(j*Math.PI/7);
    beam([x,h(i),-.8],[x+.79,h(i+1),-.8],.026,.026,ink);
    cyl(x,h(i)-.13,h(i),-.8,.063,.05,5,'#fff2c9',{glow:1});
  }
  return root;
};
