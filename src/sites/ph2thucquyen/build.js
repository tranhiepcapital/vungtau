// 689797274044241, 1150150316871509. Tấm trắng chữ đen, bạt xanh ngọc, cửa kính tối.
import { street } from '../streetfront.js';
export default kit => {
  const { post, box, panel, quad, text, pack } = street(kit);
  box(-3.27, 3.27, -.4, 4.3, -5.29, 0, '#e3dfd2');
  panel(-3.1, 3.1, 0, 3.07, .03, '#25353b');
  for (const x of [-1.52, 0, 1.52]) panel(x, x + .06, 0, 3.07, .05, '#909993', { fine: true });
  box(-3.26, 3.26, 4.25, 4.39, -5.3, .88, '#72817e');
  box(-3.14, 3.14, 3.06, 4.23, 0, .78, '#e8e7e1');
  text('Beauty Salon', -1.71, 3.36, .8, 2.72, .65, '#384565', { on: '#e8e7e1' });
  text('Thục Quyên', 1.38, 3.29, .8, 3.38, .86, '#22222c', { on: '#e8e7e1' });
  panel(-3.12, 3.12, 3.06, 3.24, .81, '#25344c');
  quad([-3.16, 2.49, 2.03], [3.16, 2.49, 2.03], [3.16, 3.06, .52], [-3.16, 3.06, .52], '#368d86');
  box(-3.16, 3.16, 2.34, 2.5, 1.97, 2.04, '#30756f');
  for (const [x, z] of kit.site.garden) post(x, z, .21);
  return pack();
};
