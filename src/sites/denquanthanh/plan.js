// Gate of the temple Đền thờ Đức Quan Thánh, 213 Phạm Hồng Thái, on the corner of Hẻm 213: placed from the bearings of four photographs, good to about a metre.
import { frontage, rect } from '../frontPlan.js';
const plan = frontage('Đền thờ Đức Quan Thánh', [-47.2, -3469.2], 63.3, [-42.6, -3460], [[rect(-3.2, 3.2, -1, 1), 5.4, '#b8682c', '#d8663a'], [rect(-9.06, -6.28, -5.25, .55), 3.85, '#89998e']], [rect(-9.6, 5.8, -5.6, 2.8)], 3);
export default { ...plan, houses: [{ ...plan.houses[0], open: true }, plan.houses[1]], paved: [rect(-9.6, 5.4, -5.6, 1.6).flatMap(([x, z]) => { const c = Math.cos(plan.turn), s = Math.sin(plan.turn); return [plan.at[0] + c * x + s * z, plan.at[1] - s * x + c * z]; })], r: 14, reach: 300 };
