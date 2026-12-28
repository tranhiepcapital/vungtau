import { frame } from '../binhgiaPlan.js';

const F = frame([730.2, -1864.7], [.84, -.543]);
export default {
  name: 'Nhà hàng Gỗ Phương Nam', at: F.at, turn: F.turn, by: 'longchaubinhgia',
  r: 44, up: 9, look: 4, ride: F.w(14, 9), off: [17, 5, 16],
  houses: [
    { ring: F.box(.1, 15.45, -8.3, 0), h: 7.6, wall: '#87533a', roof: '#823f30' },
    // 499311172804126. Giữ hai mép Hẻm 65 theo ô 9_15.
    { ring: F.box(15.6, 31.38, -.2, 5.04), h: 6.3, wall: '#ebe6da', roof: '#884933' },
    { ring: F.box(38, 41.6, .46, 6.89), h: 7.6, wall: '#efe1b4', roof: '#bc7650' },
  ],
  clear: [F.box(.1, 15.45, -8.3, 1.6), F.box(15.6, 31.4, 4.9, 6.6), F.box(31.4, 41.6, 6.8, 8.6)],
  garden: [
    ...Array.from({ length: 5 }, (_, i) => [5.68 + i * 2.15, 1, .34, .59, 'bui', 0]),
    ...[1.4, 5, 9, 13.6].map(x => [x, .6, .38, 4.19, 'bui', 0]),
  ],
};
