// 1274199183587099 và 1907448456413842. Ước độ lùi cổng và nếp mái ở khúc cua.
import { drawStrip } from '../tranphufront.js';
export default kit=>drawStrip(kit,(T,i,r,house)=>{
  if(i===3) return;
  house();
  if(i===0){
    T.fence(-r,r,2,{base:.24,h:2.2,cell:T.bars('#3c4240')});
    for(const y of [4,7.5]) T.box(-r,r,y,y+.22,0,1,'#f8f7ee');
  }else if(i===1){
    T.panel(-r,r,3,4,.14,'#318b82');
    T.panel(-r,-r+1.5,3,4,.17,'#bd282e');
  }else if(i===4){
    for(const y of [3.6,6.8,10]) T.box(-r,r,y,y+.16,0,.42,'#fafafa');
    T.quad([-r,2.65,.58],[r,2.65,.58],[r,3.4,0],[-r,3.4,0],'#719a82');
  }else T.roof(-r,r,-2.6,.4,10,2,'#ba665d');
});
