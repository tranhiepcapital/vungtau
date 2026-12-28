import { frontage, rect } from '../frontPlan.js';
const p = frontage('Đình thần Thắng Nhì', [-698.5,-3700.6], 117, [-697,-3680], [
  [rect(-5.2,5.2,-1,1), 6.3, '#e9e2d6','#b3303a'],
], [[[-9.5,-7.5],[-1,-13],[4.4,-13],[9.4,3.6],[9.4,6],[4,10.6],[-7,10.6]]], 3);
p.houses[0].open = true;                                 // one rides through the gateway; the pillars have posts of their own
export default p;
