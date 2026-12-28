import { frontage, rect } from '../frontPlan.js';
const site = frontage('Cửa hàng xăng dầu Ngọc Phương Linh 02', [5276.7,-7830.3], 236.9, [5260.6,-7837.3], [
  [rect(-9.5,10.7,-13,-6.2), 6.4, '#e4e2dc', '#b9b7b0'],
], [rect(-13,12,-7,10)], 4);
site.houses.push({ ring: [5291.9,-7839.8, 5294.6,-7841.7, 5296.1,-7839.8, 5299.6,-7842.5, 5304.1,-7836, 5297.6,-7831.7], h: 10, wall: '#f1f1ee', roof: '#d5d4cf' });
const { at: [x,z], turn } = site;
site.far = [{ x: x-3.1*Math.sin(turn), z: z-3.1*Math.cos(turn), turn: -turn, w: 21.4, d: 6.2, y: 5.4, h: 1.5, wall: '#1c4f96', roof: '#b9c2c8' }];
export default site;
