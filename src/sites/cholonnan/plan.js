// Fronts run left to right as seen from the street, world metres. shop: Điện máy Chợ Lớn; gate: the board at the gate of the sports hall across the road; wall: its white fence.
export const F = { shop: [[1387.2, -2698.7], [1373.9, -2709.3]], gate: [[1465.4, -2677.9], [1471.1, -2673]], wall: [[1472.1, -2672.1], [1485.5, -2660.7]] };
const on = ([p, q], l, r, b, f) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L; return [[l, b], [r, b], [r, f], [l, f]].flatMap(([s, z]) => [p[0] + ux * s - uz * z, p[1] + uz * s + ux * z]); };
export default {
  name: 'Điện máy Chợ Lớn', at: [1381, -2704], r: 30, up: 14, look: 6, off: [20, 7, -26], ride: [1389, -2708], chunk: 500, reach: 320,
  houses: [{ ring: on(F.shop, 0, 17, -14, 0), h: 10.6, wall: '#e8b52c', roof: '#b9bcbb' }, { ring: on(F.gate, 0, 7.5, -4, 0), h: 4.4, wall: '#e6e8e6', roof: '#c9cbc8' }],
  clear: [on(F.shop, 0, 17, -14, 1.4), on(F.gate, 0, 26, -16, 1)],
  garden: [[11, -3], [16, -4.5], [21, -3], [26, -4]].map(([s, z]) => { const [x, y] = on(F.gate, s, s, z, z); return [x - 1381, y + 2704, .75, null, 'bang']; }),
};
