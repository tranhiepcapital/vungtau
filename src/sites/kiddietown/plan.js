// The corner of alley 107 on the west side: the tan paint shop, KIDDIE TOWN kindergarten behind its white wall, GAS SP and the stone fence with gilded grilles.
import { frame } from '../binhgiaPlan.js';
const F = frame([876.4, -1931.8], [.92, -.39]);
export default {
  name: 'Mầm non Kiddie Town, 107 Bình Giã', at: F.at, turn: F.turn, r: 42, up: 12, look: 4, off: [34, 6, 16], ride: F.w(30, 7), by: 'longchaubinhgia',
  houses: [
    { ring: F.box(-8.7, 0, -11, 0), h: 7.6, wall: '#dcb074', roof: '#b9a27c' }, { ring: F.box(9.5, 19, -24, -9), h: 6.6, wall: '#d9b88a', roof: '#8d9296' },
    { ring: F.box(19.2, 25.2, -12, -1.4), h: 5.6, wall: '#2f8a56', roof: '#8d9296' }, { ring: F.box(27, 51, -30, -9), h: 9.6, wall: '#f0f0ec', roof: '#c9cbc8' }, { ring: F.box(51.3, 66, -30, -2.6), h: 7.4, wall: '#d9d6cc', roof: '#9a958c' },
  ],
  clear: [F.box(-8.7, 0, -1, 1), F.box(9.5, 66, -9, .8)],
  garden: [[14, -6, .8, null, 'bang', 0], [18, -7.5, .75, null, 'bang', 0]],
};
