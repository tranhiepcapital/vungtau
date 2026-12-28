import { frontage, rect } from '../frontPlan.js';
// Local x runs along Trần Phú from east to west; the gate of Đông Lâm Tự climbs the slope at the right end.
const site = frontage('Chùa Phổ Diệu', [-1499.6,-4341.7], -76.1, [-1497.8,-4350.4], [
  [rect(-3.6,3.6,-1,1), 5.6, '#e9e2d2', '#5b2422'],
], [rect(-12,17,-7,3.4)], 3.5);
site.houses.push({ ring: [-1516,-4336.5, -1501.4,-4326.2, -1514.6,-4307, -1529.5,-4317.3], h: 9.4, wall: '#d8cdb9', roof: '#5b2422' });
site.garden = [[1.9,3,.3,null,'su'],[8.4,-1.6,.5,null,'su']];
export default site;
