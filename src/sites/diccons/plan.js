// Footprints from public/data/t. Heights from photos 1112759650198836 and 948508137157800 with the footprints drawn over them: tower 60 m (mapped 72.6), office 44 m (mapped 50.5).
const TOWER = [1269.2, -1673.5, 1276, -1688.2, 1306.3, -1674.5, 1299.4, -1659.7], OFFICE = [1314.2, -1606.8, 1270.5, -1628, 1282.6, -1652.9, 1326.4, -1631.7];
export const RINGS = { TOWER, OFFICE };
export default {
  name: 'Tòa nhà DICcons', at: [1295, -1650], turn: 0, r: 60, up: 70, look: 30, off: [-130, 30, 60], ride: [1190, -1623], reach: 1400, chunk: 600,
  houses: [{ ring: TOWER, h: 60, wall: '#c9c3b8', roof: '#b3705c' }, { ring: OFFICE, h: 44, wall: '#8fa3ab', roof: '#8a8c8c' }],
  clear: [TOWER, OFFICE, [1271.9, -1685.8, 1274.3, -1684.6, 1269.2, -1673.5, 1296, -1661.3, 1294, -1657.4, 1265, -1671.8], [1269.5, -1628.5, 1310.6, -1608.6, 1309.7, -1606.7, 1267.9, -1624.8]],
};
