// 689797274044241. Giữ hai cánh phía sau theo bản đồ, bỏ phần nhô 7,3 m sát đường.
import { frontage, rect } from '../frontPlan.js';
const back = [[5,-7.7], [-35.2,-7.5], [-35.55,-21.1], [-5.83,-21.23],
  [-5.87,-23.11], [.26,-23.11], [.14,-39.8], [4.66,-39.87]];
const wall = rect(-2.3, 5, -2, -1.79);
export default { ...frontage('antrung.vn', [-421.04, -3279.38], 66, [-409, -3280],
  [[back, 7.2, '#dfdcd2'], [wall, 2.35, '#f5f4ef']], [back, rect(-2.3, 5, -7.5, -.45)], 4),
  by: 'jtphamhongthai', up: 5.6 };
