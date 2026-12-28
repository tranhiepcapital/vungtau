// Seen: mint green front hung out over the ground floor, red strip at its east end that widens downwards and rounds in at the foot, slanted green window in it, white board
// with blue and grey letters; at the pavement a blue and white canopy with the name in red, stone gate post, cream gate of flat bars, plain white wall, name on a blue pole
// with a round red and white emblem; white east side with two blue recesses. Guessed: heights, ground floor behind the gate, roof, back. The small line above the name is unreadable.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const T = street(kit), { box, panel, quad, cyl, stop, pack, at } = T, mint = '#9cc3b7', red = '#bf2a33', blue = '#2f6fb5', L = -3.9, R = 1.3, H = 11.8, F = 4.1;
  const tiles = kit.paint(96, 96, g => { g.fillStyle = mint; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#86aea2'; g.fillRect(0, 0, 96, 1.5); g.fillRect(0, 0, 1.5, 96); });
  // body and the recessed ground floor
  box(L, R, F, H, -20, -3.6, '#eceeea'); box(L, R, -.5, F, -20, -5.6, '#dcdedb'); panel(-3.3, .7, .1, 2.9, -5.57, '#59666b', { kind: 'gloss' }); for (const x of [-2, -.6]) box(x - .04, x + .04, .1, 2.9, -5.57, -5.52, white, { fine: true });
  cyl(R - .2, -.3, F, -3.5, .11, .11, 6, blue); cyl(L + .2, -.3, F, -3.5, .11, .11, 6, blue);
  // bulging front in upright strips; the last one is the red strip, a little further out
  const edge = y => .45 - (H - y) * .05, bulge = x => -3.05 + .42 * Math.cos((x + 1.6) / 2.6 * 1.25), n = 5;
  for (let i = 0; i < n; i++) { const f = y => [i, i + 1].map(k => L + (edge(y) - L) * k / n), [a, b] = f(F), [c, d] = f(H); quad([a, F, bulge(a)], [b, F, bulge(b)], [d, H, bulge(d)], [c, H, bulge(c)], white, { cell: tiles, su: 1.2, sv: 1.2 }); quad([a, F, -3.6], [b, F, -3.6], [b, F, bulge(b)], [a, F, bulge(a)], '#7fa59a'); }
  quad([L, F, -3.6], [L, F, bulge(L)], [L, H, bulge(L)], [L, H, -3.6], mint);
  const z = -2.35, foot = [[F - .15, -.5], [F, -.16], [F + .3, 0]];       // the foot of the strip rounds back
  let p = [F - .15, z - .6]; for (const [y, d] of foot) { quad([edge(y), p[0], p[1]], [R + .05, p[0], p[1]], [R + .05, y, z + d], [edge(y), y, z + d], red); p = [y, z + d]; }
  quad([edge(p[0]), p[0], z], [R + .05, p[0], z], [R + .05, H + .2, z], [edge(H), H + .2, z], red); quad([edge(F), F, -3.6], [edge(F), F, z], [edge(H), H + .2, z], [edge(H), H + .2, -3.6], '#a3242c'); quad([R + .05, F, z - .1], [R + .05, F, -3.6], [R + .05, H + .2, -3.6], [R + .05, H + .2, z], '#a3242c');
  const slit = (m, d, col, o) => quad([edge(6.3) + .5 - m, 6.3 - m, z + d], [edge(6.3) + 1.05 + m, 6.3 - m, z + d], [edge(10.4) + .95 + m, 10.4 + m, z + d], [edge(10.4) + .4 - m, 10.4 + m, z + d], col, o); slit(.08, .02, '#e6d9b4'); slit(0, .04, '#2f8f63', { kind: 'gloss' });
  box(L, R, H, H + .25, -3.7, -3.4, '#8fb5a9');
  // board on the front
  box(-3.55, -.05, 6.35, 8.6, -2.7, -2.5, '#eef0ee'); panel(-3.5, -.1, 6.4, 8.55, -2.49, white, { glow: .35, cell: kit.paint(420, 264, g => { g.fillStyle = '#e9ebe9'; g.fillRect(-4, -4, 428, 272); g.textAlign = 'center'; g.font = 'bold 74px Arial, sans-serif'; g.fillStyle = '#2b45b4'; g.fillText('NHA KHOA', 236, 112, 330); g.font = 'bold 100px Georgia, serif'; g.fillStyle = '#565b62'; g.fillText('EVEREST', 210, 224, 396); }) });
  // east side: two blue recesses above each other
  at(R + .02, 0, -5.6, Math.PI / 2, () => { for (const y of [4.7, 8.2]) { panel(-1.3, 1.5, y, y + 2.7, 0, '#2c5272'); panel(-1.3, 1.5, y, y + .95, .03, '#e2e4e1'); box(-1.45, 1.65, y + 2.7, y + 2.85, 0, .35, white); } });

  // canopy over the gate
  box(L, 1.35, 3.05, 3.5, -.75, .2, blue); box(L, 1.35, 3.2, 3.3, .2, .23, white); box(L, 1.35, 3.5, 4.35, .08, .2, '#e4e5e2');
  panel(L + .05, 1.3, 3.52, 4.33, .21, white, { glow: .4, cell: kit.sign('NHA KHOA EVEREST', { w: 600, h: 96, bg: '#e4e5e2', fg: '#c0262c', fit: .94 }) });
  box(L, L + .5, -.4, 3.05, -.3, 0, blue); box(1.1, 1.35, -.4, 3.05, -.3, 0, blue); box(L + .5, L + 1.35, -.4, 2.45, -.4, .1, '#cdb892'); box(L + .45, L + 1.4, 2.45, 2.55, -.45, .15, '#b9a47e');
  panel(L + .75, L + 1.1, 1.95, 2.25, .11, white, { fine: true, cell: kit.sign('203', { w: 96, h: 80, bg: '#2a4c9b', fg: white }) });
  panel(L + 1.35, 1.1, .1, 2.35, -.15, white, { kind: 'cut', su: 1.8, sv: 2.25, cell: kit.paint(96, 128, g => { g.fillStyle = '#d8d0bb'; for (let i = 0; i < 9; i++) g.fillRect(-3, 4 + i * 14, 102, 8); g.fillRect(-2, 0, 7, 128); g.fillRect(91, 0, 7, 128); }) }); stop(L, -.4, 1.35, -.4, 1.35, .1, L, .1);
  // plain wall to the east
  box(1.35, 4.9, -.5, 2.5, -.2, 0, '#dfe6e4'); stop(1.35, -.2, 4.9, -.2, 4.9, 0, 1.35, 0);
  // name on the pole, read along the street
  cyl(L + .06, -.3, 6.1, .35, .05, .05, 6, blue); at(L + .06, 0, .85, Math.PI / 2, () => {
    const board = kit.paint(128, 170, g => { g.fillStyle = '#f1f1ee'; g.fillRect(-3, -3, 134, 176); g.textAlign = 'center'; g.fillStyle = '#c0262c'; g.font = 'bold 50px Georgia, serif'; g.fillText('NHA', 64, 52, 112); g.fillText('KHOA', 64, 106, 112); g.fillStyle = blue; g.fillRect(-3, 122, 134, 51); g.fillStyle = white; g.font = 'bold 30px Georgia, serif'; g.fillText('EVEREST', 64, 156, 114); });
    const badge = kit.paint(96, 96, g => { g.fillStyle = '#c0262c'; g.beginPath(); g.arc(48, 48, 47, 0, 7); g.fill(); g.fillStyle = white; g.beginPath(); g.moveTo(30, 12); g.quadraticCurveTo(70, 6, 66, 40); g.lineTo(60, 86); g.lineTo(36, 86); g.quadraticCurveTo(26, 50, 30, 12); g.fill(); });
    box(-.45, .45, 3.95, 5.15, -.07, .07, '#d5d6d2'); for (const a of [0, Math.PI]) at(0, 0, 0, a, () => { panel(-.43, .43, 3.97, 5.13, .08, white, { cell: board, glow: .35 }); panel(-.42, .42, 5.25, 6.09, .03, white, { cell: badge, kind: 'cut', glow: .3 }); });
  });
  return pack();
};
