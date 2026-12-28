import { frontage, rect, spots } from '../frontPlan.js';
// x = metres south along the east side of Trương Công Định; the mapped lane at x 13 to 17 limits the beer house
const plan = frontage('Bách hóa XANH, Bia hơi Hà Nội Quán Nhà', [809.70, -3201.30], 207.8, [801, -3205.9], [
  [rect(-5, 6.4, -14, -.6), 7.4, '#e4e6de', '#c4c8ca'], [rect(6.6, 11.6, -7.4, -.6), 5, '#d9cfb8', '#8f9698'],
], [rect(-5.2, 6.6, -14.4, .2), rect(6.6, 11.8, -7.6, .2)], 4);
export default { ...plan, clear: [...plan.clear, ...spots([806.8, -3195.1], [806.0, -3193.2], [805.2, -3191.2], [807.5, -3181.3], [805.8, -3182.1], [803.9, -3182.9], [809.8, -3188.8], [807.7, -3189.9], [803.7, -3191.9])], reach: 150, chunk: 300 };
