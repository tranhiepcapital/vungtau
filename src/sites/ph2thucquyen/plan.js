// 689797274044241, 1150150316871509. Giữ lô hiện có, ước lượng chiều cao từ ảnh.
import { frontage, rect, spots } from '../frontPlan.js';
const shop = rect(-3.27, 3.27, -5.29, 0);
const plan = frontage('Beauty Salon Thục Quyên', [-427.07, -3278.825], 65.9,
  [-409, -3280], [[shop, 4.3, '#e3dfd2']], [shop], 3.5);
// Thay đúng cây trong ô đường bằng xà cừ, thân đứng dưới bóng tán.
export default { ...plan, by: 'jtphamhongthai',
  clear: [...plan.clear, ...spots([-423.8, -3277.6], [-414.7, -3281.7], [-413.4, -3282.3])],
  garden: [[2.485, 2.453, .94, null, 'xacu', 0, .68], [14.25, 2.427, .94, null, 'xacu', 0, .68]],
};
