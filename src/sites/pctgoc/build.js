// Quán ở góc Phan Chu Trinh, Nguyễn Trường Tộ. Seen by night, trip of 18/5/2025 (three photographs from the junction): mustard corner with an arched door and the number 1A, dark green upper storey
// with a white-framed window and white brackets, yellow neon "G.. Morning / VIET NAM" on black, red and green squares beside it, brown scalloped awning; grey five-storey house with lit balconies next door.
// Guessed: "Good" (a pole hides the middle of the word), the colours by day, the backs. The small white line above the name could not be read and is left out.
import { hotels } from '../phanchutrinh.js';
import { REST, TALL } from './plan.js';

export default kit => {
  const H = hotels(kit), { T, local, walls, board, put, lamp } = H, green = '#3f5a45', yellow = '#c79a2e', white = '#efece2';
  const r = local(REST); T.plan(r, -1, 4.2, yellow); T.plan(r, 4.2, 9.2, green); T.plan(H.out(r, .5), 9.2, 9.5, white); T.plan(H.out(r, -.6), 9.5, 11, '#8d8a80');
  const win = H.pic(64, 64, green, [white, 14, 6, 36, 46], ['#e9d9a4', 18, 10, 28, 38], [white, 31, 10, 2, 38], [white, 18, 22, 28, 2], [white, 18, 34, 28, 2]);
  const lane = H.pic(96, 48, green, ...[8, 40, 72].flatMap(x => [[white, x - 3, 4, 22, 34], ['#f0c874', x, 7, 16, 28]]));
  const name = board(420, 170, '#12140f', [['Good Morning', 210, 62, 62, '#ffc928', 'italic bold'], ['VIET NAM', 230, 126, 42, '#ffc928', 'italic bold']]);
  const [corner, side] = [walls(r)[1], walls(r)[2]];
  corner.on(w => { const a = 1.25;
    T.panel(-w / 2, w / 2, 4.5, 6.9, .22, '#ffffff', { cell: name, glow: 1 }); T.panel(-a, a, 0, 2.2, .08, '#5a2a20', { glow: .45 }); T.slab(Array.from({ length: 11 }, (_, i) => [-a * Math.cos(i * Math.PI / 10), 2.2 + a * Math.sin(i * Math.PI / 10)]), .06, .09, '#8a3b2a', { glow: .4 });
    T.panel(-.9, .9, 7.1, 9, .08, '#ffffff', { cell: win, glow: .3 }); T.box(-w / 2 - .1, w / 2 + .1, 4.1, 4.4, 0, .3, white); lamp(0, 5, 2.4, 6);
    for (const [i, c] of ['#19a350', '#d42a2f', '#d42a2f', '#19a350'].entries()) T.box(-w / 2 - .75, -w / 2 - .25, 6.6 - i * .75, 7.2 - i * .75, .1, .3, c, { glow: 1 });
  });
  side.on(w => { put(-w / 2 + .2, w / 2 - .2, 0, 2.8, .08, H.lit, .4); T.quad([-w / 2, 3, 1.5], [w / 2, 3, 1.5], [w / 2, 4, .05], [-w / 2, 4, .05], '#5a2f2a'); T.panel(-w / 2 + .3, w / 2 - .3, 4.5, 6.6, .08, '#ffffff', { cell: lane, glow: .6 }); T.panel(-1.1, 1.1, 6.8, 9, .08, '#ffffff', { cell: win, glow: .2 });
    for (let i = 0; i < 5; i++) { const x = -w / 2 + .5 + i * (w - 1) / 4; T.box(x - .1, x + .1, 8.4, 9.2, 0, .8, white); } lamp(0, 3, 2.5, 5); });
  const t = H.house(TALL, 16.6, '#b5b0a8', H.bay('#a9a49c', '#3d3b3a', '#6b5a42'), 3.3, 3.2, { y0: 3.6, cap: '#5b5551' }); walls(t)[0].on(w => { for (let y = 3.4; y < 16; y += 3.2) T.box(-w / 2, w / 2, y, y + .3, 0, 1.3, '#4c4846'); put(-w / 2 + .3, w / 2 - .3, 0, 3, .08, H.lit, .4); lamp(0, 3, 2, 5); });
  return T.root;
};
