// white tower, blue-green glass front to the west with a turquoise middle column, white long side with pairs of small windows, a row of short white posts under a wide white roof edge, a low white building around the foot.
// Guessed: length of the tower (36 m), the south and east sides, the low building behind the trees.
import { block } from '../caotang.js';
import { RINGS } from './plan.js';

export default kit => {
  const { T, local, walls, out, shaft, pic } = block(kit), white = '#eceeed', tw = local(RINGS.TOWER), base = local(RINGS.BASE);
  const side = pic(120, 60, white, ['#7f929b', 26, 16, 14, 26], ['#7f929b', 48, 16, 14, 26], ['#d5dad9', 0, 57, 120, 3]);
  const front = pic(120, 60, '#8ba3ac', ['#d3dcdd', 0, 0, 120, 7], ['#54707d', 0, 12, 120, 30], ['#7d9aa5', 0, 12, 120, 9], ['#d3dcdd', 38, 0, 4, 60], ['#d3dcdd', 78, 0, 4, 60]);
  const low = pic(120, 60, '#e4e6e4', ['#8d9ca2', 10, 14, 42, 30], ['#8d9ca2', 66, 14, 42, 30]);
  shaft(base, -1, 7.6, '#e4e6e4', low, 6, 3.8);
  shaft(tw, 7.6, 35.2, white, side, 6, 3.45, { skip: [0] }); T.plan(out(tw, -1.4), 35.2, 37.8, '#9fb2b8');
  for (const [i, e] of walls(tw).entries()) e.on(w => {
    const n = Math.round(w / 1.8); for (let k = 0; k <= n; k++) T.box(-w / 2 + k * w / n - .22, -w / 2 + k * w / n + .22, 35.2, 37.8, -.5, -.05, white);
    if (i) return;
    T.panel(-w / 2, w / 2, 7.6, 35.2, .05, '#ffffff', { cell: front, su: w / 3, sv: 3.45, glow: .2 });
    T.panel(-2.6, 2.6, 8, 35, .3, '#3fb2c6', { glow: .15 }); for (let y = 11.05; y < 35; y += 3.45) T.box(-2.8, 2.8, y - .3, y + .3, 0, .45, '#d3dcdd');
    for (const x of [-w / 2 + .4, w / 2 - .4]) T.box(x - .4, x + .4, 7.6, 35.2, -.3, .4, white);
  });
  T.plan(out(tw, 1.6), 37.8, 38.8, white);
  return T.root;
};
