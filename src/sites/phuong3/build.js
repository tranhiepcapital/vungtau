// Recognisable across the roundabout by the bowed turquoise window, blue fins and arched cap.
// Rear mass, storey levels and colours estimated. Signs too blurred to transcribe here.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, plan, box, pane, panel, beam, arch, slab, rail, quad, stop, drape } = front(kit);
  const buff='#ead9ab', blue='#427589', grey='#9e9187';
  plan([[-11.4,-14],[13.6,-18.6],[8.7,-5.3],[8.3,-4.8],[-10.8,-4.8]],-.6,25,buff);
  box(-7,6,-.6,9,-5,-1.55,grey);
  for (const y of [1,5]) {
    for(const x of [-5.2,4.4]) pane(x-1.1,x+1.1,y,1.66,-1.51);
    pane(-2.85,2.55,y,2.62,-1.5,.54);
  }
  box(-4.3,3.9,4.15,4.79,-1.55,.42,buff);
  for (const x of [-3.42,3.13]) box(x-.22,x+.22,0,4.2,-.28,.16,buff);
  for (let i=0;i<4;i++) box(-3,3,-.2,1-i*.23,-1.55,-1.16+i*.37,grey);
  for(const s of [-1,1]) {
    const x=s*7.48;
    box(x-.94,x+.94,3.7,23.9,-5.2,-3.58,blue);
    for(let y=4;y<24;y+=.52) box(x-.98,x+.98,y,y+.092,-3.62,-3.27,'#9baeb4');
    for(const u of [s*3.65,s*6.4]) box(u-.21,u+.21,9,23.86,-5,-2.32,buff);
    for(let y=9;y<22;y+=3.42) {
      box(s*5-1.33,s*5+1.33,y,y+.47,-4.9,-2.48,buff);
      pane(s*5-.82,s*5+.82,y+.55,2.2,-4.76);
    }
  }
  box(-3.55,3.55,9,24.47,-5,-2.41,buff);
  const arc=x=>-1.2-.084*x*x;
  for(let i=-3;i<3;i++) {
    const x=i*1.1,u=x+1.1;
    for(let y=9;y<22;y+=2.25)
      quad([x,y,arc(x)],[u,y,arc(u)],[u,y+2.21,arc(u)],[x,y+2.21,arc(x)],['#168883','#269f98','#23928c'][(i+3)%3],{glow:.24});
    box(x-.035,x+.035,9,22.5,arc(x)-.06,arc(x)+.05,ink);
    beam([x,22.45,arc(x)],[u,22.45,arc(u)],.16,.12,ink);
  }
  const cap=arch(0,11,24.45,1.64);
  slab([...cap,...cap.map(([x,y])=>[x,y+.42]).reverse()],-6,-.67,white);
  box(-8.56,8.56,23.9,25.43,-6,-4.62,white);
  drape([[-7,-1],[6,-1],[5,4],[-7,4]],.09,'#bbb3a6');
  rail(-6.8,3,.54,3.8,1.53,white);
  box(-6.8,3,-.3,.58,3.5,4,'#52652c');
  stop(-6.8,3.5,3,3.5,3,4,-6.8,4);
  box(-3.8,3.4,4.91,5.44,-.19,-.08,'#ac2736');
  for(const x of [-1.9,0,1.9]) {
    box(x-.036,x+.036,4.8,8.6,-.17,-.09,white);
    box(x,x+.48,7.2,8.4,-.14,-.1,'#bd2634');
  }
  return root;
};
