// Seen: every front and board below, the balconies with wooden soffits, grey stone panels between the windows of the pale green house, plants on its roof.
// Guessed: depths, back walls, heights (counted storeys). The Tết notice under Long Châu's board is left out.
import { row } from '../binhgia.js';
export const logos = ['longchau-full-w', 'winmart-word-w', 'winmart-word-c'];

const own = kit => {
  const T = row(kit), { box, panel, pane, sign, at, roller, folding, awning, board, word, rail } = T, blue = '#1f4da0', cream = '#f1efe8';
  // Long Châu, five storeys
  at(-14, 0, -3.7, 0, () => {
    const l = -4.1, r = 4.1; box(l, r, -.5, 17, -10.8, 0, cream); box(l, r, 17, 17.7, -10.8, -10.6, cream); box(l, r, 0, 3, 0, .06, '#e8e2cc');
    for (const [a, b] of [[-3.7, -1.5], [-.9, 1.2], [1.8, 3.6]]) roller(a, b, 0, 2.8, .08); for (const x of [-4.1, -1.5, 1.2, 3.6]) box(x, x + .55, 0, 3, 0, .25, blue);
    T.logo('longchau-full-w', 'LONG CHÂU', l, r, 3.3, 2.5, .3, blue); box(l, r, 3, 3.3, .05, .3, '#c81f3a'); sign('CÔNG TY DƯỢC PHẨM FPT PHARMA', l, r, 5.9, 1.5, .28, blue); box(l, r, 5.8, 7.4, 0, .26, blue);
    box(l - .2, l + .35, 5, 9.4, .1, 1.1, blue); at(l + .08, 0, .6, Math.PI / 2, () => sign(['L', 'O', 'N', 'G', '', 'C', 'H', 'Â', 'U'], -.45, .45, 5.1, 4.1, .3, blue));
    for (const y of [7.6, 10.8, 14]) { box(l, r, y, y + .22, 0, 1.3, '#f4f2ec'); panel(l, r, y - .01, y, 1.31, '#7a4a30'); T.floor(l, r, 0, 1.3, y - .02, '#7a4a30'); rail(l, r, y + .25, 1.28, .9, '#b9c4c8'); pane(-3.4, -.6, y + .3, 2.2, .04); pane(.4, 3.2, y + .3, 2.2, .04); }
    // the side towards alley 183
    at(4.1, 0, -5.4, Math.PI / 2, () => {
      box(-5.4, 5.4, 0, 3, 0, .05, blue); roller(-4.6, -1.6, 0, 2.8, .08); roller(-1, 3, 0, 2.8, .08); box(-5.4, 5.4, 3, 3.45, 0, .2, '#c81f3a'); sign('GIAO HÀNG TẬN NƠI', -5.2, 0, 3.02, .4, .21, '#c81f3a');
      T.panel(-5.4, -2.4, 3.45, 7.5, .25, '#ffffff', { cell: kit.sign(['NHÀ', 'THUỐC', 'LONG', 'CHÂU'], { w: 220, h: 300, bg: blue, fg: '#ffffff' }), glow: .85 }); box(-5.4, -2.4, 3.45, 7.5, 0, .24, blue);
      for (const y of [4.6, 8.2, 11.4, 14.4]) { if (y > 5) pane(-4.6, -3.3, y, 1.7, .04); pane(1, 3.6, y, 1.6, .04); } for (const y of [10.4, 13.6]) box(-3, 5.4, y, y + .3, 0, .12, '#8b969c');
    });
  });
  // HỦ TIẾU: a slot between the alley and the tiled garage
  at(-1.1, 0, -1, 0, () => {
    box(-.9, 1.1, -.5, 5.2, -4, -.1, '#c9c7bd'); folding(-.8, 1, 2.6, .02, '#8f8d86'); awning(-.9, 1.1, 2.75, 1.4, 0, '#8fd0ae', { text: 'HỦ TIẾU MÌ - BÁNH CANH', fg: '#c23a2a' });
    board(-.9, 1.1, 3.7, 2.2, .3, '#a9dcc0', (g, w, h) => { for (const [x, c] of [[.2, '#c4512c'], [.5, '#e0a83c'], [.8, '#b8452e']]) { g.fillStyle = '#f4f4ee'; g.beginPath(); g.arc(w * x, h * .22, w * .14, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(w * x, h * .22, w * .105, 0, 7); g.fill(); } word(g, 'HỦ TIẾU NAM VANG', w / 2, h * .58, w * .115, '#1c6a48', { w: w * .94 }); word(g, 'MÌ - BÁNH CANH', w / 2, h * .8, w * .105, '#1c6a48', { w: w * .9 }); }, 90);
  });
  // tiled garage, then the tailor
  box(0, 8.7, -.5, 4.4, -30, 0, '#d8d5ca'); box(0, .55, 0, 3.3, 0, .4, '#5c3a30'); roller(.55, 4.3, 0, 3, .1, '#d2cfc4'); box(4.3, 4.6, 0, 3.3, 0, .4, '#5c3a30');
  T.quad([-.2, 3.2, 1.2], [4.8, 3.2, 1.2], [4.8, 4.3, 0], [-.2, 4.3, 0], '#d0733c', { cell: T.tile, su: 2.4, sv: 2.4 }); box(-.2, 4.8, 3.05, 3.2, 0, 1.2, '#efede6');
  folding(5.6, 7.9, 2.6, .1, '#2f86a4'); box(4.9, 5.6, .2, 2.5, 0, .12, '#c9c23a'); box(7.9, 8.6, .2, 2.5, 0, .12, '#b9c24a'); awning(4.7, 8.7, 2.9, 1.1, .05, '#dfe0d6', { text: 'NHÀ MAY TIỀN', fg: '#3a3c40' });
  // 1187037542789026, 1057362032822843. Chỉ bảng trên có dòng Fashion Designing.
  sign('TIỀN', 4.8, 8.45, 3.44, .88, .32, '#eeeee6', '#343234');
  board(5.2, 7.94, 4.4, 1.24, .26, '#f2f2ec', (g, w, h) => { word(g, 'TIỀN', w * .46, h * .4, h * .62, '#26282c', { font: 'Georgia, serif', w: w * .6 }); word(g, 'Fashion Designing', w * .56, h * .82, h * .22, '#3a3c42', { w: w * .7 }); });

  // the pale green corner house with WinMart+
  const green = '#cfe3cf', stone = kit.paint(96, 96, g => { g.fillStyle = '#7f838c'; g.fillRect(-3, -3, 102, 102); for (let j = 0; j < 12; j++) for (let i = 0; i < 4; i++) { g.fillStyle = ['#6d717b', '#8d9199', '#767a84', '#9a9da4'][(i * 7 + j * 5) % 4]; g.fillRect(i * 24 + (j % 2) * 10, j * 8, 22, 7); } });
  const upper = (l, r) => { const n = Math.round((r - l) / 3.4), d = (r - l) / n; for (let i = 0; i < n; i++) for (const y of [5.2, 7.9]) { const x = l + i * d; T.quad([x + .35, y, .05], [x + 1.75, y, .05], [x + 1.75, y + 1.7, .05], [x + .35, y + 1.7, .05], '#ffffff', { cell: win }); panel(x + 2.05, x + 3.05, y - .3, y + 2, .04, '#ffffff', { cell: stone, su: 1, sv: 1 }); } };
  const win = kit.paint(96, 112, g => { g.fillStyle = '#ffffff'; g.fillRect(-3, -3, 102, 118); g.fillStyle = '#b9c8cc'; g.fillRect(7, 7, 38, 98); g.fillRect(51, 7, 38, 98); g.fillStyle = '#ffffff'; for (let y = 22; y < 105; y += 16) g.fillRect(5, y, 86, 2); for (const x of [18, 32, 62, 76]) g.fillRect(x, 5, 2, 102); });
  at(14.25, 0, -.5, 0, () => {
    const l = -5.25, r = 5.25; box(l, r, -.5, 10.4, -13.5, 0, green); box(l, r, 10.4, 10.6, -13.5, .25, '#f4f6f0'); T.rail(l, r, 10.6, .1, .95, '#3c4640'); upper(l, r); box(l, r, 0, 4.6, 0, .05, '#f0f1ec');
    roller(-4.4, -1.6, .3, 2.5, .1, '#7fae98'); panel(-1.4, -.4, .4, 2.8, .1, '#ffffff', { cell: kit.paint(64, 150, g => { g.fillStyle = '#e8efe0'; g.fillRect(-2, -2, 68, 154); for (let i = 0; i < 14; i++) { g.fillStyle = ['#d0402c', '#5a9a3a', '#e2a02c', '#3a7a34'][i % 4]; g.beginPath(); g.arc(12 + i * 13 % 44, 84 + i * 17 % 60, 9, 0, 7); g.fill(); } }) }); roller(0, 4.6, .3, 2.5, .1, '#7fae98');
    awning(l, r, 2.9, .9, .05, '#3f6f9c', { stripe: '#eef0ea', drop: .3, rise: .4 });
    box(l, r, 3.3, 4.95, 0, .5, '#c8202f'); panel(-.2, r - .1, 3.75, 4.8, .52, '#5b5f61'); T.logo('winmart-word-w', 'WinMart+', l, -.3, 3.6, 1.25, .53, '#c8202f'); box(l, r, 3.3, 3.62, .5, .53, '#f2f2ee'); sign('WinMart+', .4, 2.4, 3.33, .26, .54, '#f2f2ee', '#c8202f');
    // 2235086716888305. Diềm đỏ ôm góc, mép mái trắng cong.
    const corner = [[r - 1, 0], [r - 1, .66], [r - .3, .64], [r + .24, .48], [r + .48, .21], [r + .5, -.35], [r + .5, -1], [r, -1]];
    T.plan(corner, 3.3, 4.95, '#bd3036');
    T.plan(corner, 10.4, 10.64, '#f6f6f0');
    // towards Lê Phụng Hiểu
    at(5.25, 0, -6.75, Math.PI / 2, () => { upper(-6.75, 6.75); box(-6.75, 6.75, 10.4, 10.6, 0, .25, '#f4f6f0'); T.rail(-6.75, 6.75, 10.6, .1, .95, '#3c4640'); box(-6.75, -3.4, 3.3, 4.95, 0, .3, '#c8202f'); roller(-6, -3.6, .3, 2.5, .05, '#7fae98'); pane(-2, 0, 1, 1.5, .04); pane(2, 4, 1, 1.5, .04); });
    for (let i = 0; i < 6; i++) T.crown(-4.6 + i * 1.8, 11.1, -.5, .7, .5, .5, 7, .4, T.pic.leaves([84, 120, 50], 240 + i), '#ffffff', { fine: true });
  });

  // QUÁN TRANG on the other corner
  at(30.1, 0, 1.9, 0, () => {
    box(-3, 3, -.5, 3.5, -3.82, 0, '#d9d8cd'); roller(-1.2, 2.7, 0, 2.6, .05, '#cfc7ac'); panel(-2.2, -1.4, .3, 2.6, .06, '#ffffff', { cell: kit.sign(['BÚN', 'BÁNH', 'ĐA', 'NGAN', 'GÀ'], { w: 72, h: 200, bg: '#d8c03a', fg: '#b03024' }) });
    awning(-3, 3, 2.75, .65, .05, '#d5dcc6', { text: 'BÚN MIẾN BÁNH ĐA - NGAN, GÀ', fg: '#35506a', drop: .55 });
    board(-3, 3, 3.6, 2.1, .25, '#ece58e', (g, w, h) => { g.fillStyle = '#17603f'; g.fillRect(-4, -4, w * .33, h + 8); word(g, 'QUÁN', w * .16, h * .32, h * .28, '#f2efc0', { w: w * .28 }); word(g, 'TRANG', w * .16, h * .66, h * .28, '#f2efc0', { w: w * .29 }); word(g, 'MIẾN MĂNG NGAN - BÚN GÀ', w * .66, h * .33, h * .34, '#c8332a', { w: w * .62 }); word(g, 'CÁC MÓN NGAN, GÀ', w * .66, h * .72, h * .27, '#1d4f86', { w: w * .6 }); });
    at(-3, 0, -1.91, -Math.PI / 2, () => { box(-1.91, 1.91, 0, .5, 0, .06, '#8f9490'); });
  });

  // 1828456334582997. Hải Vy, biển xanh phía trên bạt chữ trắng.
  T.on([1070.9, -2020.3], [1077.8, -2023.9], (l, r) => {
    folding(l + .25, r - .22, 2.7, 0, '#889c88');
    box(l, r, 2.66, 4.55, -.35, 0, '#253965');
    awning(l, r, 2.96, .94, .06, '#f8f4e6', { text: 'HẢI VY GỘI ĐẦU MASSAGE', fg: '#493832', drop: .57 });
    box(l, r, 3.39, 3.61, .08, .45, '#edd4ac');
  });
  // 1535961207118031. Cửa gỗ và mái sọc cạnh nhà trắng.
  T.on([1051.4, -2013.3], [1058.4, -2016.6], (l, r) => {
    box(l, r, -.24, 3.68, -1.65, .23, '#e9e8e1');
    folding(l + .3, r - .3, 2.8, .3, '#80674d');
    awning(l, r, 2.9, 1, .31, '#718494', { stripe: '#eeeae0', rise: .42 });
  });
  return T.root;
};
export default own;
