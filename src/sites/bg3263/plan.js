import { frame } from '../binhgiaPlan.js';

// 1778848672894061, 1677131633215812. Hai nhà phía nam ngõ, ô 10_14.
const F = frame([1206, -2383], [-.21, -.978]);
export default {
  name: '263 Bình Giã', at: F.at, turn: F.turn, by: 'longchaubinhgia',
  r: 34, up: 8, look: 4, ride: F.w(22, 7), off: [9, 4, -17],
  houses: [
    { ring: [1204.2, -2391.6, 1206, -2383, 1196.9, -2383.5, 1195.6, -2389.8], h: 7.6, wall: '#c5c6bf', roof: '#767872' },
    { ring: [1202.8, -2397.9, 1204.2, -2391.6, 1196.1, -2389.9, 1194.8, -2396.2], h: 7.6, wall: '#eff1e9', roof: '#999c96' },
  ],
  clear: [F.box(0, 15.2, -.2, 1.7)],
};
