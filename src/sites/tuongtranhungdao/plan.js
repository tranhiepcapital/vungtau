// Tượng đài và công viên Trần Hưng Đạo: park way 215166891, plinth way 235156180. Local frame: z along the walk towards the point of the park (south-east), lettering side.
const turn = 38.3 * Math.PI / 180, at = [-620.6, -595.2], c = Math.cos(turn), s = Math.sin(turn);
const world = (...l) => l.flatMap((v, i) => i & 1 ? [] : [at[0] + v * c + l[i + 1] * s, at[1] - v * s + l[i + 1] * c]);
export default {
  name: 'Tượng Trần Hưng Đạo', at, turn, r: 60, up: 17, look: 6, off: [30, 12, 30], ride: world(-19, 24),
  houses: [{ ring: world(-2.3, -2.3, 2.3, -2.3, 2.3, 2.3, -2.3, 2.3), h: 3.7, wall: '#3d4a55', roof: '#3d4a55' }],
  clear: [world(31.7, -20.2, 1.3, 67.3, -3.6, 66.6, -24.1, -28.5, -21.5, -33.8, 25.1, -25.9)],
  paved: [world(-1.8, 11.8, -1.8, 44.5, 4.2, 44.5, 4.2, 11.8), world(-10.4, -11.2, -10.4, 11.8, 11, 11.8, 11, -11.2)],
  far: [{ x: at[0], z: at[1], w: 1.6, d: 1.6, y: 4, h: 7.5, wall: '#3d4a55', turn: -turn }],
};
