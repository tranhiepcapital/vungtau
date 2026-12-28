// nhà cam hai tầng lùi vào trong với biển TRỤ SỞ KHU PHỐ, nhà kem một tầng cửa xám. Đoán: phía sau, số của khu phố đọc không chắc nên bỏ.
import { shops } from '../hh2.js';

export default kit => {
  const { box, panel, slab, art, rail, roof, fence, window, folding, room, pack } = shops(kit), W = '#ffffff', fine = {}, pink = '#ecd0bb', white = '#f0f0ea', serif = 'Georgia, "Times New Roman", serif';
  // gate: x 5 and .7
  for (const x of [.4, 4.7]) { box(x, x + .6, -.4, 3.3, -.4, .2, pink); box(x - .15, x + .75, 2.95, 3.1, -.55, .35, '#f6ece0'); roof(x - .2, x + .8, -.6, .4, 3.3, .45, '#b5664a', { inset: .45 }); }
  const n = 14, W0 = .7, W1 = 5; slab([[W0, 3.6], [W1, 3.6], ...Array.from({ length: n + 1 }, (_, i) => [W1 - (W1 - W0) * i / n, 4.15 + .5 * Math.sin(i * Math.PI / n)])], -.2, -.08, '#2459a8');
  art(W0 + .1, W1 - .1, 3.62, 4.35, -.05, '#2459a8', (g, t) => { t('TRUNG TÂM VĂN HÓA, THỂ THAO', .5, .28, .94, .32, '#f4e26a'); t('HỌC TẬP CỘNG ĐỒNG PHƯỜNG 2', .5, .72, .94, .34, '#f6f4ea'); }, { h: 80, glow: .6 });
  for (const [l, r, h] of [[1.05, 2, 2.2], [3.7, 4.65, 2.2], [-.9, .35, 2]]) rail(l, r, .1, -.1, h, white);
  // fence with boards
  fence(5.4, 21.8, -.1, { base: .6, h: 1.9, post: 3.3, w: .28, col: white, wall: '#b9b2a2' }); rail(5.4, 21.8, .6, -.1, 1.3, white); box(-8.4, -1, -.4, 2.2, -.2, 0, white);
  const info = (c, d) => kit.paint(96, 64, g => { g.fillStyle = c; g.fillRect(-3, -3, 102, 70); g.fillStyle = d; g.fillRect(6, 5, 84, 9); for (let j = 0; j < 5; j++) g.fillRect(8, 21 + j * 8, 50 + (j * 17) % 30, 3); g.fillStyle = '#ffffff55'; g.fillRect(66, 20, 22, 36); });
  panel(6.2, 9, 1, 2.6, .06, W, { cell: info('#2f66b0', '#e9eef2') }); panel(17.2, 20, 1, 2.6, .06, W, { cell: info('#e9edef', '#2f66b0') }); box(13.2, 15.4, .6, 3.6, -.02, .06, '#c9d2d6'); panel(13.25, 15.35, .65, 3.55, .08, W, { cell: info('#a9cfe4', '#c2404a') });
  // the office of the ward's quarter behind the yard
  const org = '#eeb88e'; box(-8.3, -.6, -.4, 8.2, -24, -15.8, org); box(-8.5, -.4, 8.2, 8.55, -24.2, -14.3, '#f5e6d4'); box(-8.3, -.6, 3.9, 4.25, -15.8, -14.5, '#f5e6d4'); rail(-8.2, -.7, 4.25, -14.6, .9, '#c9a081'); for (const x of [-8.3, -4.6, -.95]) box(x, x + .35, -.4, 8.2, -14.85, -14.5, '#f5e6d4');
  panel(-8, -.9, 4.3, 7.9, -15.76, W, { cell: window(org, { glass: '#5d757d', w: .5, h: .7 }), su: 2.37, sv: 3.6, glow: .3 }); panel(-8, -.9, .1, 3.7, -15.76, W, { cell: window(org, { glass: '#5d757d', w: .6, h: .72 }), su: 3.55, sv: 3.6, glow: .3 }); art(-4.2, -.9, 3.35, 4.2, -14.4, '#2459a8', (g, t) => t('TRỤ SỞ KHU PHỐ', .5, .53, .88, .5, '#f6f4ea'), { h: 48 });
  // cream house on the pavement
  box(-17.2, -8.6, -.4, 4.1, -7, -.1, '#ece2c6'); box(-17.3, -8.5, 4.1, 4.45, -7.1, .25, '#f6f0de'); for (const x of [-15.8, -11.6]) { box(x - .85, x + .85, 0, 2.5, -.1, -.04, '#f6f0de'); panel(x - .75, x + .75, 0, 2.4, 0, W, { cell: folding('#8f9698', '#6b7274'), su: 1.5, sv: 2.4 }); } for (let i = 0; i < 5; i++) box(-16.8, -9, 3.05 + i * .15, 3.12 + i * .15, -.1, .02, '#b5a98a', fine); panel(-14.4, -13, 1, 2.3, -.06, '#5d757d'); box(-17.2, -8.6, -.4, .35, -.1, .02, '#b9ab8c');
  return pack();
};
