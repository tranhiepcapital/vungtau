// 1302013007482179. Biển xanh, dải trắng bên dưới, biển ngang trên mái.
// Ước lượng độ cao khung sắt và chiều sâu biển quay về hướng xe tới.
import { front, white } from '../front.js';
export default kit => {
  const { box, sign, at, stop, pack } = front(kit), blue = '#113e80';
  stop(-4.7,-2.55,4.7,-2.55,4.7,.96,-4.7,.96);
  box(-4.7,4.7,-.2,3.6,-2.55,.96,'#303a44');
  for (const x of [-4.6,0,4.6]) box(x-.1,x+.1,0,3.6,.96,1.06,white);
  box(-4.7,4.7,3.6,9.5,-2.55,1.05,blue);
  box(-4.7,4.7,3.65,4.65,1.05,1.09,'#e3e6e7');
  sign('PHONGVU',-4.68,4.68,6,3.2,1.08,blue);
  sign('Computer, Technology',-4.68,4.68,4.72,1.24,1.08,blue,white);
  at(-4.45,0,.05,Math.PI/2,() => {
    for (const x of [-2.6,2.6]) box(x-.08,x+.08,6.8,12.1,-.1,.1,'#515a66');
    box(-3.7,3.7,12,13.55,-.1,.1,blue);
    sign('PHONGVU.VN',-3.68,3.68,12.02,1.51,.12,'#245699');
  });
  return pack();
};
