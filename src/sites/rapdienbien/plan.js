const turn = -2.733, at = [-576.2, -1355.6], c = Math.cos(turn), s = Math.sin(turn);
const world = (...l) => l.flatMap((v, i) => i & 1 ? [] : [at[0] + v * c + l[i + 1] * s, at[1] - v * s + l[i + 1] * c]);
export default {
  name: 'Rạp Điện Biên', at, turn, r: 45, up: 9, look: 6, off: [-14, 3, -36], ride: world(-14, 10),
  houses: [{ ring: world(-11.35, 0, 11.35, 0, 11.35, -16.3, -11.35, -16.3), h: 12.8, wall: '#5fb9b0', roof: '#8f8d86' }, { ring: world(-11.5, -16.3, 9, -16.3, 8.8, -42.4, -11.5, -42.4), h: 10, rise: 2, wall: '#d6d2c4', roof: '#9a8f84' }],
};
