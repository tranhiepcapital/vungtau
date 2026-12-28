// Giáo xứ Tân Châu, Phạm Hồng Thái: places worked out from the bearings of four photographs, good to a metre or two at the gate, three at the rocks.
import { frontage, rect } from '../frontPlan.js';
export default { ...frontage('Giáo xứ Tân Châu', [-302.8, -3335.6], 63.3, [-290.5, -3332.7], [
  [rect(-53, -45, -20, -10), 12.4, '#efece2', '#d8d3c6'],       // white house with the round balcony
  [rect(-44, -29, -34, -23), 11, '#f1efe8', '#a5644c'],         // behind the rocks
], [rect(-54, 20, -23, .6)], 6), r: 60, chunk: 400, reach: 320,
garden: [[-39, -5, .6, null, 'duaB'], [-34, -6, .55], [-26, -6.4, .6], [-21, -6, .55], [-12, -5, .6], [-8, -7, .7], [10, -5, .8], [15, -7, .9]] };
