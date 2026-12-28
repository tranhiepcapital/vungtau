import { frontage, rect } from '../frontPlan.js';
const site = frontage('Petrolimex Cửa hàng 121', [8057.5,-7657], 187, [8018,-7665], [
  [rect(-6.6,6.6,-17,-10.5), 4.4, '#dfe6ec', '#3a6fb0'],
], [rect(-9,9,-19,1)], 5);
const { at: [x,z], turn } = site;
site.far = [{ x: x-5*Math.sin(turn), z: z-5*Math.cos(turn), turn: -turn, w: 14, d: 10, y: 5.3, h: 1.3, wall: '#1f63b5', roof: '#c9d2d8' }];
site.clear.push([8036.5,-7662.5,8042.5,-7662.5,8042.5,-7656.5,8036.5,-7656.5]);
// The mapped blocks north-east of the forecourt stand where the photos show only trees.
site.clear.push([8064,-7690,8090,-7690,8090,-7668,8064,-7668]);
export default site;
