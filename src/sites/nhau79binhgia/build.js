import { row } from '../binhgia.js';

export default kit => {
  const T = row(kit), { box, panel, at, roller, folding, board, word, awning, pane } = T;
  // 973388508033618. Dịch riêng quán về bắc, giữ nguyên Trúc Tín.
  at(7, 0, -1.2, 0, () => {
    box(0, 7.7, -.5, 4, -11.3, -.1, '#d9d7cd'); folding(.2, 2.4, 2.9, -.04, '#33373b'); box(2.45, 2.75, 0, 3.6, -.1, .15, '#ecebe4'); folding(3.7, 6.5, 2.7, -.04, '#c9bfa6');
    const side = (l, r, t) => board(l, r, .1, 2.65, .12, '#1f86c4', (g, w, h) => { word(g, '79', w / 2, h * .1, w * .52, '#d42c2c', { edge: '#ffffff' }); t.forEach((s, i) => word(g, s, w / 2, h * (.24 + i * .1), w * .2, i > 1 ? '#f4e04a' : '#ffffff', { w: w * .9 })); g.fillStyle = '#f2efe6'; g.beginPath(); g.arc(w / 2, h * .85, w * .38, 0, 7); g.fill(); g.fillStyle = '#b8642c'; g.beginPath(); g.arc(w / 2, h * .85, w * .28, 0, 7); g.fill(); }, 130);
    side(2.8, 3.7, ['LẨU', 'GÀ ĐÁ', 'CÁC MÓN', 'NHẬU', 'BÌNH DÂN']); side(6.6, 7.7, ['VỊT', 'NẤU CHAO', 'GIÒ HEO', 'GIẢ CẦY']);
    awning(2.6, 7.7, 2.85, .9, .05, '#e6d63c', { stripe: '#d9c22c', drop: 0, rise: .3 }); board(2.6, 7.7, 2.5, .62, 1, '#ead93c', (g, w, h) => { word(g, 'QUÁN NHẬU BÌNH DÂN', w * .33, h * .5, h * .46, '#1f5a9a', { w: w * .54 }); word(g, '79', w * .68, h * .5, h * .8, '#d42c2c'); word(g, 'BÌNH GIÃ', w * .86, h * .5, h * .42, '#1f5a9a', { w: w * .24 }); });
    board(1.9, 7.7, 3.4, 2.7, .7, '#1c7fb8', (g, w, h) => { g.lineWidth = 12; g.strokeStyle = '#e8ecec'; g.strokeRect(2, 2, w - 4, h - 4); word(g, 'QUÁN NHẬU', w * .25, h * .24, h * .16, '#f0b83a', { w: w * .4, edge: '#6a3a18' }); word(g, 'ĐẶC BIỆT', w * .25, h * .46, h * .16, '#ffffff', { w: w * .38 }); word(g, '79', w * .7, h * .32, h * .52, '#d42c2c', { edge: '#ffffff', line: 18 }); word(g, 'VỊT NẤU CHAO - GIÒ HEO GIẢ CẦY', w / 2, h * .67, h * .12, '#ffffff', { w: w * .88 }); word(g, 'LẨU GÀ ĐÁ & CÁC MÓN NHẬU BÌNH DÂN', w / 2, h * .84, h * .12, '#f4d84a', { w: w * .9 }); });
  });
  box(0, 6.94, -.25, 3.4, -1.2, -.6, '#f1efe9');
  folding(.1, 6.84, 2.8, -.55, '#545657');
  T.rail(0, 6.94, 3.4, -.58, .64, '#3a3d40');
  T.stop(0, -1.2, 6.94, -1.2, 6.94, -.6, 0, -.6);
  // Trúc Tín: cream house with a yellow gable
  at(29.2, 0, -2.1, 0, () => {
    const l = -4, r = 4; box(l, r, -.5, 6.6, -6, 0, '#efe6c4'); T.tris([T.V(l, 6.6, .3), T.V(r, 6.6, .3), T.V(0, 8.4, .3)], '#e2bd4a'); for (const q of [1, -1]) T.quad(...(q > 0 ? [[r + .3, 6.5, .5], [r + .3, 6.5, -6], [0, 8.6, -6], [0, 8.6, .5]] : [[l - .3, 6.5, -6], [l - .3, 6.5, .5], [0, 8.6, .5], [0, 8.6, -6]]), '#b9763c'); for (const x of [-3.6, 3.2]) box(x, x + .4, 4.6, 6.6, .2, .6, '#e9c65a'); box(l, r, 3, 3.3, 0, .8, '#e2ca7a');
    folding(-3.7, -1.9, 2.6, .05, '#6c675c'); roller(-1.6, .8, 0, 2.6, .05, '#cdbb8a'); box(2, 4, 0, 2.7, 0, .05, '#2a2c2e');
    panel(1.05, 1.95, .1, 3, .3, '#ffffff', { cell: kit.sign([...'QUẢNG'].concat('', [...'CÁO']), { w: 96, h: 300, bg: '#e8d44a', fg: '#c4302c' }), glow: .8 }); awning(2, 4, 2.6, 1.2, .3, '#e9eee8', { text: 'CẦM ĐỒ', fg: '#2f8a7a' });
    board(-3.4, 3, 3.3, 3.1, .9, '#f3f1e6', (g, w, h) => { word(g, 'TRÚC TÍN', w * .16, h * .2, h * .11, '#d8b82a', { edge: '#3a3010', w: w * .3 }); word(g, 'CÔNG TY TNHH DỊCH VỤ', w * .62, h * .13, h * .1, '#2c3f7a', { w: w * .6 }); word(g, 'QUẢNG CÁO', w * .56, h * .37, h * .26, '#d4482c', { edge: '#f0c04a', w: w * .8 }); g.fillStyle = '#23499a'; g.fillRect(-4, h * .55, w + 8, h * .2); g.fillStyle = '#4aa3cf'; g.fillRect(-4, h * .75, w + 8, h); word(g, 'BẢNG HIỆU - HỘP ĐÈN - CHỮ NỔI', w * .6, h * .65, h * .11, '#f4e04a', { w: w * .74 }); word(g, 'LED', w * .12, h * .78, h * .24, '#ffffff', { edge: '#23499a' }); word(g, 'IN KỸ THUẬT SỐ', w * .62, h * .87, h * .12, '#ffffff', { w: w * .66 }); });
    board(-2.6, -.5, 2.55, .75, 1.2, '#f2f2ec', (g, w, h) => { word(g, 'Quảng Cáo', w / 2, h * .32, h * .4, '#c4302c', { font: 'Georgia, serif' }); word(g, 'IN KỸ THUẬT SỐ', w / 2, h * .74, h * .22, '#4a4c50', { w: w * .85 }); });
  });

  // 544409195295645. Tường nhà sát BA LA NAIL.
  T.on([824.88, -1906.21], [831.21, -1909.19], (l, r) => {
    box(l, r, -.3, 2.48, -.24, 0, '#f8f6ef');
    T.roof(r - 3.4, r, -.76, .48, 2.48, .42, '#b56848');
    T.stop(l, -.24, r, -.24, r, 0, l, 0);
  });
  return T.root;
};
