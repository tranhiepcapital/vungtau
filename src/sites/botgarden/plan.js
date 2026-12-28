import { frontage, rect, spots } from '../frontPlan.js';
// x = mét dọc phía nam Hoàng Hoa Thám, về phía tây
const site = { ...frontage('BOT Garden', [229.39, -126.49], -29.7, [241, -145], [
  [rect(-29.3, 4.4, -12.2, -3.4), 4.6, '#c0ab92', '#93b3b0'], [rect(4.4, 9.9, -9, -4), 3.6, '#e8e6e0', '#b9bcbb'], [rect(10, 29, -10.5, -9.8), 4.9, '#7a4a36', '#7a4a36'],
], [rect(-29.6, 29.3, -12.2, 3.6)], 4), by: 'aroma', reach: 150, lightReach: 100, chunk: 300 };
site.clear.push(...spots([247.5, -101.1], [242.1, -110.5], [233.9, -122.7]));      // tường rào chắn mặt tiền
export default site;
