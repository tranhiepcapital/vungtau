import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, box, panel, sign, text, slab, fence, window, bars, pack } = street(kit), iron = bars('#2f3234', 8), blue = '#1f3f8a';
  for (const x of [-4.4, 1.6]) { box(x - .4, x + .4, -.5, 3.3, -.4, .4, '#dfe0dc'); box(x - .5, x + .5, 3.3, 3.5, -.5, .5, white); } panel(-4, 1.2, .1, 2.4, 0, white, { cell: iron, kind: 'cut', su: 2.6, sv: 2.3 });
  slab([[-5.2, 3.6], [2.4, 3.6], [2.4, 4.9], [.6, 5.35], [-1.4, 5.5], [-3.4, 5.35], [-5.2, 4.9]], -.1, .1, blue); text(['TRƯỜNG CAO ĐẲNG', 'DU LỊCH VŨNG TÀU'], -1.4, 3.8, .13, 6.4, 1.3, white, { glow: .5 });
  fence(2.2, 12, 0, { base: .6, h: 2.2, post: 3.3, w: .3, col: '#dfe0dc', wall: '#c9c8c0', cell: iron }); fence(-7.2, -4.9, 0, { base: .6, h: 2.2, post: 2.3, w: .3, col: '#dfe0dc', wall: '#c9c8c0', cell: iron }); sign('GLOBAL GROUP', 2.6, 6.2, 2.2, 1.2, .25, '#eef0f0', '#c8303a'); panel(7, 11.4, 2.4, 4, .2, '#e8c42f'); panel(2.8, 8, .75, 2, .2, '#c9c4e8');
  box(-7, 11, -.6, 12, -44, -26, '#eceadf'); panel(-7, 11, .3, 11.6, -25.96, white, { cell: window('#eceadf', { w: .55, h: .5, band: '#d9d2bc' }), su: 3.6, sv: 3.7 }); box(-7.4, 11.4, 11.6, 12.3, -44.4, -25.2, white);
  return pack();
};
