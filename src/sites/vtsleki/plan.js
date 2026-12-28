import { site, block } from '../vothisau.js';
export const CORNER = [362.9,140.6,369.4,138,382.5,138.5,389.3,144.8,390.4,148,386.8,153.9,381.8,151.8,381.1,154.6,375.8,152.9,375.7,154.1,371.1,153.4,370.2,156.7,355.2,154.2,356.6,147.5];
export default site('Mầm non Lê Ki Ma, 88 Hải sản', 540, 14, 140, {
  houses: [{ ring: block(524.5, 545.5, 15, 34), h: 13.6, wall: '#e3ebee', roof: '#b9c3c4' }, { ring: block(574, 586.3, -16, -30), h: 7.5, wall: '#a87461', roof: '#6d6d6a' }, { ring: CORNER, h: 6.9, wall: '#e6dfc9', roof: '#b9b5aa' }, { ring: block(402, 419, -14.5, -30), h: 5.4, wall: '#e8e6e2', roof: '#b9b5ae' }, { ring: block(498.8, 504.3, -13, -17), h: 3, wall: '#e9d5a4', roof: '#cfc3a4' }],
  clear: [block(621, 633, -7.5, -16.8), block(396, 417, 8, 12), block(524, 546, 11, 15), block(573.5, 588, -8, -16), block(478, 503, -8.5, -36), block(506.5, 515.5, 11, 13)],
  paved: [block(573.5, 588, -8, -16), block(478, 503, -8.5, -36)], up: 16, look: 5, reach: 420, lightReach: 230,
  trees: [[640, -10, 1.15, 'su'], [653, -10, .95, 'su'], [588.6, -20, .55, 'duaA']],
});
