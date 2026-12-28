// 1046682120452362, 1267360961576601. Giữ lô hiện có, ước lượng chiều cao từ ảnh.
import { frontage, rect, spots } from '../frontPlan.js';
const shop = rect(-1.98, 1.98, -6.74, 0);
const plan = frontage('Tạp hóa Ngọc Tuyết', [-677.445, -3218.655], 97.3,
  [-659, -3210], [[shop, 7.6, '#e2ded5']], [shop], 3.5);
// Thay đúng cây trong ô đường bằng xà cừ, thân đứng dưới bóng tán.
export default { ...plan, by: 'jtphamhongthai',
  clear: [...plan.clear, ...spots([-676.1, -3216.1], [-675.1, -3215.9], [-666.5, -3214.8], [-667.4, -3214.9])],
  garden: [[-2.45, 2.98, 0.88, null, 'xacu', 0, .68], [13.35, 2.433, 0.88, null, 'xacu', 0, .68]],
};
