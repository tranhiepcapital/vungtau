const turn = -116.2 * Math.PI / 180, at = [324, -1252], c = Math.cos(turn), s = Math.sin(turn);
const world = (...l) => l.flatMap((v, i) => i & 1 ? [] : [at[0] + v * c + l[i + 1] * s, at[1] - v * s + l[i + 1] * c]), box = (x0, x1, z0, z1) => world(x0, z0, x1, z0, x1, z1, x0, z1);
export default {
  name: 'Chợ Vũng Tàu', at, turn, r: 78, up: 17, look: 5, off: [-112, 32, -52], ride: world(-5, 76),
  houses: [
    { ring: box(-10, 10, -20, 37), h: 8.6, rise: 2.8, wall: '#eccb85', roof: '#8d8c86' },
    { ring: box(-52, -10.1, -64, 36), h: 4.6, rise: 1.6, wall: '#b9b6aa', roof: '#8f9da2' }, { ring: box(10.1, 46, -64, 36), h: 4.6, rise: 1.6, wall: '#b9b6aa', roof: '#9a9f98' }, { ring: box(-10, 10, -64, -20.1), h: 5, rise: 1.4, wall: '#b9b6aa', roof: '#7fa3ac' },
    { ring: box(-54, -9.6, 36.1, 65), h: 4.4, rise: .6, wall: '#d8c9a4', roof: '#8c9698' }, { ring: box(9.6, 46, 36.1, 65), h: 4.4, rise: .6, wall: '#d8c9a4', roof: '#9b9488' },
  ],
  clear: [box(-54, 46, -70, 70)],
};
