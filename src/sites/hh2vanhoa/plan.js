import { frontage, rect, spots } from '../frontPlan.js';
// x = mét dọc phía nam Hoàng Hoa Thám, về phía tây.
const site = { ...frontage('Trung tâm Văn hóa, thể thao phường 2', [-53, -310], -77, [-46, -322], [
  [rect(-8.3, -.6, -24, -14.5), 8.5, '#eeb88e', '#b9a99a'], [rect(-17.2, -8.6, -7, 0), 4.4, '#ece2c6', '#9da3a4'],
], [rect(-17.3, 20.5, -9, .6), rect(-8.4, -.5, -24, -9)], 4), by: 'hh2tuan', reach: 200, lightReach: 130, chunk: 2000,
garden: [[13.5, -3.2, .9, null, 'tung', 0]] };
site.clear.push(...spots([-72.7, -314.7], [-68, -314.05], [-55.75, -311.65], [-44.95, -309.15], [-39.35, -307.85]));      // tường rào của bản đồ che cổng
export default site;
