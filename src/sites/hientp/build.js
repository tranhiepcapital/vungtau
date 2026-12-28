// 973788557915950, 2166354717110940, 9532990243395221. Ốp sát nhà bản đồ.
// Ước chiều sâu hiên, giữ màu và chữ nhà thuốc đọc được.
import { along } from '../tpnorthbuild.js';
export default kit => along(kit,(T,k,l,r)=>{
  const {box,panel}=T, white='#eeeee9', dark='#393c3f';
  if(k==='gate'){
    panel(l,r,-.4,3.4,0,white,{cell:T.slats('#80582e','#604024',4)});
    for(const x of [l+.19,r-.19]){
      box(x-.19,x+.19,-.3,3.68,0,.18,dark);
      panel(x-.19,x+.19,0,3.6,.2,white,{cell:T.slats('#505051','#efeeea',8),sv:1.8});
    }
    box(l,r,3.4,3.72,0,.45,dark);
    panel(l,r,3.72,10.95,0,white,{cell:T.window('#e2ded5',{glass:'#573938',rail:'#5e5145'}),su:2.36,sv:3.62});
  } else if(k==='power'){
    box(l,r,-.2,1.85,-.5,0,'#aaaead');
    panel(l+.08,r-.08,.23,1.72,.02,'#d3d4ce');
    panel(l+.19,r-.19,1.38,1.63,.04,white,{cell:T.slats('#979b98',dark,19)});
    T.post(0,-.25,.46);
  } else {
    const wood=k==='porch', h=wood?8.5:k==='green'?11:11.5;
    const wall=wood?'#8ac5ae':k==='green'?'#e3e4e0':'#979ca3';
    box(l,r,-.6,h,-.35,0,wall);
    panel(l+.2,r-.2,0,3.1,.02,white,{cell:T.slats(wood?'#57756d':'#767472',dark,6)});
    panel(l,r,3.3,h,.04,white,{cell:T.window(wall,{rail:dark,glass:wood?'#604738':'#415160'}),su:(r-l)/3,sv:(h-3.3)/(wood?1:2)});
    box(l,r,3.1,3.32,0,.85,wood?'#725037':white);
    if(wood){
      for(const x of [l+.2,0,r-.2]) box(x-.1,x+.1,3.3,8,.5,.72,'#65432e');
      T.roof(l,r,-.55,1,8,.65,'#514035');
    }
    if(k==='green'){
      box(l+.35,r-.35,3.36,5.2,.7,.79,'#2d8650');
      T.text('NHÀ THUỐC',0,4.51,.81,4.3,.53,white,{on:'#2d8650'});
      T.text('HUY NAM',0,3.5,.81,4.8,1,white,{on:'#2d8650'});
    }
  }
});
