// Café Oasis Sea on the sea side of Trần Phú. The photographs lie about 10 m to the sea of the mapped road, so the front is set 9.3 m from the middle of that road, keeping the places along it.
const { cos, sin, round, atan2 } = Math; export const turn = atan2(.872, -.489), C = [-2355.6, -2021.2];
export const spot = (x, z) => [C[0] + cos(turn) * x + sin(turn) * z, C[1] - sin(turn) * x + cos(turn) * z].map(v => round(v * 10) / 10);
const rect = (l, r, a, b) => [...spot(l, a), ...spot(l, b), ...spot(r, b), ...spot(r, a)];
export default {
  name: 'Oasis Sea', at: C, r: 30, up: 6, look: 3, off: [15, 3, -5], ride: spot(-6, 9.3), turn, chunk: 1000, houses: [],
  // The two houses the map has here: photographs show the open café.
  clear: [rect(-16, 2, -14, .6), rect(2, 20, -14, .6), [-2364, -2006, -2360, -2006, -2360, -2002, -2364, -2002], [-2382, -2021, -2374, -2021, -2374, -2010, -2382, -2010], [-2378, -2016, -2366, -2016, -2366, -2010, -2378, -2010]],
};
