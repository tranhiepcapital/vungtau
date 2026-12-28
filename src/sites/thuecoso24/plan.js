// The map has one block 6.6 m high here. The tower on it is placed by crossing the lines of sight of photos 1568943563739243, 1468981193782806 and 948508137157800: corner, glass front 19 m wide and height 41 m agree within 2 m. The top is 41 m above the street, 38.8 m above the ground at the tower.
const BASE = [1344.1, -1700.5, 1299.2, -1722.3, 1312.2, -1748.6, 1357.1, -1726.8], TOWER = [1309, -1726, 1317.6, -1743.4, 1350, -1727.7, 1341.4, -1710.3];
export const RINGS = { BASE, TOWER };
export default {
  name: 'Thuế cơ sở 24', at: [1328, -1725], turn: 0, r: 45, up: 45, look: 20, off: [-70, 25, -70], ride: [1287, -1807], reach: 1200, chunk: 600,
  houses: [{ ring: BASE, h: 7.6, wall: '#e4e6e4', roof: '#b9bcba' }, { ring: TOWER, h: 38.8, wall: '#dfe5e6', roof: '#eceeed' }],
  clear: [BASE, [1321.9, -1703.6, 1323.9, -1708.4, 1330.4, -1705.8, 1328.5, -1701], [1343.3, -1700.9, 1341.4, -1697.1, 1329.6, -1703.3, 1331.4, -1706.7]],
};
