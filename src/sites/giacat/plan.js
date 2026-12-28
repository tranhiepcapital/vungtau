import { frontage, rect } from '../frontPlan.js';
// Local x runs along the side lane of 3 Tháng 2, the side face x = 9.2 looks at Nguyễn Đôn Tiết; the glass corner stands between them.
const site = frontage('Gia Cát Group', [3498.2,-4425.35], 60, [3522,-4421.1], [
  [[[-9.3,-17.8],[9.2,-17.8],[9.2,-5],[3.6,0],[-9.3,0]], 16.4, '#8f98a8', '#a9aca9'],
], [rect(-10,12,-18.5,5)], 8);
// generated yard wall in front of the gate
site.clear.push([3505.5,-4427.5,3513.5,-4429,3514.5,-4425.5,3506,-4423.5]);
site.garden = [[-8.6,1.5,.5,null],[-7,1.7,.45,null],[-5.3,1.6,.5,null],[11,-7.4,.45,null],[11.1,-9.3,.5,null]];
export default site;
