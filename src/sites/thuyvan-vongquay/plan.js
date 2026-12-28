import { plan, area, at } from '../thuyvan.js';
// Thùy Vân 165 and the fun fair: hoarding of the Odyssey building site, Ferris wheel, drop tower, stalls.
const site = plan('Thùy Vân · vòng quay Bãi Sau', [1853, 2060], [
  { id: 'odyssey', s: [1853, 1922], d: [11.5, 13], h: 0 },
  { id: 'quan9', s: [1926, 1968], d: [13, 19], h: 3, wall: '#7f8a86', list: [[6, 3, '#6f7a78', null, '', '', 'open', '#4a7fa8'], [7, 3.2, '#8a8078', null, '', '', 'open', '#7d5aa8'], [6, 3, '#75807c', null, '', '', 'open', '#d8d4c8'], [7, 3.2, '#8a8078', null, '', '', 'open', '#4f7a5c'], [6, 3, '#75807c', null, '', '', 'open', '#a83a42'], [7, 3.1, '#8a8078', null, '', '', 'open', '#4a7fa8']] },
  { id: 'quan10', s: [1996, 2036], d: [13, 19], h: 3, wall: '#7f8a86', list: [[7, 3.1, '#75807c', null, '', '', 'open', '#c89a2e'], [7, 3, '#8a8078', null, '', '', 'open', '#4a7fa8'], [6, 3.2, '#75807c', null, '', '', 'open', '#a83a42'], [7, 3, '#8a8078', null, '', '', 'open', '#d8d4c8'], [7, 3.1, '#75807c', null, '', '', 'open', '#4f7a5c']] },
  { id: 'wheel', s: [1961, 1987], d: [30, 34], h: 0 }, { id: 'drop', s: [2044, 2048], d: [20, 24], h: 0 },
], { clear: [area(1851, 1924, 11, 70), area(1959, 1989, 26, 38), area(2042, 2050, 17, 27)], far: [] });
// 679069501505029. Bách tán bên trái theo hướng đi bắc, sau hàng cây thấp.
site.garden = [2148,2158,2168,2178].map((s,i) => {
  const [x,z] = at(s, 24);
  return [x-site.at[0], z-site.at[1], i % 2 ? 1.25 : 1.42, null, 'tung'];
});
export default site;
