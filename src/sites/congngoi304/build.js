// 1156243249456760. Cổng tối màu, đầu đao ngói đỏ viền trắng và biển bên phải.
// Chiều sâu nhà phía sau và khoảng cách các trụ ước lượng theo mặt bằng.
import { temple } from '../templegate.js';
export default kit => {
  const { box, roof, sign, at, post, pack } = temple(kit,{tile:['#a54c34','#c87651','#793e2e']});
  const dark = '#422f2c', white = '#eee9dc';
  box(-6.2,6.2,-.3,6.9,-20.8,-4,'#dae8ec');
  roof(0,-11.8,6.25,8,6.9,2.4,{tips:false});
  box(-6.25,6.25,6.6,6.95,-20.8,-3.88,'#709abc');
  for (const x of [-4,0,4]) box(x-1,x+1,4.8,6.25,-4,-3.96,'#55768b');
  // Giàn biến áp trên hai cột sát mép sân.
  for (const x of [3.25,4.95]) {
    post(x,1.4,.12);
    box(x-.1,x+.1,-.2,8.4,1.3,1.5,'#b5b7b4');
    box(x-.11,x+.11,0,1.2,1.29,1.51,white);
  }
  box(3,5.2,5,5.16,1,1.8,'#434749');
  box(3.45,4.75,5.16,6.42,.96,1.83,'#707e7c');
  for (let i=0;i<7;i++) box(3.52+i*.17,3.59+i*.17,5.25,6.3,1.83,1.94,'#465353',{fine:true});
  for (const x of [-4.5,0,4.5]) {
    const w = x ? 1.65 : 2.85, h = x ? 3.45 : 4.45;
    box(x-w,x+w,-.2,h,-1,-.65,dark);
    for (const s of [-1,1]) {
      const a=x+s*(w-.24);
      box(a-.16,a+.16,0,h,-.65,.08,'#684537');
      box(a-.23,a+.23,0,.52,-.75,.15,white);
    }
    roof(x,-.9,w+.16,1.55,h,1.2,{lift:.62,tips:white});
  }
  at(5.6,0,1.12,Math.PI/2,() => {
    box(-.75,.75,2.45,3.85,-.08,.08,'#24232a');
    sign('Barber Shop',-.74,.74,3.33,.5,.1,'#24232a');
    sign('Phong',-.74,.74,2.46,.87,.1,'#24232a','#ee8072');
  });
  return pack();
};
