// Corner of Lê Lợi: x along Lê Hồng Phong towards the sea, z out to the road (the north side; the building site stands across the road at z 33).
const AT = [-765, -2733], w = (x, z) => [AT[0] + .8 * x - .6 * z, AT[1] + .6 * x + .8 * z];
const box = (a, b, c, d) => [...w(a, c), ...w(b, c), ...w(b, d), ...w(a, d)];
export const WALL = [-789, -2762, -789, -2785];
const tree = (x, z, s) => { const u = x - AT[0], v = z - AT[1]; return [.8 * u + .6 * v, -.6 * u + .8 * v, s, null, 'sao', 0]; };
export default {
  name: 'Góc Lê Lợi, Lê Hồng Phong', at: AT, turn: -Math.atan2(.6, .8), r: 48, up: 18, look: 5, off: [-24, 12, 30], ride: w(-12, 15), reach: 700, chunk: 160,
  houses: [{ ring: box(-21, 14, -9, -2), h: 3.9, wall: '#4a4c45', roof: '#7f9a8c' }, { ring: box(6, 23.6, 34, 48), h: 16, wall: '#3f9f88', roof: '#8d8f8a' }],
  // the first ring: palms of the median stand further from the corner than the row would put them
  clear: [box(-25, -7, 2.5, 8), [-809.5, -2743.5, -807, -2746.5, -789.5, -2732.6, -792, -2729.6], [-799, -2787, -783, -2787, -783, -2741, -790, -2746, -799, -2750], [-745.5, -2765.7, -760, -2768, -783.3, -2759.7, -779.7, -2741.1, -762, -2729.1, -746.9, -2730]],
  garden: [tree(-796.5, -2771, .62), tree(-796, -2759, .6), tree(-791.5, -2750, .5), tree(-784.5, -2742.8, .46), ...[[-19.5, 4.6, .5], [-15, 5, .54], [-10.6, 4.8, .5]].map(([x, z, s]) => [x, z, s, null, 'sao', 0])],       // 1243793173526926, 882535413946232
};
