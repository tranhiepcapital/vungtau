import { block, sidewalk } from '../bacu.js';
import shops from './shops.js';
const plan = block('Dãy tiệm Guardian, adidas, đường Ba Cu', { side: 1, mid: 121, off: 11.3 }, shops, { by: 'bacu-trai1', wipe: [[68.3, 18.5]] });
plan.garden = [[-23, 3.9, .95, null, 'keoPho', 0, 1.03]]; // 8747767998604081, bằng lăng
plan.clear.push(sidewalk(133, 142, 5.5, 10), sidewalk(185, 199, 5.4, 10.9));
export default plan;
