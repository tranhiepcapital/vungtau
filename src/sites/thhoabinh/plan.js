import { frontage, rect } from '../frontPlan.js';
// Local x runs along Trần Phú from south to north. Two mint wings end at the street, the white and pink nursery school stands beside them.
const site = frontage('Trường Tiểu học Hòa Bình', [-1813.9,-4882.4], 342.5, [-1812,-4914.2], [
  [rect(10.4,19.4,-27,-6.6), 13.2, '#a9e0c5', '#8b989c'],
  [rect(-18,-6.2,-38,-4.4), 13.2, '#a9e0c5', '#8b989c'],
  [rect(-6.2,10.4,-27,-13), 9.4, '#a9e0c5', '#9aa5a8'],
  [rect(20.6,29.4,-13,-4.6), 11.2, '#f1f0ee', '#d9d8d6'],
], [[[-18,-6],[30,-6],[30,.4],[-18,.4]],[[-6,-27],[10.4,-27],[10.4,-5],[-6,-5]]], 6);
site.r = 46;
site.garden = [[-3,-4,.62,null,'phuong'],[4,-4.4,.66,null,'phuong'],[8.4,2.6,.3,null,'su'],[16,2.6,.34,null,'su'],[23,2.6,.3,null,'su']];
export default site;
