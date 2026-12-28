// The shop row on the inland side, read house by house from photographs of November 2024: data/raw/fronts_hand/quang-trung.json.
// too near the shops, so the fronts stand back by as much as the game's carriageway needs.
import { inland } from './route.js';

export function spot(s, off) {
  let i = 1, L = 0, l = 0;
  for (; i < inland.length; i++) { l = Math.hypot(inland[i][0] - inland[i - 1][0], inland[i][1] - inland[i - 1][1]); if (L + l >= s || i === inland.length - 1) break; L += l; }
  const [x, z] = inland[i - 1], dx = (inland[i][0] - x) / l, dz = (inland[i][1] - z) / l;
  return [x + dx * (s - L) - dz * off, z + dz * (s - L) + dx * off];
}
// A row has one straight building line, given by its two ends [s, off]. A lot runs from its north end n to its south end.
const row = (a, b) => s => { const [x, z] = spot(...a), [u, v] = spot(...b), k = (a[0] - s) / (a[0] - b[0]); return [x + (u - x) * k, z + (v - z) * k]; };
function lot(id, line, n, s, depth, h, wall, roof) {
  const [x, z] = line(n), [u, v] = line(s), w = Math.hypot(u - x, v - z), dx = depth * (v - z) / w, dz = -depth * (u - x) / w;
  return { id, w: Math.abs(n - s), ring: [x, z, u, v, u + dx, v + dz, x + dx, z + dz], h, wall, roof };
}
const south = row([103.3, 9], [38.7, 9]), vosa = row([34.3, 9], [11, 9]), pink = row([168, 13.8], [131.8, 13.8]), ned = row([168, 9.3], [131.8, 9.3]),
  ice = row([861.3, 11], [783.5, 11]), royal = row([861.3, 19.4], [783.5, 19.4]), corner = row([110.2, 14.6], [103.3, 9]);
export const houses = [
  lot('vosa', vosa, 34.3, 11, 17, 16.8, '#e9eef0', '#c9ced0'),
  lot('rock', south, 44, 38.7, 12, 3.3, '#d6d7d3', '#8d8f8d'),
  lot('circlek', south, 57.6, 44, 14, 3.8, '#77838b', '#9ca2a8'),
  lot('oc', south, 65.6, 57.6, 16, 5.5, '#3a3f3a', '#6d7472'),
  lot('cask', south, 73.9, 65.6, 14, 6.9, '#26272a', '#55585a'),
  lot('billionaire', south, 77.9, 73.9, 14, 5.5, '#d7d8d6', '#a5a5a0'),
  lot('candy', south, 82.5, 77.9, 14, 6, '#eceef0', '#c9cac8'),
  lot('tiger', south, 87.4, 82.5, 14, 7.8, '#cdd0cc', '#8d908c'),
  lot('paddy', south, 98.1, 87.4, 12, 3.9, '#cf2036', '#8f9698'),
  lot('osc', south, 103.3, 98.1, 14, 5.6, '#ecd3a0', '#b9b4a6'),
  { ...lot('corner', corner, 110.2, 103.3, 7, 8, '#a8573c', '#8a4a35'), w: 8.4 },
  lot('pink', pink, 168, 131.8, 14, 11.8, '#ecc9a0', '#d9a79c'),
  lot('ned', ned, 149, 131.8, 4.4, 3.7, '#2b2623', '#343331'),
  lot('royal', royal, 858, 826, 14, 12.8, '#e8eef0', '#c4cccd'),
  lot('kemdua', ice, 861.3, 834, 7.4, 3.7, '#2b2c2f', '#1f4f9a'),
  lot('pavilion', ice, 824.6, 817.4, 8, 3.7, '#3a2f2b', '#3a93bf'),
  lot('coffee', ice, 817.4, 792, 9, 3.6, '#25211f', '#4a4644'),
  lot('360', ice, 792, 783.5, 9, 4.3, '#e9ecec', '#4b86b4'),
];
const off = o => s => spot(s, o);
export const yardHouses = [
  lot('kiosk', off(10.4), 364, 350, 6, 3.9, '#d9cfae', '#6f9fc4'),
  lot('ship', off(26), 416, 387, 10, 8.4, '#ddc0b2', '#b9a79f'),
  lot('villa', row([434, 26.5], [421, 19.5]), 434, 421, 9, 7, '#9c2438', '#a02a3e'),
  lot('garden', off(9.4), 209, 186, 3.6, 4.2, '#3b3a38', '#2c2c2c'),
];
// Fences and walls: [kind, s and off of the north end, s and off of the south end]
export const yards = [
  ['pink', 345, 9.3, 326, 9.3], ['pink', 326, 9.3, 303, 9.3], ['pink', 285, 9.3, 266, 9.3], ['pink', 266, 9.3, 247, 9.3], ['arch', 303, 9.5, 285, 9.5],
  ['wall', 417, 9.3, 404, 9.3], ['wall', 397.5, 9.3, 385, 9.3], ['laName', 424, 13, 419.3, 9.3], ['la', 440, 24, 432, 19.5], ['la', 432, 19.5, 424, 13],
  // 1823699505038425 : rào xanh tới sát đường nhánh, chừa lối qua ở s970.
  ['green', 964, 11.3, 953, 11.3], ['green', 953, 11.3, 933, 11.3], ['green', 933, 11.3, 913, 11.3], ['green', 913, 11.3, 893, 11.3], ['green', 893, 11.3, 873.5, 11.3],
  ['hilton', 1112, 11.3, 1087, 11.3], ['hilton', 1087, 11.3, 1062, 11.3], ['hilton', 1062, 11.3, 1037, 11.3], ['hilton', 1037, 11.3, 1015.5, 11.3], ['hilton', 1015.5, 11.3, 994.5, 11.3], ['hilton', 994.5, 11.3, 974, 11.3],
];
// The wall of Vungtau Ship goes on round the corner of Lê Lợi, then a sheet-iron gate: metres from the middle of Lê Lợi and along it.
const leLoi = (n, t) => [-928.3 - .35 * n + .937 * t, -889.4 - .937 * n - .35 * t].map(v => Math.round(v * 100) / 100);
export const sideWalls = [['wall', leLoi(10.7, 8.1), leLoi(10.7, 30)], ['gate', leLoi(10.7, 30.6), leLoi(10.7, 34.6)]];
const sideClear = [[...leLoi(10, 8), ...leLoi(10, 35), ...leLoi(12, 35), ...leLoi(12, 8)], ...[[-918.4, -900.5], [-920.8, -904.7], [-922.2, -907.3]].map(([x, z]) => [x - .8, z - .8, x + .8, z - .8, x + .8, z + .8, x - .8, z + .8])];

// The pavement before the doors as well, so that no tree or second house stands among the tables.
function forecourt({ ring: [x, z, ex, ez, bx, bz] }) {
  const w = Math.hypot(ex - x, ez - z), dx = (ex - x) / w, dz = (ez - z) / w, A = x - 4 * dz - dx, B = z + 4 * dx - dz;
  return [A, B, ex - 4 * dz + dx, ez + 4 * dx + dz, bx + dx, bz + dz, bx - (w + 1) * dx, bz - (w + 1) * dz];
}
const strip = (line, n, s, back, front) => { const { ring } = lot('', line, n, s, back, 0), f = lot('', line, n, s, -front, 0).ring; return [f[6], f[7], f[4], f[5], ring[4], ring[5], ring[6], ring[7]]; };
export const frontClear = [...sideClear, ...houses.map(forecourt), ...yardHouses.map(forecourt), strip(pink, 168.5, 149, 1, 8), strip(royal, 834, 826, 1, 11), strip(ice, 783.5, 776.5, 14, 2), strip(south, 118, 103.3, 18, 2),
  strip(off(9.3), 346, 326, 4, 4), strip(off(9.3), 326, 303, 4, 4), strip(off(9.3), 303, 285, 9, 4), strip(off(9.3), 285, 246, 4, 4), strip(off(9.3), 418, 385, 27, 4), strip(row([440, 24], [419, 9.2]), 440, 419, 12, 2),
  strip(off(-24), 618, 586, 12, 12),                                                         // two houses the map puts on the open sea front; the photographs show none
  ...yards.filter(y => y[0] === 'green' || y[0] === 'hilton').map(([, n, a, s]) => strip(off(a), n, s, 4, 3))];
export const lines = { south, vosa, pink, ned, ice, royal, corner };
