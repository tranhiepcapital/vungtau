import { frontage, rect } from '../frontPlan.js';
// Small and thin: no shadow at the light level, and only near by.
export default Object.assign(frontage('Cổng chào đỏ, 3 Tháng 2 gần Nguyễn Hữu Cảnh', [3333.6,-4266.8], 255, [3330,-4303], [], [rect(-5,5,-1.6,1.6)], 4), { reach: 160, lightReach: 60, shade: false, chunk: 400 });
