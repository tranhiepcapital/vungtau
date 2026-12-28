import { frontage, rect } from '../frontPlan.js';
// x = metres west along the south side of Thống Nhất, 0 at the salon Trâm; +z is the street
export default { ...frontage('RUỘNG Food Garden, Trâm, tường đá', [131.13, -1364.63], -155.56, [122.2, -1368.7], [
  [rect(35, 51, -14, -1), 6.2, '#5a3624', '#c9b48c'], [rect(-.6, 7, -11, -.4), 7.6, '#c0643a', '#d9d4c8'], [rect(-41, -26, -12, -8), 6.4, '#2f8fd0', '#aeb6ba'],
], [rect(34.7, 64, -14.4, 2), rect(-.8, 7.2, -11.4, .6), rect(-48, -24, -13, .6), rect(-24, -17, -8, .6)], 4), reach: 120, chunk: 300, garden: [[-20.5, -3.4, .66, null, 'muong'], [-28, -2.4, .7, null, 'dua'], [-36, -2.6, .75, null, 'dua'], [-44, -2.4, .7, null, 'dua']] };
