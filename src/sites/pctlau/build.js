// Seen by night 18/5/2025, riding west: cream house with a round bay of balconies, red and yellow strip board "... HOTEL & APARTMENT" (first word unread, left out), lit shop below;
// then the fish hotpot stall: white sheet roof, tall yellow board with red letters LẨU CÁ, plastic tables.
import { hotels } from '../phanchutrinh.js';
import { COCA, LAU } from './plan.js';

export default kit => {
  const H = hotels(kit), { T, front, board, put, house, stand, lamp } = H, cream = '#d9cdb2', pale = '#ebe2cb';
  stand(COCA, p => { house(COCA, 14.6, cream, H.pane(cream, 24, 36), 3.6, 3.3, { y0: 4.6 }); front(p, w => { const x = -w * .2, r = 1.7;
    const half = (k, z = 0) => Array.from({ length: 9 }, (_, j) => [x + k * Math.cos(j * Math.PI / 8), z + k * .8 * Math.sin(j * Math.PI / 8)]);
    T.plan(half(r), 4.4, 14.4, pale); for (let y = 4.4; y < 14.5; y += 3.3) { T.plan(half(r + .35), y, y + .3, cream); for (const s of [-.62, 0, .62]) { const c = Math.sin(s) * r * 1.02, z = Math.cos(s) * r * .82; if (y < 12) T.at(x + c, 0, z, s, () => T.box(-.42, .42, y + .9, y + 2.7, -.05, .05, '#4b565d')); } }
    T.at(x, 0, 0, 0, () => T.plan(Array.from({ length: 9 }, (_, j) => [(r + .1) * Math.cos(j * Math.PI / 8), (r + .1) * .8 * Math.sin(j * Math.PI / 8)]), 14.4, 15.4, cream));
    for (let y = 4.4; y < 13; y += 3.3) T.box(w * .05, w / 2 - .2, y, y + .95, 0, 1, pale);
    T.box(-w / 2, w / 2, 3.5, 4.4, 0, 1.9, '#7a1512'); put(-w / 2 + .1, w / 2 - .1, 3.55, 4.35, 1.95, board(560, 52, '#e02a22', [['HOTEL & APARTMENT', 330, 28, 40, '#fff0c8']], g => { g.fillStyle = '#ffd42a'; g.fillRect(0, 0, 90, 60); }), 1);
    put(-w / 2 + .2, w / 2 - .2, 0, 3.4, .08, H.lit, .3); T.box(-w / 2 + .2, w / 2 - .2, 3.2, 3.3, 1.7, 1.8, '#f4f8ff', { glow: 1 }); lamp(0, 3, 2.2, 7, false); }); });
  // 1614051482636444, 657409050623970. Quầy mở, đèn trắng và bảng vàng quay ra đầu dãy.
  stand(LAU, p => { T.plan(p, -1, 3, '#d8d6cd'); T.plan(H.out(p, .3), 3.7, 3.85, '#e9eef0', { glow: .15 });
    H.east(p, w => put(-w / 2 + .15, w / 2 - .15, .1, 2.95, .08, H.lit, .82));
    front(p, w => { put(-w / 2 + .2, w / 2 - .2, 0, 3, .06, H.lit, .86);
    T.quad([-w / 2 - .2, 3.1, 1.6], [w / 2 + .2, 3.1, 1.6], [w / 2 + .2, 3.8, 0], [-w / 2 - .2, 3.8, 0], '#e9eef0', { glow: .25 }); for (const x of [-w / 2, 0, w / 2]) T.box(x - .05, x + .05, 0, 3.15, 1.4, 1.5, '#8b9598'); T.box(-w / 2, w / 2, 3, 3.08, .8, .9, '#ffffff', { glow: 1 });
    // the board faces riders coming from Bãi Sau: they come along +s, which is the west end of this wall seen from the road
    H.blade(-w * .31, .45, 3, 1.55, board(150, 220, '#f7e52a', [['LẨU CÁ', 75, 120, 40, '#d8202a']], g => { g.fillStyle = '#fff6b0'; g.fillRect(8, 8, 134, 70); g.fillStyle = '#c8342c'; g.beginPath(); g.ellipse(75, 44, 40, 20, 0, 0, 7); g.fill(); }), '#e4c81e', 1, .1);
    for (let i = 0; i < 4; i++) { const x = -w / 2 + 2 + i * 3.2; T.box(x - .4, x + .4, .68, .74, .3, 1.1, '#f0f0ea'); T.box(x - .04, x + .04, 0, .68, .66, .74, '#9aa0a2'); for (const d of [-.7, .7]) { T.box(x + d - .17, x + d + .17, .38, .43, .5, .85, '#f2b51c'); T.box(x + d - .15, x + d + .15, 0, .38, .53, .82, '#d99a12'); } } lamp(-w / 4, 2.9, 1.2, 6, false); lamp(w / 4, 2.9, 1.2, 6, false); }); });
  return T.root;
};
