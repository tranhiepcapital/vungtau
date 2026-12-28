import { frontage, rect } from '../frontPlan.js';
const plan = frontage('Hội trường Thành phố Vũng Tàu', [-195.11, -1132.74], 204, [-211.5, -1140.1], [
  [rect(-22, 14, -52, -34), 5.6, '#f1f1ee', '#e4e4e0'],
], [rect(-13, 24, -54, .5), rect(0, 12, 0, 12)], 4);
export default { ...plan, paved: [], r: 80, garden: [[17, -4, 1.1, null, 'bang'], [23, 0, 1, null, 'bang'], [13, -12, .9, null, 'phuong'], [-18, -8, .9, null, 'phuong'], [-30, -14, 1, null, 'phuong'], [-46, -22, .9, null, 'bang'], [20, -16, 1, null, 'xacu'], [-6, .9, 0.34, null], [-9, .9, 0.3, null]], reach: 200 };
