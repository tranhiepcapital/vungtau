// Khối cao bên kia giao lộ, giữ dấu chân nhà 34,6 m trên bản đồ.
import { site, W } from '../vothisau.js';
export const ring = [398.1,78.3,394.3,71.6,405.7,65.1,416.1,83.3,422.4,79.7,426.6,86.9,427.7,86.3,433.8,97,400.8,115.7,384,86.3];
export default site('Tháp góc Hoàng Hoa Thám', 682, 45, 39, {
  by: 'vtsleki', up: 36, look: 18,
  houses: [{ ring, h: 34.6, wall: '#dcafa9', roof: '#d5c7be' }], clear: [],
  garden: [[388.8, 78.4], [397.8, 64.4], [378.6, 88.5]].map(([x, z], i) => [x - W(682, 45)[0], z - W(682, 45)[1], .62 + i * .05, null, 'bang', 0]), // 9546339675382509: hàng cây che chân tháp
});
