import { frontage, rect } from '../frontPlan.js';
// Local x runs along the wall on Võ Thị Sáu from north to south; the gate stands at x = 0.
const site = frontage('Trường THCS Huỳnh Khương Ninh', [744.7,-620], 205.7, [726.5,-618.3], [
  [rect(-2.9,2.9,-1.5,.2), 4.6, '#e3a888', '#c98a6a'],
], [rect(-31,24.4,-6.4,3.4)], 4);
site.r = 50;
site.garden = [[-27,-4.4,1.05,null,'phuong'],[-18,-4.8,.98,null,'phuong'],[-9,-5,.9,null,'phuong'],[8,-4.6,1.05,null,'phuong'],[15,-5,1.1,null,'phuong'],[21,-4.4,.98,null,'phuong']];
export default site;
