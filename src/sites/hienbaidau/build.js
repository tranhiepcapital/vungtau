// 1016849763579597, 895802939311194, 909337094508012.
// Hiên gỗ hoa giấy, biệt thự đầu hẻm, mái đỏ. Chiều sâu sân và số nhịp ước lượng.
import { drawStrip } from '../tranphufront.js';
export default kit=>drawStrip(kit,(T,i,r,house)=>{
  const {box,panel,roof}=T, wood='#70432e';
  if(i===0){
    box(-r,r,-1,6.7,-8,-3,wood);
    T.pane(-r,r,.1,5.9,-2.96);
    for(const y of [3.3,6.4]) box(-r,r,y,y+.32,-3,.4,'#975734');
    for(let x=-r;x<=r;x+=4) box(x-.13,x+.13,-.5,6.7,-.26,0,wood);
    panel(-r,r,3.6,4.6,.06,'#ffffff',{cell:T.slats('#985839','#533c2d'),su:3,sv:1});
    box(-6,-2,-.3,1.35,-.1,.33,'#466337');
    T.sign('SEA & SUN',-6,-2,.35,.87,.36,'#466337','#ffedd1');
    for(let k=0;k<13;k++) T.ball(-2+k,4.65+.25*Math.sin(k*3),.22,.87,.54,.51,
      ['#8f163b','#bd214b','#653642'][k%3],{n:5,m:3,fine:k%2===1});
  }else if(i===1){
    box(-r,r,-.6,2.4,-.5,0,'#b7593a');
    panel(-r,r,0,2.4,.03,'#ffffff',{cell:T.pic.stone([174,78,54],18,'#8e452f'),su:2,sv:2});
  }else if(i===2){
    house();
    roof(-r,r,-11,.6,11,2.6,'#77878a');
    for(const y of [3.5,7]) box(-r,r,y,y+.22,0,.91,'#ffffff');
    for(const x of [-6,1]) box(x,x+5,-.6,2.6,1,1.3,'#f6f3e8');
    roof(-2,2,-1,1.6,3.2,.8,'#596a70');
    panel(3,4.5,2,2.9,1.35,'#eb8826');
  }else{
    box(-r,r,-1,3,-6,-5,wood);
    for(const x of [-4.7,0,4.7]) box(x-.15,x+.15,-.5,3.25,-.35,0,wood);
    roof(-r,r,-6,.6,3.15,1.55,'#a54136',{inset:0,under:wood});
    // Biển đứng trong vườn trước mái đỏ.
    for(const x of [-10.5,-5.6]) box(x-.05,x+.05,-.5,3.2,-.1,0,'#893b34');
    T.sign('CÂY DỪA',-10.8,-5.3,2.1,1.2,.06,'#ede4cc','#546037');
  }
});
