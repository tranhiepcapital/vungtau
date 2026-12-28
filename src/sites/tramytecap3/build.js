// Cream wall with white openwork and a dark red board, the low clinic with an orange tiled roof and a wine-red portal; the two-storey colonnade house of the ward police with its brick panel.
// Guessed: rear sides, the texts of the small boards.
import { white, ink } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, at, box, panel, sign, fence, roof, window, bars, flag, pack } = street(kit), cream = '#ead9a4', wine = '#6b2433', green = '#a9cdb6';
  const lattice = kit.paint(128, 64, g => { g.fillStyle = cream; g.fillRect(-3, -3, 134, 70); g.fillStyle = '#dfe3e6'; g.fillRect(8, 8, 112, 50); g.fillStyle = '#8b969c'; for (let j = 0; j < 6; j++) for (let i = 0; i < 14; i++) if ((i + j) & 1) g.fillRect(10 + i * 8, 10 + j * 8, 5, 5); }), iron = bars('#e6e8e6', 9), dark = bars('#4a4d4a', 8);
  const wall = (l, r) => fence(l, r, 0, { base: .45, h: 1.75, post: 4.1, w: .42, col: cream, cell: lattice, solid: true, ph: 1.95 }); wall(-37, -20.6); wall(-13.6, 13);
  panel(-20.4, -13.8, .1, 1.9, -.1, white, { cell: iron, kind: 'cut', su: 3.3, sv: 1.8 }); sign('TRẠM Y TẾ PHƯỜNG 3', -26, -21.2, .5, 1.55, .26, wine, '#e4c25a'); panel(-10, -5.4, .75, 1.35, .24, '#b8263a'); panel(9, 12.6, .4, 4.1, .3, '#a9c4dc');
  // clinic
  box(-34, 0, -.6, 3.7, -18, -9, '#f3f3ef'); roof(-35, 1, -19, -8, 3.7, 2.2, '#d56a3e'); panel(-34, 0, .3, 3.3, -8.97, white, { cell: window('#f3f3ef', { w: .5, h: .5, bars: 3 }), su: 4.2, sv: 3 });
  for (const x of [-15.6, -8.6]) box(x, x + .6, 0, 4.3, -8.6, -6.6, wine); box(-15.6, -8, 3.7, 4.4, -8.8, -6.4, wine); panel(-13.6, -10, .2, 2.8, -8.9, '#59666b', { glow: .3 }); for (let x = -31; x < -17; x += .55) box(x, x + .14, .1, 3.4, -8.3, -8.16, white, { fine: true });
  // ward police
  const w = window('#eef0ee', { w: .5, h: .5, glass: '#54666d' }); box(16, 23.6, -.6, 7.2, -24, -4, '#eef0ee'); panel(18.6, 21.6, 0, 6.8, -3.96, '#a4492f'); panel(18.9, 21.3, 4.3, 6.2, -3.92, '#3f4a4e', { glow: .2 }); box(18.2, 22, 2.3, 2.6, -4, -2.8, '#5a9a86'); at(23.62, 0, -10, Math.PI / 2, () => panel(-5.8, 5.8, .2, 7, 0, white, { cell: w, su: 3.8, sv: 3.4 })); box(15.4, 24.2, 7.2, 7.5, -24.4, -3.4, white);
  box(23.6, 44, -.6, 6.9, -24, -18, '#f3f3f0'); panel(23.6, 44, .1, 6.9, -17.97, white, { cell: w, su: 3.4, sv: 3.4 }); for (const y of [3.3, 6.7]) box(23.6, 44, y, y + .35, -18, -15.8, white); for (let x = 24; x < 44.2; x += 3.3) box(x, x + .42, 0, 6.8, -16.4, -15.9, white);
  panel(23.8, 43.8, 3.65, 4.5, -15.98, white, { cell: iron, kind: 'cut', su: 3.3, sv: .85 }); sign('CÔNG AN PHƯỜNG 3', 28.6, 34.4, 3.7, .75, -15.7, '#c0222c', '#f4d13a'); roof(23, 45, -24.6, -15.4, 7.05, 1.5, green); flag(31.4, 4, -15.4, 2.6);
  fence(13.2, 22.2, 0, { base: .55, h: 1.75, post: 3.6, w: .4, col: cream, wall: '#8a857a', cell: dark }); fence(26.8, 48, 0, { base: .55, h: 1.75, post: 3.6, w: .4, col: cream, wall: '#8a857a', cell: dark }); panel(24.4, 26.6, .1, 1.9, 0, white, { cell: iron, kind: 'cut', su: 2.2, sv: 1.8 });
  return pack();
};
