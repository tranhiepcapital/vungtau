// Seen: arched loggia with balusters, gable to the road, square turret with the relief of a sailing ship; signs GREEN GARDEN, LẨU BÒ MÔNG CỔ, ÚT LỰC;
// the white block with recessed balconies on its north side, glass rails and a white frame on the roof.
// Guessed: the storeys of the block below the trees, its street front, the back of the villa.
import { row } from '../binhgia.js';
import plan from './plan.js';

export default kit => {
  const T = row(kit), { box, panel, pane, sign, at, folding, board, word, awning, roof, quad } = T, tan = '#deba88', light = '#ead0a6', tile = '#cc6b40';
  const [X, Z] = plan.at, c = Math.cos(plan.turn), s = Math.sin(plan.turn), L = ([x, z]) => [c * (x - X) - s * (z - Z), s * (x - X) + c * (z - Z)];
  // --- villa: wing with the loggia, x 6.5..16
  const arches = n => kit.paint(110 * n, 128, g => { g.fillStyle = tan; g.fillRect(-3, -3, 110 * n + 6, 134); for (let i = 0; i < n; i++) { const x = 55 + i * 110; g.fillStyle = light; g.beginPath(); g.arc(x, 52, 43, Math.PI, 0); g.lineTo(x + 43, 128); g.lineTo(x - 43, 128); g.fill(); g.fillStyle = '#4b3a2c'; g.beginPath(); g.arc(x, 54, 34, Math.PI, 0); g.lineTo(x + 34, 128); g.lineTo(x - 34, 128); g.fill(); g.fillStyle = '#7a5a40'; g.fillRect(x - 34, 60, 5, 68); g.fillStyle = light; for (let k = 0; k < 8; k++) g.fillRect(x - 33 + k * 8.6, 96, 5, 26); g.fillRect(x - 38, 91, 76, 5); g.fillRect(x - 38, 121, 76, 7); } });
  const a3 = arches(3), a4 = arches(4), blank = tan;
  box(6.5, 16, -.5, 7.4, -14, -.6, blank); box(6.3, 16.2, 3.5, 3.85, -14.1, .5, light); box(6.3, 16.2, 7.1, 7.45, -14.1, .5, light);
  panel(6.6, 15.9, 3.85, 7.1, -.56, '#ffffff', { cell: a3 }); at(6.5, 0, -6.2, -Math.PI / 2, () => { panel(-5.6, 5.6, 3.85, 7.1, .04, '#ffffff', { cell: a4 }); });
  for (const x of [6.6, 9.6, 12.7, 15.7]) box(x, x + .3, 3.85, 7.1, 0, .3, light); T.rail(6.5, 16, 3.85, .4, .9, light);
  // tiled roof with its gable to the road
  for (const q of [1, -1]) { const m = 11.25, e = m + q * 5.3; quad(...(q > 0 ? [[e, 7.3, 1], [e, 7.3, -14.4], [m, 10, -14.4], [m, 10, 1]] : [[e, 7.3, -14.4], [e, 7.3, 1], [m, 10, 1], [m, 10, -14.4]]), tile, { cell: T.tile, su: 2.4, sv: 2.4 }); }
  T.tris([T.V(6.2, 7.4, .3), T.V(16.3, 7.4, .3), T.V(11.25, 9.8, .3)], light); T.beam([5.95, 7.3, 1], [11.25, 10.05, 1], .3, .3, '#efe2c8'); T.beam([16.55, 7.3, 1], [11.25, 10.05, 1], .3, .3, '#efe2c8');
  // turret
  box(1.5, 6.5, -.5, 10.2, -14, -8, tan); box(1.1, 6.9, 10.2, 10.55, -14.4, -7.6, light);
  { const p = [[.9, 10.5, -7.4], [7.1, 10.5, -7.4], [7.1, 10.5, -14.6], [.9, 10.5, -14.6]], t = [4, 14.2, -11]; for (let i = 0; i < 4; i++) quad(p[i], p[(i + 1) % 4], t, t, tile, { cell: T.tile, su: 2.4, sv: 2.4 }); }
  const ship = kit.paint(160, 128, g => { g.fillStyle = '#9fc3c6'; g.fillRect(-3, -3, 166, 134); g.fillStyle = '#7ba7ad'; g.fillRect(-3, 98, 166, 34); g.fillStyle = '#6a5138'; g.beginPath(); g.moveTo(30, 88); g.lineTo(136, 88); g.lineTo(118, 108); g.lineTo(44, 108); g.fill(); g.fillStyle = '#eee6d2'; for (const [x, h] of [[42, 46], [72, 62], [102, 50]]) for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x, 84 - k * h / 3); g.quadraticCurveTo(x + 32, 76 - k * h / 3, x + 22, 84 - (k + .85) * h / 3); g.lineTo(x + 2, 84 - (k + .85) * h / 3); g.fill(); } g.strokeStyle = '#5a4530'; g.lineWidth = 2; for (const x of [44, 74, 104]) { g.beginPath(); g.moveTo(x, 90); g.lineTo(x, 16); g.stroke(); } });
  at(1.5, 0, -11, -Math.PI / 2, () => panel(-2.4, 2.4, 6.2, 9.8, .05, '#ffffff', { cell: ship })); panel(2, 6, 7.6, 9.8, -7.94, '#ffffff', { cell: ship });
  // sheds and boards along the pavement
  box(0, 6.5, -.5, 3.2, -8, 1, '#7d8286'); quad([-.2, 3.1, 1.9], [6.5, 3.1, 1.9], [6.5, 4, -3], [-.2, 4, -3], '#4a4e52'); for (const x of [0, 2.6, 5.9]) box(x, x + .6, 0, 2.9, 1, 1.35, '#d9dcd8'); folding(3.2, 5.9, 2.4, 1.06, '#3f4346');
  board(.3, 2.3, .5, 2, 1.45, '#2c7a52', (g, w, h) => { word(g, 'Green', w / 2, h * .32, h * .24, '#eef4e2', { style: 'italic bold', font: 'Georgia, serif' }); word(g, 'Garden', w / 2, h * .62, h * .24, '#eef4e2', { style: 'italic bold', font: 'Georgia, serif' }); });
  board(3, 6, 3.05, 1.25, 1.95, '#1c1420', (g, w, h) => { word(g, 'Lẩu Bò Mông Cổ', w / 2, h * .34, h * .36, '#ff5a6e', { w: w * .92 }); word(g, 'ĐÁ NGON CÒN RẺ', w / 2, h * .74, h * .26, '#ffd23c', { w: w * .9 }); g.strokeStyle = '#ff3a50'; g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10); });
  // ground floor under the loggia
  box(6.5, 16, -.5, 3.4, -.6, .9, '#d4d9da'); folding(7, 11, 2.6, .95, '#a9b2b6'); pane(12, 15.4, .3, 2.3, .95);
  board(6.8, 12.4, 2.75, 1.7, 1.15, '#cfe2ea', (g, w, h) => { word(g, 'ÚT LỰC', w / 2, h * .42, h * .56, '#1f5f9a', { edge: '#ffffff' }); g.fillStyle = '#5b87a8'; g.fillRect(w * .12, h * .76, w * .76, h * .07); });
  T.stop(0, -8, 0, 1.4, 16, 1.4, 16, -14);

  // --- white block
  const ring = plan.houses[3].ring, pts = []; for (let i = 0; i < ring.length; i += 2) pts.push(L([ring[i], ring[i + 1]]));
  const white = '#f4f5f3', H = 31, F = 3.44, wall = (p, q, f) => { const [a, b] = p, [d, e] = q, W = Math.hypot(d - a, e - b) / 2; at((a + d) / 2, 0, (b + e) / 2, Math.atan2(b - e, d - a), () => f(-W, W)); };
  T.plan(pts, -1, H, white);
  // one storey: recessed balcony with glass rail, dark louvre, small window
  const storey = kit.paint(360, 144, g => { g.fillStyle = white; g.fillRect(-3, -3, 366, 150); const bal = x => { g.fillStyle = '#4d5458'; g.fillRect(x, 16, 100, 118); g.fillStyle = '#2f3437'; g.fillRect(x, 16, 34, 74); g.fillStyle = '#8ea3ab'; g.fillRect(x + 42, 30, 50, 96); g.fillStyle = '#5f7680'; g.fillRect(x + 66, 30, 3, 96); g.fillStyle = '#c9d8dccc'; g.fillRect(x, 88, 100, 46); g.fillStyle = '#ffffff'; g.fillRect(x, 85, 100, 4); }; bal(16); bal(132); g.fillStyle = '#5d6a70'; g.fillRect(268, 36, 62, 48); g.fillStyle = '#a5b4ba'; g.fillRect(272, 40, 26, 40); g.fillRect(302, 40, 24, 40); g.fillStyle = '#00000012'; g.fillRect(-3, 0, 366, 3); });
  const plain = T.window(white, { glass: '#7d929b', frame: '#5d6a70', w: .42, h: .4 });
  wall(pts[2], pts[1], (l, r) => panel(l, r, F, H, .05, '#ffffff', { cell: storey, su: r - l, sv: F }));
  wall(pts[3], pts[2], (l, r) => panel(l, r, F, H, .05, '#ffffff', { cell: storey, su: 10, sv: F }));
  wall(pts[1], pts[0], (l, r) => {
    for (let k = 1; k < 9; k++) { const y = k * F; panel(l, r, y, y + F, .05, '#ffffff', { cell: k % 2 ? storey : storey, su: 8.8, sv: F }); for (const x of [l + .3, r - 5.2]) { box(x, x + 4.9, y, y + .2, 0, 1.2, white); T.rail(x, x + 4.9, y + .2, 1.18, .95, '#c4d3d8'); } }
    box(l, r, 0, F, 0, .1, '#3a3f43'); pane(l + 1, l + 7, .1, 2.7, .12); pane(r - 7, r - 1, .1, 2.7, .12); box(l, r, F - .3, F, 0, 1.6, '#e4e6e4');
  });
  for (const [i, j] of [[0, 5], [5, 4], [4, 3]]) wall(pts[i], pts[j], (l, r) => { if (r - l > 6) panel(l, r, F, H, .05, '#ffffff', { cell: plain, su: 4.4, sv: F }); });
  // roof terrace: glass rail, set-back rooms, white frame
  for (const [i, j] of [[1, 0], [2, 1], [3, 2]]) wall(pts[i], pts[j], (l, r) => { T.rail(l, r, H, 0, 1.1, '#c4d3d8'); });
  const [ax, az] = pts[1], [bx] = pts[0]; box(ax + 2, bx - 3, H, H + 3.2, az - 22, az - 9, '#e6e8e6');
  for (const z of [az - 1.2, az - 7]) for (const x of [ax + .8, (ax + bx) / 2, bx - 1.4]) box(x, x + .5, H, H + 3.4, z, z + .5, white); for (const z of [az - 1.2, az - 7]) box(ax + .8, bx - .9, H + 3.3, H + 3.8, z, z + .5, white); for (const x of [ax + .8, bx - 1.4]) box(x, x + .5, H + 3.3, H + 3.8, az - 7, az - .7, white);
  return T.root;
};
