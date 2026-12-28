// 542887315186492 và 1346940586688996. Cổng gỗ hai mái và trụ trắng.
// Ước bề ngang từ xe bên lề. Giữ tường kè cũ dọc đoạn cong.
import { coast } from '../ketpbuild.js';
import { drawStrip } from '../tranphufront.js';
export default kit=>{
  const root=coast(kit).root;
  root.add(drawStrip(kit,({box,roof,panel,bars,ball},i,r)=>{
    if(!i){
      box(-r,r,-.6,3.5,-.6,0,'#9e6241');
      for(const x of [-5.8,-3,3,5.8]) box(x-.2,x+.2,-.5,3.65,-.6,.24,'#70412f');
      roof(-6.25,6.25,-1.2,.9,3.55,.85,'#724235',{under:'#613e2d'});
      box(-3,3,4,4.8,-.6,0,'#915537');
      roof(-3.6,3.6,-1.2,.92,4.8,.96,'#804632',{inset:0,under:'#603627'});
    }else{
      box(-r,r,-.5,.38,-.45,0,'#b9b9ae');
      panel(-r,r,.38,2,0,'#ffffff',{cell:bars('#617962',6),su:3,sv:2,kind:'cut'});
      for(const x of [-4.3,4.3]){
        box(x-.26,x+.26,-.5,2.4,-.5,.1,'#eee9dc');
        box(x-.39,x+.39,2.4,2.58,-.58,.18,'#ffffff');
      }
      box(-4.3,-4,0,3,-.25,.25,'#594939');
      for(let k=0;k<7;k++) ball(-4.2+Math.cos(k)*1.35,3.8+Math.sin(k),.4,1.1,.95,.9,
        ['#922459','#414f2d','#ad3861'][k%3],{n:5,m:3,fine:k%2===1});
    }
  }));
  return root;
};
