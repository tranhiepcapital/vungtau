import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, at, box, panel, sign, text, beam, window, pack } = street(kit), wine = '#8c2a3a', wall = '#eceeed', w = window(wall, { w: .5, h: .42, glass: '#44525a' });
  box(-7, 7, -.6, 8.6, -28, -.4, wall); const head = 'SHOWROOM VẬT LIỆU XÂY DỰNG HOÀN THIỆN PHÚ THỊNH HOME';
  const board = (l, r) => { box(l, r, 8.4, 13.6, -.3, .1, wine); panel(l + .25, r - .25, 8.9, 12.5, .12, '#f1f2f1', { glow: .5 }); text(head, (l + r) / 2, 12.65, .13, (r - l) * .94, .75, white, { glow: .5 }); const m = l + (r - l) * .3; text('AMYGRES', r - l > 16 ? m : (l + r) / 2, 10.4, .14, r - l > 16 ? 8 : 9, 1.6, '#a81f34', { glow: .5 }); if (r - l > 16) text(['GẠCH ỐP LÁT AMYGRES', 'THIẾT BỊ VỆ SINH - NGÓI LỢP', 'SÀN GỖ CAO CẤP AMYGRES SPC'], l + (r - l) * .73, 9.4, .14, 7, 2.4, '#5a3038', { fine: true }); for (let x = l + 1; x < r; x += 2.4) beam([x, 13.5, 0], [x - .3, 14.6, 1.1], .05, .05, '#8b8f90'); };
  board(-7.4, 9); panel(-7, 7, 4.2, 8, -.36, '#2b2e31', { glow: .3 }); panel(-1.6, 6.6, 4.4, 8, -.34, '#b8342c', { glow: .3 }); panel(-6.6, -2, 4.6, 7.8, -.34, '#c4493a', { glow: .3 }); panel(-7, 7, .1, 3.2, -.36, '#26292b', { glow: .5 }); panel(-3, 5, 2.9, 3.9, .3, '#7a1f24');
  at(-7.02, 0, -14, -Math.PI / 2, () => { panel(-14, 11.4, .8, 8.2, 0, white, { cell: w, su: 3.6, sv: 3.7 }); panel(11.4, 14, 0, 8.4, .02, '#303336'); board(-7, 14.4); sign('TUẤN DỪA', -2, 6, 2.7, .9, .2, '#e6f0f2', '#b8322c'); });
  return pack();
};
