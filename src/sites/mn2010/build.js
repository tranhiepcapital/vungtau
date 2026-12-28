// Low wall with children painted on yellow and blue, mint houses behind, free-parking board; further north the white posts and railings of the next yards.
// Guessed: the drawings themselves, the rear houses.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, on, box, panel, sign, fence, roof, window, bars, pack } = street(kit), mint = '#a9dcc4', w = window(mint, { w: .5, h: .5, bars: 2, rail: '#f2f6f2' });
  const mural = kit.paint(768, 96, g => {
    g.fillStyle = '#f0d67a'; g.fillRect(-3, -3, 774, 102); g.fillStyle = '#8fc6e2'; g.fillRect(-3, -3, 774, 34); g.fillStyle = '#5fa656'; for (let x = 0; x < 768; x += 22) { g.beginPath(); g.arc(x, 34 + (x % 5) * 2, 15, 0, 7); g.fill(); } g.fillStyle = '#f3dc86'; g.fillRect(-3, 42, 774, 60);
    for (let i = 0; i < 9; i++) { const x = 40 + i * 84, c = ['#d8452f', '#2f7fc4', '#e88fb0', '#f08a2c'][i % 4]; g.fillStyle = c; g.fillRect(x - 9, 48, 18, 20); g.fillRect(x - 9, 68, 6, 14); g.fillRect(x + 3, 68, 6, 14); g.fillRect(x - 17, 49, 34, 5); g.fillStyle = '#f2c9a2'; g.beginPath(); g.arc(x, 38, 10, 0, 7); g.fill(); g.fillStyle = '#3a2a22'; g.beginPath(); g.arc(x, 35, 10, 3.1, 6.3); g.fill(); g.fillStyle = '#4f9a48'; g.beginPath(); g.moveTo(x + 32, 92); g.lineTo(x + 38, 72); g.lineTo(x + 46, 92); g.fill(); g.fillStyle = '#e4502f'; g.beginPath(); g.arc(x + 52, 82, 5, 0, 7); g.fill(); }
  });
  const mesh = bars('#c9d0cc', 6), wall = (l, r, art) => { box(l, r, -.5, 1.45, -.1, .1, '#eceade'); if (art) panel(l, r, .12, 1.4, .115, white, { cell: mural, su: Math.max(12, (r - l) / 2), sv: 1.28 }); panel(l, r, 1.45, 2.3, 0, white, { cell: mesh, kind: 'cut', su: 2.4, sv: .85 }); };
  wall(-2.6, 10, true); wall(10, 23, false); wall(-27, -9.6, true); for (const x of [-9.4, -3]) { box(x - .35, x + .35, -.5, 2.9, -.35, .35, '#8ecbe0'); box(x - .45, x + .45, 2.9, 3.1, -.45, .45, white); } sign('70B', -3.25, -2.75, 1.8, .4, .37, '#e4eef0', '#26282a');
  box(-13.8, -9.8, -.5, 2.9, -3.6, -.6, mint); roof(-14.6, -9, -4.4, .1, 2.95, 1.1, '#c98f74'); sign(['PHƯỜNG 3', 'BÃI ĐẬU XE MIỄN PHÍ', 'CUỐI TUẦN, LỄ TẾT', 'CHO DU KHÁCH'], -12.2, -10, 1.6, 1.1, .16, '#1f3f9a');
  box(9, 20, 1.3, 2.7, -1.6, -.5, '#2360b0'); box(0, 9, 1.3, 2.5, -1.6, -.6, '#2f5a44');
  box(-28, -14, -.6, 7, -24, -9, mint); panel(-28, -14, .3, 7, -8.96, white, { cell: w, su: 3.5, sv: 3.4 }); roof(-28.6, -13.4, -24.6, -8.2, 7, 1.8, '#d8d4c8', { inset: 0, under: mint });
  box(-14, 24, -.6, 7, -36, -29, mint); panel(-14, 24, .3, 7, -28.96, white, { cell: w, su: 3.8, sv: 3.4 }); box(-14.4, 24.4, 7, 7.4, -36.4, -27.8, '#eef4f0'); for (let x = -13; x < 24; x += 4) box(x, x + .4, 0, 7, -28.2, -27.8, '#f1f6f3');
  // yards to the north
  const spear = bars('#d9dcd8', 7), slab = kit.paint(96, 64, g => { g.fillStyle = '#7f8a8c'; g.fillRect(-3, -3, 102, 70); g.fillStyle = '#eceeec'; for (let y = 4; y < 64; y += 9) g.fillRect(-3, y, 102, 4); g.fillRect(-3, -3, 5, 70); g.fillRect(46, -3, 4, 70); });
  on([-232.37, -1070.53], [-248.81, -1034.99], (l, r) => fence(l, r, 0, { base: .5, h: 1.9, post: 3.1, w: .36, col: '#f1f0ea', wall: '#c9c6ba', cell: spear }));
  on([-222.19, -1093.36], [-232.37, -1070.53], (l, r) => fence(l, r, 0, { base: .45, h: 1.75, post: 3.6, w: .3, col: '#e4e2da', wall: '#c4c1b4', cell: slab, solid: true }));
  on([-214.86, -1109.80], [-222.19, -1093.36], (l, r) => fence(l, r, 0, { base: 1.7, h: 1.9, post: 4, w: .3, col: '#e9e7df', wall: '#e6e4dc' })); on([-252.22, -1027.70], [-262.3, -1005.18], (l, r) => fence(l, r, 0, { base: .5, h: 1.8, post: 3.1, w: .3, col: '#dfe8dc', wall: '#c9c6ba', cell: bars('#5f9a78', 7) }));
  return pack();
};
