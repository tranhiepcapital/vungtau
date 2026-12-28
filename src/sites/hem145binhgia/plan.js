import { frame } from '../binhgiaPlan.js';

// Origin at the front of the blue house. Both long plots continue behind the shopfronts.
const F = frame([947.1, -1963.85], [.914, -.406]);
export default {
  name: 'Hẻm 145 Bình Giã, Hà Bắc', at: F.at, turn: F.turn, by: 'longchaubinhgia',
  r: 80, up: 9, look: 3, ride: F.w(60, 8), off: [72, 4, 15],
  clear: [F.box(0, 7, -.5, .5), F.box(64, 71, -.45, .5)],
  garden: [0, 2, 4, 6].map(i => [i + .45, .06, .44, 4.82 + .3 * (i % 3), 'bui', 0]),
};
