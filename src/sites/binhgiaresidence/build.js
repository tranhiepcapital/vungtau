// Bình Giã Residence. Seen from afar: 935125488490342, 2549264191930914, 2816407458749346 (the angle to DICcons in it, 38.3 degrees, is the one on the map, 38.2): white tower with small windows in rows, a dark thin
// roof edge, HODECO in blue letters on the roof of the south side, and on the east end a slim stair tower rising above the roof between two grey bands. Guessed: the west end (made like the east one), the first 15 m.
import { block } from '../caotang.js';
import { RINGS } from './plan.js';

export default kit => {
  const { T, local, walls, out, shaft, pic, glass, loggia } = block(kit), white = '#efefeb', p = local(RINGS.MAIN);
  const cell = pic(144, 48, white, ...glass(10, 14, 14, 16), ...glass(36, 14, 14, 16), ...loggia(62, 8, 26, 32, '#dcdcd6'), ...glass(100, 14, 14, 16), ...glass(124, 14, 12, 16), ['#d9d9d3', 0, 46, 144, 2]);
  shaft(p, -.5, 62, white, cell, 10, 3.25); T.plan(out(p, -.7), 62, 63.4, '#5d6468'); T.plan(out(p, .7), 63.4, 64.2, '#d5d7d6');
  T.plan(out(p, 3), -.5, 14, '#e2dfd6');
  for (const i of [1, 5]) walls(p)[i].on(w => {
    T.box(-2.2, 2.2, 0, 68, -4, 1.4, '#f6f6f3'); T.box(-w / 2, w / 2, 62.6, 63.2, .7, 1, '#4b4a55');
    for (const x of [-w * .27, w * .27]) { T.panel(x - 3.6, x + 3.6, 14, 60.5, .1, '#8d8f86'); for (let y = 17.2; y < 60; y += 3.25) T.box(x - 3.6, x + 3.6, y - .2, y + .2, 0, .3, white); }
  });
  walls(p)[2].on(w => T.text('HODECO', w / 2 - 9.5, 66, 0, 14, 2.8, '#35509a', { glow: .6 }));
  return T.root;
};
