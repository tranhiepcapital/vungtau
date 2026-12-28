import { frontage, rect } from '../frontPlan.js';
// x = metres north along the west side; z = 0 is a skin just before the mapped row of houses
export default { ...frontage('Máy lọc nước 661, Gạo Thái Hiền', [685.4, -2987.7], 26.1, [698, -3003], [
  [rect(6.4, 13, -.6, 0), 7.6, '#2f7fb8', '#b8bcc0'], [rect(-3.2, 6.4, -.6, 0), 7.2, '#2f8a94', '#b8bcc0'], [rect(-15, -8.4, -10, -.8), 6.6, '#d9d9d4', '#b8bcc0'],
], [rect(-15.4, -8.4, -10.4, 0)], 5), reach: 150, chunk: 300 };
