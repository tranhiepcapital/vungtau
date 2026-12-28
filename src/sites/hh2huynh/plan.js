import { frontage, rect, spots } from '../frontPlan.js';
// x = mét dọc phía bắc Hoàng Hoa Thám, về phía đông; hẻm cạnh Thế Giới Di Động nằm bên phải.
const site = { ...frontage('Phở Huỳnh Anh', [-291.6, -390.6], 94, [-296, -378], [[rect(-7.2, 6, -5.6, 0), 3.9, '#cfe0d4', '#a9b0ae']], [rect(-7.3, 6.8, -5.6, 1.6)], 4), by: 'hh2tuan', reach: 200, lightReach: 130, chunk: 2000 };
site.clear.push(...spots([-299.5, -388.9], [-298.2, -388.6], [-284.1, -389.55], [-284.15, -387.6], [-284.25, -384.2]));      // sân quán trống trong ảnh 1882815772205233
export default site;
