// Chung cư 199 Nam Kỳ Khởi Nghĩa. Seen from the crossing in the north: 1367350804648770, 24362686856656895, 1812809762597264: white block A with two rows of balconies on the
// narrow end and rows of windows on the long side, raised lift houses; grey block B in three parts split by dark slots.
// Guessed: the backs, the lower floors behind the houses, how deep the slots are.
import { block } from '../caotang.js';
import { RINGS } from './plan.js';

export default kit => {
  const { T, local, walls, out, shaft, rim, pic, glass, loggia, face } = block(kit), white = '#e3ebeb', grey = '#aaa7a3', dark = '#55575a';
  const A = local(RINGS.A), B = local(RINGS.B), row = pic(96, 48, white, ...glass(12, 12, 22, 18), ...loggia(52, 6, 30, 32, '#cfdadb'), ['#c9d3d4', 0, 45, 96, 3]);
  const end = pic(144, 48, white, ...loggia(18, 6, 38, 34, '#c4cfd1', '#3f4a50'), ...loggia(88, 6, 38, 34, '#c4cfd1', '#3f4a50'), ...glass(66, 14, 12, 14), ['#c9d3d4', 0, 45, 144, 3]);
  shaft(A, -1, 63, white, row, 6.4, 3.3, { skip: [0, 2] }); face(A, 0, 63, end, 13.5, 3.3, { only: [0, 2] }); rim(A, 63, 1.4, '#eef3f2');
  const [a, b, c, d] = A, m = (u, v, t) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t], band = (p, q, r, s, t0, t1) => [m(p, s, t0), m(q, r, t0), m(q, r, t1), m(p, s, t1)];
  for (const [t0, t1] of [[.12, .26], [.6, .76]]) T.plan(out(band(a, b, c, d, t0, t1), -5), 64, 68, white);
  const wall = pic(128, 48, grey, ...loggia(8, 6, 26, 34, '#b9b6b1', dark), ...glass(44, 12, 16, 18, '#6b7073'), ...loggia(70, 6, 26, 34, '#b9b6b1', dark), ...glass(106, 12, 14, 18, '#6b7073'), ['#979490', 0, 45, 128, 3]);
  const [p, q, r, s] = B;
  T.plan(out(B, -1.8), -1, 59, dark);
  for (const [t0, t1, y] of [[0, .3, 59], [.335, .665, 60.5], [.7, 1, 59]]) { const u = [m(p, q, t0), m(p, q, t1), m(s, r, t1), m(s, r, t0)]; shaft(u, -1, y, grey, wall, 9.2, 3.3); rim(u, y, 1.2, '#b7b4af', .15); T.plan(out(u, -9), y + 1, y + 4.2, '#a09d99'); }
  return T.root;
};
