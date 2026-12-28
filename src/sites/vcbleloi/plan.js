import { frontage, rect } from '../frontPlan.js';
// Local x runs north along Lê Lợi, x = 1908 - (metres along the street). West side: the café, the bank and the grey hall. East side: the PVOIL station.
const site = frontage('Vietcombank Lê Lợi', [-926.43,-2017.98], 7.2, [-908,-2029], [
  [rect(-18,-4,-20.4,0), 6.4, '#4c6f5a', '#8b8f8c'],
  [rect(-42,-20,-22,-1), 11.8, '#a3a9ab', '#8d9294'],
  [rect(5.6,14.4,26.8,46.8), 1, '#3898ce', '#d6d8d7'],
], [rect(-42,23,-22,9), rect(2,15.6,25.6,46.8)], 5);
site.houses[2].open = true; site.chunk = 500;
const p = site.clear[1], mid = [(p[0]+p[4])/2,(p[1]+p[5])/2];
site.far = [{ x: mid[0], z: mid[1], turn: -site.turn, w: 8.8, d: 19, y: 5.3, h: 1.2, wall: '#2d8ccf', roof: '#d6d8d7' }];
// 1967043477402537, 735787709136271, 23901318486224940.
// Cùng hệ trục ngân hàng, chiều sâu ước lượng.
export const shops = [
  [14,22,2,6.6,'#9baaaa'],
  [68,78,2,9,'#e4e1d5'],
  [-99,-91,3,7.5,'#e4e3dc'],
  [-109,-99,3,6,'#eee8d9'],
];
for (const [l,r,z,h,wall] of shops) {
  const block = frontage('',site.at,7.2,site.ride,[
    [rect(l,r,z-13,z),h,wall,'#989896'],
  ],[rect(l,r,z-14,9)]);
  site.houses.push(...block.houses);
  site.clear.push(...block.clear);
}
// Khoảng trống giữa các thân cây tại ba mặt tiền.
site.clear.push([-931,-2101,-914,-2101,-915,-2083,-931,-2084],
  [-911,-2093,-903,-2093,-904,-2084,-912,-2084],
  [-910,-2103,-902,-2103,-905,-2095,-913,-2095],
  [-921,-2019,-913,-2019,-915,-2010,-923,-2010],
  [-933,-1938,-924,-1938,-927,-1918,-936,-1918]);
site.r = 112;
export default site;
