import { block } from '../bacu.js';
// two sides of the street in one landmark: x = metres along the street seen from the left-hand kiosks (s − 1412), +z crosses to the other side
const P = block('Đường Sách Vũng Tàu', { side: -1, mid: 1412, off: 9.6 }, [{ s: [1390, 1397.6], h: 4.4, d: 5, wall: '#1f6b46' }, { s: [1398.4, 1407.5], h: 4.4, d: 6, wall: '#4a4c50', roof: '#8b8d90' }, { s: [1408.5, 1419.1], h: 4.2, d: 6, wall: '#3a3d42', roof: '#8b8d90' }], { by: 'bacunam', wipe: [[1403.5, -17.6], [1408, -17.6], [1412.6, -17.6]] });
const R = block('', { side: 1, mid: 1412, off: 9.6 }, [{ s: [1396, 1412], h: 4.4, d: 2.2, wall: '#4a3a34', roof: '#6a6c70' }]);
// 1399855961065725, 697349832923616, 1239089867872783. Hai hàng muồng lệch nhau.
const garden = [[1389.5, 2.8], [1395, 15.9], [1405, 3.2], [1415, 16], [1429, 2.1], [1433, 15.9]]
  .map(([s,z], i) => [s-1412, z, i%2 ? 1.15 : 1.23, null, 'muong', 0, .99]);
export default { ...P, garden, houses: [...P.houses, ...R.houses], clear: [...P.clear, ...R.clear] };
