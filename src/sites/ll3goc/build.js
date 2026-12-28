// 1243169157178866, 696392983275566, 1449913069368030.
// Tường trắng có song sắt, cửa kính tối và mái che. Không đọc đủ tên.
// Tầng trên khuất sau tán cây, giữ chiều cao bản đồ.
import { front } from '../front.js';
export default kit => {
  const {root,at,plan,pane,box,panel,stop} = front(kit);
  const ring = kit.site.houses[0].ring.map((v,i)=>v-kit.site.at[i%2]);
  const points = [0,2,4,6].map(i=>ring.slice(i,i+2));
  plan(points,-.7,7.5,'#eee8d9');
  stop(...ring);
  for(const i of [3,0]) {
    const [x,z]=points[i], [a,b]=points[(i+3)%4], w=Math.hypot(a-x,b-z);
    at(x,0,z,Math.atan2(z-b,a-x),()=>{
      panel(0,w,0,3.9,.04,'#282d2c');
      for(let u=.2;u<w-3;u+=3.2) {
        pane(u,u+2.94,.2,2.87,.08,.12);
        pane(u,u+2.94,4.62,1.9,.08,.14);
      }
      box(0,w,3.15,3.42,0,1.46,'#473d32');
      box(0,w,3.44,4.31,0,.17,'#38332d');
    });
  }
  at(-4,0,-11,Math.PI/2,()=>{
    box(0,11,-.5,.72,0,.22,'#efe9d9');
    box(0,11,2.28,2.42,0,.22,'#efe9d9');
    for(let x=0;x<=11;x+=2.75) box(x,x+.23,.7,2.55,0,.25,'#eee8db');
    for(let x=.14;x<11;x+=.16) box(x,x+.035,.72,2.29,.08,.12,'#5d604f',{fine:true});
    stop(0,0,11,0,11,.22,0,.22);
  });
  return root;
};
