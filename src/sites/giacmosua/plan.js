// South side of Lê Hồng Phong: x along the street towards the hill, z out to the road.
const AT = [529.9, -1711.6], turn = Math.atan2(.6, -.8), w = (x, z) => [AT[0] - .8 * x + .6 * z, AT[1] - .6 * x - .8 * z];
const box = (a, b, c, d) => [...w(a, c), ...w(b, c), ...w(b, d), ...w(a, d)];
export default {
  name: 'Giấc mơ sữa, Guardian', at: AT, turn, r: 32, up: 17, look: 6, off: [6, 6, 20], ride: [527, -1725.5], reach: 800, chunk: 120,
  houses: [{ ring: box(-5.3, 0, -6, 0), h: 15.5, wall: '#eceeea', roof: '#a9a69f' }, { ring: box(-14.6, -5.5, -10, .4), h: 8.6, wall: '#d9b98a', roof: '#b5643c' }],
  clear: [box(-14.6, 0, -8, 1)],
};
