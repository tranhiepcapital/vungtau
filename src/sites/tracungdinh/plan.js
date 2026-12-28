// Fronts run left to right as seen from the street, world metres. tea: Vũng Tàu Coffee & Tea to Sơn Hoàng Sinh; thai: Garage Thái across the road.
export const F = { tea: [[1346.1, -2726.8], [1304.1, -2766]], thai: [[1323.8, -2789.7], [1340.5, -2775.4]] };
// a rectangle on front [p, q]: from l to r along it, from b to f in front of it
const on = ([p, q], l, r, b, f) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L; return [[l, b], [r, b], [r, f], [l, f]].flatMap(([s, z]) => [p[0] + ux * s - uz * z, p[1] + uz * s + ux * z]); };
const m = (h, wall, roof, ring) => ({ h, wall, roof, ring }), { tea, thai } = F;
export default {
  name: 'Trà Cung Đình', at: [1325, -2752], r: 34, up: 12, look: 4, off: [22, 8, -24], ride: [1331, -2757], chunk: 400, reach: 320,
  houses: [m(8, '#3a2a22', '#8a4a34', on(tea, 20.7, 29.1, -9, 0)), m(3.6, '#e8e4da', '#8a4a34', on(tea, 29.1, 33.9, -8, 0)), m(4, '#c06a54', '#a9a39a', on(tea, 33.9, 38.7, -8, 0)), m(5.6, '#b88f3e', '#a9a39a', on(tea, 38.7, 43.1, -8, 0)),
    m(5.4, '#22a08a', '#a9a39a', on(tea, 43.1, 48.1, -8, 0)), m(4.6, '#d9a45a', '#a9a39a', on(tea, 48.1, 52.7, -8, 0)), m(7.2, '#b5a894', '#a9a39a', on(tea, 52.7, 57.4, -7, 0)), m(3.6, '#2c2a28', '#4a4a48', on(tea, .5, 6.2, -9, -3)), m(5.9, '#6fb593', '#a9aeac', on(thai, 0, 22, -10, 0))],
  clear: [on(tea, -7.5, 57.4, -9, 1.4), on(thai, 0, 22, -10, 1.4)],
  garden: [[...on(tea, 15, 15, -3, -3).slice(0, 2), 1], [...on(tea, 8.2, 8.2, -1.2, -1.2).slice(0, 2), .9], [...on(tea, -3, -3, -3, -3).slice(0, 2), .9]].map(([x, z, s]) => [x - 1325, z + 2752, s * .7, null, 'bang']),
};
