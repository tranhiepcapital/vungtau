// P&T Hotel, Trần Phú. Seen: 536300385914207, 533831496221846 (north front and both corners): white bands between dark ribbon windows on nine storeys, brown strip and round corner on the west,
// rows of small balconies on the east, dark blue glass band round the base, blue wave above it, roof letters P&T HOTEL.
// Guessed: the back; the shops on the ground floor are drawn as plain glass.
import { block } from '../caotang.js';
import { RINGS } from './plan.js';

export default kit => {
  const { T, local, walls, out, shaft, pic, glass, face } = block(kit), white = '#e9e9e6', dark = '#3a3634', base = local(RINGS.BASE), tw = local(RINGS.TOWER);
  const rib = pic(96, 60, white, ['#3b3735', 0, 0, 96, 42], ['#5b5552', 0, 0, 96, 12], ['#2a2827', 22, 0, 3, 42], ['#2a2827', 47, 0, 3, 42], ['#2a2827', 72, 0, 3, 42]);
  const room = pic(72, 60, white, ['#3f4447', 6, 8, 48, 34], ['#7a858b', 6, 8, 20, 30], ['#f7f7f4', 4, 38, 50, 10], ['#c9c8c2', 58, 20, 8, 20]);
  T.plan(tw, 10, 35.6, white); const last = walls(tw).length;
  for (const [i, e] of walls(tw).entries()) e.on(w => {
    const front = i === 0 || i === last - 1, west = i === last - 2;
    if (west) { T.panel(-w / 2, w / 2, 0, 34.6, .05, '#5a3c32', { glow: .08 }); T.box(-1, 1, 0, 34.8, 0, .4, '#8ea0ac'); }
    else T.panel(-w / 2, w / 2, 10.8, 34.6, .05, '#ffffff', { cell: front ? rib : room, su: front ? 5 : 3.6, sv: 2.98, glow: .3 });
    if (front) for (let k = 0; k < 9; k++) T.box(-w / 2 - .15, w / 2 + .15, 10.6 + k * 2.98, 11.9 + k * 2.98, -.1, .35, '#f3f3f0');
  });
  T.plan(out(tw, .4), 34.6, 36.6, '#f3f3f0');
  for (const p of [tw, base]) { T.plan(p, -1, 8.4, white); T.plan(out(p, .5), 3.6, 4.3, '#dfe0de'); T.plan(out(p, .35), 4.6, 7.4, '#24425c'); T.plan(out(p, .45), 7.4, p === base ? 11 : 10.8, '#eeeeeb'); face(p, 0, 3.6, pic(64, 48, '#3c4246', ['#75848c', 4, 4, 26, 40], ['#5c6970', 34, 4, 26, 40]), 5, 3.6, { glow: .45 }); }
  for (const [i, e] of walls(tw).entries()) if (i === 0 || i === last - 1) e.on(w => { T.text('P&T HOTEL', 0, 37.5, .3, i ? w * 1.05 : w, 1.6, '#4a7fa3', { glow: .8 }); });
  walls(tw)[last - 1].on(() => { // the blue wave
    const c = '#2d6a92'; for (const [y, k] of [[9.6, 1], [9, .8], [8.5, .55]]) T.tube([[-1.7 * k, y - .25, .55], [-.6 * k, y + .25, .55], [.5 * k, y - .1, .55], [1.7 * k, y + .2, .55]], .11, 4, c, { fine: true });
  });
  return T.root;
};
