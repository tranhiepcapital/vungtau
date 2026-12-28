// Advertising cabinets with litter bins in their foot, at the kerb of Hạ Long and Quang Trung: a point on the middle of the road, its direction, the distance to the cabinet (minus: the other side).
export const cabinets = [[-1039.5, -458.3, -.86, .52, 5.95], [-1142.2, -1170.2, .74, .67, 8.65], [-1261.9, -88.4, -.24, .97, 7.9], [-1229, 249, .42, .91, 7.9]].map(([x, z, u, v, d]) => {
  const s = x === -1142.2 ? 1 : v > .8 || u < 0 && z < -400 ? -1 : 1, l = Math.hypot(u, v); return [x + s * v / l * d, z - s * u / l * d, Math.atan2(u, v)];
});
const [x, z] = cabinets[0];
export default { name: 'Tủ quảng cáo bờ biển', at: [x, z], r: 12, up: 3, look: 1.4, off: [7, 1.5, 5], ride: [-1034, -463], chunk: 3000, reach: 1300, houses: [], clear: [] };
