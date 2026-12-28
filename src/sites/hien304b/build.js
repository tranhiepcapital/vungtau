// 573260738828078. Hiên xanh, cửa xếp, nhà trắng. Bề rộng từng gian ước lượng.
import { front, white } from '../front.js';
export default kit => {
  const { box, pane, pack } = front(kit);
  for (const [i,color] of ['#d0dbd7','#e7dec4','#e6ebea','#d8e1e6'].entries()) {
    const x=-9.6+i*4.8, h=[5.4,6.9,6.7,7.1][i];
    box(x,x+4.8,-.3,h,-5,0,color);
    pane(x+.8,x+4,3.95,1.25,.02);
    box(x+.28,x+4.52,0,3,0,.04,i===2?'#afa99c':'#535f64');
    for (let k=1;k<19;k++) box(x+.28+k*.22,x+.32+k*.22,0,3,.04,.07,'#909694',{fine:true});
    box(x,x+4.8,3,3.14,0,1.08,white);
    box(x,x+4.8,2.87,3.14,1.08,1.13,i%2?'#334e77':'#727e79');
  }
  return pack();
};
