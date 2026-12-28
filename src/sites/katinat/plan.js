import { lot } from '../halong/lot.js';
import { rect } from '../frontPlan.js';

const site = lot('KATINAT',1751,-11.8,[
  [rect(-15,15,-13,0),6.9,'#cfb793'],
  [rect(-24,-15,-12,-3),5.7,'#bfac91'],
], [rect(-24,15,-14,.6)],4);
site.garden = [[-4,2.38,1.19,null,'phuong']];
export default site;
