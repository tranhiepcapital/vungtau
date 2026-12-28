// 560854130215693 và 1082109336717313. Quán gỗ mở, mái lá, cổng ba mái,
// lan can gỗ trên chân đá và bia chữ vàng. Độ sâu hiên ước lượng.
import { street } from '../streetfront.js';
export default kit => {
  const T=street(kit), {box,roof,panel,sign}=T, timber='#834727', stone='#baa480';
  box(-10,10,-1,4.8,-11,-8,'#483428');
  roof(-10,10,-11,-1,4.6,1.55,'#62503a',{inset:1,under:timber});
  for(const x of [-9.8,-6,-2,2,6,9.8]) box(x-.14,x+.14,0,4.6,-1.6,-1.32,timber);
  for(const [l,r] of [[-10,-2],[2,10]]) {
    box(l,r,-.7,.88,-1.2,-.7,stone);
    panel(l,r,.88,1.62,-.76,timber,{cell:T.bars('#ffffff'),kind:'cut',su:2.4,sv:.74});
    box(l,r,1.6,1.72,-1,-.65,timber);
  }
  for(const x of [-2,2,8.6]) {
    box(x-.36,x+.36,-.5,2.9,-1.25,-.4,timber);
    roof(x-.75,x+.75,-1.8,0,2.9,.85,'#a67a4e',{inset:0});
  }
  roof(-2.45,2.45,-2.7,.15,3.6,1.2,'#957043',{inset:.4,under:timber});
  box(2.4,7.3,-.5,2,-.8,-.12,stone);
  sign('DOHA GARDEN',2.5,7.2,1.14,.7,-.09,stone,'#ffce35');
  return T.root;
};
