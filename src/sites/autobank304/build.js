// 2095744640924036. Nhà góc ốp nâu hồng, cửa sổ ngang, ước lượng chiều sâu.
import {tools} from '../nhathovungtau/build.js';
import {logoBoard} from '../logo.js';
export const logos=['agribank-full-w'];
export default kit=>{
  const T=tools(kit,kit.site.turn), {box,panel}=T;
  const red='#91213e', white='#f2eee6';
  box(-10,10,-.5,4.6,-6,0,'#ac8375');
  for(const x of [-9,-5,-1,3,7]){
    const door=x===-5, y=door?.08:1;
    panel(x,x+2.8,y,2.65,.02,white);
    panel(x+.09,x+2.71,y+.08,2.56,.04,x===7?'#d0c8b6':'#394f54');
    for(const s of [.95,1.85]) panel(x+s,x+s+.07,y,2.6,.06,white);
  }
  box(-10.1,10.1,3.55,4.68,-6.1,.32,white);
  box(-10.12,10.12,3.74,4.59,-6.12,.35,red);
  logoBoard(T,kit,logos[0],'AGRIBANK',-6,-2,3.75,.82,.37,red,white);
  panel(-1,4,3.75,4.58,.37,white,{cell:kit.sign('AUTOBANK',{bg:red})});
  return T.root;
};
