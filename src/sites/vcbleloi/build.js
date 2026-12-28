// Seen: low dark green bank front with the logo twice, striped awning; tall grey panels with a copper disc pierced by a square; blue canopy with a red lip running back from the street, blue price board.
// Guessed: depth of all three, number of pumps. The hall's name is not readable and is left out.
import { logoBoard, drawLogo } from '../logo.js';
import { front, white, ink } from '../front.js';

import { shops } from './plan.js';
export const logos = ['vietcombank-full-c','winmart-full-c','vietcombank-full-w','pvoil-full-w','pvoil-full-c'];
export default kit => {
  const T = front(kit), { root, box, panel, pane, stop, land, at, quad, slab, cyl, sign } = T, green='#17442f', leaf='#6fae3c';
  // 724446660284862: ngân hàng trước nhà có đồng tiền, từ bắc nhìn xuống.
  const awn = kit.paint(128,48,g => { g.fillStyle='#f4f4f0'; g.fillRect(-2,-2,132,52); g.fillStyle='#4f8f5c'; for (let i=0;i<4;i++) g.fillRect(i*32,-2,16,52); });
  at(-13,0,0,0,() => {
    box(-5,9,-1,6.2,-20.4,-.4,'#59645e'); box(-5.1,9.1,3.5,5.2,-.45,.25,green); box(-5.1,9.1,5.2,5.36,-.5,.32,leaf); pane(-4.4,3.6,.4,2.9,-.36,.6); pane(4.6,8.6,.4,2.9,-.36,.6); box(3.7,4.5,-.5,3.5,-.5,.3,leaf); box(-5.2,-4.6,-.5,3.5,-.5,.3,leaf);
    logoBoard(T,kit,'vietcombank-full-w','Vietcombank',3.2,8.9,3.7,1.3,.28,green,'#ffffff',[.9,.72]); logoBoard(T,kit,'vietcombank-full-w','Vietcombank',-4.8,0,3.75,1.2,.28,green,'#ffffff',[.9,.72]);
    // 724446660284862. Biểu tượng riêng trên nền trắng phía trên dải chữ.
    const emblem = kit.paint(128,128,g=>{
      g.fillStyle = white;
      g.fillRect(-2,-2,132,132);
      drawLogo(kit,g,'vietcombank-full-c',[9,9,110,110],[.665,0,.92,.66]);
    });
    box(-3.4,-1.35,5.3,7.35,-.45,.32,white);
    panel(-3.4,-1.35,5.3,7.35,.35,white,{cell:emblem});
    box(-5,3.4,2.72,2.92,1.74,1.82,white,{cell:awn});
    quad([-5,2.9,1.8],[3.4,2.9,1.8],[3.4,3.5,.2],[-5,3.5,.2],'#ffffff',{cell:awn,su:2.4});
    stop(-5,-20.4,9,-20.4,9,.3,-5,.3);
    panel(-4.5,8.8,5.38,6.16,-.35,'#336958');
  });
  // hall
  const grey = kit.paint(192,192,g => { g.fillStyle='#a9b0b3'; g.fillRect(-2,-2,196,196); g.fillStyle='#8f979b'; for (let i=0;i<4;i++) { g.fillRect(i*48,-2,2,196); g.fillRect(-2,i*48,196,2); } });
  box(-42,-20,-1,11.8,-22,-1.3,'#a3a9ab'); panel(-42,-20,3.6,11.8,-1.25,'#ffffff',{cell:grey,su:5}); at(-20,0,0,Math.PI/2,() => panel(1.3,22,3.6,11.8,.04,'#ffffff',{cell:grey,su:5}));
  const coin = (x,y,r) => { slab(Array.from({length:28},(_,i) => [x+r*Math.cos(i*Math.PI/14),y+r*Math.sin(i*Math.PI/14)]),-1.24,-.95,'#c47f55',{holes:[[[x-r*.3,y-r*.3],[x-r*.3,y+r*.3],[x+r*.3,y+r*.3],[x+r*.3,y-r*.3]]]}); };
  coin(-24.6,8.6,2.6); at(-20,0,0,Math.PI/2,() => at(5,0,1.2,0,() => coin(0,8.6,2.6)));
  for (let i=0;i<5;i++) { const x=-40+i*4; box(x-.25,x+.25,-1,3.5,-1.3,-.8,'#c6cbcb'); pane(x+.4,x+3.4,.3,2.8,-1.2); } quad([-42,2.9,1.6],[-20,2.9,1.6],[-20,3.5,-1.2],[-42,3.5,-1.2],'#ffffff',{cell:awn,su:2.4}); stop(-42,-22,-20,-22,-20,-.8,-42,-.8);
  // 735787709136271 và 23901318486224940: bảng nhô vuông góc, mái hiên thấp.
  for (const [l,r,z,h,wall] of shops) {
    at(0,land((l+r)/2,z),z,0,() => {
      box(l,r,-.65,h,-13,0,wall);
      pane(l+.25,r-.25,.1,3,.03);
      if (h>6) pane(l+.5,r-.5,h-1.9,1.45,.03);
      if (l===68) {
        // 735787709136271. Chừa khe để biển vuông góc không xuyên mái.
        box(l,r-3.64,2.95,3.1,0,1.45,'#cdc9bc');
        box(r-3.36,r,2.95,3.1,0,1.45,'#cdc9bc');
      } else if (l!==-109) box(l,r,2.95,3.1,0,1.45,'#cdc9bc');
      stop(l,-13,r,-13,r,0,l,0);
      if (l===14) {
        sign('PHỐ 29',l,r,3.9,1.3,.08,ink);
        sign('TEA & COFFEE',l,r,3.1,.8,.08,ink);
      } else if (l===68) {
        sign('THE ONE',l,r,5.4,1.5,.08,'#184079');
        at(r-3.5,0,1.48,Math.PI/2,() => {
          box(-1.44,1.44,2.64,4.48,-.1,.1,'#bb3734');
          sign('BÁNH KHỌT',-1.4,1.4,3.76,.7,.12,'#ffe36b','#bd3025');
          sign('CÂY XOÀI',-1.4,1.4,2.95,.81,.12,'#ffe36b','#203a49');
        });
      } else if (l===-99) {
        panel(l+.25,r-.25,.72,1.38,.07,'#a7bc48');
        box(l,r,5.45,5.68,0,.33,'#b01f2c');
        panel(l,r,3.1,5.45,.04,'#c82430');
        logoBoard(T,kit,'winmart-full-c','WinMart+',l+.15,r-.15,3.32,1.9,.07,'#f7f6ef','#c82430');
      } else {
        quad([l,2.6,2],[r,2.6,2],[r,3.1,.14],[l,3.1,.14],'#e7dfc6');
        box(l,r,2.36,2.6,1.95,2,'#f3e5b4');
        sign('BÚN RIÊU CUA',l,r-2.8,3.12,2.18,.06,'#ffdf54','#243872');
        sign('86',r-2.8,r,4.1,1.2,.06,'#ffdf54','#be2927');
        sign('CÔ GIANG',r-2.8,r,3.12,.98,.06,'#ffdf54','#be2927');
      }
    });
  }
  // ---- PVOIL: +z of the inner frame faces Lê Lợi
  at(10,land(10,30),27,Math.PI,() => { const blue='#1f7fc6', red='#d3232c', w=4.4, D=19.6;
    box(-w,w,5.5,6.6,-D,0,blue); box(-w-.03,w+.03,5.3,5.62,-D-.03,.03,red); box(-w+.1,w-.1,5.24,5.32,-D+.1,-.1,'#dfe3e5',{glow:.5});
    logoBoard(T,kit,'pvoil-full-w','PVOIL',-3.6,1.2,5.66,.9,.04,blue,'#ffffff',[1,.86]);
    for (const s of [-1,1]) at(s*w,0,0,s*Math.PI/2,() => { logoBoard(T,kit,'pvoil-full-w','PVOIL',s>0?1:-6.4,s>0?6.4:-1,5.66,.9,.04,blue,'#ffffff',[1,.86]); });
    const g=land(0,-8); quad([-6.2,land(-6.2,1.2)+.04,1.2],[7.6,land(7.6,1.2)+.04,1.2],[7.6,g+.05,-D],[-6.2,g+.05,-D],'#b6b4af');
    for (const z of [-5,-12.5]) { const y=g; box(-1.9,1.9,y,y+.18,z-.6,z+.6,'#5c5c60'); box(-.32,.32,y,5.5,z-.32,z+.32,blue); stop(-1.9,z-.6,1.9,z-.6,1.9,z+.6,-1.9,z+.6);
      for (const x of [-1.2,1.2]) { box(x-.5,x+.5,y+.18,y+1.95,z-.32,z+.32,'#e9ecee'); for (const s of [-1,1]) at(x,0,z,s>0?0:Math.PI,() => { panel(-.46,.46,y+.25,y+1,.34,blue); panel(-.4,.4,y+1.2,y+1.75,.34,ink); }); } }
    box(-w,w,-1,3.2,-D-.2,-D+.6,white); for (const x of [-2.4,.6]) pane(x,x+2.4,.5,2,-D+.66);
    // tall board at the south edge, words up and down the street
    at(5.6,land(5.6,-.4),-.4,Math.PI/2,() => { box(-.85,.85,0,5.4,-.12,.12,'#1b6fb4'); for (const s of [0,1]) at(0,0,0,s*Math.PI,() => { logoBoard(T,kit,'pvoil-full-c','PVOIL',-.75,.75,4,1.1,.14,'#ffffff','#1b6fb4',[.9,.86]); sign('XĂNG',-.7,.7,3.1,.55,.14,'#1b6fb4'); sign('DẦU',-.7,.7,2.4,.55,.14,'#1b6fb4'); sign('DẦU NHỚT',-.75,.75,1.7,.5,.14,'#1b6fb4'); }); }); T.post(5.6,-.4,.5);
    sign('80 LÊ LỢI',-3.4,3.4,4.5,.62,.1,'#17315f','#ffffff'); at(0,0,0,Math.PI,() => panel(-3.4,3.4,4.5,5.12,-.06,'#17315f')); });
  return root;
};
