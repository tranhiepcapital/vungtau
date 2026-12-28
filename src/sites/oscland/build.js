// OSC Land apartments, 110 Võ Thị Sáu. Seen: 1383589565951221 (south-west corner): white walls with pale yellow fields between the windows, curved balconies in rows, thin grey pipes between
// the bays, brown roof band that juts out. Guessed: the other sides (same pattern), the shops on the ground floor.
import { block } from '../caotang.js';
import { RINGS } from './plan.js';

export default kit => {
  const { T, local, walls, out, pic, glass, loggia } = block(kit), white = '#f1f0ea', yellow = '#ece2a6';
  const cell = pic(160, 56, white, [yellow, 6, 0, 46, 56], ...loggia(12, 8, 34, 38, '#efe7b8', '#4a5257'), ...glass(64, 14, 18, 22), [yellow, 92, 34, 26, 22], ...glass(96, 14, 18, 20), ...glass(134, 14, 14, 22), ['#8f979b', 125, 0, 3, 56]);
  const end = pic(80, 56, white, ...glass(12, 14, 16, 22), [yellow, 50, 34, 24, 22], ...glass(52, 14, 18, 20));
  for (const [k, H] of [['S', 75.5], ['N', 73.5]]) {
    const p = local(RINGS[k]); T.plan(p, -1, H, white);
    for (const e of walls(p)) if (e.w > 2.5) e.on(w => T.panel(-w / 2, w / 2, 7, H, .06, '#ffffff', { cell: w > 20 ? cell : end, su: w > 20 ? 10 : 5.5, sv: 3.32, glow: .22 }));
    T.plan(out(p, 1.1), H, H + 1.5, '#97806f'); T.plan(out(p, .35), 5.6, 7, '#dfddd4');
  }
  T.box(-6, 6, 75.5, 79.5, -4, 4, '#d8d5cb');
  return T.root;
};
