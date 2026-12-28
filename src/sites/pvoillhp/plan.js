// North side of Lê Hồng Phong: x along the street towards the sea, z out to the road, origin at the middle of the canopy front.
const AT = [-615, -2629.7], w = (x, z) => [AT[0] + .8 * x - .6 * z, AT[1] + .6 * x + .8 * z];
const box = (a, b, c, d) => [...w(a, c), ...w(b, c), ...w(b, d), ...w(a, d)], c = w(0, -6.2), turn = -Math.atan2(.6, .8);
export default {
  name: 'PV OIL Lê Hồng Phong', at: AT, turn, r: 24, up: 8, look: 4, off: [-14, 8, 24], ride: w(4, 17), reach: 500, chunk: 90,
  houses: [{ ring: box(-6, 6.4, -13.4, -8.6), h: 4.9, wall: '#58b4dc', roof: '#d6d8d7' }],
  clear: [box(-8.5, 8.5, -14, 4.5), box(-9, 1, 4, 9)],
  far: [{ x: c[0], z: c[1], turn: -turn, w: 12.8, d: 13, y: 5, h: 1.1, wall: '#2fa0cc', roof: '#d6d8d7' }],
};
