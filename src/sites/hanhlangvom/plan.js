import { frontage, rect } from '../frontPlan.js';
// Local x runs north along Lê Lợi: the two arcaded houses of PV GAS with the gate between them, then the wall of Vietsovpetro up to Phạm Hồng Thái.
const site = frontage('Tổng công ty Khí Việt Nam', [-814.3,-2910.95], 8, [-797.6,-2932.4], [
  [rect(-4.3,11.6,-15.6,-1.8),9.4,'#d7b998','#555655'],
  [rect(31,46.9,-15.6,-1.8),9.4,'#d7b998','#c4683f'],
], [rect(-4.4,47,-15.6,2.6), rect(47,287,-3.4,3.9)], 5);
site.chunk = 400; site.r = 60;
site.garden = [[53,-2],[66,-6],[79,-3],[92,-7],[113,-3],[125,-6],[138,-2.5],[150,-6],[163,-3],[190,-5],[203,-2.5],[216,-6],[230,-3],[245,-6],[260,-3],[274,-5]].map(([x,z],i) => [x,z,.9+(i*7%5)*.07,null,'phuong']);
export default site;
