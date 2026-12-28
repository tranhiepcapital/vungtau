// and the dark green Japanese shop across the street. Left out: the red name on the water board, hidden by leaves. Guessed: how far each front reaches (one side view), house bodies.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, on, box, panel, sign, text, slats, cyl, pack } = street(kit), blue = '#3f9fd0', roll = slats('#f2f2f0', '#c2c6c4'), shut = (l, r, col) => panel(l, r, .05, 3, .04, col, { cell: roll, su: r - l, sv: .9 });
  // water filters
  box(6.4, 13, -.6, 7.6, -.6, 0, '#c9ced2'); box(6.3, 13, 3.5, 7.5, 0, .55, '#2f7fb8'); panel(6.45, 12.9, 3.6, 7.4, .58, blue, { glow: .55 }); text(['NHÀ PHÂN PHỐI', 'VÀ MÁY LỌC NƯỚC'], 9.7, 4.6, .61, 5.9, 2.3, white, { glow: .6 }); panel(6.45, 12.9, 3.6, 4.15, .6, '#e8f2f6', { glow: .5 }); text('661 Trương Công Định', 9.7, 3.65, .62, 5, .42, '#24588c');
  panel(6.5, 13, .05, 3.5, .04, '#1f5a9c'); for (const [x, t] of [[7.9, ['CÂY', 'THẠCH', 'ANH']], [9.9, ['MÁY', 'LỌC', 'NƯỚC', 'CAO', 'CẤP']]]) { panel(x - .6, x + .6, .1, 3.4, .08, '#2a6cb4'); text(t, x, .9, .1, 1, 2.2, '#dfeaf4'); } sign('MÁY LỌC NƯỚC', 5, 6.9, 2.7, .55, 1.1, '#23262b', '#eef0f0'); sign('CAMERA', 5, 6.9, 2.2, .5, 1.1, '#23262b', '#e8c23a');
  // rice
  box(-3.2, 6.4, -.6, 7.2, -.6, 0, '#bfc6c4'); box(1, 6.3, 4.3, 7.1, 0, .35, '#2f8a94'); text('GẠO THÁI HIỀN', 3.65, 5.75, .38, 5, 1, white, { glow: .5 }); text('GẠO SẠCH', 2.8, 4.55, .38, 3.2, .85, '#eaf2ee', { glow: .4 }); box(-3.2, 6.4, 3.7, 4.2, 0, 1.5, '#5fae8c'); panel(-3.1, 6.3, 2.95, 3.75, 1.53, '#ecd877', { glow: .4 }); text('GẠO THÁI HIỀN', 1.6, 3, 1.56, 6.4, .68, '#c5242c', { glow: .4 }); shut(-3, 1.2, '#9fbfae'); shut(1.8, 6.2, '#9fbfae'); box(1.2, 1.8, -.4, 3, 0, .1, white); panel(1.28, 1.72, .5, 2.6, .12, '#c5342c');
  // phone repairs, Sao Mai
  box(-8.4, -3.2, -.6, 6.6, -.6, 0, '#d9d9d4'); box(-15, -8.4, -.6, 6.6, -10, -.8, '#d9d9d4'); box(-13.4, -3.3, 3.4, 5.8, -.75, .3, '#232529'); text('ĐIỆN THOẠI', -8.3, 4.1, .33, 6, 1.1, white, { glow: .6 }); panel(-13.4, -3.3, 3.4, 3.85, .32, '#e4e4e0'); panel(-13.2, -3.4, .05, 3.3, .02, '#6a6d70'); shut(-12.8, -8.8, '#b8bcbe'); shut(-8, -3.8, '#b8bcbe');
  box(-21.6, -15.4, 3.7, 6.8, -3.5, -3.1, '#3d8fb4'); text('SAO MAI', -18.5, 5.35, -3.07, 5.2, 1.15, white, { glow: .6 }); text('LAPTOP - CAMERA QUAN SÁT', -18.5, 4.35, -3.07, 5.4, .55, white, { glow: .5 }); box(-21.6, -15.4, 3.1, 3.55, -3.4, -1.9, '#2f7a70'); panel(-21.4, -15.6, 2.5, 3.15, -1.88, '#2f8a7c', { glow: .4 }); text('Coffee Take Away 657', -18.5, 2.55, -1.86, 5, .55, white, { glow: .5 });
  // across the street
  on([701.8, -2984.4], [699.2, -2978.9], (l, r) => { const g = '#1f6a48'; box(l, r, -.6, 7, -4.4, 0, '#cfd2ce'); box(l, r, 3.1, 7, 0, .3, g); text('HÀNG NHẬT BẢN', 0, 4.9, .33, (r - l) * .92, 1, white, { glow: .6 }); panel(l, r, 3.2, 3.9, .32, '#174f37'); panel(l + .1, r - .1, .1, 3, .05, '#2a7a56', { glow: .4 }); for (let x = l + .7; x < r; x += 1.2) cyl(x, 2.2, 2.75, .7, .16, .16, 7, '#c9282c'); sign(['CỬA HÀNG', 'NHẬT BẢN'], l - 1, l - .05, 1.9, 1.5, .9, g); });
  return pack();
};
