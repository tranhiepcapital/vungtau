// Mint entrance, LED panel, barred windows, recessed galleries and white fence.
// Second view distant. Gate position, right bays and rear wings inferred from mapped outline.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, panel, pane, rail, sign, stop, cyl, drape, at } = front(kit);
  const mint='#92dad3', teal='#609fa7', base='#737782';
  box(-21.6,-17,-1,12,-58,-14,mint);
  box(-21.6,24,-1,12,-63,-58,mint);
  for(let j=0;j<3;j++) {
    for(let x=-18;x<24;x+=4) pane(x,x+2.42,1+j*3.6,2,-57.96);
    at(-17,0,-14,Math.PI/2,()=>{
      for(let x=2;x<43;x+=4) pane(x,x+2.4,1+j*3.6,2,.04);
    });
  }
  box(-21.6,21.6,-1,14,-14,-5,teal);
  box(-21.6,21.6,13.98,14.32,-14,-2.4,mint);
  box(-10,9,-.8,14,-5,-3.1,mint);
  for(const x of [-19.3,13]) {
    box(x-1.94,x+1.94,-.6,14,-5,-3.1,mint);
    for(const y of [3,7.3,11.55]) {
      panel(x-1.72,x+1.72,y-1.95,y+1.95,-3.06,white);
      cyl(x,y-1.67,y+1.67,-3,.07,.07,6,mint);
    }
  }
  for(let j=0;j<4;j++) {
    const y=j*3.42;
    for(const x of [-16.9,15.1]) {
      pane(x,x+6.7,y+.3,2.88,-4.92);
      box(x,x+6.7,y,y+.93,-5,-2.95,mint);
      rail(x,x+6.7,y+.9,-3, .37,ink);
      for(let k=0;k<3;k++) box(x,x+4.2,y+2.73+k*.22,y+2.82+k*.22,-3.2,-2.77,white);
    }
    for(const x of [-9,-4,1,6]) {
      pane(x,x+2.24,y+1,1.92,-3.04);
      if(!kit.small) for(let u=x;u<x+2.24;u+=.16) panel(u,u+.034,y+1,y+2.92,-3,white);
      box(x-.14,x+2.4,y+2.94,y+3.02,-3.1,-2.48,white);
    }
  }
  drape([[-21.6,-5],[21.6,-5],[21.6,.36],[-21.6,.36]],.14,'#adb0ac');
  for(const [l,r] of [[-21.6,-12],[-4,21.6]]) {
    box(l,r,-.6,.81,-.25,.12,base);
    rail(l,r,.79,0,1.34,white);
    box(l,r,2.1,2.27,-.18,.18,mint);
    for(let x=l;x<r;x+=3.2) box(x-.15,x+.15,0,2.52,-.22,.22,mint);
    stop(l,-.25,r,-.25,r,.22,l,.22);
  }
  for(const x of [-12,-10,-4]) {
    box(x-.26,x+.26,-.45,3.9,-.64,.44,mint);
    stop(x-.26,-.64,x+.26,-.64,x+.26,.44,x-.26,.44);
  }
  box(-12,-10,.1,1.16,-.15,.14,base);
  rail(-12,-10,1.14,0,2.27,ink);
  stop(-12,-.16,-10,-.16,-10,.15,-12,.15);
  box(-12.4,-3.6,3.53,4.46,-1,.51,mint);
  sign('TRƯỜNG TIỂU HỌC BÀU SEN',-12.2,-3.8,3.64,.76,.55,mint,'#61452a');
  panel(-10,-4,3.24,3.6,.58,'#254f89');
  box(-11.7,-4.3,4.47,5.4,-.1,.18,ink);
  for(let i=0;i<4;i++) panel(-9.6+i*.93,-8.94+i*.93,4.6,5.28,.2,i%2?'#bada45':'#52ae86',{glow:.84});
  return root;
};
