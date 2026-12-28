// Apartments at 145 Phan Chu Trinh and Khách sạn Điện Lực beside them. Seen: 1252951589248736, 1084137320116908: cream tower, narrow end to the street with two columns of windows between rounded
// salmon balconies, frame on the roof, terrace on a pink base; white hotel with open balconies either side of a green glass shaft, roofs tilted outwards. Guessed: long sides beyond the first bays, backs.
import { block } from '../caotang.js';
import { RINGS } from './plan.js';

export default kit => {
  const { T, local, walls, out, shaft, pic, glass, loggia, face } = block(kit), cream = '#f0e6d0', salmon = '#e6bb97', pink = '#b9938d';
  const side = pic(112, 52, cream, ...glass(10, 14, 18, 20), ...loggia(42, 8, 34, 36, salmon), ...glass(86, 14, 16, 20)), front = pic(64, 52, cream, ...glass(8, 12, 16, 22), ...glass(40, 12, 16, 22));
  const tw = local(RINGS.TOWER), bk = local(RINGS.BACK);
  for (const p of [tw, bk]) { shaft(p, -1, 50, cream, side, 7.4, 3.05, { least: 4 }); T.plan(out(p, .6), 50, 51.2, salmon); T.plan(out(p, -3.4), 51, 54, cream); }
  const F = walls(tw)[1]; F.on(w => { // the end on the street
    T.panel(-w / 2, w / 2, 12, 50, .08, '#ffffff', { cell: front, su: 9.5, sv: 3.05, glow: .22 });
    for (const s of [-1, 1]) for (let y = 12.4; y < 49; y += 3.05) T.cyl(s * (w / 2 + .9), y, y + 1.1, -1.3, 1.75, 1.75, kit.small ? 8 : 12, salmon);
    T.box(-w / 2 - 1, w / 2 + 1, 54, 54.6, -9, .4, salmon); for (const x of [-w / 2 - .5, 0, w / 2 + .5]) for (const z of [-8.4, -.2]) T.box(x - .25, x + .25, 51, 54, z - .25, z + .25, cream);
    T.box(-w / 2 - 3.5, w / 2 + 7, -.5, 8.8, -8, 4, pink); T.box(-w / 2 - 4, w / 2 + 7.5, 8.8, 9.5, -8, 4.5, cream); T.box(-w / 2 - 4, w / 2 + 7.5, 12, 12.6, -1, 4.6, '#e4c79c');
    for (const x of [-w / 2 - 3.5, -2, 4, w / 2 + 7]) T.box(x - .3, x + .3, 9.5, 12, 3.7, 4.3, cream); T.panel(-w / 2 - 1.5, 5.5, 0, 4.6, 4.06, '#5a3a38', { glow: .35 }); T.box(-w / 2 - 2.4, 6.4, 4.8, 5.3, 4, 6.4, '#8f8a86');
  });
  const h = local(RINGS.HOTEL), room = pic(80, 52, '#eceff1', ...loggia(6, 8, 68, 36, '#dfe4e7', '#8a959c')); shaft(h, -1, 27.6, '#eceff1', room, 5, 3.4);
  const G = walls(h).find(e => e.w > 27 && e.w < 30); G.on(w => {
    const green = pic(64, 64, '#1f5f57', ['#2f7f72', 2, 2, 18, 28], ['#276c62', 23, 2, 18, 28], ['#358a7b', 44, 2, 18, 28], ['#276c62', 2, 34, 18, 28], ['#358a7b', 23, 34, 18, 28], ['#2f7f72', 44, 34, 18, 28]);
    T.box(-4.4, 4.4, 0, 30.4, -4, 1.4, '#9fb2c4'); T.panel(-3.4, 3.4, 9, 29.6, 1.46, '#ffffff', { cell: green, su: 6.8, sv: 6.4, glow: .35 }); T.box(-5.6, 5.6, 30.4, 31, -5, 2.6, '#c3b6ae');
    for (const s of [-1, 1]) T.slab([[s * 4.6, 28.6], [s * (w / 2 + 1), 30], [s * (w / 2 + 1), 30.5], [s * 4.6, 29.1]], -4, 1.8, '#c3b6ae'); T.box(-w / 2 + 2, w / 2 - 2, 0, 7.6, 0, 5, '#cfd8e2'); T.panel(-w / 2 + 4, w / 2 - 4, 4.4, 7, 5.05, '#7f8f9f', { glow: .3 });
  });
  return T.root;
};
