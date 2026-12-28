import { logoBoard } from '../logo.js';
import { white } from '../front.js';
import { street } from '../streetfront.js';

export const logos = ['agribank-full-w'];
export default kit => {
  const { root, box, panel, sign, text, quad, window, bars, pack } = street(kit), red = '#a8202c', deep = '#8c1822', cream = '#eadfba';
  box(-9, 8, -.6, 8.6, -18, -6, cream); panel(-9, 8, .2, 8.4, -5.96, white, { cell: window(cream, { w: .5, h: .5 }), su: 4.25, sv: 4.1 }); box(-9.3, 8.3, 8.2, 8.8, -18.3, -5.4, '#f2e8ca');
  for (const x of [-7.6, 6.2]) { box(x, x + 1.3, -.4, 7.6, -.9, .3, red); box(x + 1.3 * (x > 0 ? 0 : 1) - .02, x + 1.3 * (x > 0 ? 0 : 1) + .02, 0, 7.4, -.8, .2, deep); } box(-6.3, 6.2, 3.7, 7.1, -.6, .1, red); text('NGÂN HÀNG NÔNG NGHIỆP VÀ PHÁT TRIỂN NÔNG THÔN VIỆT NAM', 0, 6.25, .2, 11.8, .6, white, { glow: .4 }); logoBoard({ panel }, kit, 'agribank-full-w', 'AGRIBANK', -5.2, 5.4, 4.62, 1.46, .13, red, white, [.98, .96]); text('PHÒNG GIAO DỊCH TRƯƠNG CÔNG ĐỊNH', 0, 3.9, .2, 9, .5, white, { glow: .4 });
  const logo = kit.paint(48, 48, g => { g.fillStyle = '#7a1420'; g.fillRect(-3, -3, 54, 54); g.fillStyle = '#e8b52c'; g.beginPath(); g.moveTo(6, 42); g.quadraticCurveTo(10, 14, 42, 6); g.quadraticCurveTo(34, 30, 6, 42); g.fill(); g.fillStyle = '#3f9a56'; g.beginPath(); g.moveTo(14, 44); g.quadraticCurveTo(30, 40, 44, 16); g.lineTo(44, 44); g.fill(); }); panel(-5.6, -4, 4.6, 6.1, .13, white, { cell: logo });
  quad([-6.3, 3, 1.5], [6.2, 3, 1.5], [6.2, 3.7, -5], [-6.3, 3.7, -5], '#cfd2ce'); quad([-6.3, 3.68, -5], [6.2, 3.68, -5], [6.2, 2.98, 1.5], [-6.3, 2.98, 1.5], '#a9aca8');
  box(-6.2, -1.6, -.2, 3.1, -4, -.9, red); panel(-6, -1.8, 1.7, 2.05, -.87, white); panel(-6, -1.8, .5, 1.7, -.87, '#e8ecec', { glow: .6 }); panel(-5.4, -3.6, .2, 1.65, -.85, '#46545a', { glow: .5 }); sign('MÁY RÚT TIỀN TỰ ĐỘNG', -6, -1.8, 2.5, .5, -.86, red); sign('ATM', -3.2, -1.9, 2.02, .5, -.84, red); panel(-1.4, 5.8, .1, 2.9, -5, '#4b4a44', { glow: .3 }); panel(3.4, 6.2, .1, 1.7, -.4, white, { cell: bars('#c4c8c8', 7), kind: 'cut', su: 1.4, sv: 1.6 });
  // white four-storey neighbour to the north, set back
  box(-24, -14.6, -.6, 14, -30, -5, '#f1f2f0'); panel(-24, -14.6, 5, 13.6, -4.96, white, { cell: window('#f1f2f0', { w: .4, h: .45, glass: '#7a5f50' }), su: 4.7, sv: 3.4 });
  return pack();
};
