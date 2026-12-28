// White gabled corner, open terraces, blue roller shades and lime fascias.
// Estimated rear kitchen depth, ridge and rooftop letter supports.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, at, panel, beam, slab, pane, sign, text, rail, post, stop, cyl } = front(kit);
  const oat = '#ac9479', lemon = '#d8db42', red = '#a92822', blue = '#435677';
  // Open both faces below the projecting floor.
  box(-3.8,6.75,-1,3.66,-18.4,-3.2,oat);
  box(-6.2,6.75,-.8,.21,-18.4,0,'#948e83');
  for(const x of [-5.9,-1,5.9]) {
    box(x-.29,x+.29,0,3.65,-.64,-.04,oat);
    post(x,-.34,.36);
  }
  for(const z of [-17.6,-13,-8,-3.6]) {
    box(-6.16,-5.57,0,3.65,z-.31,z+.31,oat);
    post(-5.86,z,.39);
  }
  for(const [x,z] of [[-4.8,-15],[-4.8,-10.5],[-4.8,-6],[-3.5,-1.4],[.5,-1.4],[4,-1.4]]) {
    cyl(x,.93,1,z,.67,.67,8,'#927451');
    cyl(x,.19,.93,z,.1,.08,6,ink);
    for(const s of [-1,1]) {
      box(x-.24,x+.24,.22,.65,z+s*.89-.23,z+s*.89+.23,'#a53329');
      box(x-.24,x+.24,.65,1.14,z+s*1.08-.04,z+s*1.08+.04,'#c1382d');
    }
    stop(x-.66,z-.73,x+.66,z-.73,x+.66,z+.73,x-.66,z+.73);
    cyl(x,3.52,3.61,z,.21,.21,8,'#fff3d1',{glow:1});
  }
  box(-5.4,6.75,3.8,10.45,-18.4,-7,white);
  box(-1,6.75,3.8,10.45,-7,-2.5,white);
  for (const y of [3.65,7.1,10.58]) {
    box(-6.48,6.75,y,y+.25,-18.5,y>10?-2:.3,white);
    box(-6.56,6.78,y+.16,y+.26,-18.6,y>10?-1.97:.4,'#bec4be');
  }
  for (const x of [-6,-1,6.4]) for (const z of [-17.9,-12.8,-7.3,-.15]) {
    box(x-.19,x+.19,-.5,10.6,z-.19,z+.19,white);
    post(x,z,.23);
  }

  for (const x of [-5.25,-1.4,2.5]) {
    pane(x,x+3.76,.22,3.54,-3.12,.49);
    pane(x,x+3.76,4.3,2.3,-2.44);
    pane(x,x+3.76,7.7,2.4,-2.44);
  }
  const shade = (l,r) => {
    panel(l,r,5.04,7.12,.1,blue);
    for(let x=l;x<r;x+=kit.small ? .22:.12) panel(x,x+.045,5.04,7.12,.12,'#c0cde0');
  };
  for(let z=-8;z<0;z+=.72) box(-6.9,-1,7.23,7.43,z,z+.16,white);
  box(-6.64,-.8,10.34,10.62,-8,.14,white);
  box(-6.76,-.7,10.58,10.79,-8,.24,'#9aaea8');
  shade(-5.8,-2.45);
  for(const y of [3.9,7.36]) rail(-6,6.5,y,.2,1,ink);
  sign('BÁNH KHỌT 14',-6.42,-.98,3.65,1.22,.43,lemon,red);
  sign('BÁNH KHỌT 14',-.87,6.6,3.65,1.22,.43,lemon,red);
  beam([-1,3.5,0],[6.6,3.5,0],2.4,.19,blue);
  // The long face on Hoàng Hoa Thám reads left to right towards the crossing.
  at(-6.45,0,0,-Math.PI/2,()=>{
    for(const x of [-17.8,-12.6,-7.05]) {
      pane(x,x+4.9,.22,3.2,-2.57,.42);
      pane(x,x+4.9,4.4,2.28,-1);
      rail(x,x+4.9,7.38,0,.94,ink);
    }
    shade(-18.2,-8.5);
    sign('BÁNH KHỌT 14',-16.9,.2,3.6,1.28,.19,lemon,red);
    for(const x of [-13,-6,-1]) box(x-.05,x+.05,10.78,12.32,-.95,-.84,ink);
    text('BÁNH KHỌT 14',-6.3,11.81,-.8,10.3,1.55,'#663d35',{glow:.74});
  });
  slab([[-6,10.8],[.45,13.1],[6.7,10.8]],-18.4,-2,white);
  for(const x of [-6.4,6.76]) beam([x,10.78,-10],[.45,13.24,-10],16.7,.21,'#ba5c46');
  for(let j=0;j<5;j++) box(-.7+j*.55,-.45+j*.55,10.98,12.06,-2,-1.94,blue);
  return root;
};
