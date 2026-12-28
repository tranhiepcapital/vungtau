// 973788557915950. Hiên vàng và đỏ, sân thượng có mái che. Tên bị khuất.
import { row } from '../tranphufront.js';
import { shops } from './plan.js';
export default kit=>row(kit,shops,({box,panel},i,r)=>{
  box(-r,r,2.86,3.08,0,1.42,['#e1ded7','#d5a23d','#b02d34'][i]);
  panel(-r+.25,r-.25,0,2.85,.09,'#393833');
  if(i===1) {
    for(const x of [-2.8,2.8]) box(x-.09,x+.09,11,13,-.2,0,'#e2e1dc');
    box(-r,r,13,13.17,-6,.4,'#bfc1ba');
  }
}).root;
