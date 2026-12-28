// 2074212972997702, 1917870345368214. Khoảng mở và dù bên phải,
// tôn xanh dọc lề. Không suy diễn phần nhà khuất sau tôn.
import { drawStrip } from '../tranphufront.js';
export default kit=>drawStrip(kit,(T,i,r)=>{
  const {box,cyl}=T;
  if(i===0){
    T.roof(-r,r,-8,0,3.2,1.5,'#a55337');
    for(const x of [-8,0,8]){
      box(x-.13,x+.13,-1,3.25,-.45,-.2,'#65422f');
      T.post(x,-.32,.15);
    }
    for(const x of [-5,2]){
      T.post(x,1.7,.06);
      cyl(x,0,2.6,1.7,.05,.05,6,'#755f50');
      cyl(x,2.2,2.8,1.7,1.65,.1,8,'#fffaf0');
    }
  }else if(i===1){
    for(const x of [-3,3]){
      box(x-.2,x+.2,-.6,3.8,-.4,0,'#f7f2dd');
      T.post(x,-.2,.23);
    }
    box(-3.5,3.5,3.65,4,-.52,.15,'#dedcc9');
  }else{
    const cell=kit.paint(64,64,g=>{
      g.fillStyle='#89bdb1';g.fillRect(-2,-2,68,68);
      g.fillStyle='#628e86';for(let x=0;x<64;x+=8) g.fillRect(x,0,2,64);
    });
    box(-r,r,-.7,3.2,-.12,0,'#88b6ac');
    T.panel(-r,r,0,3.2,.02,'#ffffff',{cell,su:1.6,sv:3.2});
    T.at(r,0,-2,Math.PI/2,()=>T.panel(-2,2,0,3.2,.02,'#ffffff',{cell,su:1.6,sv:3.2}));
  }
});
