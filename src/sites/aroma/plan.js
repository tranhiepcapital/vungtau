import { frontage, rect } from '../frontPlan.js';
// x = mét dọc phía bắc Hoàng Hoa Thám, về phía đông nam
export default { ...frontage('Aroma Center, bánh Gia Hân, Hủ Tiếu Mực', [208.54, -223.76], 150.9, [190, -217], [
  [rect(-37.4, -28, -19, 2.4), 6, '#efece2', '#a9aaa6'], [rect(-28, -23, -14, 1.6), 6.2, '#dfe3d0', '#8b8d8c'], [rect(-23, -10.8, -16, 1), 6.4, '#2f2830', '#5b585c'],
  [rect(-8.5, 18.5, -25, -5.5), 16, '#eef1f2', '#d5dadc'], [rect(-40, 18.5, -58, -25), 25, '#eef1f2', '#7487a0'], [rect(37, 51, -22, -6), 8, '#ecd9a4', '#c9604a'],
], [[[-37.2, -60], [20.1, -60], [20.1, 5.7], [-36.6, 6]], rect(34, 60, -22, 4.6)], 10), reach: 300, lightReach: 180, chunk: 2000 };
