// Two office towers on Ba Mươi Tháng Tư: Tân Phước Thịnh (dark blue) and its neighbour with a white grid over blue glass. Seen: 923292672659945, 2214612432272196: blue side with ribbon windows and a
// grey stair strip, green glass corner, white panel with the red emblem on the street, open terrace under a thin roof; grey-blue blank side with small square holes, white frames, stone ground floors.
// Guessed: the backs, the emblem's strokes (drawn as a plain red mark), name of the neighbour (not written).
import { block } from '../caotang.js';
import { RINGS } from './plan.js';

export default kit => {
  const { T, local, walls, out, pic, glass } = block(kit), blue = '#26426f', b = local(RINGS.BLUE), g = local(RINGS.GLASS);
  const rib = pic(128, 60, blue, ['#f1f3f4', 40, 16, 60, 22], ['#37434c', 44, 20, 52, 14], ['#f1f3f4', 68, 20, 2, 14], ['#e7eaec', 10, 34, 30, 2]), stair = pic(32, 60, '#9ea4a8', ['#7c8387', 4, 4, 24, 52]), small = pic(64, 60, blue, ['#f1f3f4', 14, 22, 36, 4], ['#2b3b4c', 18, 26, 28, 8]);
  const green = pic(48, 64, '#14493c', ['#1f6a55', 2, 2, 44, 28], ['#195b49', 2, 34, 44, 28]);
  T.plan(b, -.5, 30, blue); T.plan(out(b, .5), 30, 31, '#2e5a9a'); T.plan(out(b, -2.4), 31, 34, '#7d4a33'); T.plan(out(b, .6), 34, 34.6, '#8d9298');
  walls(b).forEach((e, i) => e.on(w => {
    for (const x of [-w / 2 + .4, 0, w / 2 - .4]) T.box(x - .2, x + .2, 31, 34, -.8, -.2, '#d8dadb');
    if (i === 3) { // the street side
      T.panel(-w / 2, w / 2, 4, 30, .06, '#ffffff', { cell: green, su: 3.3, sv: 3.6, glow: .15 }); T.box(-2.6, 2.2, 4, 30, 0, .5, '#eef0f1'); for (let y = 7; y < 22; y += 3.6) T.panel(-1.8, 1.4, y, y + 1, .54, '#39444c', { glow: .3 });
      T.box(-1.7, 1.3, 26.6, 27.2, .5, .7, '#d3213d'); for (const x of [-1.5, -.2, 1.1]) T.box(x - .25, x + .25, 23.6, 26.8, .5, .7, '#d3213d'); T.box(-w / 2 - .4, w / 2 + .4, 3.6, 4, 0, 3, '#5a6167'); T.panel(-w / 2 + .4, w / 2 - .4, 0, 3.5, .1, '#4a565e', { glow: .5 });
      T.text('TÂN PHƯỚC THỊNH', 0, 32.6, .7, w, 1.7, '#e8ebee', { glow: .7 }); return;
    }
    if (w > 15) { const s = i === 0 ? 1 : -1; T.panel(-w / 2, w / 2, 4, 30, .06, '#ffffff', { cell: small, su: 4.6, sv: 3.7, glow: .15 }); const a = s > 0 ? -w / 2 : -2.6, c = s > 0 ? 2.6 : w / 2; T.panel(s > 0 ? -2.4 : -5, s > 0 ? w / 2 - 1.5 : 2.4, 4, 30, .1, '#ffffff', { cell: rib, su: 12, sv: 3.7, glow: .22 });
      T.panel(s > 0 ? -5 : 2.4, s > 0 ? -2.4 : 5, 4, 30, .14, '#ffffff', { cell: stair, su: 2.6, sv: 3.7 }); const q = s * (w / 2 - .75); T.panel(q - .75, q + .75, 4, 30, .16, '#ffffff', { cell: green, su: 1.5, sv: 3.6, glow: .35 }); }
  }));
  const grey = '#a9b9c3', hole = pic(96, 96, grey, ['#59646b', 20, 40, 7, 7], ['#59646b', 66, 70, 7, 7]), pane = pic(96, 72, '#f4f6f7', ['#3f78a0', 5, 5, 40, 62], ['#6fa3c4', 5, 5, 40, 22], ['#4683ab', 51, 5, 40, 62], ['#7fb0ce', 51, 5, 40, 26]);
  T.plan(g, -.5, 39, grey); T.plan(out(g, .15), 39, 40, '#c6d0d6');
  walls(g).forEach((e, i) => e.on(w => {
    if (i === 5) { T.panel(-w / 2, w / 2, 8.6, 38, .4, '#ffffff', { cell: pane, su: 6.6, sv: 4.2, glow: .35 }); T.box(-w / 2, w / 2, 8, 8.6, 0, 1.2, '#f4f6f7'); T.box(-w / 2, w / 2, 21, 23.4, 0, .5, '#3b4a55'); T.box(-w / 2 - .1, w / 2 + .1, 38, 39.6, 0, 1, '#f4f6f7'); for (const x of [-w / 2 + .5, 0, w / 2 - .5]) T.box(x - .5, x + .5, 0, 8, 0, .5, '#d6b283'); T.panel(-w / 2, w / 2, 0, 7.6, .1, '#35424c', { glow: .45 }); }
    else if (w > 9) T.panel(-w / 2, w / 2, 8, 38, .06, '#ffffff', { cell: hole, su: 6.5, sv: 7.5, glow: .05 });
  }));
  return T.root;
};
