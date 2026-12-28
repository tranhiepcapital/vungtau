// The east side of Bình Giã on both sides of alley 154: the villa with a tiled turret and the white nine-storey block.
import { frame } from '../binhgiaPlan.js';
const F = frame([1070.8, -1995.6], [-.905, .425]);
export default {
  name: 'Biệt thự tháp ngói, chung cư hẻm 154', at: F.at, turn: F.turn, r: 60, up: 32, look: 9, off: [-24, 10, -34], ride: F.w(-14, 9), by: 'longchaubinhgia',
  houses: [
    { ring: F.box(6.5, 16, -14, -.5), h: 7.4, wall: '#dcb98a', roof: '#c96a3c', rise: 2 }, { ring: F.box(1.5, 6.5, -14, -8), h: 10.4, wall: '#dcb98a', roof: '#c96a3c', rise: 3 }, { ring: F.box(0, 6.5, -8, 1), h: 3.4, wall: '#8c9094', roof: '#5d6064' },
    { ring: [1001.2, -1966.7, 1017.3, -1973.9, 1025.5, -1960.5, 1029.5, -1941, 1024.5, -1929.9, 1016.6, -1945], h: 31, wall: '#f0f1ef', roof: '#c9cbc8' },
  ],
  clear: [F.box(0, 16, -1, 3)],
};
