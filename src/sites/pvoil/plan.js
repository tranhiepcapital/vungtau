import { frontage, rect } from '../frontPlan.js';
const site = frontage('PV OIL', [-762.0,-3113.0], 188, [-775.26,-3118.32], [
  [rect(-4.5,13.6,-10.3,-7.3),4.8,'#e5e5e1','#2374aa'],
], [rect(-14,13.8,-10.3,.7)], 3.5);
const { at: [x,z], turn } = site;
site.far = [{ x:x-3.8*Math.sin(turn), z:z-3.8*Math.cos(turn), turn:-turn,
  w:25.5, d:8.4, y:5.42, h:1.28, wall:'#3898ce', roof:'#d6d8d7' }];
export default site;
