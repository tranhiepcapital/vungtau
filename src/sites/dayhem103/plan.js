import { frontage, rect, spots } from '../frontPlan.js';
const row = rect(-7.1, 7.1, -3.75, 0);
const plan = frontage('Dãy cửa cuốn gần hẻm 103', [-470.6, -3258.5], 64,
  [-458, -3258], [[row, 4.2, '#bbb8aa']], [row, rect(-1, 8.4, 1.9, 3.49)], 3);
// Reserve the kerb opposite the ochre board so meter poles move aside.
// The mapped L-shaped block extends behind the shutters.
export default { ...plan, clear: [...plan.clear, ...spots([-475.95, -3270.5])], by: 'jtphamhongthai' };
