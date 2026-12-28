import {frontage,rect} from '../frontPlan.js';
const row=frontage('Dãy phố 30 Tháng 4',[2684,-6543.7],57,[2698,-6546],
  ['#e9ce94','#f4f0df','#c8dace','#e4b997'].map((color,i)=>
    [rect(i*4.0-8,i*4.0-4.0,-10,0),[8,11,10.5,8][i],color]),
  [rect(-9,9,-10,2)]);
const corner=frontage('Nhà góc',[2818,-6623],66,[2845,-6628],
  [[rect(-6,6,-7,0),12,'#e9f1ed']], [rect(-7,11,-11,2),rect(6,18,-1,1),rect(10,14,1,3)]);
const gate=frontage('Cổng xanh',[2578,-6446],-124,[2563,-6444],[],
  [rect(-9,7,-2,4)]);
export default {...row,by:'ankhang304',corner,gate,
  houses:row.houses.concat(corner.houses), clear:row.clear.concat(corner.clear,gate.clear)};
