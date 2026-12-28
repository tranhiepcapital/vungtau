// 415356981629446, 915779703824353. Tường vòm trên chân đá,
// tôn gỉ đối diện và sân xe. Ước nhịp vòm và chiều sâu sân.
import { drawStrip } from '../tranphufront.js';
export default kit=>drawStrip(kit,(T,i,r)=>{
  const {box,panel}=T;
  if(i===0){
    box(-r,r,-1,3.2,-.5,0,'#d4895b');
    panel(-r,r,0,1.35,.03,'#ffffff',{cell:T.pic.stone([160,130,102],24,'#886e55'),su:3,sv:1.4});
    const arch=kit.paint(128,96,g=>{
      g.fillStyle='#df9b72';g.fillRect(-2,-2,132,100);
      for(const [w,c] of [[29,'#f3c69c'],[24,'#434e35']]){
        g.fillStyle=c;g.beginPath();g.arc(64,48,w,Math.PI,2*Math.PI);
        g.lineTo(64+w,94);g.lineTo(64-w,94);g.fill();
      }
    });
    panel(-r,r,1.4,3.1,.03,'#ffffff',{cell:arch,su:3.4,sv:1.8});
    for(const y of [1.32,3.12]) box(-r,r,y,y+.13,-.5,.13,'#ac5639');
  }else if(i===1){
    box(-r,r,-1,3.6,-7,0,'#8c5439');
    panel(-r,r,0,3.5,.04,'#ffffff',{cell:kit.paint(96,96,g=>{
      for(let x=0;x<96;x+=8){
        g.fillStyle=x%3?'#9c6140':'#764533';g.fillRect(x,0,8,96);
        g.fillStyle='#c78e61';g.fillRect(x,0,1,96);
      }
    }),su:2,sv:4});
    panel(-r,-r+1.7,0,2.6,.06,'#54504a');
    box(-r,r,3.4,3.65,-7,.65,'#605953');
    T.at(r+.03,0,-2,Math.PI/2,()=>T.sign('GU Cafe',-2,2,2.6,.85,0,'#3e3433'));
  }else T.fence(-r,0,0,{base:.1,h:1.45,cell:T.bars('#676962',5)});
});
