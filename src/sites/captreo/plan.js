// Cáp treo Hồ Mây: lower station "Nhà ga 1" on Trần Phú, the ropeway of 500 m and the upper station. u runs along the front to the north-west, v up the line to the hill.
import { strips } from '../strips.js';
const ring = l => l.flatMap(([u, v]) => [-1814 - u * .862 + v * .507, -1568 - u * .507 - v * .862].map(n => Math.round(n * 10) / 10)), wall = '#dfe3e3', roof = '#b9c4be';
// Forecourt of the station, u along the front, v to the street, .95 m above it; steps at both ends (heights from the ground at `at`).
const COURT = [[-34, -5.5], [-34, 11.5], [-12, 15.4], [16, 15.4], [31, 11], [34, 4], [34, -12], [-34, -12]], floors = [...strips(0, COURT, .95, { wide: 1 }),
  ...strips(0, [[-35.9, -5.5], [-34, -5.5], [-34, 11.5], [-35.9, 11.5]], u => .95 * (u + 35.9) / 1.9, { wide: .3, long: 20 }), ...strips(0, [[31, 11], [34, 4], [35.75, 4.75], [32.75, 11.75]], (u, v) => .95 * Math.min(1, 1 - ((u - 31) * .919 + (v - 11) * .394) / 1.9), { wide: .3, long: .5 })];
export default {
  floors,
  turn: Math.atan2(.507,-.862), garden: [[ -14,13.4],[-20,12],[12,14],[22,12],[-28,10.6]].map(([x,z],i) => [x,z,.64+.06*(i%3),.95,'su']),
  name: 'Cáp treo Hồ Mây', at: [-1814, -1568], r: 60, up: 34, look: 12, off: [-8, 16, -74], ride: [-1746, -1585], reach: 700,
  houses: [
    { ring: ring([[-22.7, -22.8], [-22.7, -6], [-13, -5], [-8.6, -.5], [-4.3, -4], [24, -3], [32, -11], [32, -22.8]]), h: 21, wall, roof },
    { ring: ring([[-37, -24], [-45.7, -26], [-57.6, -21], [-64, -2.6], [-55, 9.7], [-42.7, 10.4], [-36.5, 0]]), h: 14, wall: '#e8d2cb', roof },
    { ring: ring([[-36.5, -20], [-36.5, -5], [-22.7, -5], [-22.7, -20]]), h: 5, wall, roof },
    { ring: ring([[35, -9], [35, 2], [50, 2], [50, -9]]), h: 4.6, wall: '#cfd8d0', roof: '#5f9d78' },
    { ring: ring([[-13, 491.4], [13.7, 492], [11.5, 515], [-5.8, 532], [-29.9, 508.6], [-28.8, 499.7], [-13.2, 499.8]]), h: 8, wall: '#dcdcd4', roof: '#6f9a86' },
  ],
  clear: [ring([[-66, -28], [-66, 41.6], [54, 41.6], [54, -28]]), ring([[-5, 206], [-5, 221], [8, 221], [8, 206]]), ring([[-6, 466], [-6, 481], [9, 481], [9, 466]]), ring([[-31, 484], [-31, 516], [-8, 533], [15, 533], [15, 484]])],
  far: [{ x: -1814 + 209 * .507, z: -1568 - 209 * .862, turn: 0, w: 2, d: 2, h: 50, wall: '#c9cdce' }, { x: -1814 + 9 * .507, z: -1568 - 9 * .862, turn: .53, w: 11, d: 16, y: 8, h: 6.5, wall: '#d79a35', roof: '#cfd0cc' }],
};
