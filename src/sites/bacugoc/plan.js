import { block } from '../bacu.js';
const old = block('Nhà cổ góc Ba Cu và Lê Lợi', { side: -1, mid: 1350.6, off: 7.6 },
  [{ s: [1347.2, 1354], h: 8.2, d: 9, wall: '#dbd8c9' }], { by: 'bacunam' });
export const glass = block('', { side: 1, mid: 1330, off: 11.9 },
  [{ s: [1320, 1340], h: 14, d: 17, wall: '#83c9be' }]);
export default { ...old, houses: old.houses.concat(glass.houses), clear: old.clear.concat(glass.clear) };
