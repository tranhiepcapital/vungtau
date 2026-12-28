import { frontage, rect } from '../frontPlan.js';
const site = frontage('Diamond Star Hotel', [-651.17,-959.12], -109, [-654.43,-968.58], [
  [rect(-14,14,-28.4,-3.35),17.6,'#efeeed','#585875'],
  [rect(-3.5,3.5,-3.35,-1.5),19.5,'#fafafa'],
], [rect(-14,14,-28.5,.45)], 7);
site.garden = [-13.3,-4.27,3.98,13.17].map(x => [x,.84,.28,.72,'su']);
export default site;
