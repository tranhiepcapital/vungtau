// Chiều cao tường ước lượng. Tên riêng sau GARAGE bị cây che.
import { tools } from '../nhathovungtau/build.js';

export default kit => {
  const T=tools(kit,kit.site.turn), {box,panel}=T;
  const white='#ffffff';
  box(-6,2,-.5,4.8,-.36,0,'#d6d0b8');
  T.stop(-6,-.36,2,-.36,2,0,-6,0);
  const board=(l,r,b,t,text,bg,fg)=>panel(l,r,b,t,.03,white,{
    cell:kit.sign(text,{bg,fg,w:384,h:128})
  });
  board(-5.6,-2.4,1.6,3.35,['TRUNG TÂM','ĐĂNG KIỂM'],'#1557b5',white);
  panel(-2,2,3.65,4.7,.03,white,{cell:kit.paint(384,96,g=>{
    g.fillStyle='#00734b'; g.fillRect(-2,-2,388,100);
    g.fillStyle=white; g.beginPath();g.ellipse(192,48,163,42,0,0,Math.PI*2);g.fill();
    g.fillStyle='#c42534';g.font='italic bold 68px Arial';g.fillText('Castrol',82,71,228);
  })});
  board(-2,2,3,3.65,'SERVICE','#00764d',white);
  board(-2,2,1.75,3,'GARAGE',white,'#b93236');
  return T.root;
};
