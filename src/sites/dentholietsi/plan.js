const turn = 2.782, at = [977, -1115], c = Math.cos(turn), s = Math.sin(turn);
const world = (...l) => l.flatMap((v, i) => i & 1 ? [] : [at[0] + v * c + l[i + 1] * s, at[1] - v * s + l[i + 1] * c]), box = (x0, x1, z0, z1) => world(x0, z0, x1, z0, x1, z1, x0, z1);
export default {
  name: 'Đền thờ Liệt sĩ', at, turn, r: 95,
  // front steps and porch; the hall itself stays shut
  floors: [{ x: [-7, 7], path: [[14.8, .92], [18.02, .92]] }, { x: [-3.1, 3.1], path: [[18, .92], [18.3, .92], [20.7, -.25]] }],
  up: 9, look: 8, off: [34, 15, -66], ride: world(-14, 126),
  houses: [{ ring: box(-16.4, 16.4, -15, 15), h: 9.8, rise: 3.6, wall: '#e6cf8e', roof: '#d9773f' }, { ring: box(18.6, 26.6, 42, 50), h: 4, rise: 2.6, wall: '#e6cf8e', roof: '#d9773f' }, { ring: box(-25.2, -17.2, 42, 50), h: 4, rise: 2.6, wall: '#e6cf8e', roof: '#d9773f' }],
  clear: [box(-30, 30, -20, 64), box(-15, 15, 64, 90), box(-34, 40, 90, 116)],
  paved: [box(-29, 29, 16, 62), box(-3.6, 3.6, 62.1, 86), world(-7, 86.1, 7, 86.1, 14, 113, -14, 113)],
};
