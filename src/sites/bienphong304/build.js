// 570403425923167. Nhà trắng năm tầng, tường chân sẫm và cổng chữ vàng.
// Ước lượng khoảng cách cổng tới nhà, bỏ dòng nhỏ bị cột che.
import { street } from '../streetfront.js';
import { white } from '../front.js';
export default kit => {
  const { box, quad, sign, at, stop, cyl, pack, window } = street(kit);
  const dark = '#494f4a', green = '#104547', gold = '#f6d980';
  box(-7,7,-.5,16.5,-7,0,white);
  const cell = window('#eceeea',{glass:'#809394',w:.42,h:.62,bars:2});
  quad([-7,0,.02],[7,0,.02],[7,16.5,.02],[-7,16.5,.02],white,{cell,su:3.5,sv:3.3});
  at(7,0,-3.5,Math.PI/2,() => {
    quad([-3.5,0,.02],[3.5,0,.02],[3.5,16.5,.02],[-3.5,16.5,.02],white,{cell,su:3.5,sv:3.3});
  });
  box(-7.2,7.2,16.45,16.7,-7.2,.25,white);
  box(-7.1,-5.2,3,16.45,-.05,.17,'#3377a2');
  for (let i=1;i<=4;i++) box(-7.15,-5,3.25*i,3.25*i+.16,-.1,.35,white);
  for (const [l,r] of [[-7,9],[17,20]]) {
    box(l,r,-.5,2.4,2,2.3,white);
    box(l,r,-.5,.57,2,2.35,dark);
    stop(l,2,r,2,r,2.35,l,2.35);
  }
  for (const x of [9,17]) {
    box(x-.4,x+.4,-.4,4.7,1.8,2.6,white);
    box(x-.44,x+.44,-.4,.65,1.76,2.64,dark);
    stop(x-.4,1.8,x+.4,1.8,x+.4,2.6,x-.4,2.6);
  }
  box(8.3,17.7,4.55,6.3,1.8,2.72,green);
  sign('BIÊN PHÒNG CỬA KHẨU CẢNG VŨNG TÀU',8.4,17.6,4.74,.85,2.74,green,gold);
  const badge = cyl(0,-.14,.14,0,.61,.61,16,'#ab3028');
  badge.rotation.x = Math.PI/2;
  badge.position.set(13,6.48,2.32);
  return pack();
};
