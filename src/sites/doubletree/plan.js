import { frontage, rect } from '../frontPlan.js';
// Local x runs along Quang Trung to the south-east (0 at the corner of Lê Lợi side), +z to the street. The south-east face follows the side street: `skew` metres to the left for each metre back.
const skew = .22, slant = (l, r, b, f, k = skew) => [[l, b], [r + (b - f) * k, b], [r, f], [l, f]];
export const shape = { skew, podium: [-114, -1, 24], wings: [
  { l: -61, r: -1, b: -48, f: -8, h: 73, crown: [-56, -11, -44, -14, 81] },
  { l: -114, r: -71, b: -58, f: -8, h: 75, crown: [-107, -76, -52, -18, 87] }], court: [-71, -61, -48, -26, 64] };
const { podium, wings, court } = shape, net = '#11695a', roof = '#1a806c';
const plan = frontage('DOUBLETREE BY HILTON (ĐANG XÂY)', [-1330.4, -1332], 127.6, [-1349, -1325], [
  [slant(podium[0], podium[1], -58, -4), podium[2], net, roof], ...wings.map((w, i) => [slant(w.l, w.r, w.b, w.f, i ? 0 : skew), w.h, net, roof]), [rect(...court), court[4], net, roof],
], [slant(-116, 2, -72, -3)], 34);
const c = Math.cos(plan.turn), s = Math.sin(plan.turn);
export default { ...plan, r: 90, reach: 900, chunk: 400, off: [150, 60, 170], paved: [],
  far: wings.map(({ crown: [l, r, b, f, h], h: y }) => { const x = (l + r) / 2, z = (b + f) / 2; return { x: plan.at[0] + c * x + s * z, z: plan.at[1] - s * x + c * z, turn: plan.turn, w: r - l, d: f - b, y, h: h - y, wall: net, roof }; }) };
