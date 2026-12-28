import { frontage, rect } from '../frontPlan.js';
// Corner of Lê Lợi and Bà Triệu. Local x runs along Lê Lợi from south to north, the side towards Bà Triệu is at x = 9.3.
const site = frontage('Trạm Y tế Phường 1', [-943.75,-1836.55], 4.65, [-934.1,-1855.3], [
  [rect(-9.3,9.3,-11.5,-2.2), 7.6, '#b5d3dc', '#a85a48'],
], [[[-10.4,-11.5],[9.9,-11.5],[9.9,1],[-10.4,1]]], 3.5);
site.clear.push([-952,-1823,-939,-1823,-946,-1778,-958,-1778]);
site.r = 65;
export default site;
