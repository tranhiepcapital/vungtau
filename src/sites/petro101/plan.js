import { frontage, rect } from '../frontPlan.js';
const site = frontage('Petrolimex đường 30 Tháng 4', [4881.9,-7601.5], 55.6, [4920.4,-7619.1], [
  [rect(-6.4,15,-16,-9), 4.4, '#f0eeea', '#7b5445'],
], [rect(-11,17.6,-12,3.3)], 4);
const { at: [x,z], turn } = site;
site.far = [{ x: x-4.4*Math.sin(turn), z: z-4.4*Math.cos(turn), turn: -turn, w: 13.4, d: 8.8, y: 5, h: 1.3, wall: '#f2f3f3', roof: '#d6dadb' }];
export default site;
