import { lot } from '../halong/lot.js';
import { rect } from '../frontPlan.js';

const site = lot('Nhà hồng Hạ Long',1695,-11.6,[
  [rect(-8,8,-7,0),10.4,'#e9a9a0'],
], [rect(-8,8,-7,.5)],5);
site.garden = [[-3,2.36,1.17,null,'phuong']];
export default site;
