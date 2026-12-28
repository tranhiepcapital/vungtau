import { frontage, rect } from '../frontPlan.js';
const lot = [[-11.4,-14],[13.6,-18.6],[8.7,-5.3],[6.2,0],[-4,0],[-8.4,-1.5],[-11.2,-4.4]];
export default { ...frontage('Trụ sở phường 3', [-370.5,-819.91], -59, [-353,-835], [
  [lot, 25.6, '#dfd4ae','#d9dbde'],
], [lot,rect(-8,6,-1,5),rect(-7,-2,5,18)], 10), reach: 400, chunk: 300 };
