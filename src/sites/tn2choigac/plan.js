import { frontage, rect } from '../frontPlan.js';
// x = metres east along the north side of the loop round the church, 0 at the east post of the gate; +z is the street
const site = frontage('Chòi gác và rào gạch cam cạnh nhà thờ', [-635.06, -1036.05], 70.43, [-630, -1026.5], [
  [rect(-14.6, -8, -5.4, 0), 3.9, '#d9d4c8', '#a34a38'],
], [rect(-25, 54.5, -5.8, .9)], 3);
export default { ...site, reach: 150, chunk: 300 };
