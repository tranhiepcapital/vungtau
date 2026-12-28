import { frontage, rect } from '../frontPlan.js';
// Local x runs along Trần Phú from north to south; one rides in through the middle bay.
const site = frontage('Hưng Thắng Tự', [-2200,-3303.7], 180, [-2216.5,-3301.6], [
  [rect(-4.9,4.9,-.8,.8), 5.2, '#e3b45c', '#b24a30'],
  [rect(6.7,19.3,-2.2,7), 4.1, '#e2e2dd', '#b9b9b4'],
], [rect(-20,6.6,-2.4,8), rect(6.6,19.5,6,9.1)], 3.5);
site.houses[0].open = true;
site.garden = [[-9,-4,.7,null,'phuong'],[8,-5,.8,null,'phuong']];
export default site;
