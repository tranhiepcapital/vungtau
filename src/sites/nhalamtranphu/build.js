// 909337094508012. Nhà thấp xanh lam trước Oyster Bay. Ước chiều sâu dưới hiên.
import { street } from '../streetfront.js';
export default kit=>{
  const T=street(kit), {box,panel}=T;
  box(-6,6,-1,5,-10,-2,'#92c7e2');
  box(-6,6,-.5,2.45,-.3,0,'#8dbddd');
  panel(-6,6,2.45,3.56,-1.98,'#2a424e');
  for(const x of [-5.8,-2,2,5.8]) box(x-.12,x+.12,0,4,-.36,0,'#b5e1ef');
  box(-6,6,3.7,3.94,-2,.23,'#f9f8f1');
  panel(-6,6,3.94,4.96,.2,'#ffffff',{cell:T.bars('#f6f5ed',6),su:3});
  box(-6,6,4.98,5.15,-10,.24,'#f8f6ed');
  return T.root;
};
