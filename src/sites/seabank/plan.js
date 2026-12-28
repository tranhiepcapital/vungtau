// SeABank, 270 Lê Lợi, on the corner with Phạm Hồng Thái: the mapped house, with the rounded corner seen in four 360° photographs.
import { frontage } from '../frontPlan.js';
// Glass front from the far end on Lê Lợi round to Phạm Hồng Thái, in metres, +z to the south.
export const CURVE = [[-6.5, -24], [-6.5, -9], ...Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1 + (i + 1) / 18); return [3 + 9.5 * Math.cos(a), -9 - 9 * Math.sin(a)]; }), [6.5, -.7]];
export default { ...frontage('SeABank', [-740.4, -3237.6], 96.4, [-748, -3221], [[[...CURVE, [6.5, -24]], 14.5, '#5f9f92', '#d9dbd8']], [[...CURVE.map(([x, z]) => [x * 1.12, z + 1]), [7, -24.5]]], 7), paved: [], r: 24, reach: 700 };
