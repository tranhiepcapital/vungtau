// Đình thần Thắng Tam, 77A Hoàng Hoa Thám, with Lăng Ông Nam Hải and Miếu Bà Ngũ Hành. OSM: ways 221463920 (precinct), 688516825, 688516826, 688516824, 221463915 (the four houses in a row), 220970316 (Lăng Ông), 259380043 (Miếu Bà), 259380044 (gate).
// Local x runs along the front of Ngôi Tiền Hiền, local z out of its door (south-west).
const T = -.705, c = Math.cos(T), s = Math.sin(T), O = [-9.2, -337.2], quad = (...p) => [0, 2, 4, 6].flatMap(i => [O[0] + p[i] * c + p[i + 1] * s, O[1] - p[i] * s + p[i + 1] * c]), box = (x0, z0, x1, z1) => quad(x0, z0, x1, z0, x1, z1, x0, z1), Y = '#e2ad62', R = '#d2673a', K = '#4b4744';
export default {
  name: 'Đình thần Thắng Tam', at: O, r: 48, up: 12, look: 2, off: [2, 22, 48], ride: [-4, -314], chunk: 400,
  houses: [
    { ring: box(-6.65, -16.7, 6.65, 0), h: 3.8, wall: Y, roof: R, rise: 3 }, { ring: box(-6.65, -34.8, 6.65, -16.7), h: 4.9, wall: Y, roof: K }, { ring: box(-6.7, -51, 6.7, -34.8), h: 4.2, wall: Y, roof: R, rise: 3 }, { ring: box(-9.6, -75, 10.4, -51.2), h: 5, wall: Y, roof: K, rise: 2.6 },
    { ring: box(17.3, -42, 29, -23), h: 3.7, wall: '#e9e2cf', roof: R, rise: 2.2 }, { ring: box(16.4, -55.2, 28.2, -42), h: 3.8, wall: '#e9e2cf', roof: '#b5503f', rise: 1.2 }, { ring: box(15.2, -75.5, 27.6, -56.6), h: 5, wall: Y, roof: '#6b4438' },
    { ring: box(-30.5, -55, -13.2, -44.2), h: 3.5, wall: Y, roof: R, rise: 2 }, { ring: box(-26, -76, -13.2, -55), h: 4.4, wall: Y, roof: K, rise: 1.4 },
  ],
  clear: [box(-19, -44, 32, 3), box(-30.5, -46, -6, -33), [-31, -327.6, -10, -324, -2, -331, -20, -352], [-31, -329.6, -31, -326.4, -10, -320, -4, -318.6, 4, -318.4, 28, -319, 28, -326, 2, -324.4, -10, -326.8]], paved: [quad(-11, 21.2, 13.2, 7, -6, -46, -27, -43), quad(13.2, 7, 35.4, -9.6, 31, -48, -6, -46), quad(4, 17, 18, 8.5, 19.2, 3.6, 7.6, 10.4)],
};
