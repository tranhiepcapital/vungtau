import { frontage, rect } from '../frontPlan.js';
const site = frontage('Cửa hàng xăng dầu Sao Mai', [-2415.9,-5512.3], 98.4, [-2408.2,-5502.1], [
  [rect(-4.6,6.6,-13,-8.6), 3.7, '#ecd9a0', '#d9cfae'],
], [[[-14,-13],[14,-13],[14,6.2],[-14,8.2]]], 3.5);
site.houses.push({ ring: [-2389.8,-5541.9, -2390,-5540.1, -2391.5,-5540.3, -2395.3,-5508, -2400.3,-5508.5, -2396.6,-5542.5], h: 6.7, wall: '#eeece3', roof: '#d9d8d0' },
  { ring: [-2391.5,-5540.3, -2384.3,-5539.5, -2388.2,-5505.6, -2395.5,-5506.1], h: 4.4, wall: '#eeece3', roof: '#d9d8d0' });
const { at: [x,z], turn } = site;
site.far = [{ x: x-4.3*Math.sin(turn), z: z-4.3*Math.cos(turn), turn: -turn, w: 10.4, d: 8.6, y: 4.5, h: 1.2, wall: '#7db4d2', roof: '#c9d2d8' }];
site.garden = [[-8.6,-7,.95,null,'bang']];
export default site;
