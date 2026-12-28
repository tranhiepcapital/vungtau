import { frontage, rect } from '../frontPlan.js';
// x = metres east along the north side of Thống Nhất, 0 at the middle of the building; +z is the street. The second clear ring is the police compound wall across the road
export default { ...frontage('The Cozy, 6 tầng', [-239.89, -1170.22], 70.9, [-235, -1157], [
  [rect(-5.5, 5.5, -17, 0), 20, '#dcdedd', '#8d9294'],
], [rect(-5.8, 5.8, -17.4, 1.6), rect(-53, -8.4, 27.7, 33.4)], 6), reach: 200, chunk: 300, garden: [[-18, 28.6, .66, null, 'muong'], [-26, 28.6, .7, null, 'muong'], [-35, 28.6, .66, null, 'muong'], [-45, 28.6, .7, null, 'muong']] };
