import { frontage, rect } from '../frontPlan.js';
// x = metres west along the south side of Thống Nhất, 0 at the gate; +z is the street
export default { ...frontage('Ủy ban nhân dân Phường 1 (cũ)', [-501.93, -1037.31], -113.55, [-505.9, -1046.5], [
  [rect(25, 41, -16, -3), 7.6, '#ece2c4', '#c9c2b0'], [rect(-34, 22, -28, -12), 7.4, '#f0e7cc', '#b9573a'], [rect(-16.5, -7.5, -5, -.4), 3.7, '#f2ead6', '#c8663c'],
], [rect(-42, 41.5, -29, 1)], 4), reach: 130, chunk: 300, garden: [[14, -6, .9, null, 'bang'], [1, -8, .9, null, 'phuong']] };
