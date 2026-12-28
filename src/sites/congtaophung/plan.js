// Gate of the park of the statue of Christ on Hạ Long and its garden wall, 11.3 m from the middle of the road. The photographs lie about 5 m north of the mapped road; all is set back to the kerb.
const line = [[130.6, 1497], [147.7, 1503], [165.4, 1506.2], [201.5, 1506], [242.7, 1500.7], [270.4, 1493.4]], { hypot, round } = Math;
export function wallAt(x, off = 11.3) {
  const i = line.findIndex(p => p[0] >= x), [a, b] = line[i - 1], [c, d] = line[i], l = hypot(c - a, d - b), t = (x - a) / (c - a); return [x + (d - b) / l * off, b + (d - b) * t - (c - a) / l * off];
}
export const gate = { x: 201.6, half: 4.6 }, walls = [[142, 194.6], [209.6, 236]];
const at = wallAt(gate.x), strip = (a, b, f, g) => [...wallAt(a, f), ...wallAt(b, f), ...wallAt(b, g), ...wallAt(a, g)].map(v => round(v * 10) / 10), cuts = ([a, b]) => { const n = Math.ceil((b - a) / 18); return Array.from({ length: n }, (_, i) => strip(a + (b - a) * i / n, a + (b - a) * (i + 1) / n, 10, 12.4)); };
export default {
  name: 'Cổng Tượng Chúa Kitô', at, r: 62, up: 7, look: 2.5, off: [14, 3.5, 16], ride: wallAt(212, 3), chunk: 300, houses: [],
  // Two small houses of the map stand where the photographs show the wall and trees.
  clear: [...walls.flatMap(cuts), strip(194, 210, 8.8, 14), ...[[230, 1486.5], [235.5, 1481]].map(([x, z]) => [x - 1, z - 1, x + 1, z - 1, x + 1, z + 1, x - 1, z + 1])],
};
