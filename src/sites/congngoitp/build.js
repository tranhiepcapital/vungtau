// 863640042392190, 1104183297725635, 1101285974912986. Độ cao mái và nhịp giàn ước lượng.
import { along } from '../tpnorthbuild.js';
export default kit => along(kit,(T,k,l,r)=>{
  const {box,panel}=T;
  if(k==='low'){
    T.kerb([[l,0],[r,0]],.38,.73,'#d3c6b4');
    T.stop(l,-.19,r,-.19,r,.19,l,.19);
  } else if(k==='tilegate'){
    box(l,r,-.5,3.35,-.3,0,'#322e2d');
    for(const x of [l,0,r]){
      box(x-.25,x+.25,-.5,3.65,-.51,.16,'#b1b6c0');
      box(x-.33,x+.33,3.41,3.63,-.58,.24,'#eeebe4');
    }
    for(const x of [l/2,r/2]) T.roof(x-r/2-.1,x+r/2+.1,-1,.64,3.66,.85,'#aa4c35');
    T.stop(l,-.3,r,-.3,r,0,l,0);
  } else {
    const vine=k==='vine', c=vine?'#56594f':'#929390';
    for(let x=l;x<=r;x+=(r-l)/5){
      box(x-.08,x+.08,-.35,3.45,-.14,.06,c);
      T.post(x,0,.1);
    }
    if(vine){
      // Xe trong bóng giàn, không ghi biển số.
      if(!kit.small) for(const x of [-6,-4.6,-3.2,1,2.4,3.8,5.2]){
        T.at(x,0,-1.1,-.5,()=>{
          const fine={fine:true};
          for(const z of [-.57,.57]) T.box(-.09,.09,.02,.54,z-.24,z+.24,'#272727',fine);
          T.box(-.23,.23,.42,.71,-.78,.61,x<0?'#404e62':'#403c40',fine);
          T.box(-.21,.21,.71,.82,-.28,.75,'#242223',fine);
          T.beam([0,.57,-.47],[0,1.05,-.6],.23,.13,'#46484b',fine);
        });
      }
      for(const z of [0,-1.5,-3]) box(l,r,3.2,3.36,z-.08,z+.08,c);
      for(let x=l;x<=r;x+=1.5) box(x,x+.09,3.34,3.43,-3,.1,c,{fine:true});
    } else {
      panel(l,r,-.45,6.6,-2.27,c);
      panel(l,r,3.5,6.3,-2.25,'#ffffff',{cell:T.window(c,{rail:'#424547'}),su:3.6});
      box(l,r,3.2,3.45,-2.5,.5,'#6c6c69');
    }
  }
});
