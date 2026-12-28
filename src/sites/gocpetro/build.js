// 2065029710690213. Hai tầng gạch đỏ và các ô tường sơn màu nhạt.
// Bề sâu ước lượng, không đọc được chi tiết tranh.
import { front, white } from '../front.js';
export default kit => {
  const {root,at,box,pane,panel,stop,land} = front(kit);
  box(-9,11,-1,7.7,-10,0,'#bf8069');
  for (let x=-9;x<11;x+=4) {
    pane(x+.45,x+3.55,4.35,2.2,.03);
    pane(x+.45,x+3.55,.55,2.3,.03);
    box(x,x+.21,0,7.7,0,.17,'#d99477',{fine:true});
  }
  for (const [x,z,turn,w] of [[11,-5,Math.PI/2,4.6],[-9,-5,-Math.PI/2,4.6],[1,-10,Math.PI,9.6]]) at(x,0,z,turn,() => {
    for (let u=-w;u<w-1;u+=4.8) for (const y of [.75,4.35]) pane(u+.3,u+4.1,y,2.1,.03);
    box(-w,w,3.4,3.75,0,.12,'#d99477');
  });
  box(-9,11,-.7,.75,1,1.22,white);
  stop(-9,1,11,1,11,1.22,-9,1.22);
  for (let i=0;i<9;i++) {
    const x=-12+i*4, y=land(x,14);
    box(x,x+4,y-.6,y+2.4,14,14.2,white);
    panel(x+.15,x+3.85,y+.18,y+2.22,14.23,['#b2c9d1','#dbc4c5','#e7d9bd'][i%3]);
    panel(x+3.85,x+.15,y+.18,y+2.22,13.98,['#b2c9d1','#dbc4c5','#e7d9bd'][i%3]);
  }
  stop(-12,14,24,14,24,14.2,-12,14.2);
  return root;
};
