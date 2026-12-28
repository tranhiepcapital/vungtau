import { frontage, rect } from '../frontPlan.js';
const site = frontage('Nhà hàng hải sản Lâm Đường', [-2136.6,-5465.12], 128, [-2148,-5453], [
  [rect(-23.8,22.9,-17,0), 6.5, '#e5ceac','#c87646'],
  [rect(-27,-8,-8,1.6), 4.3, '#f1e4cc','#c87646'],
], [rect(-27.1,23,-17,2),rect(-27,-4,2,7.6)], 3);
site.garden = [-17,-14.8,-12.6,-10.4].map(x => [x,4,.39,.8]);
export default site;
