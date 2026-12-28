// 660761673656626. Giữ lô hiện có, ước lượng chiều cao từ ảnh.
import { frontage, rect, spots } from '../frontPlan.js';
const shop = rect(-1.3, 1.3, -9.9, 0);
const plan = frontage('Như Nguyễn', [-383.19, -3298.445], 66,
  [-368, -3299], [[shop, 7.6, '#e9e6df']], [shop], 3.5);
// Thay đúng cây trong ô đường bằng xà cừ, thân đứng dưới bóng tán.
export default { ...plan, by: 'jtphamhongthai',
  clear: [...plan.clear, ...spots([-374, -3299.9])],
  garden: [[8.987, 2.409, .94, null, 'xacu', 0, .68]],
};
