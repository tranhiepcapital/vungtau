import { frame } from '../tranhungdao.js';
export const S0 = 372, f = frame(S0);
// corners [s, d] of the buildings that stand on a corner
export const P = { sy: [[299.5, 14.6], [304.6, 14.6], [312, 22], [312.6, 31], [299.5, 31]], gs: [[346.5, 11.5], [356.6, 11.5], [359.6, 12.9], [361.2, 15.8], [361.2, 23], [346.5, 23]], pl: [[417.4, -7.8], [412.4, -7.8], [410, -8.7], [408.6, -11], [408.6, -20], [417.4, -20]] };
const h = (h, wall, roof, ring) => ({ h, wall, roof, ring });
export default {
  name: 'Phúc Long Trần Hưng Đạo', at: f.at, turn: f.turn, r: 74, up: 20, look: 5, off: [24, 8, 18], ride: f.w(424, -2.2), reach: 200, lightReach: 40, chunk: 400,
  houses: [h(9.6, '#2f77c4', '#b9bcbd', f.ring(P.sy)), h(12.2, '#aeb9bf', '#8f979b', f.ring(P.gs)), h(8, '#3a2a22', '#4a4644', f.ring(P.pl)), h(4.6, '#d99a22', '#b9813a', f.box(330.8, 337.5, -14.5, -7.8)),
    h(16, '#eef0f0', '#c9cccc', f.box(361, 368, -19, -8)), h(18, '#9cc9e6', '#a9b9c2', f.box(346.5, 353.8, -20, -9)), h(8, '#d5d8da', '#a9acad', f.box(353.8, 361, -19, -8)), h(11, '#eadfc4', '#b8593c', f.box(356, 368, -31.5, -19)),
    h(10, '#dcd6c8', '#a9acad', f.box(349, 361, 23, 27)), h(19, '#7cc7bd', '#8fa9a6', f.box(346, 361, 27, 32)), h(11, '#eef0f0', '#b9bcbd', f.box(348, 360.5, 32, 41)), h(12, '#e4e6e5', '#3f4446', f.box(334.4, 345.5, 14, 21.5)), h(6.6, '#4b3526', '#5a5450', f.box(417.4, 429.5, -20, -8))],
  clear: [f.box(299, 313.5, 13, 31), f.box(330.6, 368.8, -31.5, -7), f.box(331, 362, 10.8, 41), f.box(408, 430, -20, -7)],
};
