import { frontage, rect } from '../frontPlan.js';

const site = frontage('UBND phường Tam Thắng', [1397,-2748], 127, [1384,-2724], [
  [rect(-15,15,-20,0), 10.8, '#e6e8ea', '#929fa9'],
  [rect(-8,-4,10,13), 3, '#eeeade', '#ae6051'],
], [rect(-15,15,-20,16.5)]);
site.garden = [-11,8,13].map(x => [x,8,.86,null,'dau']);
export default site;
