import { lot } from '../halong/lot.js';
import { rect } from '../frontPlan.js';

const site = lot('Suntorini',1029,-10.5,[
  [rect(-25,-10,-17,-5),9,'#f1f1eb'],
  [rect(-10,23,-17,-2),10,'#edeae4'],
], [rect(-25,24,-18,1)],5);
site.garden = [[-5,1.12,1.15,null,'phuong']];
export default site;
