// Đầu bên phải bị cắt khỏi ảnh, chiều dài mái ước lượng theo lô đất.
import { tools } from '../nhathovungtau/build.js';

export default kit => {
  const T=tools(kit,kit.site.turn), {box,panel}=T;
  const silver='#c2c6c4', navy='#112d49', fine={fine:true};
  box(-18,8,3.35,6.5,-.75,0,silver);
  for(const y of [4.35,5.5]) box(-18,8,y,y+.05,0,.04,'#52606a',fine);
  for(const x of [-18,-12,-6,-1,3.4,7.7]){
    box(x,x+.3,-.4,3.36,-.4,0,silver);
    T.post(x+.15,-.2,.18);
  }
  for(const x of [-.7,3.7]) panel(x,x+4,.08,3.35,-.2,'#527583');
  T.stop(-.7,-.3,8,-.3,8,0,-.7,0);
  panel(-5.9,-1.1,3.45,4.26,.05,'#ffffff',{
    cell:kit.sign('Service Entrance',{bg:silver,fg:navy})
  });
  const badge=kit.paint(160,160,g=>{
    g.fillStyle=silver;
    g.fillRect(-2,-2,164,164);
    g.fillStyle=navy;
    g.beginPath(); g.arc(80,80,77,0,Math.PI*2); g.fill();
    g.strokeStyle='#f5f7f9'; g.lineWidth=6;
    g.beginPath(); g.arc(80,80,67,0,Math.PI*2); g.stroke();
    g.lineWidth=9;
    g.beginPath(); g.moveTo(52,20); g.lineTo(80,72); g.lineTo(108,20);
    g.moveTo(17,59); g.lineTo(53,139); g.lineTo(80,87); g.lineTo(107,139); g.lineTo(143,59); g.stroke();
  });
  panel(-17.8,-6,.08,3.35,-.25,'#47616c');
  T.stop(-18,-.35,-6,-.35,-6,0,-18,0);
  panel(-15.8,-13.6,4.27,6.47,.06,'#ffffff',{cell:badge});
  panel(-13.4,-6.2,4.52,6.22,.06,'#ffffff',{
    cell:kit.sign('Volkswagen',{bg:silver,fg:navy,w:640,h:144})
  });
  return T.root;
};
