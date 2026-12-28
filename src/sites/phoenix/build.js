// DIC Phoenix, three towers. Seen from the street behind: 1150622323262064, 806901864959655, 3758154337738760, 511916141851122: white walls with rows of glazed balconies set between
// solid piers, roof line stepped up over every second bay. Guessed: the sides away from the street, the shared base (it stays the mapped one).
import { block } from '../caotang.js';
import { RINGS } from './plan.js';

export default kit => {
  const { T, local, walls, out, pic, glass, loggia } = block(kit), white = '#eef1f0';
  const cell = pic(128, 48, white, ...loggia(10, 6, 34, 34, '#b9cdd0', '#55636a'), ...glass(54, 12, 14, 18), ...loggia(78, 6, 34, 34, '#b9cdd0', '#55636a'), ['#d3d8d8', 0, 45, 128, 3]);
  for (const k of ['A', 'B', 'C']) {
    const p = local(RINGS[k]); T.plan(p, -1, 83, white); T.plan(out(p, -4), 83, 85.4, '#dfe3e2');
    for (const e of walls(p)) if (e.w > 5) e.on(w => {
      T.panel(-w / 2, w / 2, 9, 83, .06, '#ffffff', { cell, su: 9, sv: 3.2, glow: .22 });
      const n = Math.max(1, Math.round(w / 17)); for (let i = 0; i < n; i++) { const x = -w / 2 + (i + .5) * w / n; T.box(x - 4.4, x + 4.4, 82.6, 86.6, -4.5, .5, white); T.box(x - 4.8, x - 4, 9, 84, -.2, .6, '#fafbfa'); T.box(x + 4, x + 4.8, 9, 84, -.2, .6, '#fafbfa'); }
    });
    const c = p.reduce((a, q) => [a[0] + q[0] / p.length, a[1] + q[1] / p.length], [0, 0]); T.at(c[0], 0, c[1], k === 'C' ? 1.43 : -.78, () => T.box(-9, 9, 85, 89.5, -4, 4, '#e4e8e7'));
  }
  return T.root;
};
