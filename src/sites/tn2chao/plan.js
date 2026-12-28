import { frontage, rect } from '../frontPlan.js';
// x = metres west along the south side of Thống Nhất, 0 at the porridge cart; +z is the street
export default { ...frontage('Cháo lòng heo, nhà bốn tầng tường xi măng', [172.97, -1454.61], 207.49, [165, -1453], [
  [rect(-14.8, -6.4, -19, .2), 16.8, '#b4b5b5'], [rect(-6.2, 3.6, -20, -.4), 4.2, '#cfd3d2'], [rect(3.8, 9.4, -20, -.2), 4.4, '#dddcd6'],
], [rect(-15.4, 9.6, -20.4, .6)], 6), reach: 150, chunk: 300 };
