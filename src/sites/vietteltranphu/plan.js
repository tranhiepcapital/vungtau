import { frontage } from '../tranphu.js';
export const shops=[[-5,0,7,11.8,'#aec7e0'],[0,5.5,7,11.8,'#aec7e0'],[5.5,10,7,10.5,'#d59aa1',-1]];
const plan = frontage('Viettel Trần Phú',[-1780,-4794],-1.62,[-1790,-4797],shops);
// Dấu nhà bản đồ cắt mép dãy mới nhưng tâm nằm ngoài mặt bằng.
plan.clear.push([-1769, -4800, -1767, -4800, -1767, -4798, -1769, -4798]);
plan.by = 'daytranphu';
export default plan;
