// Guessed: the hall behind the trees, what stands on the pink board.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, on, box, panel, sign, fence, flag, bars, hedge, drape, pack } = street(kit), yel = '#e9cd8a', blue = '#b9d3e6', stone = '#6c6e6c', dark = bars('#6d777a', 9), fold = bars('#5b5f60', 6);
  const f = { base: .65, h: 2.05, post: 3.7, w: .34, col: blue, cap: white, wall: stone, cell: dark }, line = (...p) => { for (let i = 1; i < p.length; i++) on(p[i - 1], p[i], (l, r) => fence(l, r, 0, f)); };
  line([-201.4, -1120.4], [-203.5, -1120.06], [-210.46, -1115.5], [-214.6, -1109.9]); line([-133.39, -1130.57], [-165.3, -1145.08], [-179.56, -1148.06], [-186.36, -1147.46], [-190.63, -1142.79]);
  drape([[-16, .2], [10, .5], [14.6, 2.6], [21, 6.8], [21, 9.4], [-16, 9.4]], .05, white, { cell: kit.paint(96, 96, g => { g.fillStyle = '#9a9ea2'; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#82868b'; for (let i = 0; i < 4; i++) { g.fillRect(i * 24, -3, 1.5, 102); g.fillRect(-3, i * 24, 102, 1.5); } g.fillStyle = '#c9ae72'; g.fillRect(-3, 66, 102, 14); }), su: 3 });
  for (const x of [-3.9, 1.6, 3.2]) { box(x - .42, x + .42, -.5, 2.7, -.42, .42, yel); box(x - .43, x + .43, -.5, .6, -.43, .43, stone); } panel(-3.5, 1.2, .05, 1.3, 0, white, { cell: fold, kind: 'cut', su: 1.6, sv: 1.25 }); panel(2, 2.8, .1, 2, 0, white, { cell: dark, kind: 'cut', su: .8, sv: 1.9 });
  box(3.7, 8, -.5, 3.1, -3.4, .3, yel); box(4.2, 7.5, .7, 2.7, -3.3, .36, blue); box(4.2, 7.5, -.4, .7, -3.3, .37, stone); panel(4.7, 7, 1.2, 2.3, .39, white); panel(4.8, 6.9, 1.27, 2.23, .4, '#71858c', { glow: .4 }); box(3.5, 8.2, 3.1, 3.3, -3.6, .5, yel);
  box(-9.2, -4.6, -.4, 2.3, -.25, .1, '#d9e4ec'); sign(['HỘI TRƯỜNG', 'THÀNH PHỐ VŨNG TÀU'], -9, -4.8, .75, 1.4, .13, '#2b2d2b', '#e4c25a'); hedge(-9, -4.7, .55, .7, .8); flag(-2.4, 0, -4, 8.5); flag(-1, 0, -4, 8.5);
  box(-22, 14, -.6, 4.8, -52, -34, '#f1f1ee'); box(-23, 15, 4.8, 5.6, -53, -31, white); panel(-22, 14, .3, 4.4, -33.9, '#5c6a70', { glow: .2 }); for (let x = -21; x < 14; x += 5) box(x, x + 1.2, 0, 4.8, -33.8, -33, '#b5312c'); panel(-10, 6, 6.6, 10, -30, '#c98f8c'); for (const x of [-8, 4]) box(x, x + .2, 0, 6.6, -30.2, -30.1, '#77797a');
  return pack();
};
