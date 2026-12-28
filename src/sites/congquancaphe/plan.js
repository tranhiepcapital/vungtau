// Gate of a café beside Kim Ngân hotel, Lê Hồng Phong: x along the street towards the sea, z out to the road.
const AT = [958.9, -1429.2], turn = -Math.atan2(.6, .8), w = (x, z) => [AT[0] + .8 * x - .6 * z, AT[1] + .6 * x + .8 * z];
const box = (a, b, c, d) => [...w(a, c), ...w(b, c), ...w(b, d), ...w(a, d)];
export default {
  name: 'Quán cà phê cạnh Kim Ngân', at: AT, turn, r: 25, up: 7, look: 2.5, off: [-10, 5, 15], ride: [961.5, -1416.5], reach: 500, chunk: 120,
  houses: [], clear: [box(-16, .3, -4, 1)],
  garden: [[-1.8, -4.2, .62, null, 'su', 0], [-7.5, -5.5, .8, null, 'sao', 0], [-13, -5, .8, null, 'sao', 0]],
};
