// The foot of Núi Nhỏ where Thùy Vân ends: the quarried cliff, the white houses with red roofs under it, and the board on one pillar.
// The hill of the map swallows the houses, so both keep only the front 14 m of their depth and stand 5 m nearer to the street.
const LONG = [461.8, 976.6, 447.8, 978, 441.5, 922, 455.5, 920.5], NORTH = [456, 911.5, 457, 919, 443, 920.5, 442, 913];
// Lùi đầu phía nam để cả chân vách (nhô thêm 22 m) nằm sau vỉa hè Hạ Long.
// rim of the cliff from south to north: x, z, metres above the hill in the map
export const RIM = [[420, 1104, -2], [426, 1086, 1], [432, 1068, 3], [436, 1051, 4], [430, 1044, 5], [425, 1030, 5], [424, 1015, 5], [425, 1002, 5], [420, 978, 5], [414, 964, 5], [408, 948, 4], [404, 930, 2]];
export const RINGS = { LONG, NORTH }, BOARD = [562.8, 919];
const wall = '#efece4', roof = '#c4623f';
export default {
  name: 'Vách đá Núi Nhỏ', at: [470, 960], turn: 0, r: 110, up: 40, look: 18, off: [120, 30, -150], ride: [543, 850], reach: 700, chunk: 400,
  houses: [{ ring: LONG, h: 8, wall, roof, rise: 3.6 }, { ring: NORTH, h: 6, wall, roof, rise: 2.4 }],
  // the face of the cliff, and three blocks towards the sea that no photo shows
  clear: [[440, 984, 500, 984, 500, 1088, 440, 1088], [456, 905, 497, 905, 497, 984, 463, 984], [470, 1106, 453, 1106, 420, 1040, 416, 1000, 400, 945, 418, 945, 424, 982, 446, 985, 446, 1040], [561, 885, 573, 888, 570, 895, 560, 891], [567, 921, 595, 921, 595, 940, 567, 940], [568, 1078, 577, 1078, 577, 1093, 568, 1093]],
  far: [{ x: BOARD[0], z: BOARD[1], turn: -.856, w: 15, d: .8, y: 10.5, h: 8.5, wall: '#7fa9c0' }],
};
