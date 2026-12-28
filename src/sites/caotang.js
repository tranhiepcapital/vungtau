import { tools } from './nhathovungtau/build.js';
import { towers } from './towers.js';
// What the plain apartment towers share: a picture made of rectangles, and faces chosen by their middle.
export function block(kit) {
  const T = tools(kit, 0), W = towers(T, kit), { walls } = W;
  const pic = (w, h, bg, ...l) => kit.paint(w, h, g => { g.fillStyle = bg; g.fillRect(-2, -2, w + 4, h + 4); for (const [c, ...r] of l) { g.fillStyle = c; g.fillRect(...r); } });
  const glass = (x, y, w, h, c = '#5d7282') => [['#f7f6f2', x - 2, y - 2, w + 4, h + 4], [c, x, y, w, h], ['#8fa6b5', x, y, w, h * .4], ['#f7f6f2', x + w / 2 - 1, y, 2, h]];
  const loggia = (x, y, w, h, rail, dark = '#50575c') => [[dark, x, y, w, h], ['#7d8b94', x + w * .15, y + h * .12, w * .4, h * .5], [rail, x, y + h * .62, w, h * .38]];
  // parapet: a rim round a flat roof
  const rim = (p, y, h, col, d = .3) => T.plan(W.out(p, d), y, y + h, col);
  const face = (p, y0, y1, cell, su, sv, o = {}) => { for (const [i, e] of walls(p).entries()) if (e.w > (o.least ?? 2.5) && (!o.only || o.only.includes(i))) e.on(w => T.panel(-w / 2 + (o.in ?? 0), w / 2 - (o.in ?? 0), y0, y1, o.z ?? .06, '#ffffff', { cell, su, sv, glow: o.glow ?? .2 })); };
  return { T, ...W, pic, glass, loggia, rim, face };
}
