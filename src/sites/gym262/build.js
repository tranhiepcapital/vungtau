// Pistachio wall, perforated brick bases, diamonds and a black sign above the parapet.
// Estimated hall, wall pitch and rear roof slope.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, panel, beam, sign, stop, pane, slab } = front(kit);
  const lime='#c1d799', grey='#6e907c', brick='#883e28';
  box(-19.1,18.6,-.75,4.29,-13.4,-1.42,'#97c1b9');
  slab([[-19.1,4.25],[-1,5.02],[18.6,4.25]],-13.5,-1.16,'#cb8f6b');
  stop(-19.1,-.34,18.9,-.34,18.9,.12,-19.1,.12);
  for(let i=0;i<10;i++) {
    const x=-17.2+i*3.8;
    box(x-1.92,x-1.62,-.6,3.45,-.35,.13,grey);
    box(x-1.63,x+1.88,-.6,.94,-.31,0,lime);
    box(x-1.02,x+1.02,.94,3.1,-.31,0,lime);
    panel(x-.89,x+.89,.22,.85,.025,brick);
    if(!kit.small) for(let j=0;j<5;j++) panel(x-.89,x+.89,.29+j*.11,.31+j*.11,.044,'#572f22');
    for(const s of [-1,1]) {
      const u=x+1.31*s;
      pane(u-.29,u+.29,.88,2.15,-1.37);
      for(const t of [-1,1]) {
        beam([x,1.96+.46*s,.03],[x+.46*t,1.96,.03],.048,.046,grey);
        box(u+t*.12-.02,u+t*.12+.02,.92,3,-.12,-.06,ink);
      }
    }
  }
  box(-19.1,18.9,3.02,3.24,-.37,.14,lime);
  for(let x=-19;x<18.9;x+=kit.small?.29:.16) panel(x,x+.04,3.21,3.49,0,ink);
  for(const x of [-3.1,4.24]) box(x-.054,x+.054,2.8,7.3,-.54,-.4,ink);
  box(-3.47,4.6,4.57,7.68,-.42,-.16,ink);
  sign('GYM 262',-3.39,4.54,4.96,2.32,-.12,ink,'#ded62f');
  for(const x of [-1.6,2.62]) {
    beam([x,7.62,-.32],[x,8,.45],.06,.06,ink);
    box(x-.19,x+.19,7.94,8.05,.29,.56,white,{glow:1});
  }
  return root;
};
