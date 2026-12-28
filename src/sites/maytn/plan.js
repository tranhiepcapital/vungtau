import { frontage, rect } from '../frontPlan.js';
// x = metres west along the south side of Thống Nhất, 0 at the middle of Mây; +z is the street
export default { ...frontage('Mây Foot and Body, 196 Thống Nhất', [345.08, -1715.78], -142.4, [337, -1709], [
  [rect(-3.8, 3.6, -17, 0), 13.6, '#8f9496', '#a7abab'], [rect(3.6, 10, -6, 0), 3, '#4a4440', '#a8763f'],
], [rect(-8.4, 16, -17.4, 1.8)], 4), reach: 120, chunk: 300 };
