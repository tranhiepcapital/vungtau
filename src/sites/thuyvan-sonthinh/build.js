// brown fins on the narrow side, an open frame on the roof. Guessed: the west side and the first floors.
import { tools } from '../nhathovungtau/build.js';
import { towers } from '../towers.js';
import { FRONT, RINGS } from './plan.js';

export default kit => {
  const T = tools(kit, 0), { box, plan } = T, { local, walls, out, shaft } = towers(T, kit), p = kit.paint, F = 3.3;
  const fill = (g, c, l) => { g.fillStyle = c; for (const r of l) g.fillRect(...r); };
  const cell = p(256, 320, g => { fill(g, '#786556', [[-2, -2, 260, 324]]); for (let i = 0; i < 5; i++) { const y = i * 64; fill(g, '#363a38', [[8, y + 8, 88, 38], [128, y + 10, 24, 36], [168, y + 10, 24, 36], [208, y + 10, 34, 36]]); fill(g, '#afa797', [[4, y + 44, 96, 14]]); fill(g, '#68746f', [[12, y + 10, 20, 32], [132, y + 12, 8, 32], [212, y + 12, 12, 32]]); fill(g, '#7a7363', [[104, y, 8, 64], [158, y, 5, 64], [198, y, 5, 64]]); } });
  for (const [k, h] of [['MAIN', 84.4], ['SIDE', 55.7], ['MID', 52.9], ['LOW', 58.5]]) {
    const r = local(RINGS[k]), top = Math.floor((h - 3) / F) * F; shaft(r, 0, top, '#786556', cell, 12, F * 5, { glow: .16, least: 4 }); plan(out(r, .5), top, top + 1, '#a39b88'); plan(out(r, -1), top + 1, h - .6, '#857d6c');
    for (const e of walls(r)) if (e.w > 10) e.on(w => { for (const s of [-1, 1]) { box(s * w / 2 - 1.4, s * w / 2 + 1.4, 0, top, -1, .5, s < 0 ? '#8a6e58' : '#989080'); if (k === 'MAIN') for (let y = 6 * F; y < top - 1; y += F * (kit.small ? 3 : 1)) box(s * w / 2 - 2, s * w / 2 + 1.2, y, y + 1, -2, 1.2, '#bdb9aa'); } });
  }
  FRONT.forEach((ring,i) => {
    const r = local(ring), h = i ? 30.6 : 37.6;
    shaft(r, 0, h-.5, '#786556', cell, 10, F*5, { glow: .16, least: 4 });
    plan(r, h-.5, h, '#77695a');
  });
  return T.root;
};
