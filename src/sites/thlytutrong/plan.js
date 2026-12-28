import { frontage, rect } from '../frontPlan.js';
// Local x runs along 2 Tháng 9 from north-east to south-west.
const site = frontage('Trường Tiểu học Lý Tự Trọng', [541.2,-1976.6], 216.3, [530.3,-1984.6], [
  [rect(-35.5,4.6,-19,-7), 13.4, '#e9dfae', '#c9c39d'],
  [rect(4.6,14,-19,-5.6), 13.8, '#57c437', '#8fae7c'],
  [rect(-22,-8,-2.4,3), 3.7, '#eae0b2', '#d5cda2'],
], [[[-36,-7],[16,-7],[16,7.4],[-36,7.4]]], 5);
site.r = 50;
site.garden = [[-2,5,.92,null,'phuong'],[7,5.2,.86,null,'phuong'],[2.5,-3,.8,null,'phuong'],[12.5,-2.8,.7,null,'phuong'],[-27,5,.7,null,'phuong']];
export default site;
