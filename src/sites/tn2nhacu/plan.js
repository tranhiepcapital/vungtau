import { frontage, rect } from '../frontPlan.js';
// x = metres west along the south side of Thống Nhất, 0 in the grass field past Trương Công Định; +z is the street
const site = frontage('Dãy nhà cũ và bãi cỏ sau Trương Công Định', [-132.50, -1177.72], 249.06, [-150, -1160], [
  [rect(14, 36, -13, -7), 3.4, '#dfdcc0', '#8b8a86'], [rect(-22, -9, -26, -13), 7.2, '#eceef0'], [rect(-36, -24.5, -23, -11), 5.6, '#e8e0c2', '#bf4f42'],
], [rect(-52, 38, -27, .6)], 3);
export default { ...site, paved: [], reach: 190, chunk: 300, garden: [[-10, -3.4, .7, null, 'bang'], [-3, -14, .8, null, 'bui'], [2, -15, .8, null, 'bui'], [-24, -9, .7, null, 'bui'], [22, -18, 1, null, 'bang'], [32, -18.5, 1.1, null, 'bang']] };
