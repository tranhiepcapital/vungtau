// Apartments at 2 Nguyễn Hữu Cảnh. Seen: 485557884166184 (south-west), 1232007971802536 (north-east): white block with rows of balconies, an orange-brown field down the middle and in the
// bays, light roof frame. Guessed: exact place of the orange fields, the sides away from the two photos, the height (18 storeys and roof).
import { block } from '../caotang.js';
import { RINGS } from './plan.js';

export default kit => {
  const { T, local, walls, out, shaft, pic, glass, loggia } = block(kit), white = '#f0eee8', clay = '#d1935c';
  const cell = pic(144, 52, white, ...loggia(10, 6, 36, 38, '#dcdad3'), ...glass(58, 14, 18, 20), ...loggia(88, 6, 30, 38, '#dcdad3'), ...glass(124, 14, 14, 20), ['#dad7cf', 0, 49, 144, 3]), mid = pic(64, 52, clay, ...glass(8, 14, 16, 20), ...glass(40, 14, 16, 20), ['#b97e4c', 0, 49, 64, 3]);
  for (const [k, H] of [['W', 66], ['E', 67]]) {
    const p = local(RINGS[k]); shaft(p, -1, H, white, cell, 9.6, 3.55); T.plan(out(p, -3), H, H + 2.2, white); T.plan(out(p, .5), H + 2.2, H + 2.7, '#e4e1d9');
    for (const [i, e] of walls(p).entries()) if (k === 'W' ? e.w > 25 : i === 3) e.on(w => { const x = w * (k === 'W' ? .16 : -.34); T.box(x - 2.3, x + 2.3, 8, H + 2, -.4, .8, clay); T.panel(x - 2.2, x + 2.2, 8, H, .84, '#ffffff', { cell: mid, su: 4.4, sv: 3.55, glow: .2 }); });
  }
  return T.root;
};
