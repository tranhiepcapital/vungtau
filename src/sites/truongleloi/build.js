// Seen: long yellow front of three storeys, white bands under the windows, dark red eaves over each storey, cream shutters, dark open strip under the thin roof, cars in the yard; yellow and white fence with
// tall posts, grey electricity cabinet; west wall of the white house beside the gate with a brown brick panel. Left out: name (not readable), advertisement board of 2024. Guessed: back and ends.
import { white } from '../front.js';
import { street } from '../streetfront.js';
import { FENCE } from './plan.js';

export default kit => {
  const T = street(kit), { box, panel, quad, stop, pack, on } = T, yellow = '#cfb27a', eave = '#74293a', L = -24.8, R = 24.8, band = '#ece9e2';
  const shut = (g, x, y, w, h, open) => { g.fillStyle = '#8f7a4c'; g.fillRect(x - 3, y - 3, w + 6, h + 6); g.fillStyle = '#f1ede1'; g.fillRect(x, y, w, h); g.fillStyle = '#a89f8c'; for (let i = 0; i < 4; i++) { g.fillRect(x + i * w / 4, y, 1.5, h); for (let j = 4; j < h; j += 6) g.fillRect(x + i * w / 4 + 4, y + j, w / 4 - 7, 2); } if (open) { g.fillStyle = '#39424a'; g.fillRect(x + w / 4 + 1, y + 2, w / 2 - 2, h - 4); } };
  const bay = open => kit.paint(256, 176, g => { g.fillStyle = yellow; g.fillRect(-3, -3, 262, 182); g.fillStyle = '#b3955c'; g.fillRect(0, -3, 7, 182); g.fillRect(128, -3, 4, 182); shut(g, 26, 26, 80, 104, open); shut(g, 150, 26, 80, 104, false); });
  const low = kit.paint(256, 176, g => { g.fillStyle = '#a58c5e'; g.fillRect(-3, -3, 262, 182); g.fillStyle = '#4b4a48'; g.fillRect(20, 40, 60, 140); shut(g, 100, 48, 60, 80); shut(g, 180, 48, 60, 80); g.fillStyle = '#00000030'; g.fillRect(-3, -3, 262, 40); });
  const cells = [bay(false), bay(true)], n = 12, w = (R - L) / n;
  for (const [z0, z1] of [[-17.2, -1.3]]) { box(L, R, -.6, 10, z0, z1, yellow); box(L - .1, R + .1, 10.75, 10.95, z0 - .4, .5, '#56544f'); box(L + .3, R - .3, 10, 10.75, z0 + .3, z1 - .3, '#26272a'); }
  for (let i = 0; i < n; i++) { const l = L + i * w; panel(l, l + w, .05, 3.1, -1.28, white, { cell: low }); for (const y of [4, 7.2]) panel(l, l + w, y, y + 2.4, -.02, white, { cell: cells[(i * 5 + (y > 5 ? 1 : 0)) % 3 ? 0 : 1], glow: .15 }); }
  // storeys hang out over the ground floor; white band, eaves sloping out above the windows
  for (const y of [3.05, 6.4]) { box(L, R, y, y + .95, -1.3, .12, band); box(L, R, y + .95, y + 3.35, -1.3, -.04, yellow); }
  box(L, R, 9.6, 10.15, -1.3, 0, yellow); for (const y of [2.6, 5.95, 9.25]) { const a = y < 3 ? -1.2 : 0; quad([L, y, a + .85], [R, y, a + .85], [R, y + .45, a], [L, y + .45, a], eave); quad([L, y, a], [R, y, a], [R, y, a + .85], [L, y, a + .85], '#5d1529'); }
  for (let i = 0; i <= n; i += 2) box(L + i * w - .15, L + i * w + .15, -.5, 3.05, -.25, .05, yellow);
  for (const x of [L, R]) for (const y of [3.05, 6.4]) box(x - .06, x + .06, y, y + .95, -17.2, .12, band);
  stop(L, -17.2, R, -17.2, R, 0, L, 0);

  // fence, seen from the street
  const rails = kit.paint(128, 64, g => { g.fillStyle = '#d9d8d2'; g.fillRect(-2, 6, 132, 3); g.fillRect(-2, 34, 132, 3); for (let x = 3; x < 128; x += 10) g.fillRect(x, 0, 1.6, 64); });
  FENCE.slice(1).forEach((q, i) => on(q, FENCE[i], (l, r) => T.fence(l, r, 0, { base: .95, h: 2.15, post: 3.1, w: .36, col: '#efeee9', cap: '#e2c98c', wall: '#cdae78', cell: rails, ph: 2.35 })));
  FENCE.slice(1).forEach((q, i) => on(q, FENCE[i], (l, r) => box(l, r, .95, 1.1, -.16, .16, '#efeee9')));
  on([-748.6, -3193.5], [-748.3, -3196.2], (l, r) => { box(l, r, 0, 1.75, .3, .9, '#8f8f8b'); panel(l + .15, r - .15, .25, 1.6, .91, '#777873'); });
  on([-746.3, -3203], [-745.5, -3204.1], (l, r) => { box(l + .12, r - .12, -.4, 3.1, .15, .9, '#a5a8a6'); box(l, r, 3.1, 3.4, 0, 1.05, '#b4b6b3'); });
  // gate beside the white house, one leaf open
  on([-707.4, -3204], [-705.2, -3203], (l, r) => { box(l, r, .1, 2.2, -.04, .04, '#e9e8e2'); });
  on([-701.65, -3202.95], [-702.45, -3196.3], (l, r) => {
    box(l, r, -.4, 6.3, -.05, .1, '#ece8d6'); panel(l + 1.3, l + 4.7, 3.7, 5.5, .12, white, { cell: kit.paint(200, 106, g => { g.fillStyle = '#b5733f'; g.fillRect(-3, -3, 206, 112); for (let y = 0; y < 106; y += 7) for (let x = 0; x < 200; x += 14) { g.fillStyle = ['#a3622f', '#c58350', '#bb7843'][(x * 3 + y * 5) % 3]; g.fillRect(x + (y % 2) * 7, y, 13, 6); } }) });
    for (let i = 0; i < 7; i++) box(l + .2, l + 1.15, 3.6 + i * .27, 3.72 + i * .27, .1, .18, white); panel(l + 2.6, l + 4.9, 1.2, 2.7, .12, '#dfe3e2'); panel(l + 2.7, l + 4.8, 1.3, 2.6, .13, '#7e8f96');
  });
  return pack();
};
