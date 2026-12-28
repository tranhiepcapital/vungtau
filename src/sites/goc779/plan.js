import { frontage, rect, spots } from '../frontPlan.js';
// x = metres north along the west side of Trương Công Định, z = 0 on the wall of house 779; 28.8 m east stands the yellow massage chair shop, 30.4 m the pink house
const plan = frontage('Quán 779 Trương Công Định', [878.36, -3404.56], 24.6, [890, -3385], [
  [rect(0, 15, -10.5, 0), 9.4, '#e2c888', '#cfc4a6'], [rect(-36, -26.6, 28.9, 34), 12.2, '#e9e4d8', '#c9c6be'], [rect(-3.6, 9, 30.6, 45), 11.6, '#e6d6cc', '#dcdad4'],
], [rect(-1, 15.4, -11, 7), rect(-36.2, -26.4, 28.6, 34.6), rect(-4, 9.4, 30.2, 45.4)], 5);
export default { ...plan, clear: [...plan.clear, ...spots([892.8, -3375.3], [895.5, -3373.6], [898.5, -3371.6], [894.4, -3369.2], [893.9, -3367.9], [877.1, -3403.8], [879.6, -3402.1], [881.1, -3400.9], [884.8, -3398.8], [870.2, -3389.7], [874.0, -3387.9], [877.0, -3385.9], [880.2, -3383.4])], garden: [[-3.6, 8, 1.3, null, 'muong'], [5.5, 8.4, 1.1, null, 'muong']], reach: 180, chunk: 300 };
