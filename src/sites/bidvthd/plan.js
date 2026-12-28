import { frame } from '../tranhungdao.js';
export const S0 = 456, f = frame(S0);
export const P = { bidv: [[433, -12.4], [443, -12.4], [449.4, -17.6], [449.4, -36], [433, -36]], exim: [[471, 20], [472.2, 17.6], [475, 16.3], [493.4, 16.3], [493.4, 40], [471, 40]] };
const h = (h, wall, roof, ring) => ({ h, wall, roof, ring });
export default {
  name: 'BIDV Trần Hưng Đạo', at: f.at, turn: f.turn, r: 60, up: 26, look: 8, off: [30, 8, 14], ride: f.w(466, -2.2), reach: 220, lightReach: 60, chunk: 400,
  houses: [h(23.4, '#e6dcc2', '#cfc8b4', f.ring(P.bidv)), h(6, '#a39a88', '#77736b', f.box(429.6, 433, -20, -8)), h(12.6, '#2b67ad', '#c5cdd4', f.ring(P.exim)), h(21, '#8b8a86', '#a3a29e', f.box(411, 446, 17, 36))],
  clear: [f.box(429.6, 450, -36, -7), f.box(470.5, 493.6, 14.5, 40), f.box(410, 447, 15, 37)],
};
