// The two rows of shops along Ba Cu. Every block is a list of shops in metres along the street, counted from Ngã Năm towards the sea (s), as read off the photographs.
// plan.js asks for the outlines (block), build.js for the geometry (bacufront.js); both read the same list.
const AXIS = [[171.1, -1958.7, 26.7], [-203.7, -1720.2, 470.9], [-762.7, -1364.5, 1133.5], [-954.1, -1241.9, 1360.8], [-1017.5, -1202.5, 1435.5], [-1113.6, -1139.3, 1550.4]];
// side 1: the right-hand side when riding to the sea, -1: the left. off: metres from the middle of the street to the shop fronts.
export function place(side, mid, off) {
  const k = Math.max(1, AXIS.findIndex(p => p[2] > mid)), [a, b, s0] = AXIS[k - 1], [c, d, s1] = AXIS[k], l = Math.hypot(c - a, d - b), u = (c - a) / l, v = (d - b) / l, t = (mid - s0) * l / (s1 - s0);
  return { at: [a + u * t - v * off * side, b + v * t + u * off * side], turn: side > 0 ? Math.atan2(v, -u) : Math.atan2(-v, u), road: [a + u * t, b + v * t] };
}
const r2 = v => Math.round(v * 100) / 100;
// wipe: [s, metres to the right] of the middles of mapped houses that stand where the photos show something else.
export function block(name, { side, mid, off }, shops, { wipe = [], ...more } = {}) {
  const { at, turn, road } = place(side, mid, off), c = Math.cos(turn), n = Math.sin(turn);
  const ring = (l, r, b, f) => [[l, b], [r, b], [r, f], [l, f]].flatMap(([x, z]) => [r2(at[0] + c * x + n * z), r2(at[1] - n * x + c * z)]), span = ([a, b]) => side > 0 ? [mid - b, mid - a] : [a - mid, b - mid];
  const houses = shops.filter(q => q.h).map(q => { const [l, r] = span(q.s), z = q.z ?? 0; return { ring: ring(l, r, z - (q.d ?? 12), z), h: q.top ?? q.h, wall: q.wall, roof: q.roof ?? '#b9b4ac' }; });
  return { name, at: at.map(r2), turn, side, mid, ride: road.map(r2), houses, clear: [...houses.map(h => h.ring), ...wipe.map(([s, o]) => { const [x, z] = place(1, s, o).at; return [x - .8, z - .8, x + .8, z - .8, x + .8, z + .8, x - .8, z + .8].map(r2); })], paved: [], chunk: 300, reach: 230, r: 60, look: 5, up: 14, off: [n * 34, 8, c * 34], ...more };
}

// Dải vỉa hè cần để thoáng trước bảng hiệu.
export function sidewalk(start, end, inner, outer) {
  return [[start,inner],[end,inner],[end,outer],[start,outer]].flatMap(([s,o]) => place(1,s,o).at.map(r2));
}
