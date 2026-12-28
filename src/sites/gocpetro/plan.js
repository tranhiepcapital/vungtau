import { frontage, rect } from '../frontPlan.js';
// Nhánh tây nam bùng binh, cùng phía với Petro Tower.
const site = frontage('Góc Petro Tower',[-980,-1599],216,[-986.3,-1603.3],[
  [rect(-9,11,-10,0),7.7,'#bb7965','#886c60'],
], [rect(-9,11,-10,3),rect(-13,26,12,16)]);
site.by = 'petrotower';
export default site;
