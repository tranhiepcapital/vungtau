import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { box, panel, bars, sign, stop, pack } = street(kit), c = '#e2d8bf', rust = '#a8764a';
  for (const x of [-1.9, 1.9]) { box(x - .32, x + .32, -.5, 3, -.32, .32, c); box(x - .42, x + .42, 3, 3.2, -.42, .42, c); panel(x - .2, x + .12, 1.7, 3, .33, rust); }
  panel(-1.58, 1.58, .1, 2.3, 0, white, { cell: bars('#8a9094', 12), kind: 'cut', su: 1.6, sv: 2.2 }); box(-1.58, 1.58, .1, .8, -.03, .03, '#8a9094'); sign('78A', 1.65, 2.15, 2.1, .3, .34, '#2f5fa8', white); stop(-2.3, -.3, 2.3, -.3, 2.3, .3, -2.3, .3);
  return pack();
};
