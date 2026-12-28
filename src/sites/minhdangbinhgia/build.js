// Seen: red letters high on the north wall, barred windows, bowed balconies, brown parapet; the blue shop with a yellow oval board (its text is not legible and is left out),
// BIA SAIGON - 231 BẾN THÀNH; the green and blue board of THÁI SƠN QUÁN over folding gates. Guessed: back and south walls, depths.
import { row } from '../binhgia.js';

export default kit => {
  const T = row(kit), { box, panel, pane, sign, at, roller, folding, board, word, awning } = T, blue = '#edf2f4', trim = '#b9d2e2';
  box(0, 8.8, -.5, 14.6, -15.6, -.9, blue); box(0, 8.8, 14.6, 15.4, -15.6, -15.3, blue); box(0, .3, 14.6, 15.4, -15.6, -.9, blue); box(8.5, 8.8, 14.6, 15.4, -15.6, -.9, blue);
  const bow = d => Array.from({ length: 9 }, (_, i) => { const t = i / 8; return [8.8 * t, -.9 + d * Math.sin(Math.PI * (.12 + .76 * t))]; }), slab = (y, h, d, col) => T.plan([[0, -1], ...bow(d), [8.8, -1]].reverse(), y, y + h, col);
  slab(3.5, .35, 1.6, trim); slab(14.4, 1.1, 1.6, '#8a6a50'); box(0, 8.8, 0, 3.5, -.9, -.1, '#dfe4e6'); roller(.4, 4.1, 0, 2.7, -.05, '#9fb8b0'); roller(4.7, 8.4, 0, 2.7, -.05, '#9fb8b0');
  for (const y of [3.85, 7.4, 10.95]) { slab(y, y < 4 ? .2 : 1.1, 1.7, trim); pane(.8, 8, y + 1.15, 1.9, -.86); box(.7, 8.1, y + 2, y + 2.08, -.86, -.82, '#ffffff'); }
  // north wall
  at(0, 0, -8.2, -Math.PI / 2, () => {
    const bars = kit.paint(96, 96, g => { g.fillStyle = '#7a3f3c'; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#4a4c50'; g.fillRect(8, 14, 80, 74); g.fillStyle = '#8a5450'; g.fillRect(45, 14, 6, 74); g.fillRect(8, 36, 80, 4); for (let x = 16; x < 88; x += 10) g.fillRect(x, 40, 2, 48); });
    for (const y of [7.6, 11.1]) for (const x of [-6, -1.6, 5]) { panel(x - .75, x + .75, y, y + 1.6, .04, '#ffffff', { cell: bars }); box(x - 1, x + 1, y + 1.6, y + 1.75, 0, .14, '#a8584f'); }
    // 1717960285602187, 1766564927469320. Chữ trải ngang phía trên cửa sổ.
    board(-6.9, 5.9, 13, 2.15, .14, blue, (g, w, h) => {
      word(g, 'MINH ĐĂNG', w / 2, h * .52, h * .87, '#b63b35', { w: w * .97 });
    }, 55); box(-7.4, 7.3, 15.3, 15.45, -.2, .15, '#c4564a');
  });
  // the blue shop and the beer house to the north
  box(-7, -.05, -.5, 5, -16, -.3, '#5f9cc4'); roller(-6.4, -3.6, 0, 2.6, -.2, '#a7b6a4'); roller(-3.2, -.5, 0, 2.6, -.2, '#a7b6a4');
  panel(-7, -.05, 3, 6.4, .1, '#ffffff', { cell: kit.paint(420, 206, g => { g.fillStyle = '#3f86bd'; g.fillRect(-4, -4, 428, 214); g.fillStyle = '#e6c33a'; g.beginPath(); g.ellipse(210, 88, 176, 72, 0, 0, 7); g.fill(); g.strokeStyle = '#2a5f92'; g.lineWidth = 6; g.stroke(); }) }); box(-7, -.05, 3, 6.4, -.3, .08, '#3f86bd'); box(-6.6, -.4, 2.62, 3, 0, .5, '#e2cc3c');
  box(-16, -7.05, -.5, 4.2, -17, -.3, '#d6d4c8'); folding(-15.4, -11.4, 2.7, -.22, '#8f9390'); folding(-10.9, -7.6, 2.7, -.22, '#8f9390'); awning(-15.6, -7.4, 2.8, 1.5, -.25, '#6f7578', { drop: .3 });
  board(-15.6, -13, 3.3, 2.2, .3, '#a8262c', (g, w, h) => { word(g, 'BIA', w / 2, h * .5, h * .2, '#f1d27a'); word(g, 'SAIGON', w / 2, h * .74, h * .24, '#f6ecd2', { w: w * .9 }); g.fillStyle = '#e2b84a'; g.beginPath(); g.arc(w / 2, h * .22, h * .13, 0, 7); g.fill(); });
  board(-12.9, -7.4, 3.3, 2.2, .3, '#e6e4dc', (g, w, h) => { word(g, '231 BẾN THÀNH', w / 2, h * .35, h * .3, '#3a3c40', { w: w * .92 }); word(g, 'PHỤC VỤ CÁC MÓN NHẬU BÌNH DÂN', w / 2, h * .7, h * .14, '#8f2f2c', { w: w * .9 }); });

  // the white yard wall north of the beer house, with a round gate of white iron
  const gate = kit.paint(128, 128, g => { g.clearRect(0, 0, 128, 128); g.strokeStyle = '#eef1ee'; g.lineWidth = 5; g.strokeRect(4, 4, 120, 120); g.beginPath(); g.arc(64, 64, 52, 0, 7); g.stroke(); g.lineWidth = 3; for (const r of [16, 34]) { g.beginPath(); g.arc(64, 64, r, 0, 7); g.stroke(); } for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(64 + 16 * Math.cos(i * .524), 64 + 16 * Math.sin(i * .524)); g.lineTo(64 + 52 * Math.cos(i * .524), 64 + 52 * Math.sin(i * .524)); g.stroke(); } });
  box(-32, -16.1, -.5, 3.6, -18, -6, '#e4e6e2'); T.quad([-32.2, 3.5, -5.5], [-16, 3.5, -5.5], [-16, 4.3, -18], [-32.2, 4.3, -18], '#8d9ea3'); pane(-24, -21.5, 1, 1.6, -5.95);
  box(-17.6, -16.1, -.5, 2.6, -.6, -.35, '#eceeea'); box(-32, -20.8, -.5, 1.9, -.6, -.35, '#eceeea'); panel(-20.7, -17.7, 0, 2.6, -.45, '#ffffff', { cell: gate, kind: 'cut' }); T.stop(-32, -.7, -16.1, -.7, -16.1, -.3, -32, -.3);

  // THÁI SƠN QUÁN, on the west side
  at(-61.7, 0, 23.1, Math.PI, () => {
    box(0, 7, -.5, 3.3, -4.6, 0, '#a5a398'); folding(.2, 2.2, 2.5, .05, '#8d979b'); folding(2.4, 5, 2.5, .05, '#b7ad8c'); box(5.1, 5.5, 0, 2.7, 0, .1, '#c8505a'); box(5.5, 7, 0, 1, 0, .3, '#a83a3c'); pane(5.5, 7, 1, 1.5, .03, .1);
    sign('THÁI SƠN', 5.55, 6.95, .5, .45, .32, '#e8d23c', '#b3262a'); awning(2.2, 7, 2.75, 1.5, .05, '#7fae4c', { drop: .25 }); awning(-.1, 2.2, 2.6, 1.2, .05, '#6c6f6e', { drop: .2 }); board(.6, 1.7, .05, 1.35, 1.1, '#8a5a34', (g, w, h) => { word(g, 'BIA TƯƠI', w / 2, h * .28, h * .2, '#f0d24a', { w: w * .9 }); word(g, '89', w / 2, h * .62, h * .34, '#f0d24a'); });
    board(.2, 2.6, 3.4, 1.9, .45, '#3f9a3c', (g, w, h) => { word(g, 'TUBORG', w * .54, h * .52, h * .28, '#f4f8ee', { w: w * .84 }); g.fillStyle = '#1d5f8a'; g.beginPath(); g.arc(w * .3, h * .27, h * .13, 0, 7); g.fill(); });
    board(2.65, 7, 3.4, 1.9, .45, '#1f73b4', (g, w, h) => { word(g, 'THÁI SƠN QUÁN', w / 2, h * .3, h * .36, '#ffffff', { w: w * .94 }); word(g, 'PHỤC VỤ CÁC MÓN NHẬU BÌNH DÂN', w / 2, h * .6, h * .15, '#ffffff', { w: w * .9 }); word(g, 'NHẬN ĐẶT TIỆC LIÊN HOAN - SINH NHẬT', w / 2, h * .8, h * .15, '#ffffff', { w: w * .92 }); });
  });

  // 1766564927469320, 1890212028181287. Cổng ngói và hàng song bên kia đường.
  T.on([1200.1, -2182.6], [1204.2, -2199.1], (l, r) => {
    const cream = '#f4f3e8';
    box(l + 4, r, -.25, .55, -.24, 0, cream);
    T.rail(l + 4, r, .55, 0, 2.1, '#e6eaeb');
    box(l + 4, r, 2.6, 2.77, -.25, .1, cream);
    for (const x of [l, l + 4, l + 7, l + 10, l + 13, r]) {
      box(x - .16, x + .16, 0, 2.9, -.32, .12, cream);
      box(x - .23, x + .23, 2.9, 3, -.38, .18, cream, { fine: true });
    }
    folding(l + .17, l + 3.83, 2.8, .03, '#d2d6cf');
    T.roof(l - .42, l + 4.42, -1, .8, 3, .72, '#ad5141');
    T.stop(l, -.2, r, -.2, r, .1, l, .1);
  });
  // 605390972101631. Lam ngang xanh, bảng xanh lam chữ vàng vuông góc mặt tiền.
  T.on([1195.2, -2164.9], [1197.4, -2173.8], (l, r) => {
    box(l, r, -.25, 5, -17.36, 0, '#d7d7c8');
    panel(l + .2, r - .2, .05, 3.15, .03, '#332f2a');
    panel(l, r, 3.16, 5, .04, '#ffffff', { cell: T.slats('#598878', '#36574d'), su: 10, sv: 2 });
    awning(l, r, 2.96, 1.42, .05, '#436b5d', { rise: .36, drop: .24 });
    at(l + .58, 0, 1.43, Math.PI / 2, () => {
      box(-.7, .7, 2.65, 3.82, -.06, .05, '#244681');
      sign('24H', -.64, .64, 2.85, .73, .07, '#244681', '#f3cd4a');
    });
  });

  // 2549264191930914, 1686873278925202. Tường nhà trắng, đoạn trên có song sắt.
  T.on([1185.36, -2114.8], [1188.62, -2124.3], (l, r) => {
    box(l, r, -.25, 2, -.18, 0, '#efefeb');
    // Phần mái bằng và cửa kính lùi sau song rào.
    box(l + .5, r - .5, 3, 3.26, -3.2, -.62, '#f4f4ed');
    for (const x of [l + .5, r - .68]) box(x, x + .18, 0, 3, -1, -.78, '#f1f0ea');
    panel(l + .5, r - .5, 2, 3, -.85, '#526563');
    T.rail(l, r, 2, 0, .74, '#404447');
    box(l, l + .44, 0, 3, -.25, .12, '#f6f6f0');
    T.stop(l, -.2, r, -.2, r, .1, l, .1);
  });

  T.post(28.2, 15.64, .17);
  // 2549264191930914. Trụ nổi và diềm cổng trắng phía nam hiệu máy tính.
  T.on([1185.1, -2131.5], [1188.4, -2136.9], (l, r) => {
    box(l, r, -.25, 2.55, -.34, 0, '#f0eee6');
    for (const x of [l, r]) box(x - .18, x + .18, -.3, 3.25, -.32, .18, '#faf9ec');
    folding(l + .18, r - .18, 2.98, .03, '#d6d0b7');
    box(l - .3, r + .3, 3.13, 3.39, -.35, .24, '#ebe6d8');
  });
  return T.root;
};
