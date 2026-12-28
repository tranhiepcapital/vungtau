// Cảng cá Bến Đá (OSM way 901408246), the long shed 790534906, the office 901408245 and the boats off the shore.
import { strips } from '../strips.js';
const SHED = [-1681.5, -4948.8, -1691.2, -4945.4, -1670.6, -4888.2, -1660.9, -4891.7], OFFICE = [-1648.6, -4893.2, -1642.7, -4880.8, -1654.9, -4875.1, -1660.8, -4887.5], QUAY = [-1641.7, -4879.5, -1673.1, -4859.1, -1703.6, -4948, -1672.3, -4960.2, -1670.5, -4955.9, -1677.8, -4950.2, -1655.2, -4889.9, -1648.6, -4893.2];
// seen from afar: every second boat a box standing on the sea bed (depth a + b * u along the row)
const row = (x, z, dir, n, t, a, b) => Array.from({ length: n / 2 }, (_, i) => { const u = (i * 2 + 1 - n / 2) * 5.75; return { x: x + Math.sin(dir) * u, z: z + Math.cos(dir) * u, turn: t, w: 9, d: 17, y: 0, h: a + b * u + 2.4, wall: i % 2 ? '#2f86c0' : '#d8dcd6', roof: '#7f9296' }; });
// `at` lies on the sea bed at -4.94 m; the deck of the quay is 2.45 m above the sea.
const floors = strips(0, Array.from({ length: QUAY.length / 2 }, (_, i) => [QUAY[i * 2] + 1600, QUAY[i * 2 + 1] + 4950]), 7.4);
export default { floors, chunk: 512, name: 'Cảng cá Bến Đá', at: [-1600, -4950], r: 175, up: 26, look: 0, off: [165, 62, 95], ride: [-1752, -4815], houses: [{ ring: SHED, h: 5, wall: '#7f8f88', roof: '#8fada2', open: true }, { ring: OFFICE, h: 4, wall: '#e2dcc6', roof: '#b8b4a8' }], clear: [QUAY], paved: [QUAY], far: [...row(-1545, -4978, 1.35, 12, -.12, 8.9, .06), ...row(-1530, -5030, 1.2, 8, -.2, 11.1, .05), ...row(-1478, -5090, 2.3, 16, .75, 13.9, 0)] };
