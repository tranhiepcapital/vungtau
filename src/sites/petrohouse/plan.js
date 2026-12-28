import { frame } from '../tranhungdao.js';
const f = frame(255), h = (h, wall, roof, ring) => ({ h, wall, roof, ring });
export default {
  name: 'Petro House', at: f.at, turn: f.turn, r: 60, up: 30, look: 8, off: [30, 9, 16], ride: f.w(300, -2.2), reach: 200, lightReach: 40, chunk: 400,
  houses: [h(27, '#eceeee', '#c9cccc', f.box(210, 254, 15.7, 34)), h(13.4, '#e6e8e8', '#c9cccc', f.box(186, 210, 16.5, 33)), h(11, '#f1efe6', '#d9d6cc', f.box(256.5, 299, 16.5, 34)),
    h(5, '#7fc0dc', '#9fb4bd', f.box(241, 258, -32, -14)), h(6, '#ece3cf', '#a8432f', f.box(219, 232, -33, -23)), h(6.2, '#efeeea', '#8a4a3a', f.box(290, 301, -33, -23))],
  clear: [f.box(184, 299, 9, 34), f.box(205, 258, -34, -9), f.box(287, 313, -34, -9)],
  garden: [[258, 13], [263, 12.6], [268, 13], [289, 12.8], [294, 13], [298, 12.6], [222, -14], [228, -14], [234, -14]].map(([s, d], i) => [s - 255, d, i > 5 ? .9 : 1.1, null]),
};
