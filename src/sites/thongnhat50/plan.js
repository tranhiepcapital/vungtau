import { frontage, rect } from '../frontPlan.js';
// x = metres west along the south side of Thống Nhất, 0 beside the sign wall; +z is the street
export default { ...frontage('Bia hơi Thống Nhất, Pickleball Thống Nhất 50', [-3.52, -1227.10], -109.2, [-7.5, -1239.5], [
  [rect(3, 27, -13, -1), 4.6, '#ddd3bd', '#b79a63'], [rect(-29, -19, -9, -.6), 5, '#ded5c2', '#ded5c2'],
], [rect(-55, 51, -26, .6)], 4), reach: 130, chunk: 300 };
