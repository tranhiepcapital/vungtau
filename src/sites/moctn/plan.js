import { frontage, rect } from '../frontPlan.js';
// x = metres east along the north side of Thống Nhất, 0 between MỘC and the bakery; +z is the street
export default { ...frontage('Trà sữa Trà tắc MỘC, Thanh Trà bakery', [-396.38, -1111.57], 69.7, [-394, -1099], [
  [rect(-13, 0, -12, 0), 6.6, '#e9ecec'], [rect(0, 13.6, -12, 0), 6.8, '#e9ecec'], [rect(-3, 13.6, -15, -7), 10, '#cfcfc6', '#8b8d8a'],
], [rect(-13.1, 14, -15.4, 2.8)], 4), reach: 130, chunk: 300 };
