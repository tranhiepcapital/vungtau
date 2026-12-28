import { frontage } from '../tranphu.js';
// I336–338. Giữ hẻm phía tây, chừa khoảng trống đầu nhánh đối diện.
export const shops = [
  [-17,-12,10,7.6,'#e9e6da'],[-12,-7,10,10.8,'#e1c591'],
  [-7,2,10,3.6,'#e1dfd5'],[2,11,11,11.4,'#efe0b9'],
];
const plan = frontage('Ngã ba Đại Dương',[-1347,-4307],2.31,[-1342,-4317],shops);
// 1202597607487405 và 564587449595634: ki-ốt xám vát đầu hồi sát hẻm,
// thay hộp xanh lấn tầm nhìn ở đầu dãy S309.0.
const corner = [-1331,-4321,-1327,-4323.5,-1324,-4318.5,-1326,-4317];
plan.houses.push({ring:corner,h:4.3,wall:'#b3afaa',roof:'#88837d'});
plan.clear.push(corner,[-1331,-4319,-1326,-4325,-1321,-4318,-1326,-4316]);
// 564587449595634. Nhà 5,2 m sát hẻm và khoảng cây ở mũi tàu.
plan.clear.push([-1348,-4335,-1343,-4337,-1340,-4327,-1344,-4326]);
const c=Math.cos(plan.turn), s=Math.sin(plan.turn);
plan.garden=[[-1364,-4320,.8,"bangdl"],[-1365,-4320,1.2,"bui"],[-1363,-4319,1.2,"bui"],[-1363,-4321,1.2,"bui"]].map(([x,z,k,m])=>
  [c*(x-plan.at[0])-s*(z-plan.at[1]),s*(x-plan.at[0])+c*(z-plan.at[1]),k,null,m]);
// Dấu nhà bản đồ cắt mép dãy mới nhưng tâm nằm ngoài mặt bằng.
plan.clear.push([-1336, -4295, -1334, -4295, -1334, -4293, -1336, -4293],[-1363, -4306, -1361, -4306, -1361, -4304, -1363, -4304]);
plan.chunk=2000;
export default plan;
