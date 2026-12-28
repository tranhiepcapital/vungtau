// Seen: walls, gates, boards, awning with coloured scallops, lamps on the posts, hedge at the foot. Guessed: the buildings behind the walls, what stands north of the brown gate.
import { row } from '../binhgia.js';

export default kit => {
  const T = row(kit), { box, panel, pane, sign, at, roller, folding, board, word, awning, stop } = T, tan = '#e0b271', dark = '#c99a5c', white = '#f1f1ec';
  // 107: two storeys, open gallery upstairs, on the corner of the alley
  box(-8.7, 0, -.5, 3.4, -11, 0, tan); box(-8.7, 0, 3.4, 4.7, -11, .25, tan); box(-8.7, 0, 4.7, 7.6, -11, -1.3, dark); box(-9, .5, 6.9, 7.9, -11.2, .7, tan); for (const x of [-8.7, -4.6, -.35]) box(x, x + .35, 4.7, 6.9, -.2, .2, tan);
  pane(-8, -5, 4.9, 1.8, -1.25); pane(-4, -1, 4.9, 1.8, -1.25); roller(-8.3, -4.6, 0, 2.7, .05, '#e2d39c'); roller(-4.2, -.4, 0, 2.7, .05, '#e2d39c');
  awning(-8.7, 0, 2.75, 1.3, .05, '#9fb0a0', { text: 'CỬA HÀNG 107 BÌNH GIÃ', fg: '#a8302a', drop: .45 });
  const shop = (l, r, z) => board(l, r, 3.5, 1.15, z, '#f1eee4', (g, w, h) => { word(g, '107 BÌNH GIÃ', w * .34, h * .56, h * .4, '#c42f2a', { w: w * .6 }); word(g, 'THIẾT BỊ ĐIỆN - NƯỚC', w * .8, h * .38, h * .2, '#2c5a92', { w: w * .36 }); word(g, 'ĐỒ GIA DỤNG', w * .8, h * .68, h * .2, '#2c5a92', { w: w * .36 }); });
  shop(-8.5, -.2, .4);
  at(0, 0, -5.5, Math.PI / 2, () => {
    folding(-5.2, -1.6, 2.7, .05, '#e2d39c'); folding(-1.2, 2.4, 2.7, .05, '#e2d39c'); folding(2.8, 5.3, 2.7, .05, '#e2d39c'); awning(-5.5, 5.5, 2.75, .9, .05, '#c9c6b8', { drop: .3 }); box(-5.5, 5.5, 3.3, 4.7, 0, .15, tan);
    board(-1.6, 4.6, 3.5, 1.3, .3, '#1d1e20', (g, w, h) => { word(g, 'KUROBUSHI', w * .3, h * .45, h * .34, '#e9e7df', { w: w * .5 }); word(g, 'SƠN PHUN CAO CẤP', w * .76, h * .36, h * .24, '#e2c23c', { w: w * .42 }); word(g, 'SƠN XE MÁY', w * .76, h * .7, h * .2, '#e9e7df', { w: w * .4 }); });
    board(1.2, 5, 4.9, 1.9, .3, '#1d4f8f', (g, w, h) => { g.fillStyle = '#e8e9e6'; g.beginPath(); g.moveTo(w * .55, -4); g.lineTo(w + 4, -4); g.lineTo(w + 4, h * .5); g.fill(); word(g, 'KANSAI', w * .5, h * .5, h * .3, '#ffffff', { w: w * .7 }); word(g, 'PAINT', w * .42, h * .78, h * .2, '#ffffff'); });
    pane(-5, -.2, 5, 1.7, .06);
  });

  // kindergarten: white wall with pierced panels, green gate, name on the wall
  const holes = kit.paint(96, 72, g => { g.fillStyle = white; g.fillRect(-3, -3, 102, 78); g.fillStyle = '#76838a'; for (let y = 0; y < 6; y++) for (let x = 0; x < 8; x++) { const a = x * 12 + 6, b = y * 12 + 6; g.beginPath(); g.moveTo(a, b - 4); g.lineTo(a + 4, b); g.lineTo(a, b + 4); g.lineTo(a - 4, b); g.fill(); } });
  box(9.5, 12.2, -.5, 2.2, -1.6, -1.4, white); box(14.2, 19.2, -.5, 2.2, -1.6, -1.4, white); for (const x of [12, 14.1]) box(x, x + .3, 0, 2.5, -1.7, -1.3, white); box(12.3, 14.1, .1, 2, -1.55, -1.48, '#3c7a5a'); T.rail(12.3, 14.1, .1, -1.46, 1.9, '#5fa382');
  panel(14.8, 16.6, .8, 1.9, -1.39, '#ffffff', { cell: holes }); panel(17, 18.8, .8, 1.9, -1.39, '#ffffff', { cell: holes }); panel(9.8, 11.6, .8, 1.9, -1.39, '#ffffff', { cell: holes }); stop(9.5, -1.7, 19.2, -1.7, 19.2, -1.3, 9.5, -1.3);
  panel(11.2, 15, 2.35, 3.85, -1.3, '#ffffff', { cell: kit.paint(380, 150, g => { g.clearRect(0, 0, 380, 150); g.textAlign = 'center'; g.textBaseline = 'middle'; word(g, 'MẦM NON', 70, 28, 30, '#d42f36', { edge: '#ffffff', w: 130 }); const c = ['#1f4f9f', '#d42f36', '#2f8a4a', '#1f4f9f', '#e08a24', '#d42f36', '#2f8a4a', '#1f4f9f', '#e08a24', '#d42f36'], t = 'KIDDIETOWN'; for (let i = 0; i < 10; i++) word(g, t[i], 26 + i * 36.5, 84, i === 0 || i === 6 ? 78 : 60, c[i], { edge: '#ffffff', line: 12 }); word(g, 'INTERNATIONAL KINDERGARTEN', 190, 134, 20, '#3a5f9a', { edge: '#ffffff', line: 6 }); }), kind: 'cut', glow: .6 });
  box(9.5, 19, -.5, 6.4, -24, -9, '#d9b88a'); for (const x of [10.5, 13, 15.5]) { pane(x, x + 1.6, 4, 1.5, -8.95); pane(x, x + 1.6, .9, 1.6, -8.95); }
  T.quad([14, 3, -1.9], [19.2, 3, -1.9], [19.2, 3.5, -8.8], [14, 3.5, -8.8], '#8fa0a6'); panel(14, 19.2, 2.55, 3, -1.88, '#ffffff', { cell: kit.paint(256, 24, g => { g.clearRect(0, 0, 256, 24); for (let i = 0; i < 8; i++) { g.fillStyle = ['#2f6fb4', '#3a9a5a', '#e0b83a'][i % 3]; g.beginPath(); g.arc(16 + i * 32, 0, 16, 0, Math.PI); g.fill(); g.fillRect(i * 32, 0, 32, 8); } }), kind: 'cut' });

  // GAS SP
  box(19.2, 25.2, -.5, 5.4, -12, -1.5, '#c9c8c0'); box(19.2, 25.2, 0, 2.9, -1.5, -1.35, '#1f8552'); T.box(20.4, 24, 0, 2.6, -1.36, -1.3, '#26352c'); box(19.2, 25.2, 2.9, 6.4, -1.5, -1.1, '#1f8552');
  const gas = (l, r, z) => board(l, r, 2.95, 3.4, z, '#f0f2ea', (g, w, h) => { g.fillStyle = '#17784a'; g.fillRect(-4, h * .62, w + 8, h); g.lineWidth = 10; g.strokeStyle = '#17784a'; g.strokeRect(0, 0, w, h); g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(w * .14 + h * .13 * Math.cos(i * 1.047 + .52), h * .27 + h * .13 * Math.sin(i * 1.047 + .52)); g.fill(); word(g, 'SP', w * .14, h * .27, h * .13, '#e8d23c'); word(g, 'CÔNG TY TNHH', w * .6, h * .16, h * .13, '#17784a', { w: w * .6 }); word(g, 'GAS CÔNG NGHIỆP', w * .6, h * .42, h * .17, '#c4442c', { w: w * .7 }); word(g, 'GAS', w * .22, h * .82, h * .18, '#f1e24a'); word(g, 'SP', w * .46, h * .82, h * .26, '#f1e24a'); });
  gas(19.2, 25.2, -1.05); at(25.2, 0, -3.4, Math.PI / 2, () => { gas(-2, 2, .2); box(-2, 2, 0, 2.9, 0, .1, '#1f8552'); });

  // stone fence with gilded grilles, hedge and lamps; white house behind
  const grille = kit.paint(128, 128, g => { g.clearRect(0, 0, 128, 128); g.fillStyle = '#26241c'; for (let x = 2; x < 128; x += 12) g.fillRect(x, 6, 3, 122); g.fillRect(0, 6, 128, 4); g.fillRect(0, 120, 128, 5); g.strokeStyle = '#c69a34'; g.lineWidth = 5; for (const y of [34, 92]) for (const x of [32, 96]) { g.beginPath(); g.arc(x, y, 15, 0, 5); g.stroke(); g.beginPath(); g.arc(x, y, 6, 1, 6); g.stroke(); } g.beginPath(); g.ellipse(64, 63, 12, 30, 0, 0, 7); g.stroke(); });
  const stone = '#ded8c8', n = 7, d = 23.6 / n; for (let i = 0; i <= n; i++) { const x = 26 + i * d; box(x - .35, x + .35, -.5, 2.9, -2, -1.3, stone); box(x - .5, x + .5, 2.9, 3.05, -2.15, -1.15, '#efeadd'); T.cyl(x, 3.05, 3.45, -1.65, .04, .04, 5, '#3a3428'); T.cyl(x, 3.45, 3.85, -1.65, .1, .2, 6, '#d9b866', { glow: .3 }); if (i < n) { box(x + .35, x + d - .35, -.5, .95, -1.85, -1.45, stone); panel(x + .35, x + d - .35, .95, 2.75, -1.65, '#ffffff', { cell: grille, kind: 'cut', su: 1.4, sv: 1.8 }); } }
  for (let i = 0; i < 12; i++) T.crown(27 + i * 1.95, .55, -1, 1.1, .35, .4, 8, .42, T.pic.leaves([88, 132, 48], 220 + i), '#ffffff', { fine: true }); box(26, 49.6, -.1, .4, -1.35, -.5, '#8f887a'); stop(25.2, -2, 50, -2, 50, -.6, 25.2, -.6);
  box(27, 51, -.5, 9.4, -30, -9, white); box(26.7, 51.3, 9.4, 9.8, -30, -8.6, '#ffffff'); for (const y of [1, 4.2, 7]) for (let i = 0; i < 6; i++) if (i % 2 || y > 1) { box(28.3 + i * 3.8, 29.9 + i * 3.8, y, y + 1.7, -9, -8.95, '#7d8c92'); box(28.1 + i * 3.8, 30.1 + i * 3.8, y - .15, y, -9, -8.8, '#ffffff'); }
  // brown gate, then the shop with a black board and a yellow awning
  box(51.3, 66, -.5, 7.4, -30, -2.6, '#d9d6cc'); box(51.5, 55.6, .05, 2.8, -1.7, -1.55, '#5c3428'); T.rail(51.5, 55.6, .1, -1.5, 2.6, '#7a4a38'); box(51.3, 56, 2.8, 3.1, -2.6, -1.2, '#8d9092'); awning(51.3, 66, 3.6, 2.3, -2.5, '#e2cf6a', { stripe: '#d9b83c', drop: .35 });
  roller(56.6, 60.6, 0, 2.9, -2.5, '#c4c2b6'); roller(61.4, 65.4, 0, 2.9, -2.5, '#c4c2b6'); box(56, 56.6, 0, 3.4, -2.6, -2.2, '#26282a'); box(56, 66, 4.6, 6.6, -2.6, -2.2, '#1f2a2c'); pane(57, 60, 3.6, .8, -2.5);

  // 620028187517696. Tường chạy dọc sân, cổng trắng phía bắc có mái ngói.
  T.on([834.4, -1911.17], [852.8, -1919.68], (l, r) => {
    box(l, r - 4, -.26, 2.76, -.2, 0, '#e3eae3');
    for (const [y, h] of [[0, .72], [2.64, .12]]) box(l, r - 4, y, y + h, 0, .04, '#409e79');
    folding(r - 4, r, 2.84, 0, '#eae9db');
    for (const x of [r - 4, r]) box(x - .18, x + .18, -.2, 3, -.3, .18, white);
    T.roof(r - 4.4, r + .4, -1.1, .64, 3, .53, '#ad6248');
    stop(l, -.2, r, -.2, r, 0, l, 0);
  });
  return T.root;
};
