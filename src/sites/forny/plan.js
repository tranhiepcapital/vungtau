// Three shop fronts in one line, 43 to 45 Lê Hồng Phong: x along the street towards the sea, z out to the road.
const AT = [-37, -2183], turn = -Math.atan2(.6, .8), w = (x, z) => [AT[0] + .8 * x - .6 * z, AT[1] + .6 * x + .8 * z];
const box = (a, b, c, d) => [...w(a, c), ...w(b, c), ...w(b, d), ...w(a, d)];
export default {
  name: 'Forny và Ngọc Huệ', at: AT, turn, r: 32, up: 16, look: 5, off: [-16, 6, 18], ride: [-45, -2176.5], reach: 700, chunk: 120,
  houses: [{ ring: box(-26.5, -22, -16, .6), h: 15.9, wall: '#e8d9bd', roof: '#a9a69f' }, { ring: box(-22, -17, -14, .6), h: 13, wall: '#6f7072', roof: '#a9a69f' }, { ring: box(-17, -12.3, -14, .6), h: 10.4, wall: '#8e1f33', roof: '#a9a69f' }, { ring: box(-12.3, -7.9, -12, .6), h: 7.2, wall: '#e8e6e0', roof: '#a9a69f' }],
  clear: [box(-26.5, -7.9, -14, .6)],
};
