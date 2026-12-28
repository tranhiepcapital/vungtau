// 518375873881093. Bốt kính bên trái cổng, ngói cam, nhà kem.
// Chiều sâu sân và khoảng cách tới cần biển phân làn ước lượng.
import { temple } from '../templegate.js';
export default kit => {
  const { box, pane, at, roof, panel, post, stop, pack } = temple(kit,{tile:['#c56539','#e49262','#934c2d']});
  const cream='#ede4d2', white='#f5f3ec', stone='#98918b';
  box(-2.8,7.8,-.4,12.8,-12,-6,cream);
  for (const y of [3.6,6.6,9.6]) {
    for (const x of [-2,1.3,4.6]) pane(x,x+2.4,y,2.45,-5.97);
    box(-2.9,7.9,y+2.55,y+2.78,-6,-5.6,white);
  }
  box(-3,8,12.7,13,-12,-5.45,white);
  box(-2,2,-.3,3.45,-3.2,0,cream);
  box(-2,2,0,.68,-3.2,.03,stone);
  pane(-1.7,1.7,1.15,1.55,.04);
  at(2,0,-1.6,Math.PI/2,()=>pane(-1.35,1.35,1.15,1.55,.03));
  box(-2.35,2.35,3.13,3.42,-3.55,.35,white);
  roof(0,-1.6,2.6,2.14,3.43,1.06,{lift:0,tips:false});
  for (const x of [2.55,7.45]) {
    box(x-.37,x+.37,-.35,4.8,-1,.02,cream);
    box(x-.49,x+.49,4.35,4.65,-1.1,.13,white);
    stop(x-.37,-1,x+.37,-1,x+.37,0,x-.37,0);
  }
  roof(5,-.48,3.35,1.12,4.73,.86,{lift:0,tips:false});
  // Mặt biển hướng về xe đi đông bắc.
  at(-16,0,1,Math.PI/2,()=>{
    const metal='#949a9b';
    post(0,0,.1);
    box(-.08,.08,0,7.9,-.08,.08,metal);
    box(-5.3,0,7.7,7.83,-.06,.06,metal);
    const cell=kit.paint(256,176,g=>{
      g.fillStyle='#1859bd'; g.fillRect(-2,-2,260,180);
      g.fillStyle=white;
      for (let i=0;i<176;i+=28) g.fillRect(126,i,4,18);
      for (const x of [64,192]) {
        g.fillRect(x-3,20,6,43);
        g.beginPath(); g.moveTo(x,6); g.lineTo(x-11,25); g.lineTo(x+11,25); g.fill();
      }
      g.fillRect(24,74,208,4);
      g.fillRect(26,116,76,26); g.fillRect(36,95,56,25);
      g.fillStyle='#1859bd'; g.fillRect(41,99,46,16);
      g.fillStyle=white;
      for (const x of [31,85]) g.fillRect(x,139,12,12);
      for (const y of [99,142]) {
        for (const x of [166,216]) { g.beginPath(); g.arc(x,y,10,0,7); g.fill(); }
        g.fillRect(165,y-13,50,8); g.fillRect(204,y-22,6,20);
      }
    });
    panel(-5.35,-1.15,5,7.89,.09,white,{cell});
  });
  return pack();
};
