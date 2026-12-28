// 1235905554936638. Kính xanh, diềm kem, hàng rào trắng trụ gạch.
// 4055459944734539. Nhà góc sáu tầng, ước lượng chiều sâu và nhịp cửa.
import {tools} from '../nhathovungtau/build.js';
export default kit=>{
  const T=tools(kit), {box,panel}=T, {at,turn,corner}=kit.site;
  const white='#eceade', brick='#a04331';
  T.at(0,0,0,turn,()=>{
    box(-9,9,-.6,8,-4,0,'#246280');
    for(let i=-9;i<9;i+=2) panel(i,i+.09,0,7,.02,'#698e98');
    box(-9,9,7,8.2,-4,.24,white);
    panel(-8.8,1,8.22,10.1,.26,'#ffffff',{cell:kit.sign('PTSC MARINE',{w:512,h:112,bg:white,fg:'#174e94'})});
    box(-14,14,-.6,.85,4.7,5,white);
    box(-14,14,.8,.97,4.7,5.05,brick);
    for(let i=-14;i<=14;i+=3.5){
      box(i-.16,i+.16,-.4,3.16,4.62,5.15,brick);
      if(i===14) break;
      for(let j=1;j<15;j++) panel(i+j*3.5/15,i+j*3.5/15+.05,.95,2.95,5,white);
    }
    panel(-14,14,2.67,2.76,5.02,white);
    T.stop(-14,4.7,14,4.7,14,5,-14,5);
  });
  const x=corner.at[0]-at[0],z=corner.at[1]-at[1];
  T.at(x,kit.land(x,z),z,corner.turn,()=>{
    box(-9,9,-.6,21,-12,0,'#c5e0e9');
    box(-9.3,9.3,20.8,21.15,-12.3,.45,white);
    for(let y=1;y<21;y+=3.5){
      for(let i=-8;i<9;i+=3) panel(i,i+1.55,y,y+2,.03,'#62808b');
      T.at(9.02,0,0,Math.PI/2,()=>{
        for(let i=1;i<12;i+=3) panel(i,i+1.5,y,y+2,0,'#65838d');
      });
    }
  });
  return T.root;
};
