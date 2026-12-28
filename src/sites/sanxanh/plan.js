import { frontage, rect } from '../frontPlan.js';
const site = frontage('Dãy nhà rào xanh Thống Nhất', [-782.91,-976.37], 68, [-767.75, -945.98], [
  [rect(-12.9,12.7,-20,-2),5.6,'#cfe79a','#b85a57'],
], [rect(-13,13,-20,2),rect(-13,13,22,23)], 3);
site.garden = [-10.7,8.92].map(x => [x,17,.84,null,'bang']);
export default site;
