// 1863955821061545 và 603026172130898. Biển đen hai mặt, khung trên mái ước lượng.
import { front } from '../front.js';
export default kit => {
  const { box, sign, at, pack } = front(kit), black = '#272629';
  at(-2.6,0,1,-Math.PI/2,() => {
    for (const x of [-.85,.85]) box(x-.06,x+.06,4.2,7.8,-.07,.07,black);
    box(-1.55,1.55,7.7,10.6,-.1,.1,black);
    for (const a of [0,Math.PI]) at(0,0,0,a,() => {
      sign('ChinChin',-1.54,1.54,8.83,1.76,.12,black);
      sign('COFFEE',-1.54,1.54,7.71,1.12,.12,black,'#f9cb43');
    });
  });
  return pack();
};
