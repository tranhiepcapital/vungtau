// 1343274063435119, 1234683631479698. Giữ lô hiện có, ước lượng chiều cao từ ảnh.
import { frontage, rect, spots } from '../frontPlan.js';
const shop = rect(-1.67, 1.67, -5.58, 0);
const plan = frontage('Góc Hẻm 75', [-573.18, -3209.785], 82.8,
  [-558, -3209], [[shop, 11, '#ede4d6']], [shop], 3.5);
// Thay đúng cây trong ô đường bằng xà cừ, thân đứng dưới bóng tán.
export default { ...plan, by: 'jtphamhongthai',
  clear: [...plan.clear, ...spots([-565.4, -3209.7], [-567.1, -3209.1])],
  garden: [[10.85, 1.059, .94, null, 'xacu', 0, .68]],
};
