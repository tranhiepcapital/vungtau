// three arches, flags, gatehouses, dark inset doors, frangipani in front.
// Bảng và vị trí cổng theo ảnh 4121203868163468. Tower and red curved
// wing from vietsov.com.vn/about-img.jpg and Vietnam Pictorial.
// Guessed heights, rear, tiny emblem and obscured lettering, fence lengths.
import { tools } from '../nhathovungtau/build.js';

export default (kit) => {
  const T = tools(kit, kit.site.turn),
    { box, panel, at, slab, beam } = T;
  const cream = '#f1eddb',
    white = '#fffefa',
    red = '#9d3830',
    dark = '#364552',
    fine = { fine: true };
  const arch = (x, r, h, y) =>
    Array.from({ length: 21 }, (_, i) => {
      const a = (i * Math.PI) / 20;
      return [x - r * Math.cos(a), y + h * Math.sin(a)];
    });
  // 2085225528561822. Rào phía bắc, từng đoạn theo cao độ vỉa hè.
  at(18,0,-3.1,.005,() => {
    for (let x=0; x<104; x+=4) {
      const y=T.land(x+2,0);
      box(x,x+4,y-.6,y+.76,-.18,.18,white);
      box(x,x+.32,y,y+2.55,-.21,.21,white);
      box(x,x+4,y+2.23,y+2.32,-.07,.07,dark);
      for (let j=1; j<13; j++) {
        const u=x+.27+j*.29;
        panel(u,u+.055,y+.76,y+2.24,.04,'#354d43');
      }
    }
    T.stop(0,-.18,104,-.18,104,.18,0,.18);
  });
  at(-1, 0, -7, -0.104, () => {
    for (const [x, r, h, y] of [
      [0, 3.7, 2.35, 4.6],
      [-8.1, 2.1, 2.1, 4.35],
      [8.1, 2.1, 2.1, 4.35],
    ]) {
      const curve = arch(x, r, h, y);
      slab([...curve, [x + r, 7.65], [x - r, 7.65]], -1.1, 1.1, cream);
      slab([...curve, ...arch(x, r + 0.18, h + 0.18, y).reverse()], 1.09, 1.25, white);
    }
    box(-11.6, 11.6, 7.65, 7.87, -1.3, 1.3, white);
    for (const s of [-1, 1]) {
      const x = s * 4.85;
      for (const [u, w] of [
        [x, 1.15],
        [11 * s, 0.8],
      ]) {
        box(u - w, u + w, -0.5, 7.65, -1.15, 1.15, cream);
        box(u - w - 0.18, u + w + 0.18, 4.38, 4.62, -1.36, 1.36, white);
        box(u - w - 0.07, u + w + 0.07, -0.25, 0.38, -1.3, 1.3, '#c2bbaa');
        T.stop(u - w, -1.2, u + w, -1.2, u + w, 1.2, u - w, 1.2);
      }
      slab([[x - 0.46, 0.1], ...arch(x, 0.46, 0.5, 2.84), [x + 0.46, 0.1]], 1.15, 1.18, '#342b29');
      for (const dx of [-0.94, 0.94]) box(x + dx - 0.07, x + dx + 0.07, 0.3, 7.58, 1.12, 1.23, white, fine);
      T.ball(x, 6.8, 1.22, 0.43, 0.5, 0.27, white);
      box(x - 1.1, x + 1.1, 0, 0.34, 1.2, 2.7, cream);
      for (let i = 0; i < 16; i++) {
        const a = (6.1 + i * 0.26) * s;
        box(a - 0.035, a + 0.035, 0.1, 2, -0.5, -0.42, '#487a59', fine);
      }
      box(s * 8.1 - 2.1, s * 8.1 + 2.1, 0.08, 0.48, -0.54, -0.41, '#487a59');
      const u = s * 15.5;
      box(u - 4, u + 4, -1.1, 7, -10, 1, cream);
      for (let k = 0; k < 4; k++) {
        const a = s * (11.7 + k * 2.5);
        box(a - 0.18, a + 0.18, -0.4, 2.5, 5.7, 6.1, cream);
        if (k === 3) continue;
        const c = a + s * 1.25;
        box(c - 1.25, c + 1.25, -0.4, 0.74, 5.7, 6.1, cream);
        box(c - 1.25, c + 1.25, 2.1, 2.2, 5.8, 5.94, dark);
        for (let j = -1; j <= 1.1; j += 0.18) box(c + j, c + j + 0.035, 0.74, 2.1, 5.81, 5.9, dark, fine);
        T.stop(c - 1.25, 5.7, c + 1.25, 5.7, c + 1.25, 6.1, c - 1.25, 6.1);
      }
      slab(
        [
          [u - 4.5, 6.9],
          [u, 9],
          [u + 4.5, 6.9],
        ],
        -10.4,
        1.5,
        '#ad6040',
      );
      for (const dx of [-2.3, 0, 2.3])
        for (const y of [0.5, 4]) slab([[u + dx - 0.66, y], ...arch(u + dx, 0.66, 0.62, y + 1.6), [u + dx + 0.66, y]], 1, 1.05, dark);
      T.stop(u - 4, -10, u + 4, -10, u + 4, 1, u - 4, 1);
      for (let i = 0; i < 5; i++) {
        const a = s * (7.6 + i * 0.72);
        box(a - 0.025, a + 0.025, 7.8, 10, -0.03, 0.03, white);
        panel(a, a + 0.3, 9, 10, 0, ['#ffcf48', '#5684be', '#c03136', '#629869', white][i], { kind: 'cut' });
      }
      beam([s * 1.45, 8, 0], [s * 1.45, 12.3, 0], 0.06, 0.06, white);
      panel(s * 1.45, s * 1.45 + 0.52, 10.6, 12.25, 0, s > 0 ? red : '#59a3ba', { kind: 'cut' });
    }
    // parapet and gable that the banners of each year hang on
    box(-6.4, 6.4, 7.87, 8.75, -0.55, 0.75, cream);
    box(-6.55, 6.55, 8.75, 8.93, -0.7, 0.9, white);
    slab([[-5.6, 8.93], [5.6, 8.93], [0, 10.55]], -0.45, 0.65, cream);
    for (const s of [-1, 1]) beam([s * 5.9, 8.95, 0.1], [0, 10.65, 0.1], 1.5, 0.16, white);
    // 4121203868163468, chỉ giữ dòng đọc rõ của bảng kỷ niệm.
    slab(arch(0,6.25,2.6,7.9),1.31,1.4,'#009676');
    panel(-3.85,3.85,8.42,9.22,1.42,'#ffffff',{
      cell: kit.sign('CHÀO MỪNG KỶ NIỆM 44 NĂM',{w:480,h:56,bg:'#009676',fg:'#ffe676'}),
    });
    // low lodges with tiled roofs behind the side arches, round bed between them (seen through the arches; sizes guessed)
    for (const s of [-1, 1]) {
      const x = s * 6.9;
      box(x - 2.5, x + 2.5, -0.5, 2.9, -14.2, -9.4, cream);
      box(x - 1.7, x + 1.7, 1, 2.2, -9.41, -9.36, dark);
      const e = [[x - 3.2, 2.85, -8.7], [x + 3.2, 2.85, -8.7], [x + 3.2, 2.85, -14.9], [x - 3.2, 2.85, -14.9]];
      T.loft(e, e.map(() => [x, 4.7, -11.8]), '#c0623c');
      T.stop(x - 2.5, -14.2, x + 2.5, -14.2, x + 2.5, -9.4, x - 2.5, -9.4);
    }
    // clipped round bushes at the foot of the piers
    const leaf = T.pic.hedge();
    for (const s of [-1, 1]) T.ball(s * 4.85, 0.95, 2.05, 1.05, 0.85, 0.8, '#ffffff', { cell: leaf, n: 9, m: 6 });
    for (const [r, y] of [[4.2, 0.4], [2.8, 0.9], [1.5, 1.4]]) T.ball(0, y, -22, r, 0.55, r, '#ffffff', { cell: leaf, n: 12, m: 5 });
    T.post(0, -22, 3.8);
    panel(-5.65, -4.05, 3.41, 4.17, 1.21, '#ffffff', {
      cell: kit.sign('VIETSOVPETRO', { bg: white, fg: red, w: 240, h: 96 }),
    });
  });
  const windows = kit.paint(192, 128, (g) => {
    g.fillStyle = cream;
    g.fillRect(-3, -3, 198, 134);
    for (const x of [15, 74, 133]) {
      g.fillStyle = '#d7cfbc';
      g.fillRect(x - 5, 11, 49, 97);
      g.fillStyle = dark;
      g.fillRect(x, 17, 39, 84);
      g.fillStyle = '#9aafbd';
      g.fillRect(x, 25, 12, 74);
      g.fillStyle = white;
      g.fillRect(x, 39, 39, 4);
    }
  });
  at(65, -0.6, -136, 0, () => {
    box(-13.2, 13.2, -1, 53, -24.5, 24.5, cream);
    for (let i = 0; i < 4; i++) {
      const w = i % 2 ? 24.5 : 13.2;
      at(0, 0, 0, (i * Math.PI) / 2, () => {
        const z = i % 2 ? 13.2 : 24.5;
        panel(-w, w, 1, 51, z + 0.04, '#ffffff', { cell: windows, su: 6, sv: 3.3, glow: 0.16 });
        for (let j = -w; j <= w + 0.1; j += (2 * w) / (i % 2 ? 8 : 4)) box(j - 0.26, j + 0.26, 1, 52, z, z + 0.48, white);
        for (const y of [10, 22, 38, 50, 52]) box(-w - 0.6, w + 0.6, y, y + 0.38, z, z + 0.6, white);
        slab([...arch(0, 4, 2, 52)], z - 0.6, z + 0.5, cream);
      });
    }
    const path = [
      [-54.5, -25],
      [-54.5, -8],
      [-51, 1],
      [-46, 9],
      [-39, 14],
      [-31, 17],
      [-23, 18.6],
      [-13, 18.6],
      [-13, -25],
    ];
    T.plan(path, -1, 10.6, red);
    for (let i = 1; i < path.length - 1; i++) {
      const [a, b] = path[i - 1],
        [c, d] = path[i],
        l = Math.hypot(c - a, d - b);
      at(a, 0, b, Math.atan2(b - d, c - a), () => {
        for (const y of [0.5, 5.2, 6.5, 9.8, 10.6]) box(-0.1, l + 0.1, y, y + 0.26, 0, 0.39, white);
        for (let j = 0.5; j + 3 < l; j += 4) {
          slab([[j, 0.8], ...arch(j + 1.5, 1.5, 0.8, 3.5), [j + 3, 0.8]], 0, 0.1, dark);
          box(j + 1.45, j + 1.55, 0.8, 4, 0.1, 0.19, white);
        }
      });
    }
  });
  return T.root;
};
