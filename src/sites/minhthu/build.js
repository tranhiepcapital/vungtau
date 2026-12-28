// Guessed: floors above the fifth, which the photograph cuts, and the sides.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, box, panel, slab, arch, cyl, text, window, rail, pack } = street(kit), cream = '#efe6cc', sand = '#cdb287', dark = '#a98a63';
  box(-5.4, 7.6, -.7, 29, -22, -.6, cream); panel(-5.4, 7.6, 10.4, 28.4, -.56, white, { cell: window(cream, { h: .6, w: .36, band: white }), su: 3.25, sv: 3.6, glow: .1 });
  box(-5.7, 7.9, 28.6, 29.5, -22.2, -.2, white); box(-5.6, 7.8, -.5, 9.6, -2, -.3, sand); box(-5.9, 8.1, 9.6, 10.4, -2.2, .2, '#e4d3b0');
  for (const x of [-5.6, 6.6]) box(x, x + 1.2, 0, 9.6, -.4, .1, dark);
  for (const x of [-4, 5]) { panel(x - .1, x + 1.5, 5.6, 8.4, -.26, white); panel(x, x + 1.4, 5.7, 8.3, -.24, '#6f8790', { glow: .3 }); }
  slab([[-2.6, 5.4], [5, 5.4], [5, 12], [3.6, 12.2], [1.2, 13.8], [-1.2, 12.2], [-2.6, 12]], .2, 1.6, sand, { holes: [arch(1.2, 4.6, 5.8, 2.9)] }); box(-2.9, 5.3, 11.2, 11.7, .1, 1.9, '#e4d3b0');
  panel(-1.1, 3.5, 5.6, 8.7, -.2, '#7a6446', { glow: .35 }); for (const x of [-2.4, 4]) box(x, x + .8, 0, 5.5, .6, 1.5, dark); panel(-1, 3.4, 1, 4.6, -.26, '#2b2622', { glow: .4 });
  for (let i = 0; i < 6; i++) box(-1.6, 4, -.3, 1 - i * .16, -.3 + i * .36, .1 + i * .36, '#c7a487');
  text(['Minh Thu', 'Hotel & Apartment'], 1.1, 15.6, -.44, 6.6, 2.4, '#c79a3a', { face: 'Georgia, serif', glow: .6 }); rail(-5.2, -2.8, 10.4, -.3, .9, white); rail(5.2, 7.4, 10.4, -.3, .9, white);
  kit.lamp(1.2, 5, 1.2); return pack();
};
