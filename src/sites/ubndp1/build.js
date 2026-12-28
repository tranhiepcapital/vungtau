// Seen: cream hall with a deep upper gallery and the blue digital-government board; white posts, railing and rubble base with a teal awning; red banner arch over
// the side gate, name wall, guardhouse with yellow rings; dark roof behind green panels; brown posts with white pickets. Guessed: depths, the rear hall's windows.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, box, panel, quad, sign, text, window, bars, roof, fence, flag, cyl, pack } = street(kit), cream = '#ece2c4', blue = '#1c4fa3';
  // hall beside the street, open gallery upstairs
  box(25, 41, -.6, 3.3, -16, -3, cream); box(25, 41, 3.3, 7.2, -16, -5.4, '#d9cfae'); box(24.6, 41.4, 7.2, 7.6, -16.3, -2.6, '#d8d0b8'); box(25, 41, 3.3, 3.6, -5.4, -2.9, cream);
  for (let x = 25; x <= 40.6; x += 3.9) box(x, x + .42, 3.6, 7.2, -3.4, -3, cream); panel(25.3, 40.8, 3.8, 6.8, -5.36, white, { cell: window('#cfc39c', { h: .6, frame: '#8d7a55' }), su: 3.9, sv: 3 });
  box(26.4, 39.2, 2.5, 5.6, -2.95, -2.8, blue);
  const slogan = kit.paint(820, 200, g => { g.fillStyle = blue; g.fillRect(-4, -4, 828, 208); g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.strokeRect(9, 9, 802, 182); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 40px "Times New Roman", serif'; ['“NHÂN DÂN VÀ CÁN BỘ PHƯỜNG 1', 'CHUNG TAY THỰC HIỆN CHUYỂN ĐỔI SỐ', 'XÂY DỰNG CHÍNH QUYỀN ĐIỆN TỬ”'].forEach((t, i) => g.fillText(t, 410, 48 + i * 54, 770)); });
  panel(26.4, 39.2, 2.5, 5.6, -2.78, white, { cell: slogan, glow: .3 });
  // two storeys with a red roof in the yard
  box(-34, 22, -.6, 7.4, -28, -12, '#f0e7cc'); panel(-34, 22, 0, 3.6, -11.96, white, { cell: window('#f0e7cc', { frame: '#7d8f95', h: .6 }), su: 3.7, sv: 3.6 }); panel(-34, 22, 3.6, 7.2, -11.96, white, { cell: window('#f0e7cc', { frame: '#7d8f95', rail: '#d8caa0' }), su: 3.7, sv: 3.6 });
  box(-34, 22, 3.5, 3.75, -12, -10.6, '#d8caa0'); for (let x = -34; x <= 22; x += 7) box(x - .2, x + .2, -.6, 7.4, -11, -10.6, '#f5efdc'); roof(-35, 23, -29, -10.2, 7.4, 3.2, '#b9573a');
  // street wall
  const rubble = kit.paint(96, 48, g => { g.fillStyle = '#6e6a60'; g.fillRect(-3, -3, 102, 54); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { g.fillStyle = ['#8f897a', '#7b766a', '#a09a88'][(i * 2 + j) % 3]; g.beginPath(); g.ellipse(i * 16 + (j % 2) * 8, j * 12 + 6, 7.4, 5.2, 0, 0, 7); g.fill(); } });
  const iron = bars('#3a3f42', 8);
  const wall = (l, r, cell = iron, solid) => { fence(l, r, 0, { base: .8, h: 2.2, post: 3.4, w: .42, col: '#f3efe4', wall: '#8f897a', cell, solid }); panel(l, r, -.1, .8, .13, white, { cell: rubble, su: 2, sv: .9 }); };
  wall(7.4, 41); quad([7.4, 2.5, 1.2], [18.5, 2.5, 1.2], [18.5, 3.3, -1.6], [7.4, 3.3, -1.6], '#6fae9c', { kind: 'matt' }); quad([18.5, 2.48, 1.2], [7.4, 2.48, 1.2], [7.4, 3.28, -1.6], [18.5, 3.28, -1.6], '#5b9484');
  // name wall
  box(1.2, 7.2, -.5, 2.5, -.5, -.1, '#f3efe4'); panel(1.5, 6.9, .5, 2.3, -.07, '#a08a80'); const gold = '#6a4a26';
  [['ĐẢNG ỦY - HỘI ĐỒNG NHÂN DÂN', 1.86], ['ỦY BAN NHÂN DÂN', 1.42], ['PHƯỜNG 1', .98]].forEach(([t, y], i) => text(t, 4.2, y, -.04, i ? 3.2 : 5, .34, gold));
  // gate with the red band
  for (const x of [.6, -5.6]) { box(x - .5, x + .5, -.5, .9, -.7, .3, '#8a8f92'); cyl(x, .9, 3.2, -.2, .42, .42, 12, '#f5f2ea'); box(x - .6, x + .6, 3.2, 3.5, -.8, .4, '#f5f2ea'); }
  box(-6.2, 1.2, 3.5, 5, -.3, 0, '#c21f26'); sign(['CHÀO MỪNG KỶ NIỆM 50 NĂM', 'THỐNG NHẤT ĐẤT NƯỚC'], -6.2, 1.2, 3.55, 1.35, .02, '#c21f26', '#ffe04a'); for (const [x, c] of [[-5.4, '#e86a9a'], [-4.6, '#d3202a'], [-3.7, '#f2d23a']]) panel(x, x + .5, 5, 6, -.1, c);
  // guardhouse
  box(-16.5, -7.5, -.5, .9, -5, -.4, '#8a8f92'); box(-16.5, -7.5, .9, 3.3, -5, -.4, '#f2ead6'); box(-16.8, -7.2, 3.3, 3.7, -5.3, 0, '#f5f2ea'); roof(-16.6, -7.4, -5, -.3, 3.7, 1.3, '#c8663c');
  for (const x of [-9.6, -13.6]) panel(x - .9, x + .9, 1.1, 2.5, -.37, white, { cell: window('#f2ead6', { w: .9, h: .74 }) }); for (let i = 0; i < 4; i++) { const x = -8.9 - i * 1.9; T_ring(x); }
  function T_ring(x) { cyl(x, 3.72, 3.78, -.1, .05, .05, 5, '#c9a92e'); const o = kit.mesh(new kit.THREE.TorusGeometry(.42, .12, 5, 12), '#e0b628', {}); o.position.set(x, 4.3, 0); root.add(o); }
  // green panels under the dark roof, then the picket yard
  wall(-31.8, -18, kit.paint(32, 32, g => { g.fillStyle = '#7fa596'; g.fillRect(-2, -2, 36, 36); }), true); box(-31.8, -18, 3.2, 3.45, -10, .6, '#2f3436');
  fence(-42, -32, 0, { base: 1.1, h: 2.4, post: 3.2, w: .45, col: '#7d4434', wall: '#b3a48e', cell: bars('#f1efe8', 7) });
  flag(4, 0, -6, 8);
  return pack();
};
