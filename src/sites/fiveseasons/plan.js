import { frontage, rect } from '../frontPlan.js';
const site = frontage('FiveSeasons Homes', [301.05,805.86], -71, [310,786], [
  [rect(-26,-4,-46,-31.5), 7.8, "#dfd6c7"],
  [rect(-17,13,-25,-3), 10.4, '#77523b','#564334'],
  [rect(-16.9,12.8,-3,9.8), 2.8, '#9b8970'],
], [rect(-17.2,13.3,-25,10.1),rect(-9,-4,10.1,16.8)], 4);
site.garden = [-11,-1].flatMap(x => Array.from({length:10}, (_,j) => [x,j+1,.23,3.52-.41*j]));
// 883908243894915, bụi cắt thấp trên tường đá hai bên bậc.
for (const x of [-16,-14.5,-13,-11.5,3,4.5,6,7.5,9,10.5,12]) site.garden.push([x,8,.32,2.8]);
export default site;
