// piers, a dark band where the link stands back; in front the yellow block with blue glass balconies.
// Guessed: the sides away from the street, everything below the treetops.
import { tools } from '../nhathovungtau/build.js';
import { towers } from '../towers.js';
import { SKY, RINGS } from './plan.js';

export default kit => {
  const T = tools(kit, 0), { box, plan } = T, { local, walls, out, shaft } = towers(T, kit), p = kit.paint, F = 3.3;
  const fill = (g, c, l) => { g.fillStyle = c; for (const r of l) g.fillRect(...r); };
  // every picture is five storeys high, so that a wall needs few pieces
  const floors = (w, bg, draw) => p(w, 320, g => { g.fillStyle = bg; g.fillRect(-2, -2, w + 4, 324); for (let i = 0; i < 5; i++) draw(g, i * 64, i); });
  const flat = floors(256, '#42464b', (g, y) => { for (const x of [0, 128]) { fill(g, '#2f3438', [[x + 10, y + 8, 40, 40]]); fill(g, '#afb7bc', [[x + 8, y + 44, 44, 15], [x + 10, y + 6, 4, 40]]); fill(g, '#39404a', [[x + 66, y + 12, 22, 34]]); fill(g, '#8f9ba3', [[x + 68, y + 14, 8, 30]]); fill(g, '#44413d', [[x + 98, y, 5, 64]]); fill(g, '#d8d8d2', [[x + 106, y + 20, 14, 22]]); } });
  const deep = floors(128, '#353636', (g, y) => { fill(g, '#2b2f33', [[8, y + 10, 48, 40], [68, y + 10, 50, 40]]); fill(g, '#8a8780', [[0, y + 54, 128, 6]]); });
  const gold = floors(256, '#9a9574', (g, y) => { for (const x of [0, 128]) { fill(g, '#4c555a', [[x + 10, y + 8, 74, 34]]); fill(g, '#5d86a8', [[x + 10, y + 36, 74, 18]]); fill(g, '#5b6468', [[x + 98, y + 14, 16, 26]]); } });
  const tower = (ring, h, col, cell, su) => { const r = local(ring), top = Math.floor((h - 3) / F) * F; shaft(r, 0, top, col, cell, su, F * 5, { glow: .16, least: 5 }); plan(out(r, .25), top, h, col); return [r, top]; };
  for (const k of ['P1', 'P2']) { const [r, y] = tower(RINGS[k], 105, '#42464b', flat, 13); for (const e of walls(r)) if (e.w > 18) e.on(w => { for (const s of [-1, 1]) box(s * w / 2 - 2.2, s * w / 2 + 2.2, 0, y + 6, -4, .5, '#645f59'); }); }
  tower(RINGS.C1, 85, '#353636', deep, 9); tower(RINGS.C2, 88, '#353636', deep, 9);
  for (const k of ['Y1', 'Y2']) { const [r, y] = tower(RINGS[k], 57, '#9a9574', gold, 11); plan(out(r, 1), y + .4, y + 1, '#908b67'); }
  const distant = local(SKY);
  shaft(distant, 0, 94, '#42464b', deep, 10, F*5, { glow: .16, least: 5 });
  plan(distant, 94, 96, '#50555a');
  return T.root;
};
