// Café on the corner of Hạ Long and Phan Chu Trinh. Both fronts are measured from the middle of their road (12.2 m and 11.2 m), where the photographs put them; the map has the house about 4 m too far back.
const { round } = Math, C = [527.9, 861.8];
// a: along Hạ Long, x grows to the north and ends at the corner; b: along Phan Chu Trinh, x grows to the west; z towards the street
export const A = Math.atan2(.941, .338), B = Math.atan2(.286, -.958);
const spot = t => (x, z = 0) => [C[0] + Math.cos(t) * x + Math.sin(t) * z, C[1] - Math.sin(t) * x + Math.cos(t) * z].map(v => round(v * 100) / 100);
export const a = spot(A), b = spot(B), K = -2.9, E = 1.9, S = -15;
export default {
  name: 'Góc Hạ Long, Phan Chu Trinh', at: C, r: 34, up: 7, look: 3, off: [13, 3, -9], ride: [539, 853], chunk: 200,
  houses: [{ ring: [...b(5), ...b(5, -9), ...b(13.4, -9), ...b(13.4)], h: 3.3, wall: '#f1f1ee', roof: '#c9c4bb', open: true }],
  clear: [[509, 861, 517, 861, 517, 872, 509, 872], [506.5, 853.5, 514, 853.5, 514, 860, 506.5, 860], [...a(-27, 2.6), ...a(3, 2.6), ...a(3, -3.4), ...a(-27, -3.4)], [...b(0, 2.2), ...b(21.6, 2.2), ...b(21.6, -4), ...b(0, -4)], [521.5, 855.6, 532, 857.8, 532, 860.2, 521.5, 862]],
};
