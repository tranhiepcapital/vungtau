// 2166354717110940. Hai gian xanh lam, biển đỏ, ban công đen. Chiều sâu ước tính.
import { row } from '../tranphufront.js';
import { logoBoard } from '../logo.js';
import { shops } from './plan.js';
export const logos=['viettel-word-w'];
export default kit=>row(kit,shops,(T,i,r)=>{
  if(!i) logoBoard(T,kit,logos[0],'viettel',-r,r,3,1.2,.76,'#cf1239','#ffffff');
  if(i===1) for(const y of [4.3,7.8]) {
    T.box(-r+.5,r-.5,y,y+.17,0,1.1,'#e7e7df');
    T.panel(-r+.5,r-.5,y+.17,y+1.1,1.1,'#ffffff',{cell:T.bars('#30363b',10)});
  }
  T.box(-r,r,2.8,3,0,1.65,'#eee8db');
}).root;
