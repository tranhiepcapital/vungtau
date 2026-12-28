// Green wings, pink bands, gate and painted pond. Yard depth, murals and rear rooms estimated.
import { school } from '../school.js';
import { white, ink } from '../front.js';

export default kit => {
  const { root, box, panel, slab, fence, gate, window, flags, sign } = school(kit);
  const green='#8ccf3f', pink='#db457a', aqua='#55cee0', red='#803334';
  const pond=kit.paint(640,128,g=>{
    g.fillStyle=aqua; g.fillRect(-2,-2,644,132);
    function oval(x,y,w,h,col){
      g.fillStyle=col; g.beginPath(); g.ellipse(x,y,w,h,0,0,7); g.fill();
    }
    for(let i=0;i<45;i++) oval(i*15,124,18,6+kit.random()*17,'#559e46');
    for(const x of [80,265,490]){
      oval(x,81,34,16,'#ffdd65'); oval(x+25,63,15,15,'#fff293');
      oval(x+40,64,9,4,'#f6903a'); oval(x+29,59,2,2,ink);
    }
  });
  for(const [l,r] of [[-17,-4],[5,16.8]]){
    box(l,r,-1,10.4,-16,-5.6,green);
    for(const y of [3,6.6,10.25]) box(l-.18,r+.18,y,y+.52,-16,-5.24,y>10?'#dbdf46':pink);
    for(let x=l+1;x<r-2.4;x+=5.8){
      panel(x,x+3,3,10.2,-5.52,'#dfad83');
      for(const y of [.8,4.5,8]) window(x,x+3,y,-5.47);
    }
    fence(l,r,-.55,1.6,aqua);
    panel(l,r,0,1.57,-.49,white,{cell:pond});
    for(let x=l;x<r;x+=.18) panel(x,x+.046,1.54,3.05,-.6,'#2c958e');
    box(l,r,3,3.22,-2,-.3,green);
  }
  fence(-8,-4,-.42,2.94,aqua);
  sign('TRƯỜNG MẦM NON 1/6',-7.9,-4.34,1.67,1.15,-.37,red,'#ffe185');
  for(const x of [-4,3.2,5]) fence(x-.32,x+.32,-.3,3.82,red);
  gate(-4,5,-.7,pink);
  box(-4,5,0,1,-.79,-.44,pink);
  box(-5,5.8,3.75,4,-4.3,0,white);
  slab([[-5,4],[-4,4.4],[4.8,4.4],[5.8,4]],-4.4,.03,red);
  flags(-4,5,4.4,-.5);
  return root;
};
