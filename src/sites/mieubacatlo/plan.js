import { frontage, rect } from '../frontPlan.js';
// Local x runs along 30 Tháng 4 from south-west to north-east.
const site = frontage('Miếu Bà Cát Lở', [6746.5,-8710.3], 65.4, [6766.8,-8710.1], [
  [rect(-9,15,-20,-7), 5.2, '#e9cf8d', '#b24a30'],
  [rect(3.2,8.8,-1.2,1), 4.6, '#e9cf8d', '#b24a30'],
  [rect(-12.8,-7.2,-1.2,1), 4.6, '#e9cf8d', '#b24a30'],
], [rect(-13,21,-7,3.6)], 3.5);
site.chunk = 600;
site.garden = [[-4,-4,.6,null,'phuong'],[12.5,-3.6,.6,null,'phuong']];
export default site;
