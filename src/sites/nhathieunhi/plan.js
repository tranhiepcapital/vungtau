const at = [-872, -826];
// Fronts run left to right as seen from the street, world metres.
export const F = { hall: [[-870, -816], [-862, -796]], mid: [[-864, -838], [-858, -820]], north: [[-880, -858], [-872, -835]], shed: [[-898.6, -859.5], [-893, -841.5]], big: [[-870.9, -776.6], [-861.1, -776.3]], tkw: [[-889.9, -807.6], [-888.8, -804]] };
const back = ([p, q], d, f = 0) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), x = (q[1] - p[1]) / L, z = -(q[0] - p[0]) / L; return [p[0] - f * x, p[1] - f * z, q[0] - f * x, q[1] - f * z, q[0] + d * x, q[1] + d * z, p[0] + d * x, p[1] + d * z]; };
const m = (f, d, h, wall, roof, open) => ({ ring: back(F[f], d), h, wall, roof, open });
const g = (x, z, s, kind, tone = .55) => [x - at[0], z - at[1], s, null, kind, 0, tone];
export default {
  name: 'Nhà Thiếu Nhi tỉnh', at, r: 48, up: 18, look: 6, off: [-46, 14, 26], ride: [-893, -797], chunk: 300, reach: 420,
  houses: [m('hall', 40, 14, '#ddd3b8', '#8fa3b0'), m('mid', 26, 12.6, '#d9cfa8', '#a8a294'), m('north', 24, 10.5, '#d8cda6', '#7c8084'), m('shed', 5, 3.4, '#5f86ad', '#4a7fb5', true)],
  clear: [back(F.hall, 40, 14), back(F.north, 24, 9), back(F.big, 3, 1.5), back(F.shed, 5, .5)],
  garden: [g(-863.5, -783, .95, 'philao'), g(-857, -784.5, .9, 'philao'), g(-881, -786, .5, 'bang'), g(-884.6, -794, .82, 'dau'), g(-886.6, -801.5, .88, 'dau'), g(-896, -838.5, .85, 'dau'), g(-899.5, -851, .9, 'dau')],
};
