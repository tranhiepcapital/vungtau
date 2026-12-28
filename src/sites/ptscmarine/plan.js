import {frontage,rect} from '../frontPlan.js';
const marine=frontage('PTSC Marine',[1842,-6033],60,[1861,-6028],
  [[rect(-9,9,-4,0),8,'#376674']], [rect(-15,15,-12,9)]);
const corner=frontage('Nhà góc',[1964,-6091],66,[2000,-6098],
  [[rect(-9,9,-12,0),21,'#c5e0e9']], [rect(-9,9,-13,2)]);
export default {...marine,by:'nguyenhuucanh2',corner,
  houses:marine.houses.concat(corner.houses),clear:marine.clear.concat(corner.clear)};
