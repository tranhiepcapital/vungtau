// 229 Lê Hồng Phong and its neighbours: x along the street towards the sea, z out to the road.
const AT = [826, -1530.6], turn = -Math.atan2(.6, .8), w = (x, z) => [AT[0] + .8 * x - .6 * z, AT[1] + .6 * x + .8 * z];
const box = (a, b, c, d) => [...w(a, c), ...w(b, c), ...w(b, d), ...w(a, d)];
export default {
  name: '229 Lê Hồng Phong', at: AT, turn, r: 45, up: 12, look: 3, off: [-14, 6, 20], ride: [830, -1514.5], reach: 700, chunk: 120,
  houses: [{ ring: box(.4, 12, -9, -.4), h: 5.6, wall: '#17191b', roof: '#8f9497' }, { ring: box(-13, -2, -14, -5), h: 6.4, wall: '#eef0ee', roof: '#c9713f', rise: 1.8 }, { ring: box(12.6, 16.4, -5, -.6), h: 3, wall: '#ddd6c4', roof: '#b8623a' }],
  clear: [box(-26, 36, -9, 0)],
  garden: [[-16, -5.5, .8, null, 'duaA', 0], [-7, -3, .7, null, 'duaA', 0], [-20, -4, .8, null, 'dau', 0], [22, -5, .75, null, 'dau', 0]],
};
