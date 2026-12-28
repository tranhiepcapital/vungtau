// 1074329488089650, 1436498844143097. Bạt đỏ và mái hắt tối thay tường kín.
// Đo chiều ngang theo các đoạn rào, không suy tên cửa hàng.
import {tools} from '../nhathovungtau/build.js';
export default kit=>{
  const T=tools(kit);
  for(const [x,z,turn,w,c] of [[0,0,.96,2.2,'#b64235'],[189.25,-266.5,1.1,3,'#344243']]){
    T.at(x,kit.land(x,z),z,turn,()=>{
      T.panel(-w,w,0,3,-1.3,'#303b3c');
      T.quad([-w,2.6,.4],[w,2.6,.4],[w,3.25,-1.3],[-w,3.25,-1.3],c);
      T.panel(-w,w,2.39,2.6,.4,c);
      for(const u of [-w,w]){
        T.box(u-.05,u+.05,0,2.7,-.15,-.05,'#66716c',{fine:true});
        T.post(u,-.1,.08);
      }
      T.stop(-w,-1.4,w,-1.4,w,-1.3,-w,-1.3);
    });
  }
  return T.root;
};
