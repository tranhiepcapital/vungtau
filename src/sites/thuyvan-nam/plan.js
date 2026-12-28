import { plan, area } from '../thuyvan.js';
// Thùy Vân 1-69, south end: Golden Era, Volga, Corvin, Romeliess, Ocean Star, Ngọc Hạnh, the Poseidon building site, Premier Pearl.
export default plan('Thùy Vân · Golden Era, Premier Pearl', [25, 344], [
  { id: 'golden', s: [25, 43], d: [11.5, 53], h: 42, wall: '#dcdcd8' }, { id: 'volga', s: [62, 78], d: [15, 47], h: 33, wall: '#e4dcc0' },
  { id: 'nhakhach', s: [78.6, 85.6], d: [16, 50], h: 6, wall: '#a9a294' }, { id: 'corvin', s: [86, 100.4], d: [14.8, 57], h: 38, wall: '#c4b48e' },
  { id: 'romeliess', s: [139.4, 153.2], d: [16.6, 38.9], h: 28, wall: '#dfe1e0' }, { id: 'oceanstar', s: [183, 191.2], d: [16, 62], h: 34, wall: '#e2e2da' },
  { id: 'ngochanh', s: [197.6, 208.6], d: [18.2, 52.5], h: 30, wall: '#a9b1b8' }, { id: 'poseidon', s: [225, 300], d: [11.5, 13], h: 0 },
  { id: 'gs25', s: [210.5, 222.5], d: [21, 45], h: 7, wall: '#3f7fc0', list: [[12, 7.4, '#3f86c8', 'GS25', '#e9f2f6', '#1a5fae', 'glass', '#2f66b0']] },
  { id: 'longthuy', s: [302.4, 308], d: [26, 50], h: 16, wall: '#bfb8a8' }, { id: 'thutrang', s: [308.2, 314.4], d: [26, 45], h: 14, wall: '#dcdcd6' },
  { id: 'pearl', s: [319.6, 344], d: [23, 68.6], h: 62, wall: '#5f87b4' },
], { clear: [area(43.2, 61.8, 10, 62), area(153.6, 182.8, 10, 61), area(209.2, 301.5, 10, 75), area(301.5, 319, 12, 57)] });
