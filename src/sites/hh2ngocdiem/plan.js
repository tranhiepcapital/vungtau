import { frontage, rect, spots } from '../frontPlan.js';
// x = mét dọc phía bắc Hoàng Hoa Thám, về phía đông nam, từ quán hải sản 123, Minh Tâm 125, Hủ Tiếu Quốc tới vườn cây trước tòa Melody.
const site = { ...frontage('Bông lan Ngọc Diễm, Tường Vân Bakery, nhà thuốc Gia An', [279.95, -89.8], 150, [271, -83], [
  [rect(-20.3, -17, -9.4, -.4), 4.5, '#d5dbdc', '#8f999c'], [rect(-16.9, -12.6, -9.4, -.4), 5.4, '#e8e2cc', '#9ba1a1'], [rect(-12.5, -7.6, -14.4, 0), 8.6, '#b98358', '#8f5f42'],
  [rect(1.3, 5.7, -13, 0), 7, '#dfe6e8', '#8fb0bf'], [rect(5.7, 10.9, -13, 0), 7, '#d9d6cc', '#8d9392'], [rect(10.9, 15.1, -13, 0), 6.6, '#d9d6cc', '#8d9392'], [rect(15.3, 18.9, -10, -.4), 3.9, '#4a4d50', '#7d8486'], [rect(19.2, 23.4, -10, -.4), 4.9, '#cfe3e8', '#9fb0b5'],
  [rect(-62.3, -49.9, -16, 0), 4.6, '#9fc9bd', '#8f999c'], [rect(-86.5, -76.2, -26, -1.5), 4.4, '#9fc9bd', '#8f999c'],
], [rect(-29.2, 26, -16, 2.6), rect(-62.5, -49.8, -16.2, 2), rect(-86.6, -76, -26, 1.6), rect(26.1, 41, -9, 2.6)], 5), r: 95, reach: 240, lightReach: 140, chunk: 2000,
  garden: [[28, -4, .8, null, 'cau', 0], [30.2, -6.5, .95, null, 'cau', 0], [32.6, -3.6, .75, null, 'cau', 0], [35, -6, .9, null, 'cau', 0], [38, -4.2, .8, null, 'cau', 0], [29.5, -2, .9, null, 'bui', 0], [33.5, -2, 1, null, 'bui', 0], [36.8, -2.2, .9, null, 'bui', 0]] };
site.clear.push(...spots([239.5, -155.9], [242.7, -157.55], [246, -159.3], [232.25, -173.2], [233.65, -170.6], [235.55, -166.7], [238.2, -161.3], [242.05, -154.25]));      // vỉa hè trống trước quán 123, 2743974825782978
export default site;
