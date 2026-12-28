// North side of Lê Hồng Phong between Ngã tư Giếng Nước and Ngã năm: x along the street towards the sea, z out to the road.
const AT = [114.9, -2069.2], w = (x, z) => [AT[0] + .8 * x - .6 * z, AT[1] + .6 * x + .8 * z];
const box = (a, b, c, d) => [...w(a, c), ...w(b, c), ...w(b, d), ...w(a, d)];
export default {
  name: 'Vua Nệm Lê Hồng Phong', at: AT, turn: -Math.atan2(.6, .8), r: 28, up: 14, look: 5, off: [-8, 7, 24], ride: w(-2, 13), reach: 600, chunk: 120,
  houses: [
    { ring: box(-22.8, -17.3, -9, .8), h: 7.6, wall: '#a8222a', roof: '#a9abad' },
    { ring: box(-17.2, -5.5, -9, 1.2), h: 8.4, wall: '#1c3070', roof: '#a9abad' }, { ring: box(-5.4, 4.6, -9, 1.2), h: 8.8, wall: '#e9ebeb', roof: '#a9abad' },
    { ring: box(-4.7, .4, -14, -2), h: 19, wall: '#b8714a', roof: '#a5583a' }, { ring: box(4.6, 9.1, -8, .8), h: 4.2, wall: '#8a8f92', roof: '#7d8184' }, { ring: box(9.1, 14.6, -10, 1.2), h: 8, wall: '#eceae4', roof: '#a9abad' },
  ],
  clear: [box(-22.8, 14.6, -8, 2.6)],
};
