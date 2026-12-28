// Thuỷ Tiên building and the rear wing of the Oyster Bay hotel south of it, Trần Phú. Seen: 928421922022912 (north), 2362173304129961 (south-west):
// white block whose balconies run in waves on every storey, one blank white wall towards the street; the rear wing meets the hotel at an angle, cream piers and balconies before blue glass, cream roof edge.
// Guessed: the south side of the white block, all ground floors.
import { block } from '../caotang.js';
import { RINGS } from './plan.js';

export default kit => {
  const { T, local, walls, out, shaft, pic, glass, face } = block(kit), white = '#eff1f2', cream = '#e6dfcd', blue = '#3f5f96';
  { const p = local(RINGS.WHITE), body = out(p, -1.9), wave = []; // waves: every wall longer than 9 m bulges in bays of about 12 m, but the blank one stays flat
    for (const [i, { a, b, w }] of walls(p).entries()) { const n = Math.round(w / 12), k = i === 7 || w < 9 ? 1 : n * 5; for (let j = 0; j < k; j++) { const t = j / k, s = k > 1 ? Math.abs(Math.sin(t * n * Math.PI)) * 2.1 : 0; const q = out([a, b, [(a[0] + b[0]) / 2 + (b[1] - a[1]), (a[1] + b[1]) / 2 - (b[0] - a[0])]], 0), nx = (b[1] - a[1]) / w, nz = -(b[0] - a[0]) / w, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], c = p.reduce((u, v) => [u[0] + v[0] / p.length, u[1] + v[1] / p.length], [0, 0]), g = nx * (m[0] - c[0]) + nz * (m[1] - c[1]) > 0 ? 1 : -1; wave.push([a[0] + (b[0] - a[0]) * t + nx * s * g, a[1] + (b[1] - a[1]) * t + nz * s * g]); } }
    const room = pic(96, 48, '#a9b1b6', ['#58656d', 6, 8, 34, 36], ['#8796a0', 6, 8, 14, 36], ['#dfe2e3', 44, 0, 6, 48], ['#58656d', 56, 8, 34, 36]);
    shaft(body, -3, 57, '#a9b1b6', room, 7, 3.35); for (let y = 0; y < 57; y += 3.35) T.plan(wave, y, y + 1.35, white); T.plan(out(wave, .3), 57, 58.3, white); T.plan(out(p, -7), 58, 61.5, '#dfe3e5');
    walls(p)[7].on(w => T.box(-w / 2 + 3, w / 2 - 2, -3, 58.6, -2.6, .5, white));
    for (const [x, z] of [out(p, -9)[8], out(p, -9)[0]]) T.cyl(x, 61, 66, z, .15, .06, 5, '#9ba1a5'); }
  { const e0 = local(RINGS.EAST), cell = pic(72, 60, '#33486e', ['#5f86b8', 10, 4, 30, 38], ['#2a3a58', 42, 4, 28, 38], [cream, 0, 0, 6, 60], ['#a7a698', 8, 44, 62, 11], ['#5d5f60', 8, 55, 62, 4]);
    const north = pic(72, 60, blue, ['#5c7fb8', 0, 0, 72, 5], [cream, 42, 30, 24, 14], ['#33507f', 44, 12, 20, 18]);
    shaft(e0, -3, 57, '#4d638a', cell, 3.6, 3.3, { least: 4 }); T.plan(out(e0, .8), 57, 58.6, cream); face(local(RINGS.JOINT), 11, 51.5, cell, 3.6, 3.3, { only: [1, 3], z: .12 });
    walls(e0)[0].on(w => T.panel(-w / 2, w / 2, 0, 57, .12, '#ffffff', { cell: north, su: 3.6, sv: 3.3, glow: .2 })); }
  return T.root;
};
