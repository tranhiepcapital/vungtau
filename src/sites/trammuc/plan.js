import { lot } from '../halong/lot.js';
import { rect } from '../frontPlan.js';

const site = lot('Trạm Mực Nướng',785,-11.5,[
  [rect(-5,5,-14,-5),5.1,'#3c4344','#2385ae'],
], [rect(-5.6,5.6,-15,1)],4);
site.garden = [[4.36,1.84,1.12,null,'phuong']];
export default site;
