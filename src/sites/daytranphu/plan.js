import { frontage } from '../tranphu.js';
export const shops=[[-7,-2,11,8,'#e7e5db'],[-2,4,12,11,'#d7dedf'],[4,8,10,8,'#eedfd4']];
const plan = frontage('Dãy hiên Trần Phú',[-1754,-4657],2.1,[-1743,-4655],shops);
// Dấu nhà bản đồ cắt mép dãy mới nhưng tâm nằm ngoài mặt bằng.
plan.clear.push([-1760, -4644, -1758, -4644, -1758, -4642, -1760, -4642]);
plan.chunk = 2000;
export default plan;
