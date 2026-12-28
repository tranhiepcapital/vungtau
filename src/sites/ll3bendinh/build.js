// 1626993137899855, 927575778840337, 1097076985332308. Biển vuông xanh,
// ban công kem, Long Châu và cửa hàng sơn. Ước lượng độ sâu và mái che.
import { front, white } from '../front.js';
import { logoBoard } from '../logo.js';
import { row } from './plan.js';
export const logos = ['longchau-full-w'];

export default kit => {
  const T = front(kit), {root,box,panel,pane,at,sign,stop} = T;
  for (const [l,r,h,c] of row) {
    box(l,r,-.7,h,-6,0,c);
    panel(l+.2,r-.2,0,3.1,.04,'#242931');
    pane(l+.35,r-.35,5.6,1.42,.04);
    box(l,r,h-.14,h,0,.34,white);
    stop(l,-6,r,-6,r,0,l,0);
  }
  box(-2,3,4.2,4.38,0,1.1,white);
  box(-2,3,4.38,5.1,.95,1.1,'#f1e5d1');
  for(let x=-1.8;x<3;x+=.42) panel(x,x+.14,4.48,5,1.12,'#706965',{fine:true});
  box(-2,3,2.8,2.95,0,1.65,'#445995');
  sign('NHÀ THUỐC',3,9,3.92,.52,.08,white,'#307347');
  sign('CÚC BẾN ĐÌNH',3,9,3,.92,.08,white,'#307347');
  box(2.94,3.1,6.6,6.72,0,2.95,white);
  at(3,0,1.94,Math.PI/2,()=>{
    box(-1.25,1.25,4.65,6.85,-.09,.09,white);
    sign('NHÀ THUỐC',-1.12,1.12,5.93,.76,.11,'#175887');
    sign('CÚC BẾN ĐÌNH',-1.12,1.12,5.01,.92,.11,'#175887');
    panel(-1.12,1.12,4.78,4.93,.11,'#20564d');
  });
  logoBoard(T,kit,'longchau-full-w','LONG CHÂU',-8,-2,3.4,2.14,.08,'#1a4698',white);
  panel(-8,-2,3.1,3.4,.08,'#bd3040');
  sign("Dulux let's colour",-16,-10,3.45,1.68,.09,'#182344');
  sign('THẠCH',-10,-8,4.3,.83,.09,'#182344');
  at(-8.2,0,1,Math.PI/2,()=>sign('Dulux',-1,1,3.75,1.65,.05,'#192956'));
  for (const [x,z] of kit.site.garden) T.post(x,z,.28);
  return root;
};
