import { frontage, rect } from '../frontPlan.js';
// x = metres west along the south side of Thống Nhất, 0 in the mouth of Lê Lai; +z is the street
export default { ...frontage('CẦM ĐỒ AN HUY, CÔ NÊN, tháp kính Minh Hà', [-414.55, -1075.57], 249.33, [-452, -1068], [
  [rect(10, 19.4, -13, -.2), 10.2, '#e9e9e6'], [rect(19.4, 28.6, -13, -.6), 6, '#3c3a38'], [rect(28.6, 36, -13, -.6), 4.2, '#4a4643'], [rect(36, 45, -13, -.5), 6.2, '#b9a88c'],
  [rect(-41.4, -26, -16, -2), 14.2, '#c9c6d2'], [rect(-24, -17, -20, -11.6), 6, '#ecebe6'], [rect(-51, -43, -9, -.6), 3.8, '#e4e0d4', '#b8453c'],
  [rect(-74, -54.4, -16.6, -1.4), 23, '#e8eaed'],
], [rect(8.8, 45.4, -14, .8), rect(-75, -16, -20.5, .8), rect(-80.5, -78.5, -9, -6)], 9), reach: 230, chunk: 400, garden: [[35, 1, .62, null, 'muong'], [-47, 1, .62, null, 'muong'], [-60.5, 1, .66, null, 'muong'], [-71, 1, .62, null, 'muong']] };
