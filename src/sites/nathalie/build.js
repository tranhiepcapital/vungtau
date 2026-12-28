// Red edged steps, timber deck, open garage, mustard storey and white arched parapet.
// Estimated hillside levels, rear floors and planting.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, plan, drape, box, pane, panel, slab, arch, rail, beam, stop, sign, cyl } = front(kit);
  const ochre='#d1a25d', dark='#412824', red='#993c36';
  // Low green screening on the neighbouring wedge, not a second hotel tower.
  plan([[-16.8,-4.3],[-11,-23.1],[-10.4,-2.3]],-1.5,6,'#a0baaf');
  drape([[-10.4,1],[10.2,1],[10.2,5],[-10.4,5]],.08,'#a35443');
  box(-10.4,10.2,-3,12.8,-26,-5,white);
  box(-10.4,10.2,1.27,6.14,-5,-2,ochre);
  box(-10.4,10.2,-2,1.3,-5,.9,'#c8b9a7');
  panel(-9.8,-1,-1.16,1.23,.94,'#231f21',{glow:.12});
  for(const x of [-10,-5,-1]) box(x-.17,x+.17,-1.28,1.3,.91,1.25,white);
  box(-10.4,10.2,1.26,1.54,-2,1.48,dark);
  for(let j=0;j<10;j++) {
    const y=1.53-j*.24,z=1.48+j*.32;
    box(.1,4.8,-2.8,y,z,z+.32,'#e3d6c5');
    box(.1,4.8,y-.065,y,z+.3,z+.35,red);
    for(const x of [0,4.9]) box(x-.085,x+.085,y-.1,y+.96,z,z+.14,white);
  }
  for(const x of [0,4.9]) {
    beam([x,2.62,1.44],[x,.23,4.78],.27,.18,red);
    box(x-.21,x+.21,-2,.32,4.45,4.84,red);
  }
  stop(-.25,1,5.12,1,5.12,4.84,-.25,4.84);
  for(let x=-9;x<10;x+=3) pane(x,x+2.53,1.54,3.05,-1.96,.42);
  rail(-10,0,1.56,1.37,1.11,dark);
  rail(5,10,1.56,1.37,1,white);
  for(const x of [-10,-5,-.4,5,10]) box(x-.12,x+.12,1.52,5.4,1,1.24,dark);
  box(-10.4,10.2,5.15,5.76,-2,1.5,ochre);
  for(let x=-10;x<0;x+=.31) box(x,x+.11,4.91,5.09,-1,2.14,dark);
  sign("NATHALIE'S",-.1,6.8,4.81,.94,1.55,'#694140','#f5d5c8');
  box(-10,6,5.76,8.1,-5,-2,ochre);
  for(let i=0;i<4;i++) pane(-9+i*2.3,-7.2+i*2.3,6.26,1.42,-1.97);
  box(-10,6,8,11.62,-5,-2,white);
  for (const [x,w] of [[-8,2],[-5.25,2],[-2.5,2],[2.3,6]]) {
    slab([[x-w/2,8.1],...arch(x,w,9.76,1.23),[x+w/2,8.1]],-2,-1.94,ink,{glow:.34});
    rail(x-w/2,x+w/2,8,-1.8,.99,white);
  }
  box(1,8,11.6,14.4,-10,-5,white);
  for (let x=1.9;x<7;x+=1.75) slab([[x-.68,12],...arch(x,1.36,13,.72),[x+.68,12]],-5,-4.94,ink,{glow:.26});
  cyl(6,6,15.5,-6,1.78,1.78,12,white);
  return root;
};
