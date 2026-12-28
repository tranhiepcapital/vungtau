// Tall ornate house on the even side near 157 m, seen by night 18/5/2025: brown stone ground floor with arched openings and wall lamps, white pilasters lit from below over tall dark windows, arched heads on the top floor, plain grey-green side walls, flat roof slab. No sign seen.
import { hotels } from '../phanchutrinh.js';
import { COT } from './plan.js';

export default kit => {
  const H = hotels(kit), { T, front, stand, lamp } = H, white = '#efece4', stone = '#a08a72';
  const arch = (x, a, y0, y1, z0, z1, col, o) => T.slab([[x - a, y0], [x + a, y0], ...Array.from({ length: 9 }, (_, j) => [x + a * Math.cos(j * Math.PI / 8), y1 + a * Math.sin(j * Math.PI / 8)])], z0, z1, col, o);
  stand(COT, p => { T.plan(p, -1, 19.4, '#b9c0ba'); T.plan(H.out(p, .5), 20.6, 21, '#8f8a80'); T.plan(H.out(p, -1.4), 19.4, 20.6, '#54504a');
    front(p, w => { const n = 5, b = w / n, dark = '#39424a'; T.box(-w / 2, w / 2, 0, 6.6, 0, .35, stone); T.box(-w / 2 - .3, w / 2 + .3, 6.4, 7, -.2, 1.1, stone);
      for (let i = 0; i < n; i++) { const x = -w / 2 + (i + .5) * b; arch(x, .85, .1, 2.2, .35, .4, '#4b4038', i % 2 ? {} : { glow: .15 }); arch(x, .7, 4, 5, .35, .4, '#e0c690', { glow: .25 });
        for (const y of [7.2, 13.3]) { T.box(x - b * .33, x + b * .33, y, y + 4.6, .02, .08, dark); T.box(x - b * .33, x + b * .33, y + 2.2, y + 2.4, .08, .16, white); T.box(x - b * .33, x + b * .33, y + .1, y + .95, .3, .36, '#2c3035'); } arch(x, b * .33, 17.9, 17.9, .02, .1, dark); }
      for (let i = 0; i <= n; i++) { const x = -w / 2 + i * b; T.box(x - .28, x + .28, 7, 19.2, 0, .45, white); for (const y of [7.1, 13.2]) T.box(x - .3, x + .3, y, y + 1.8, .4, .5, '#ffe9bd', { glow: .7 }); if (i % 2) { T.box(x - .12, x + .12, 3.6, 4, .35, .6, '#ffe2a6', { glow: 1 }); lamp(x, 3.6, 1.4, 5); } }
      T.box(-w / 2, w / 2, 12.3, 13, 0, .6, white); T.box(-w / 2 - .2, w / 2 + .2, 19.1, 19.8, -.2, .8, white); }); });
  return T.root;
};
