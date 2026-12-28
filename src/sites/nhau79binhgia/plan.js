// Quán nhậu 79 with its big blue board, and the advertising shop Trúc Tín a few doors north.
import { frame } from '../binhgiaPlan.js';
const F = frame([776.3, -1884], [.925, -.375]);
export default {
  name: 'Quán nhậu 79 Bình Giã', at: F.at, turn: F.turn, r: 26, up: 8, look: 3.5, off: [24, 4, 14], ride: F.w(20, 7), by: 'longchaubinhgia',
  houses: [{ ring: F.box(7, 14.7, -12.5, -1.3), h: 4.2, wall: '#d6d4ca', roof: '#8d9296' }, { ring: F.box(25.2, 33.2, -8, -2.1), h: 7.6, wall: '#eadfb8', roof: '#c9a83c' }],
  clear: [F.box(0, 14.7, -14, 1), F.box(25.2, 33.2, -3, 1)],
};
