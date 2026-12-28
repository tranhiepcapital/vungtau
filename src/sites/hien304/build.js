// 1370386770844067: dãy quán mở dưới mái tối. 2903323823388553: rào thấp cạnh bốt.
// Ước lượng nhịp cột theo các đoạn tường có sẵn.
import {tools} from '../nhathovungtau/build.js';
export default kit=>{
  const T=tools(kit),{box,panel}=T;
  T.at(-9,kit.land(-9,3),3,.456,()=>{
    for(let x=-6;x<6;x+=4){
      panel(x,x+3.95,0,3,-.45,'#383e3e');
      box(x,x+4,2.95,3.14,-.5,1.15,'#485049');
      box(x,x+.12,0,3,0,.12,'#cec9ac',{fine:true});
      T.post(x,0,.1);
    }
    T.stop(-6,-.55,6,-.55,6,-.45,-6,-.45);
  });
  T.at(-138,kit.land(-138,70),70,.46,()=>{
    box(-3,3,-.4,.64,-.2,0,'#c0b398');
    for(let x=-3;x<=3;x+=3) box(x-.15,x+.15,0,2.4,-.25,.06,'#dfd4bd');
    for(let x=-3;x<3;x+=.2) panel(x,x+.04,.64,2,.01,'#536361',{fine:true});
    panel(-3,3,1.95,2.04,.02,'#536361');
    T.stop(-3,-.2,3,-.2,3,0,-3,0);
  });
  return T.root;
};
