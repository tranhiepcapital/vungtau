import { frontage, rect } from '../frontPlan.js';
// x = metres south along the front at the bend of Thống Nhất, 0 at the bend of the wall; +z is the junction
export default { ...frontage('Bida Venus (Billiards Club)', [98.12, -1281.72], 197, [70.5, -1277.5], [
  [rect(-13.5, 15, -16, 0), 7.6, '#1b1e26', '#4a4e54'], [rect(-24, -13.7, -15, -1.2), 7.2, '#e8eaea', '#b9bec0'], [rect(-44, -24.2, -15, -1), 6.6, '#3b3d40', '#6b6f72'],
], [rect(-44.5, 15.6, -17, 2.6)], 4), reach: 150, chunk: 300 };
