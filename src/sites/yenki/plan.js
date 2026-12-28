import { frontage, rect } from '../frontPlan.js';
export const row = ['#e3d8b4','#9ad4bf','#dadbd5','#e9dcc6'];
const site = frontage('Yến Kichi',[-710.9,-3477],188,[-722,-3478],
  row.map((wall,i)=>[rect(-8+i*5,-3+i*5,-10,0),[7,8,11,8][i],wall]),
  [rect(-8,12,-10,1.7)]);
site.by = 'vietsovpetro';
export default site;
