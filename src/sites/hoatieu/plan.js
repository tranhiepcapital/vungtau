import { lot } from '../halong/lot.js';
import { rect } from '../frontPlan.js';

// Cổng s153, mặt nhà theo bốn dải nhà bản đồ s153–175. Tháp ước theo
// giao hướng nhìn 918167163216932, 1497225964293973, 933470985509851.
const site = lot('Trạm Hoa Tiêu Vũng Tàu', 153, -24, [
  [rect(1, 21, -29, -11), 12.4, '#efd7aa', '#ac5240'],
  [rect(4, 11, -47, -40), 42, '#93bdc6', '#cec5bc'],
], [rect(-25, 25, -8, 1), rect(0, 22, -30, -9), rect(3, 12, -48, -39)], 9);
site.garden = [-20,-13,-7,6,13,20].map(x => [x,-2,.49,null,'bang']);
site.r = 55;
site.shade = false;
export default site;
