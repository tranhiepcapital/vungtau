import { frontage, spots } from '../frontPlan.js';
// x = mét dọc phía nam Hoàng Hoa Thám, về phía tây: góc I-COOL ở bên trái, góc Circle K ở bên phải
const site = { ...frontage('Dãy phố I-COOL, NEW Hotel, Circle K', [277.4, -44.36], -30.3, [300, -36], [
  [[[-48.6, -33], [45.7, -33], [45.7, .4], [-43.3, .4], [-48.6, -5]], 14, '#dcdad4', '#a9a8a4'], [[[45.7, -32], [51, -32], [51, -.6], [49.8, .7], [45.7, .7]], 17.4, '#eeefee', '#b9bbbb'],
], [[[-48.9, -33], [51, -33], [51, 1.4], [46, 3], [-45, 3], [-48.9, -2]]], 9), by: 'aroma', reach: 250, lightReach: 150, chunk: 300 };
site.clear.push(...spots([308.0, 2.6], [305.1, 4.6], [302.3, 6.4], [306.0, 3.8], [306.9, 5.1]));      // tường rào chắn mặt tiền
export default site;
