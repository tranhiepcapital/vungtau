import { frontage, rect, spots } from '../frontPlan.js';
// Hai bên Hoàng Hoa Thám quanh số 28 và 69. Phía nam: x = mét về phía tây. Phía bắc: x = mét về phía đông.
const north = { at: [-143.26, -351.98], face: 104.66 };
const nam = frontage('Amy\'s Wine House, Phú Tài, Tấm Bến Đình', [-161.2, -331], -79.6, [-150, -342], [
  [rect(0, 6.5, -11, 0), 7.2, '#e9dfc4', '#b5664a'], [[[6.8, -6], [13.9, -6], [13.9, -4.4], [10.2, 0], [6.8, 0]], 6.6, '#d9d4c4', '#9da3a4'], [rect(-9.9, -5.1, -8, 0), 4.2, '#e6e2d6', '#a3a9aa'], [rect(-13.9, -10, -8, 0), 7, '#bfe0d2', '#a3a9aa'],
], [rect(-14, 14, -11, 1.6)], 5);
const bac = frontage('', north.at, north.face, [0, 0], [
  [rect(-16.4, -10, -5, -.4), 3.7, '#5b6668', '#7d8a86'],
  [rect(-9.6, -5.9, -14, 0), 19, '#d98a4e', '#c9c6bc'], [rect(-5.8, -1, -19, 0), 17.4, '#ded8cc', '#b9b5aa'], [rect(-1, 4, -12, -.6), 3.9, '#e9ebea', '#a3a9aa'], [rect(4, 8.7, -9.4, -.6), 4.4, '#c9ccca', '#8d9596'], [rect(8.8, 14, -9.4, -.6), 4.6, '#e8ebe6', '#8fa09a'],
], [rect(-16.6, 14.1, -12, 1.6), rect(-9.6, 0, -19, -12)], 5);
export const NORTH = north;
const site = { ...nam, houses: [...nam.houses, ...bac.houses], clear: [...nam.clear, ...bac.clear], paved: [...nam.paved, ...bac.paved], up: 20, reach: 260, lightReach: 150, chunk: 2000 };
site.clear.push(...spots([-176.85, -360.6], [-177.9, -358], [-179, -355.15], [-161.9, -355.45], [-157.1, -354.75], [-153.1, -354.2], [-161, -360.85], [-162, -358.4], [-163.75, -354.05]));      // vỉa hè trống trong ảnh 903003871488936
export default site;
