import { frontage, rect, spots } from '../frontPlan.js';
const plan = frontage('Phòng khám đa khoa 27/4', [-439.48,-734.65], 126, [-449,-720], [
  [rect(-14.8,14.8,-10.1,0), 7.8, '#bce3df','#ededec'],
], [rect(-15,15,-10.1,1.55)], 3.6);
export default { ...plan, clear: [...plan.clear, ...spots([-456.9, -746.1], [-455.0, -744.1], [-453.8, -742.7], [-452.7, -750.0], [-455.4, -747.5], [-458.0, -745.5])], garden: [[-19.0, -8.3, 1.05, null, 'xacu'], [-8.3, -25.9, 1, null, 'xacu']], reach: 250, chunk: 300 };
