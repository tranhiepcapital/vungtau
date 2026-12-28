// DICcons tower (Ruby Tower on the map) and the maritime safety office beside it. Seen: 1112759650198836, 1568943563739243, 948508137157800, 1143622780709590, 2816407458749346:
// stone-grey tower with a ledge under every window row, bluish middle bay, set-back top storeys under a red tiled skirt, DICcons in blue letters on both long sides, masts at the corners;
// office with orange-red frames round green glass on the west end, bands of windows on the long side, a recessed top storey under a wide thin roof.
// Guessed: backs, the first floors behind the trees, the round emblem of the office (only its blue disc is drawn).
import { block } from '../caotang.js';
import { RINGS } from './plan.js';

export default kit => {
  const { T, local, walls, out, shaft, rim, pic, glass, face } = block(kit), stone = '#cbc5ba', red = '#b9573c';
  const tw = local(RINGS.TOWER), cell = pic(120, 56, stone, ['#5b666d', 14, 10, 92, 24], ['#8b9aa3', 14, 10, 92, 9], [stone, 42, 10, 5, 24], [stone, 73, 10, 5, 24], ['#8f897e', 6, 39, 108, 7], ['#dcd7cd', 6, 34, 108, 5]);
  shaft(tw, -1, 50.4, stone, cell, 7.5, 3.4); T.plan(out(tw, .9), 50.4, 51.4, '#ddd8ce'); const top = out(tw, -1); shaft(top, 51.4, 57.6, stone, cell, 7.5, 3.1);
  const e0 = out(top, 1.3), e1 = out(top, -2.2); T.loft(e0.map(([x, z]) => [x, 57.4, z]), e1.map(([x, z]) => [x, 60, z]), red); T.loft(e1.map(([x, z]) => [x, 60, z]), out(e1, -4).map(([x, z]) => [x, 60.3, z]), '#a9a39a'); T.plan(out(e1, -3), 59.5, 60.4, '#a9a39a'); T.plan(e0, 57, 57.5, '#ddd8ce');
  const bay = pic(64, 56, '#d6d3cb', ['#7e9aaa', 8, 6, 20, 40], ['#9db6c3', 8, 6, 20, 14], ['#6e7a80', 40, 14, 14, 20]);
  for (const [i, e] of walls(tw).entries()) e.on(w => {
    if (w < 20) { T.box(-1.6, 1.6, 0, 56, -.5, .7, '#d6d3cb'); T.panel(-1.3, 1.3, 3, 55, .74, '#8ea7b4', { glow: .15 }); return; }
    T.box(-4, 4, 0, 58.6, -.8, .8, '#d6d3cb'); T.panel(-3.8, 3.8, 0, 58, .84, '#ffffff', { cell: bay, su: 3.8, sv: 3.4, glow: .2 });
    for (const x of [-4.6, 4.6, -w / 2 + .4, w / 2 - .4]) T.box(x - .4, x + .4, 0, 50.4, -.2, .45, '#d9d5cb');
    T.box(-7, 7, 58.6, 61, -.4, -.1, '#8d9092'); T.text('DICcons', 0, 62.4, 0, 15, 3.2, '#2c4f94', { glow: .7 });
  });
  for (const [x, z] of [e1[0], e1[2]]) T.cyl(x, 59.8, 64, z, .12, .05, 5, '#8d9092');

  const of = local(RINGS.OFFICE), side = pic(120, 60, '#d3d8d9', ['#5f7c8d', 0, 10, 120, 28], ['#87a2b0', 0, 10, 120, 10], ['#d3d8d9', 28, 10, 3, 28], ['#d3d8d9', 58, 10, 3, 28], ['#d3d8d9', 88, 10, 3, 28]);
  const green = pic(64, 60, '#2f6a63', ['#3f8176', 2, 2, 28, 26], ['#2a5f5b', 34, 2, 28, 26], ['#38766c', 2, 32, 28, 26], ['#458a7d', 34, 32, 28, 26]);
  shaft(of, -1, 38.6, '#d3d8d9', side, 7.4, 3.8, { skip: [1] }); shaft(out(of, -1.6), 38.6, 42.4, '#6d7f88', side, 7.4, 3.8);
  T.plan(out(of, 3), 42.4, 43, '#a9adad'); T.plan(out(of, 1), 43, 44, '#8c9091');
  for (const [i, e] of walls(of).entries()) if (i === 1) e.on(w => {
    T.panel(-w / 2, w / 2, 0, 38.6, .06, '#ffffff', { cell: green, su: 4, sv: 3.8, glow: .3 });
    for (const x of [-w / 2 + 1.1, 0, w / 2 - 1.1]) T.box(x - 1.1, x + 1.1, 0, 39.4, -.3, 1.1, red);
    T.box(-w / 2, w / 2, 36.6, 39.6, -.3, 1.2, red); T.box(-4, 4, 33.6, 36.6, 0, .8, '#dbe0e2'); T.at(0, 35.1, .84, 0, () => T.slab(Array.from({ length: 16 }, (_, k) => [Math.cos(k * Math.PI / 8) * 1.9, Math.sin(k * Math.PI / 8) * 1.1]), 0, .1, '#2f7fae'));
  });
  return T.root;
};
