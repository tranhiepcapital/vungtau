import { frontage, rect } from '../frontPlan.js';
const disc = (x, z, r, n = 12) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(i * 2 * Math.PI / n), z - r * Math.sin(i * 2 * Math.PI / n)]).reverse();
export default { ...frontage('Góc ngã ba Xóm Vườn', [-346.09, -902.58], 27.4, [-334.5, -896.6], [
  [disc(-2.6, -23.5, 6.6), 13, '#e6e8e4', '#cfd2d0'], [disc(19, -12, 5.6), 18, '#eceeec', '#d3d6d4'],
], [disc(-2.6, -23.5, 6.6), disc(19, -12, 6), [[17.6, -36.3], [10.4, -44.1], [-5.0, -29.8], [2.2, -22.1]], rect(22.7, 24.7, -35.1, -33.1)], 8), r: 55, reach: 150, chunk: 300 };
