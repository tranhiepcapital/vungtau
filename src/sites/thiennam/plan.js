import { frontage, rect } from '../frontPlan.js';
// Three neighbours on the side lane of 3 Tháng 2: white house with an overhang, the clinic behind its white bars, the long grey house.
// The trees hide the row from afar: at the light level it opens close by.
export default Object.assign(frontage('Phòng khám Đa khoa Thiên Nam', [3437,-4391], 60, [3447,-4383], [
  [rect(-32,-14.2,-13.4,-.2), 7.6, '#e4e6e5', '#c9c9c4'],
  [rect(-12.4,10.4,-15.2,-1.4), 9.6, '#e6e5e1', '#b03a3c'],
  [rect(10.6,33.6,-14.5,2.7), 6.4, '#cfd3d4', '#5f8571'],
], [rect(-32.4,33.8,-15.6,3.2)], 5), { lightReach: 40 });
