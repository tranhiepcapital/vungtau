import { frontage, rect } from '../frontPlan.js';
const site = frontage('Câu lạc bộ Thể thao', [-785.0,-2893.0], 188, [-804.5,-2876.5], [
  [rect(-17.7,19,-90,-3.2),10.7,'#ba984f','#c1a964'],
  [rect(19,26,-39,-3.2),5,'#ebdfcc'],
], [rect(-22,26.3,-90,8.6), rect(26.3,95,-6,8.6), rect(95,128.2,-2.4,8.6)], 6);
site.chunk = 400;
export default site;
