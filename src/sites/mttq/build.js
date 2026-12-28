import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const T = street(kit), { box, panel, quad, text, at, bars, roof, cyl, pack } = T, Z = -19.2, cream = '#e6dcc8', brick = '#7f3630', wall = '#eceeee';
  const bay = kit.paint(150, 300, g => { g.fillStyle = wall; g.fillRect(-3, -3, 156, 306); const W = (x, y, w, h) => { g.fillStyle = '#f7f6f0'; g.fillRect(x - 4, y - 4, w + 8, h + 8); g.fillStyle = '#55696b'; g.fillRect(x, y, w, h); g.fillStyle = '#b7c3c0'; g.fillRect(x, y, w * .3, h); g.fillRect(x + w * .7, y, w * .3, h); g.fillStyle = '#f7f6f0'; g.fillRect(x + w / 2 - 1.5, y, 3, h); };
    g.fillStyle = '#f1e9dc'; g.fillRect(-3, 0, 156, 92); W(47, 26, 56, 46); g.fillStyle = '#d3cdbf'; g.fillRect(-3, 92, 156, 7); g.fillStyle = '#d5d3cc'; g.fillRect(30, 106, 90, 194); g.fillStyle = brick; g.fillRect(34, 176, 82, 34); g.fillRect(34, 270, 82, 30); W(47, 116, 56, 52); W(47, 216, 56, 48); });
  box(-21.1, 21.9, -.4, 11, -33.8, Z - .06, wall); box(-21.1, -9.2, -.4, 11, -68.5, -33.8, wall); panel(-21.1, 2, .2, 10.7, Z, white, { cell: bay, su: 3.85, sv: 10.5, glow: .22 }); panel(9, 21.9, .2, 10.7, Z, white, { cell: bay, su: 4.3, sv: 10.5, glow: .22 });
  for (let i = 0; i <= 6; i++) box(-21.1 + i * 3.85 - .3, -21.1 + i * 3.85 + .3, 0, 7.4, Z, Z + .45, '#f7f8f8'); for (let i = 0; i <= 3; i++) box(9 + i * 4.3 - .3, 9 + i * 4.3 + .3, 0, 7.4, Z, Z + .45, '#f7f8f8');
  at(-21.12, 0, 0, -Math.PI / 2, () => panel(-68.5, Z, .2, 10.7, 0, white, { cell: bay, su: 4.1, sv: 10.5, glow: .22 })); at(21.92, 0, 0, Math.PI / 2, () => panel(-Z, 33.8, .2, 10.7, 0, white, { cell: bay, su: 3.65, sv: 10.5, glow: .22 }));
  box(-22, 22.8, 10.7, 11.1, -34.6, Z + 1, '#ded6c8'); box(-22, -8.4, 10.7, 11.1, -69.3, -34.6, '#ded6c8'); roof(-21, 21.8, -33.6, Z, 11.1, 1.2, '#a9a39a', { inset: 6 });
  // grey middle part, canopy and door
  box(2, 9, 0, 11.4, -30, Z + .5, '#93a09b'); panel(2.6, 8.4, .3, 3.1, Z + .52, '#8a6a52'); panel(4, 7, .3, 2.8, Z + .54, '#3d4a4a', { glow: .45 }); box(1.6, 9.4, 3.4, 4, Z, Z + 4.2, '#d9d6ce'); cyl(1.6, 3.4, 4, Z + 2.1, 2.1, 2.1, 14, '#d9d6ce'); cyl(9.4, 3.4, 4, Z + 2.1, 2.1, 2.1, 14, '#d9d6ce'); for (const x of [2.2, 8.4]) box(x, x + .5, 0, 3.4, Z + 3.4, Z + 3.9, '#7c4a3c'); box(1.4, 9.6, -.3, .3, Z, Z + 4.2, '#8d8a84');
  for (const [l, r] of [[-20, 0], [10.5, 21]]) { box(l, r, -.3, .35, Z + 1.6, Z + 2.8, '#cfc9bc'); box(l + .1, r - .1, .35, .85, Z + 1.7, Z + 2.7, '#4f8a3c'); }
  // fence and gate
  const rail = bars('#dfe3e5', 8), post = (x, h = 2.35, w = .5) => { box(x - w / 2, x + w / 2, -.4, h, -w / 2, w / 2, cream); box(x - w * .7, x + w * .7, h, h + .16, -w * .7, w * .7, '#d8ccb4'); };
  const run = (l, r, n) => { const d = (r - l) / n; for (let i = 0; i < n; i++) { const a = l + i * d; post(a, 2.2, .4); box(a + .2, a + d - .2, -.4, .45, -.12, .12, cream); panel(a + .2, a + d - .2, .45, 2.1, 0, white, { kind: 'cut', cell: rail, su: 1.1, sv: 1.65 }); } };
  run(-21, -1, 6); post(-.8, 2.4, .5); box(-.5, 2.4, -.4, 2.1, -.2, .1, '#4a2420'); text(['KHỐI CƠ QUAN', 'ỦY BAN MTTQ VIỆT NAM', 'VÀ HỘI ĐOÀN THỂ TP. VŨNG TÀU', 'ĐC: HOÀNG HOA THÁM - P.2'], .95, .45, .13, 2.6, 1.4, '#d8ab4e', { glow: .5 });
  post(2.9, 2.5, .62); post(8.3, 2.5, .62); panel(3.2, 4.2, .1, 2, -.1, white, { kind: 'cut', cell: rail, su: .8, sv: 1.9 }); at(3.3, 0, -.3, Math.PI / 2, () => panel(-.1, 2.9, .1, 2, 0, '#dfe7ea', { kind: 'cut', cell: rail, su: 1.1, sv: 1.9 })); panel(8.65, 9.8, .1, 2, 0, white, { kind: 'cut', cell: rail, su: 1.1, sv: 1.9 }); panel(8.12, 8.48, 1.2, 1.75, .33, '#2f6fae');
  // guard hut
  box(9.8, 16, -.4, 2.9, -4, .1, cream); box(9.5, 16.3, 2.85, 3.15, -4.4, .6, '#d8cbb2'); roof(9.6, 16.2, -4.3, .5, 3.15, .8, '#5a2c28', { inset: 1.6 }); panel(10.8, 11.8, 1.2, 2.3, .12, '#27306a'); panel(9.95, 10.4, 1, 2.2, .12, '#6f7f80');
  run(16.2, 22.6, 2); post(22.6, 2.2, .4);
  at(-21.2, 0, 0, -Math.PI / 2, () => { for (let i = 0; i < 4; i++) { const a = -18 + i * 4.5; post(a, 2.2, .4); box(a + .2, a + 4.3, -.4, .45, -.12, .12, cream); panel(a + .2, a + 4.3, .45, 2.1, 0, white, { kind: 'cut', cell: rail, su: 1.1, sv: 1.65 }); } });
  for (const x of [-.6, .4]) { const X = x - 2.4; cyl(X, 0, 7.4, -3, .05, .04, 6, '#d5d8da'); quad([X + .05, 6.1, -3], [X + .55, 5.9, -2.9], [X + .5, 7.2, -2.9], [X + .05, 7.3, -3], '#c8202a'); }
  return pack();
};
