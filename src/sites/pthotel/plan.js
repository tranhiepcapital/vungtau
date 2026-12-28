// The mapped outline is tower and base together; the tower is its western strip, found by crossing the views of photos 536300385914207 and 533831496221846.
const TOWER = [-968.5, -465.9, -960.9, -461.9, -950.9, -440.7, -948.9, -437.3, -965.6, -430.3, -978.7, -453.9, -976.7, -460.3], BASE = [-960.9, -461.9, -944.9, -468.7, -934.7, -447.5, -950.9, -440.7];
export const RINGS = { TOWER, BASE };
export default {
  name: 'P&T Hotel', at: [-957, -451], turn: 0, r: 40, up: 44, look: 18, off: [-20, 14, -80], ride: [-978, -497], reach: 1000, chunk: 600,
  houses: [{ ring: TOWER, h: 37.5, wall: '#b9b6b2', roof: '#c9c6c0' }, { ring: BASE, h: 11, wall: '#d9dad8', roof: '#b9b6ae' }],
  clear: [TOWER, BASE, [-968.5, -465.9, -960.9, -461.9, -944.9, -468.7, -934.7, -447.5, -950.9, -440.7, -948.9, -437.3, -965.6, -430.3, -978.7, -453.9, -976.7, -460.3]],
};
