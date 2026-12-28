// MINH ĐĂNG, the light blue four-storey house with its name along the top, and THÁI SƠN QUÁN across the road.
import { frame } from '../binhgiaPlan.js';
const F = frame([1214.9, -2160.4], [-.25, .968]);
export default {
  name: 'Minh Đăng, Thái Sơn Quán', at: F.at, turn: F.turn, r: 63, up: 17, look: 6, off: [-26, 5, -26], ride: F.w(-34, 8), by: 'longchaubinhgia',
  houses: [
    // 605390972101631. Cửa hiệu 24H, theo nhà góc ô 10_15.
    { ring: [1197.4, -2173.8, 1195.2, -2164.9, 1178.3, -2169.1, 1180.5, -2178], h: 5, wall: '#58847a', roof: '#89928d' },
    { ring: F.box(0, 8.8, -15.6, 0), h: 15.4, wall: '#cfe0ec', roof: '#b9bcba' }, { ring: F.box(-7, -.05, -16, -.3), h: 5, wall: '#5f9cc4', roof: '#8d9296' }, { ring: F.box(-16, -7.05, -17, -.3), h: 4.4, wall: '#d6d4c8', roof: '#8d9296' },
    { ring: F.box(-32, -16.1, -18, -6), h: 4, wall: '#e4e6e2', roof: '#8d9296' },
    { ring: [1208, -2225.9, 1209.4, -2232, 1204.8, -2233.1, 1203.5, -2226.9], h: 3.4, wall: '#a9a89e', roof: '#7d8184' },
  ],
  // 2549264191930914. Cây bên ngoài cổng, cách tim đường 6,7 m.
  garden: [[28.2, 15.64, .86, null, 'keoPho']],
  clear: [F.box(-32, 8.8, -6, 1.2)],
};
