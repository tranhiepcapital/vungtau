// Red piers, showroom stair, broad glass strip, blue upper pediment and sun screen.
// Estimated mezzanine, interior display and roof profile behind the fascia.
import { drawLogo, logoBoard } from '../logo.js';
import { front, white, ink } from '../front.js';

export const logos = ['honda-full-c', 'honda-full-w'];
export default kit => {
  const { root, box, at, pane, panel, slab, beam, post, cyl, stop } = front(kit);
  const red='#aa1331', ivory='#edeae6';
  at(.24,0,3.67,.18,()=>{
    box(-6,6,-.6,14.83,-6.36,-1,ivory);
    box(-5.87,5.87,.1,3.98,-1,-.96,ink);
    pane(-5.6,5.6,4.22,2.73,-.91,.64);
    box(-3.49,-2.74,4,7,-1,-.57,white);
    for(let j=0;j<13;j++) {
      const x=2.32+j*.22;
      box(x,x+.23,.15,.32+j*.22,-.9,.28,white);
    }
    beam([2.3,1,.29],[5.1,3.8,.29],.08,.08,ink);
    for(const x of [-5.55,5.55]) {
      box(x-.53,x+.53,-.4,9.07,-1,.68,red);
      box(x-.66,x+.66,7.01,9.13,-1,.82,red);
      post(x,.22,.56);
    }
    box(-4.93,4.93,3.01,3.7,-.12,.32,white);
    panel(-4.93,4.93,3.03,3.14,.35,red);
    box(-4.93,4.93,7.15,8.93,-1,.66,white);
    // wing beside the letters, as on the board; the file has them one above the other
    panel(-3.6,3.6,7.3,8.8,.69,'#ffffff',{glow:.85,cell:kit.logos?.get('honda-full-c') ? kit.paint(480,100,g=>{
      g.fillStyle=white; g.fillRect(-4,-4,488,108); drawLogo(kit,g,'honda-full-c',[4,2,150,96],[0,0,1,.83]); drawLogo(kit,g,'honda-full-c',[168,20,308,60],[0,.85,1,1]);
    }) : kit.sign('HONDA',{w:480,h:100,bg:white,fg:red})});
    box(6.25,6.33,3.8,5.65,.3,1.58,red);
    for(const s of [-1,1]) at(6.29,0,.94,s*Math.PI/2,()=>logoBoard({panel},kit,'honda-full-w','HONDA',-.64,.64,3.8,1.85,.05,red,white,[.8,.8]));
    for(const y of [8.99,11.71]) {
      pane(-4.72,-2.52,y,1.89,-.94);
      pane(-2.14,2.21,y,1.89,-.94);
      box(-5.1,5.32,y+2.01,y+2.23,-1,-.51,white);
    }
    slab([[-6,14.8],[0,16.06],[6,14.8]],-6.29,-.94,'#acc4ce');
    for(let j=0;j<6;j++) box(-2.35,2.35,13.87,13.96,-1+j*.27,-.91+j*.27,ink);
    stop(-5.75,-1,5.75,-1,5.75,.34,-5.75,.34);
    for(const x of [-4,-2.4,-.8,.8]) {
      for(const u of [-.41,.41]) at(x+u,.48,-.21,0,()=>{
        const wheel=cyl(0,-.09,.09,0,.29,.29,10,'#15151b');
        wheel.rotation.x=Math.PI/2;
        cyl(0,-.1,.1,0,.14,.14,9,'#858589').rotation.x=Math.PI/2;
      });
      beam([x+.36,.55,-.2],[x+.48,1.35,-.2],.08,.08,white);
      box(x+.31,x+.58,1.12,1.28,-.4,-.12,red);
      panel(x-.76,x+.76,1.5,2.96,-.93,'#42434c',{glow:.3});
      box(x-.55,x+.54,.59,.87,-.45,-.06,red);
      box(x-.45,x+.2,.87,1,-.39,-.12,ink);
      panel(x-.5,x+.5,3.54,3.61,-.52,'#fff3d3',{glow:1});
    }
  });
  return root;
};
