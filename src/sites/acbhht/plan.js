import { frontage, rect, spots } from '../frontPlan.js';
// x = mét dọc phía nam Hoàng Hoa Thám, về phía tây; The Ship nằm bên trái, ACB bên phải
const site = { ...frontage('The Ship, ngân hàng ACB', [-470.95, -424.37], -56, [-478, -440], [
  [rect(-14.5, -1.3, -26, -2.9), 8.4, '#45494f', '#3c3f44'], [rect(-.8, 22.5, -21.4, -.8), 26, '#bcdcd8', '#c9d2d4'], [rect(22.5, 27.4, -21.4, -.8), 22.5, '#bcdcd8', '#c9d2d4'], [rect(-1, 8, -21.4, -8.5), 33, '#e8eef0', '#d5dadc'],
], [rect(-14.6, 27.6, -21.4, 4.4)], 7), reach: 250, lightReach: 150, chunk: 2000 };
site.clear.push(...spots([-459.7, -424.1]));      // tường rào chắn trước cửa The Ship
export default site;
