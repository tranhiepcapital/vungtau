import { frontage, rect } from '../frontPlan.js';
// Local x runs along the wall on Võ Thị Sáu from north to south.
const site = frontage('Trường Tiểu học Thắng Tam', [523.1,-188.7], 211.2, [512.1,-194.1], [
  [[[8.6,-26.6],[55.5,-22],[55.9,-9.8],[9,-14.5]], 13.8, '#f3efe8', '#9fb0ba'],
  [[[-2,-18.5],[5.4,-18.5],[5.4,-10.4],[-2,-10.4]], 10.6, '#efece6', '#b9c3c8'],
  [rect(5.4,9.4,-20,-15), 7.5, '#ecd2a8', '#b9c3c8'],
], [[[-24,-6.4],[58,-6.4],[58,.3],[-24,.3]],[[-3,-19],[58,-28],[58,-6],[-3,-6]]], 5);
site.r = 62;
site.garden = [[-20,-3.4,.72,null,'su'],[-9,-3.2,.8,null,'su'],[2,-3.6,.62,null,'su'],[12,-3.2,.8,null,'su'],[22,-3.4,.7,null,'su'],[34,-3.2,.78,null,'su'],[46,-3.4,.7,null,'su']];
export default site;
