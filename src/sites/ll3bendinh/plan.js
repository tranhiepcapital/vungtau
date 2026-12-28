import { frontage, rect } from '../frontPlan.js';
// 927575778840337, 1097076985332308. Từ góc phố đi về nam.
export const row = [
  [3,9,7.6,'#21538c'],[-2,3,7.6,'#eee3d1'],
  [-8,-2,7.8,'#2055a2'],[-16,-8,7.4,'#232e50'],
];
const site = frontage('Nhà thuốc Cúc Bến Đình',[-705.6,-3657.5],8,[-694,-3670],
  row.map(([l,r,h,c])=>[rect(l,r,-6,0),h,c]),[rect(-16,9,-11,2)]);
site.by = 'vietsovpetro';
// 1626993137899855. Lùi thân sao khỏi đường ngắm biển vuông.
site.clear.push([-699,-3666,-697.8,-3666,-697.8,-3664,-699,-3664]);
site.garden = [[-5,4.8,1.07,null,'sao']];
export default site;
