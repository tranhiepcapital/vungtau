// 971005741138251, 1268922831008780. Ước lượng chiều sâu và nhịp cột.
import { row } from '../binhgia.js';

// 971005741138251, 1268922831008780. Open timber gallery, white slab, long brick planter.
export default kit => {
  const T = row(kit), { box, folding, sign, rail, pane } = T;
  const wood = '#864933', white = '#f5f2e9';
  box(.1, 15.45, -.28, 7.3, -8.3, -1.8, '#57332a');
  box(.1, 15.45, -.28, 3.7, -1.8, 0, '#332a28');
  folding(.32, 4.52, 2.72, .04, '#90948b');
  pane(4.7, 15.28, .44, 2.44, .03);
  box(.1, 15.45, 3.61, 4.14, -1.8, 1.35, white);
  box(.1, 15.45, 7.2, 7.5, -2, 1.65, wood);
  for (const x of [.22, 4.6, 9.9, 15.26]) box(x - .11, x + .11, 4.14, 7.2, .02, .31, wood);
  for (let x = .25; x < 15.45; x += .77) box(x, x + .11, 7.06, 7.25, -1.9, 1.88, '#6e3927', { fine: true });
  rail(.1, 15.45, 4.14, 1.28, 1.05, '#36373a');
  box(.18, 9.8, 2.74, 3.6, 0, .52, '#382525');
  sign('NHÀ HÀNG GỖ PHƯƠNG NAM', .24, 9.74, 2.77, .8, .54, '#382525', '#efa49d');
  box(4.72, 15.4, -.22, .62, .35, 1.56, '#b98061');
  T.stop(4.72, .35, 15.4, .35, 15.4, 1.56, 4.72, 1.56);
  // 499311172804126. Biển tầng trên chỉ đọc chắc chữ RESTAURANT.
  box(15.6, 31.38, -.2, 6.2, -.2, 5.04, '#eae6d9');
  folding(15.85, 23.25, 3.05, 5.07, '#e6e1cf');
  pane(23.55, 31.17, .08, 3.02, 5.08);
  box(15.6, 31.38, 3.05, 3.98, 5, 5.57, '#393436');
  T.board(23.7, 31.22, 3.18, .72, 5.59, '#393436', (g, w, h) => {
    T.word(g, 'NEW WAY', .25 * w, .5 * h, .85 * h, white, { w: .45 * w });
    T.word(g, 'Billiards Club', .75 * w, .5 * h, .78 * h, '#f5ce4b', { w: .47 * w });
  }, 90);
  // 499311172804126. Logo tròn treo ở đầu trái biển đen.
  box(23.63, 23.73, 3.49, 3.56, 5.55, 6.16, wood, { fine: true });
  T.at(23.68, 0, 6.04, Math.PI / 2, () => {
    T.panel(-.48, .48, 2.55, 3.51, .02, white, { kind: 'cut', cell: kit.paint(96, 96, g => {
      g.fillStyle = '#342f29';
      g.beginPath(); g.arc(48, 48, 46, 0, 2 * Math.PI); g.fill();
      g.fillStyle = '#faf5ea';
      g.beginPath(); g.arc(48, 48, 21, 0, 2 * Math.PI); g.fill();
      g.textAlign = 'center'; g.textBaseline = 'middle';
      T.word(g, 'NW', 48, 48, 18, '#332e2a');
      T.word(g, 'NEW WAY', 48, 18, 11, white);
      T.word(g, 'BILLIARDS', 48, 78, 10, '#f2c354');
    }) });
  });
  T.post(31.1, 6.7, .06);
  box(16, 30.9, 4.08, 5.03, 5, 5.23, '#57372c');
  T.board(18, 25, 5.06, 1.1, 5.19, '#97442b', (g, w, h) => {
    T.word(g, 'RESTAURANT', w / 2, h / 2, h * .71, '#f8ce76', { w: w * .92 });
  }, 70);
  T.awning(23.45, 31.38, 3.02, 1.28, 5.08, '#37353a', { rise: .21, drop: .16 });
  T.at(31.1, 0, 6.7, Math.PI / 2, () => {
    box(-.04, .04, -.1, 2.9, -.05, .05, '#558390');
    box(-.65, .65, 2.51, 2.95, -.06, .06, white);
    sign('HẺM 65', -.62, .62, 2.54, .38, .07, '#204577');
  });

  // 499311172804126, 601539172591538. Đầu hồi vàng và bảng nhô ra đầu hẻm.
  box(38, 41.6, -.2, 6.52, .46, 6.89, '#f2dfae');
  folding(38.14, 41.46, 2.95, 6.92, '#777872');
  T.awning(38, 41.6, 2.8, 1.18, 6.94, '#e4dfca', { drop: .22 });
  T.at(39.8, 0, 3.67, Math.PI / 2, () => {
    T.roof(-3.26, 3.26, -1.9, 1.9, 6.5, 1.38, '#b77351', { inset: 0, under: '#f7df9d' });
  });
  box(38.26, 38.36, 5.08, 5.17, 6.85, 7.58, wood, { fine: true });
  T.at(38.32, 0, 7.54, Math.PI / 2, () => {
    T.board(-.54, .54, 3.63, 1.54, .06, '#faf5ea', (g, w, h) => {
      for (const [i, t] of ['Huy Hoàng', 'MILK TEA', 'TRÀ SỮA', 'TRÀ TRÁI CÂY', 'ĂN VẶT'].entries())
        T.word(g, t, w / 2, h * (.12 + .19 * i), h * .115, i > 1 ? '#407699' : '#b55451', { w: w * .92 });
    });
  });
  return T.root;
};
