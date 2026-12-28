// Four fronts on the east side opposite Nguyễn Trọng Quản: coffee BMT, Spa Thu Dương 39, BÁNH KHỌT 18 VŨNG TÀU and the slatted café.
import { frame } from '../binhgiaPlan.js';
const F = frame([1191.8, -2073.9], [-.575, .818]);
export default {
  name: 'Bánh khọt 18 Vũng Tàu', at: F.at, turn: F.turn, r: 48, up: 10, look: 4, off: [-20, 5, -20], ride: F.w(-10, 7), by: 'longchaubinhgia',
  houses: [{ ring: [1169.6, -2075.3, 1175.4, -2080.3, 1170.8, -2085.7, 1165, -2080.7], h: 4.4, wall: '#edece4', roof: '#90928e' }, { ring: F.box(0, 7.6, -16, 0), h: 9.4, wall: '#dfe7ee', roof: '#8d8f8c' }, { ring: F.box(7.7, 13.4, -16, -.5), h: 5.6, wall: '#cfd8de', roof: '#8d8f8c' }, { ring: F.box(13.5, 19, -18, 0), h: 8, wall: '#dfc48a', roof: '#a85a40' }, { ring: F.box(19.1, 25.5, -12, 0), h: 8, wall: '#cfc09a', roof: '#8d8f8c' }],
  // 1143956447384591. Tán lá sát tường, bên phải hai chữ RO.
  garden: [
    // 1717805959165958. Cây ở mép vỉa hè trước hàng lưới.
    [-14.65, 21.05, .77, null, 'keoPho'],
    [24.76, .32, .43, 2.44], [25.88, -.06, .4, 2.63],
  ],
  clear: [F.box(0, 25.5, -1, 1.5)],
};
