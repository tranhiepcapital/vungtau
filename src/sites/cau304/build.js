// 616976864078770. Bó vỉa sơn xen đỏ trắng, tay vịn xám. Ước lượng nhịp và bờ cây.
import { tools } from '../nhathovungtau/build.js';
export default kit => {
  const { quad, land, stop, pack } = tools(kit,kit.site.turn);
  const rail = kit.paint(96,96,g => {
    g.fillStyle = '#adb6b4';
    g.fillRect(0,0,96,12); g.fillRect(0,83,96,13);
    for (let x=5;x<96;x+=16) g.fillRect(x,10,4,76);
  });
  const curb = kit.paint(128,64,g => {
    g.fillStyle = '#eeeae4'; g.fillRect(-2,-2,132,68);
    g.fillStyle = '#bc393d'; g.fillRect(0,0,64,64);
  });
  for (const s of [-1,1]) {
    const z = s*9.9, p = (x,h,d=0) => [x,land(x,z)+h,z+s*d];
    for (let x=-35;x<28;x+=7) {
      const a=s>0 ? x+7 : x, b=s>0 ? x : x+7;
      quad(p(a,-.15),p(b,-.15),p(b,.56),p(a,.56),'#ffffff',{cell:curb,su:2.33,sv:1,kind:'cut'});
      quad(p(a,.56),p(b,.56),p(b,.56,.38),p(a,.56,.38),'#ffffff',{cell:curb,su:2.33,sv:1,kind:'cut'});
      quad(p(a,.54,.2),p(b,.54,.2),p(b,1.28,.2),p(a,1.28,.2),'#ffffff',{cell:rail,su:1.75,sv:1,kind:'cut'});
    }
    stop(-35,z,28,z,28,z+s*.38,-35,z+s*.38);
  }
  return pack();
};
