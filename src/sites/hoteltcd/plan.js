import { frontage, rect, spots } from '../frontPlan.js';
// The last small ring only drops one stray outline of the map that covers the whole block and stands before the hotel. x = metres south along the east side of Trương Công Định near Phan Bội Châu; the tiled house stands on the opposite corner
const plan = frontage('Khách sạn trắng góc Phan Bội Châu', [-732.02, -561.62], 239.3, [-727, -582], [
  [rect(-9.5, 5, -15, 0), 17.4, '#eeece4', '#dcdad2'], [rect(5, 10.3, -12, 0), 21, '#eeece4', '#dcdad2'], [rect(-28.6, -14, 24.6, 37.5), 7.8, '#e9e7e0', '#8d6650'],
], [rect(-10.4, 10.4, -15.4, 3.8), rect(-29, -13.6, 24.2, 37.9), rect(19.4, 20.4, -14.5, -13.6)], 7);
export default { ...plan, clear: [...plan.clear, ...spots([-711.6, -599.2], [-714.2, -600.0], [-719.2, -601.5], [-720.0, -596.6], [-716.8, -598.2], [-712.1, -600.7])], garden: [[-6, 2.6, .62, null, 'codau'], [-2.2, 2.8, .66, null, 'codau'], [1.8, 2.7, .6, null, 'codau'], [6.4, 2.6, .64, null, 'codau']], reach: 200, chunk: 300 };
