// 2088894078231634 (31/01/2025). Tường đá thấp bên sân golf, tường
// sáng bên kia đường. Ước lượng chiều cao, khoảng mở và bề sâu dải cỏ.
import { tools } from '../nhathovungtau/build.js';
import { rect } from '../frontPlan.js';
import { runs } from './plan.js';

export default kit => {
  const { root, box, stop, drape, land } = tools(kit,kit.site.turn);
  function wall(l,r,z,h,color) {
    stop(l,z,r,z,r,z+.32,l,z+.32);
    const step = kit.small ? 20 : 10;
    for (let x=l;x<r;x+=step) {
      const end = Math.min(x+step,r), y = land((x+end)/2,z);
      box(x,end,y-.7,y+h,z,z+.32,color);
      if (kit.small) continue;
      box(x,end,y+h,y+h+.08,z-.04,z+.36,'#999589');
      box(x,x+.34,y-.4,y+h+.22,z-.08,z+.4,'#807c72');
    }
  }
  for (const [l,r] of runs) {
    wall(l,r,0,1.12,'#504b42');
    drape(rect(l,r,-9,0),.065,'#76854b',{su:kit.small ? 15 : 7});
  }
  wall(56,220,31,2.35,'#b3afa5');
  return root;
};
