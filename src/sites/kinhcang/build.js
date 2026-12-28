// 553371544372665, 1123491289811658, 733949222918399.
// Kính nhạt phía đông, xanh đậm bên hông. Nhịp kính ước lượng, bỏ chữ mái mờ.
import {block} from '../caotang.js';
export default kit=>{
  const {T,local,walls,pic}=block(kit);
  const p=local(kit.site.houses[0].ring), white='#e3e6df';
  T.plan(p,-1,53,white);
  const glass=pic(192,128,'#73afbf',['#5793ad',0,86,192,42],
    ['#b2d4d9',0,0,192,3],['#477f96',0,0,3,128],['#5893a6',96,0,2,128]);
  for(const [i,e] of walls(p).entries()) if(e.w>10) e.on(w=>{
    const a=w/2-.65;
    T.panel(-a,a,4,49,.06,i===5?'#ffffff':'#7996bc',{cell:glass,su:4,sv:3.75});
    T.panel(-a,a,0,4,.04,'#345769');
    T.box(-a,a,49,49.46,0,.55,white);
    T.panel(-a,a,50,52,.04,'#9caeb6');
  });
  T.box(-7,7,53,54,-13,12,white);
  return T.root;
};
