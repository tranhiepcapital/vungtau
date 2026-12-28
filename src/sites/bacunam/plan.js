import { block, sidewalk } from '../bacu.js';
import shops from './shops.js';
const plan = block('Dãy tiệm KOI Thé, Vietnam Airlines, Mây Nhấp Nhấp, đường Ba Cu', { side: -1, mid: 1291, off: 7.8 }, shops, { chunk: 400 });
plan.clear.push(sidewalk(1299, 1310, -7.6, -5.75));
export default plan;
