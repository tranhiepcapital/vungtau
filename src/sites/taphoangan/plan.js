// South side of Lê Hồng Phong, numbers 320A to 322 and the two shops after: x along the street towards the hill, z out to the road. Fronts from the map.
const AT = [264.8, -1913.5], w = (x, z) => [AT[0] - .8 * x + .6 * z, AT[1] - .6 * x - .8 * z];
const box = (a, b, c, d) => [...w(a, c), ...w(b, c), ...w(b, d), ...w(a, d)];
export default {
  name: 'Tạp hóa Ngân, Việt Thắng', at: AT, turn: Math.atan2(.6, -.8), r: 20, up: 12, look: 4.5, off: [7, 6, 19], ride: w(5, 13), reach: 500, chunk: 120,
  houses: [{ ring: box(5.2, 9.9, -12, 0), h: 12, wall: '#2f9a72', roof: '#a5a49d' }, { ring: box(.1, 5.1, -13, 0), h: 8.2, wall: '#d8b768', roof: '#a5a49d' }, { ring: box(-4.9, -.1, -13, 0), h: 7.2, wall: '#b9d6e4', roof: '#a5a49d' }, { ring: box(-9.9, -5, -13, 0), h: 4.2, wall: '#e8e7e2', roof: '#9da2a3' }],
  clear: [box(-9.9, 9.9, -11, 1)],
};
