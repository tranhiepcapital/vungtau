// Parking bays let into the pavement along the wall of Khu 5 tầng on Lê Hồng Phong. Along the wall u (metres from its corner at Nguyễn Văn Trỗi), out of the wall towards the road v.
const C = [-396.2, -2458.8], U = [.7988, .6016], N = [-.6016, .7988];
export const at = (u, v) => [C[0] + U[0] * u + N[0] * v, C[1] + U[1] * u + N[1] * v];
export const BAYS = [[28, 106], [112, 145], [152, 210], [226, 327]], IN = 4.2, OUT = 9.9, STALL = 2.75;
const AT = at(180, 7), rnd = i => { const s = Math.sin(i * 127.1) * 43758.5453; return s - Math.floor(s); };
const ring = ([a, b]) => [...at(a, IN), ...at(b, IN), ...at(b, OUT), ...at(a, OUT)];
const cars = BAYS.flatMap(([a, b], k) => Array.from({ length: Math.floor((b - a) / STALL) }, (_, i) => [a + (i + .5) * STALL, k * 50 + i])).filter(([, i]) => i % 4 === 1 && rnd(i + 3) < .85)
  .map(([u, i]) => { const h = rnd(i + 9), q = rnd(i + 21) < .7 ? 1 : -1; return [...at(u, 6.75), N[0] * q, N[1] * q, h < .4 ? 'suv' : h < .7 ? 'sedan' : h < .9 ? 'mpv' : 'hatch', i * 13.7 + 5]; });
// tall trees behind the wall and on the noses between the bays; kinds as they look in the photos, places read off the same frames
const tall = [[6, -3], [15, -4], [24, -3], [33, -2.6], [41, -3.4], [49, -2.6], [58, -3.2], [67, -2.6], [76, -3.2], [88, -2.8], [101, -3], [139, -3], [186, -2.6], [204, -3.4], [262, -2.6], [303, -3]];
export default {
  name: 'Bãi đỗ xe khu 5 tầng', at: AT, turn: 0, r: 175, up: 9, look: 2, off: [-30, 12, 34], ride: at(150, 14.5), reach: 420, chunk: 90,
  houses: [], clear: BAYS.map(ring), cars,
  garden: [...tall.map(([u, v], i) => { const [x, z] = at(u, v); return [x - AT[0], z - AT[1], .95 + .2 * rnd(i + 40), null, i % 3 ? 'philao' : 'dau', 0]; }), ...[[109, 6.4], [148.5, 6.6], [331, 6.5]].map(([u, v]) => { const [x, z] = at(u, v); return [x - AT[0], z - AT[1], .95, null, 'bang', 0]; })],
};
