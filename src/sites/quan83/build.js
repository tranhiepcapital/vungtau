// 1365769201174625, 1233807708191696. Bảng trắng, mái xanh, lan can đen.
// Bề ngang ước lượng, không chép phần bị che ở mép phải bảng.
import { front } from '../front.js';
export default kit => {
  const {root,box,pane,sign,stop,post} = front(kit);
  box(-3,4,-.6,8.6,-6,0,'#c9cbcb');
  pane(-2.8,3.8,.1,2.85,.06);
  pane(-2.7,3.7,5.2,2.55,.06);
  box(-3,4,4.88,5.1,0,.8,'#eeeeec');
  box(-3,4,5.88,5.96,.7,.8,'#353537');
  for(let i=-3;i<4;i+=.25) box(i,i+.04,5.1,5.9,.7,.76,'#353537',{fine:true});
  box(-3,4,2.79,3,0,1.3,'#477841');
  sign('QUÁN 83',-.2,4,3.9,.91,.08,'#f6f4ed','#a63838');
  sign('BÚN RIÊU CUA',-.2,4,3,.9,.08,'#f6f4ed','#273467');
  sign('BÚN RIÊU CUA · GIÒ HEO',-.2,4,2.48,.5,1.32,'#377b45');
  stop(-3,-6,4,-6,4,0,-3,0);
  for (const [x,z] of kit.site.garden) post(x,z,.25);
  return root;
};
