// Seen by night 18/5/2025, riding west: white-green house with blue oval windows over the lit shop TẠP HÓA ĐỨC HÒA, a tall narrow cream house with rounded balconies, then a white villa with a steep tiled gable, arch and balusters.
import { hotels } from '../phanchutrinh.js';
import { VILLA, CAO, DUC, GREY } from './plan.js';

export default kit => {
  const H = hotels(kit), { T, front, east, board, put, house, stand, lamp } = H, white = '#f0ede4';
  const round = (x, y, a, b, z0, z1, col, o) => T.slab(Array.from({ length: 14 }, (_, i) => [x + a * Math.cos(i * Math.PI / 7), y + b * Math.sin(i * Math.PI / 7)]), z0, z1, col, o);
  stand(DUC, p => { const c = '#dfe0d8'; T.plan(p, -1, 12.8, c); T.plan(H.out(p, .2), 12.8, 13.6, white);
    front(p, w => { for (const y of [5.4, 9]) { T.box(-w / 2, w / 2, y - .5, y - .2, 0, .5, white); for (let i = 0; i < 3; i++) { const x = -w / 2 + (i + .5) * w / 3; round(x, y + 1.4, .62, 1, 0, .1, white); round(x, y + 1.4, .45, .82, .1, .14, '#3f62a4', { glow: .15 }); } }
      T.box(-w / 2, w / 2, 3.2, 4.5, 0, .5, '#c9b590'); put(-w / 2 + .1, w / 2 - .1, 3.25, 4.45, .55, board(420, 90, '#d8c49c', [['TẠP HÓA ĐỨC HÒA', 235, 48, 40, '#3b3f86']], g => { g.fillStyle = '#27376e'; g.fillRect(-4, -4, 60, 100); }), .35);
      T.quad([-w / 2, 2.6, 1.5], [w / 2, 2.6, 1.5], [w / 2, 3.2, .1], [-w / 2, 3.2, .1], '#2b4a94'); put(-w / 2 + .3, w / 2 - .3, 0, 2.7, .08, H.pic(96, 48, '#dfe6e6', ['#c0392f', 6, 8, 20, 16], ['#e5b92c', 28, 10, 14, 12], ['#3b7fc4', 46, 8, 18, 18], ['#5f9e58', 68, 10, 18, 14], ['#f0eee6', 4, 28, 88, 20]), .3); lamp(0, 2.6, 1.8, 7, false); }); });
  stand(CAO, p => { const c = '#e2d9c4'; house(CAO, 17.2, c, H.pane(c, 24, 38), 3.2, 3.3, { y0: 4 }); front(p, w => { for (let y = 4; y < 16; y += 3.3) { T.plan([[-w * .42, 0], [w * .42, 0], [w * .3, 1.3], [-w * .3, 1.3]], y - .15, y + .85, white); T.box(-w * .3, w * .3, y + .95, y + 2.7, .02, .08, '#4d565c'); } T.box(-w / 2, w / 2, 3, 4, .1, .5, '#26345f'); put(-w / 2 + .3, w / 2 - .3, 0, 2.9, .06, H.pic(64, 48, '#e9e7e0', ['#8d9497', 8, 6, 22, 42], ['#8d9497', 34, 6, 22, 42]), .2); }); });
  stand(VILLA, p => { const c = '#e8e4da'; T.plan(p, -1, 6.6, c); for (const f of [front, east]) f(p, w => { for (const x of [-w / 4, w / 4]) { T.box(x - .6, x + .6, 4, 6, 0, .06, '#4c5860'); T.box(x - .6, x + .6, .9, 2.8, 0, .06, '#4c5860'); } });
    front(p, w => { T.box(-w / 2, w / 2, 3.1, 3.4, 0, 1.6, white); for (let x = -w / 2 + .15; x < w / 2; x += .45) T.box(x - .08, x + .08, 3.4, 4.1, 1.4, 1.55, white); T.box(-w / 2, w / 2, 4.1, 4.25, 1.35, 1.6, white); for (const x of [-w / 2 + .2, w / 2 - .2]) T.box(x - .18, x + .18, 0, 6.6, 1.3, 1.6, white);
      T.slab([[-w / 2, 6.6], [w / 2, 6.6], [0, 9.4]], -13.5, 1.6, c); round(0, 7.5, .6, .6, 1.6, 1.66, '#8b8578'); for (const s of [-1, 1]) T.quad([s * (w / 2 + .5), 6.3, 1.9], [0, 9.7, 1.9], [0, 9.7, -13.8], [s * (w / 2 + .5), 6.3, -13.8], '#a5523a'); T.box(-w / 2 + .3, w / 2 - .3, 2.9, 2.96, 1.7, 1.76, '#ffe3a8', { glow: 1 }); lamp(0, 2.8, 2, 5); }); });
  stand(GREY, p => {
    T.plan(p,-1,27.7,'#a3a5a7');
    front(p,w => {
      T.panel(-w/2,w/2,0,4,.05,'#506965');
      T.panel(-w/2,w/2,4,27.5,.06,white,{cell:H.pane('#a3a5a7',24,29),su:w,sv:3.35});
    });
  });
  return T.root;
};
