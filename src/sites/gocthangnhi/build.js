// 476577811548817, 1103139308102477 và 560539999918827.
// Kính sọc xanh, góc lượn và chóp trắng. Ước bán kính góc, chiều sâu nhà.
import { drawStrip } from '../tranphufront.js';
import { logoBoard } from '../logo.js';
export const logos=['familymart-full-c'];
export default kit=>drawStrip(kit,(T,i,r,house)=>{
  const {box,pane,panel,at,quad}=T, white='#f7f6ef';
  if(i===0){
    box(-r,r,-1,7.6,-6,0,white);
    for(const y of [0,4]) pane(-r,r,y,3,.04);
    for(const y of [.6,3,6.95]){
      box(-r,r,y,y+.28,0,.17,'#179951');
      box(-r,r,y+.36,y+.47,0,.17,'#1c79ad');
    }
    logoBoard(T,kit,logos[0],'FamilyMart',-5,1,3,1,.2,white,'#178bbe');
  }else if(i===1){
    // Bốn mặt ghép thành góc bo.
    box(-r+3,r,-1,18,-8,0,'#ebeae6');
    box(-r,-r+3,-1,18,-8,-3,'#e1dfd7');
    const glass=T.window('#a19e98',{w:.89,h:.68,bars:4});
    const skin=w=>panel(-w,w,1,17,.02,white,{cell:glass,su:6,sv:3.3});
    at(-r,0,-5.5,-Math.PI/2,()=>skin(2.5));
    at(1.5,0,0,0,()=>skin(3.5));
    for(let k=0;k<4;k++){
      const a=-(k+.5)*Math.PI/8;
      at(-2+2.94*Math.sin(a),0,-3+2.94*Math.cos(a),a,()=>{
        panel(-.59,.59,-1,18,0,'#d9d7d1');
        for(const y of [4,7.3,10.6,13.9]) panel(-.59,.59,y,y+2.2,.02,'#637687');
      });
    }
  }else{
    house();
    quad([-r,2.8,1.5],[r,2.8,1.5],[r,3.5,0],[-r,3.5,0],'#467e76');
    if(i===2) for(const x of [-2.5,2.5]){
      quad([x-2.5,11,.3],[x+2.5,11,.3],[x,13,.3],[x,13,.3],white);
      quad([x-1.8,11,.34],[x+1.8,11,.34],[x,12.45,.34],[x,12.45,.34],'#89a9b9');
      for(const y of [4,7.5,10.9]) box(x-2.5,x+2.5,y,y+.18,0,.85,white);
    }
  }
});
