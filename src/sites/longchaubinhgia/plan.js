// The west side of Bình Giã from the mouth of alley 183 to Lê Phụng Hiểu: Long Châu, HỦ TIẾU, TIỀN tailor, WinMart+ under the pale green house, QUÁN TRANG.
import { frame } from '../binhgiaPlan.js';
const F = frame([1116.6, -2043.2], [.84, -.543]);
export default {
  name: 'Nhà thuốc Long Châu, WinMart+ Bình Giã', at: F.at, turn: F.turn, r: 34, up: 17, look: 5, off: [22, 6, 14], ride: F.w(24, 11), reach: 260, chunk: 3000,
  houses: [
    { ring: F.box(-18.1, -9.9, -14.5, -3.7), h: 17, wall: '#f1efe8', roof: '#b9b5ab' }, { ring: F.box(-2, 0, -5, -1), h: 5.4, wall: '#d9d6cc', roof: '#9a958c' },
    { ring: F.box(0, 8.7, -30, .3), h: 4.6, wall: '#dcd8cd', roof: '#9a958c' }, { ring: F.box(9, 19.5, -14, -.5), h: 10.6, wall: '#cfe0cd', roof: '#b9b5ab' },
    { ring: F.box(27.1, 33.1, -1.92, 1.9), h: 3.6, wall: '#dcdcd2', roof: '#8f8b84' },
  ],
  clear: [F.box(27.1, 33.1, -1.92, 6.6), F.box(-18, -10, -4, 0), F.box(-2, 19.5, -1, 1.5)],
};
