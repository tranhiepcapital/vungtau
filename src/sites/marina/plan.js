import { lot } from '../halong/lot.js';
import { rect } from '../frontPlan.js';

const site = lot('MARINA',2340,13,[
  [rect(-27,29,-21,-4),4.6,'#ebe8dc','#a67860'],
], [rect(-28,30,-25,1)],3);
site.garden = [[2,1.38,.88,null,'phuong']];
export default site;
