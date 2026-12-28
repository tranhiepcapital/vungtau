import { frontage, rect, spots } from '../frontPlan.js';
const site = frontage('Kim Minh Hotel', [-685.55,-1008.99], 69, [-684.4,-1006.0], [
  [[[-30.6,-22.35],[5,-22.35],[5,-5.85],[-24.6,-5.85],[-30.6,-10.2]],24.2,'#ecebe7','#666873'],
  [[[-16.9,-28.45],[5,-28.45],[5,-26.4],[8,-26.4],[8,-9.6],[5.1,-9.6],[5.1,-22.55],[-16.9,-22.55]],16,'#d8d4ca'],
], [rect(-30.7,5,-22.4,-10.1),rect(-25,5,-10.2,-1.4)], 8);
site.clear.push(...spots([-679.5,-1012.95],[-669.2,-1016.85]));      // two yard walls the photo does not show
export default site;
