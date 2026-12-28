// Footprints from public/data/t; heights from photo 24362686856656895 with the footprints drawn over it (block B was mapped 14 m too tall).
const A = [366.3, -1622.2, 390.3, -1610.1, 359.8, -1550.4, 335.6, -1562.8], B = [331.3, -1514.3, 251, -1566.9, 269.9, -1595.7, 350.9, -1544.1];
export const RINGS = { A, B };
export default {
  name: 'Chung cư 199 Nam Kỳ Khởi Nghĩa', at: [330, -1565], turn: 0, r: 85, up: 72, look: 30, off: [60, 35, -230], ride: [392, -1830], reach: 1400, chunk: 600,
  houses: [{ ring: A, h: 65, wall: '#dfe8e8', roof: '#c4c8c6' }, { ring: B, h: 62, wall: '#a6a39f', roof: '#8f8d8a' }],
  clear: [A, B, [366.3, -1622.2, 390.3, -1610.1, 359.8, -1550.4, 337.4, -1561.7, 333.8, -1563.9], [335.7, -1582.8, 358, -1626.4, 360.8, -1625, 337, -1582.2]],
};
