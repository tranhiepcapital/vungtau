// Footprints from public/data/t; heights checked on photos 923292672659945 and 2214612432272196.
const BLUE = [1440.9, -2133.6, 1423.9, -2141.2, 1429.4, -2153.4, 1446.4, -2145.7], GLASS = [1424.5, -2104.9, 1399.5, -2117.2, 1407.8, -2133.8, 1423.2, -2126.3, 1420.8, -2121.5, 1430.4, -2116.7];
export const RINGS = { BLUE, GLASS };
export default {
  name: 'Tòa nhà Tân Phước Thịnh', at: [1425, -2130], turn: 0, r: 32, up: 45, look: 18, off: [60, 14, 40], ride: [1441, -2108], reach: 1000, chunk: 600,
  houses: [{ ring: BLUE, h: 36, wall: '#2f4f86', roof: '#8d9298' }, { ring: GLASS, h: 40, wall: '#9fb0ba', roof: '#c3c9cc' }], clear: [BLUE, GLASS],
};
