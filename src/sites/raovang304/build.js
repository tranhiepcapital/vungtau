// Bám cạnh kho hiện hữu, ước lượng nhịp trụ và chiều dài dãy kính.
import { tools } from '../nhathovungtau/build.js';

export default kit => {
  const T=tools(kit,kit.site.turn), {box,panel,land}=T;
  const fine={fine:true};
  const mesh=kit.paint(64,64,g=>{
    g.fillStyle='#578d80'; g.fillRect(-2,-2,68,68);
    g.fillStyle='#97b7a3';
    for(let i=0;i<64;i+=8){g.fillRect(i,0,1,64);g.fillRect(0,i,64,1);}
  });
  for(let i=-7;i<7;i++){
    const x=i*4, y=land(x+2,4);
    box(x,x+4,y-.65,y+3.05,3.8,4.08,'#e5c374');
    box(x,x+.22,y-.45,y+3.24,3.73,4.2,'#f5d77d');
    box(x,x+4,y+3.05,y+3.17,3.7,4.18,'#fbdf91',fine);
    if(i<0) continue;
    box(x,x+4,y+2,y+7.7,.2,.55,'#75a696');
    for(const h of [3.4,5.65]){
      panel(x+.06,x+3.94,y+h,y+h+1.72,.57,'#ffffff',{cell:mesh,su:2});
      box(x+1.96,x+2.04,y+h,y+h+1.72,.57,.62,'#93b3a6',fine);
    }
  }
  T.stop(-28,3.8,28,3.8,28,4.1,-28,4.1);
  return T.root;
};
