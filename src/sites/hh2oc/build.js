// sân thượng khung sắt mái tôn đen, dây lồng đèn vàng, THIÊN TÂN HOTEL chữ đỏ xanh trên khung tối, hai dù), 1115049497297304, 1274513377076295 (biển đen "Quán 34" với năm đĩa món ăn, dù xanh), 899391471901425 (nhà trắng thấp mái ngói đỏ hẹp).
// Đoán: phía sau. Dòng chữ nhỏ dưới tên quán 34 đọc không chắc nên bỏ trống; quảng cáo bia và số điện thoại bỏ.
import { shops } from '../hh2.js';

export default kit => {
  const { box, panel, quad, text, art, cloth, awn, room, stools, parasol, hedge, pic, beam, cyl, pack } = shops(kit), ink = '#1c1d20', fine = { fine: true };
  const inside = room(['#5c5348', '#6f6251', '#46535a', '#8a5a3c', '#50614c']), lantern = (x, y, z) => { cyl(x, y, y + .26, z, .1, .1, 6, '#f2e27a', { glow: .8, fine: true }); };
  // Ốc 34
  box(13.9, 25.5, 2.75, 4.55, -6.9, -.1, ink); quad([25.5, -.4, 0], [28.1, -.4, -7], [28.1, 4.5, -7], [25.5, 4.5, 0], '#8b8d8a'); panel(14, 25.3, 0, 2.75, -2.4, '#ffffff', { cell: inside, su: 4, sv: 2.8, glow: .6 }); box(13.9, 25.5, -.4, .08, -7, .1, '#6f6a62');
  quad([25.55, 0, -.4], [27.2, 0, -4.8], [27.2, 2.5, -4.8], [25.55, 2.5, -.4], '#b9bfbd', { cell: kit.paint(96, 64, g => { g.fillStyle = '#c4c9c7'; g.fillRect(-3, -3, 102, 70); g.fillStyle = '#9ba19f'; for (let y = 0; y < 64; y += 5) g.fillRect(-3, y, 102, 1.4); }) });
  for (const x of [13.9, 17.8, 21.7, 25.1]) box(x, x + .35, -.3, 2.8, -.4, -.05, '#2b2c2e');
  art(13.9, 22.4, 2.85, 4.45, .02, '#17181b', (g, t) => {
    t('LẨU', .2, .27, .2, .42, '#f3d21f', '900'); t('CÁ ĐUỐI', .19, .72, .33, .4, '#f3d21f', '900'); t('ỐC 34', .79, .52, .36, .66, '#f3d21f', 'italic 900');
    g.fillStyle = '#e8e2d4'; g.beginPath(); g.ellipse(255, 40, 32, 28, 0, 0, 7); g.fill(); g.fillStyle = '#b5472f'; g.beginPath(); g.ellipse(255, 42, 21, 17, 0, 0, 7); g.fill(); g.fillStyle = '#e8e2d4'; for (const x of [243, 255, 267]) g.fillRect(x - 2, 34, 4, 16); g.fillStyle = '#2f55a4'; g.fillRect(218, 71, 74, 14);
  }, { glow: .6 });
  const tim = (g, t, W, H) => { g.fillStyle = '#e9ebee'; g.beginPath(); g.moveTo(W * .5, H + 3); g.quadraticCurveTo(W * .7, H * .4, W + 3, -3); g.lineTo(W + 3, H + 3); g.fill(); t('ỐC 34', .76, .72, .42, .38, '#2b2c30'); };
  art(22.5, 25.5, 2.85, 4.4, .04, '#4a3f8e', tim, { glow: .5 }); { const p = [25.6, 2.85, -.1], q = [27.3, 2.85, -4.7]; quad(p, q, [q[0], 4.4, q[2]], [p[0], 4.4, p[2]], '#ffffff', { cell: kit.paint(200, 64, g => { g.fillStyle = '#4a3f8e'; g.fillRect(-3, -3, 206, 70); g.fillStyle = '#e9ebee'; g.beginPath(); g.moveTo(80, 67); g.quadraticCurveTo(130, 20, 203, -3); g.lineTo(203, 67); g.fill(); g.fillStyle = '#2b2c30'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 27px "Helvetica Neue", Arial, sans-serif'; g.fillText('ỐC 34', 152, 44); }), glow: .5 }); }
  // side on Trương Công Định: blue board, teal awning over the shutters
  { const e = [27.35, -4.75], f = [28.12, -6.95]; quad([e[0], 2.85, e[1]], [f[0], 2.85, f[1]], [f[0], 4.4, f[1]], [e[0], 4.4, e[1]], '#ffffff', { cell: kit.paint(120, 64, g => { g.fillStyle = '#2f8fd0'; g.fillRect(-3, -3, 126, 70); g.fillStyle = '#d3382f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'italic bold 38px Georgia, serif'; g.fillText('Ốc 34', 60, 34); }), glow: .5 }); }
  quad([26.6, 2.35, .1], [29.1, 2.35, -6.7], [28.2, 2.85, -7], [25.6, 2.85, 0], '#ffffff', { cell: cloth('#2f8a78', '#d5e4de', 9), su: 2.4, sv: 9 }); quad([26.6, 2.05, .1], [29.1, 2.05, -6.7], [29.1, 2.35, -6.7], [26.6, 2.35, .1], '#dfe6e2');
  for (let i = 0; i < 12; i++) lantern(14.4 + i * .72, 2.42, .15);
  // roof terrace: slim posts, rail, black tin roof tilted to the back
  for (const x of [16.4, 19.2, 22, 24.9]) { box(x, x + .1, 4.5, 6.9, -.6, -.5, '#2c2e31'); box(x, x + .1, 4.5, 6.6, -6.4, -6.3, '#2c2e31', fine); } for (const y of [5, 5.45]) box(16.4, 25, y, y + .05, -.6, -.54, '#3a3d40'); box(14, 25.2, 4.5, 4.62, -6.9, 0, '#54575a'); panel(16.5, 25, 4.6, 6.4, -6.2, '#3b3634');
  quad([15.6, 7.1, .5], [25.8, 6.7, .5], [26.4, 6.5, -6.9], [15.6, 6.8, -6.9], '#232427'); quad([25.8, 6.68, .5], [15.6, 7.08, .5], [15.6, 6.78, -6.9], [26.4, 6.48, -6.9], '#333538'); hedge([[17, -.35], [24.5, -.35]], .35, .4, pic.hedge(), false, 4.6);
  hedge([[20.6, .7], [23, .7]], .8, 1.1, pic.hedge()); for (const x of [20.7, 21.5, 22.3, 23]) cyl(x, 0, .4, 1.25, .16, .2, 7, '#e9e8e2', fine);
  // Thiên Tân
  panel(3.8, 13.8, 0, 2.6, -3.2, '#ffffff', { cell: inside, su: 5, sv: 2.6, glow: .6 }); box(3.8, 13.8, 2.6, 3.75, -3.3, -.55, '#17181b'); box(3.8, 13.8, 4.3, 4.5, -8, -.3, '#2a2d30'); box(3.8, 13.8, 3.7, 4.35, -8, -4, '#303337'); for (const x of [3.8, 7.1, 10.4, 13.5]) box(x, x + .18, -.3, 4.4, -.6, -.4, '#2e3135');
  text('THIÊN TÂN', 8.2, 2.7, -.4, 6.6, .95, '#d5222d', { on: '#17181b', glow: .7, face: 'Georgia, "Times New Roman", serif' }); text('HOTEL', 12.75, 2.75, -.38, 1.9, .75, '#4672c8', { on: '#17181b', glow: .7, face: 'Georgia, "Times New Roman", serif' });
  for (let i = 0; i < 16; i++) cyl(4.6 + i * .56, 3.75 + (i * 5 % 4) * .22, 4.05 + (i * 5 % 4) * .22, .1 + (i % 3) * .2, .11, .11, 6, i % 3 ? '#efe58c' : '#f4f3ea', { glow: .7, fine: true });
  parasol(7.6, 1.5, '#c5574c', '#4e74b4'); parasol(10.3, 1.5, '#4e74b4', '#c5574c'); box(12, 13.4, .1, 1.05, .2, .9, '#7fb24a'); box(12, 13.4, 1.85, 1.95, .1, 1, '#d8c64a', fine); hedge([[4.2, .5], [6, .5]], .7, 1, pic.hedge());
  // Quán 34
  box(-10.9, 3.1, 2.55, 2.85, -11.9, .1, '#3a3b3e'); box(-10.9, 3.1, 2.85, 4.3, -1, 0, ink); quad([-11, 4.35, .1], [3.2, 4.35, .1], [3.2, 5.2, -6], [-11, 5.2, -6], '#6f8f7c'); quad([3.2, 4.35, -12], [-11, 4.35, -12], [-11, 5.2, -6], [3.2, 5.2, -6], '#5f7f6d'); box(-10.9, 3.1, -.4, .08, -12, .1, '#77716a');
  panel(-10.8, 3, 0, 2.6, -3, '#ffffff', { cell: inside, su: 4.6, sv: 2.6, glow: .6 }); for (const x of [-10.9, -4.1, 2.7]) box(x, x + .4, -.3, 2.6, -.5, 0, '#5a2f28'); box(-10.9, -10.8, 0, 4.3, -12, 0, '#4a4b4d'); box(3, 3.1, 0, 4.3, -12, 0, '#4a4b4d');
  art(-10.9, 3.1, 2.9, 4.25, .06, '#1d1e21', (g, t, W, H) => {
    t('Quán', .045, .3, .07, .3, '#c9736a', 'italic bold'); t('34', .135, .52, .11, .82, '#dcdedd', 'italic 900');
    for (let i = 0; i < 6; i++) { const x = W * (.44 + i * .105); g.fillStyle = '#8d857a'; g.beginPath(); g.ellipse(x, H * .5, 25, 21, 0, 0, 7); g.fill(); g.fillStyle = ['#6e3a26', '#7d5a2c', '#5e2c22', '#565c36', '#76442a', '#673326'][i]; g.beginPath(); g.ellipse(x, H * .5, 18, 14, 0, 0, 7); g.fill(); g.fillStyle = '#b08f5c'; g.fillRect(x - 6, H * .42, 7, 4); g.fillRect(x + 2, H * .54, 7, 4); }
  }, { h: 64, glow: .5 });
  parasol(-.2, 1.7, '#2f8f55', '#e8efe8'); box(1.2, 2.6, .1, 1.7, .2, .8, '#7f8486'); panel(1.25, 2.55, .8, 1.6, .82, '#c9d2d2', { glow: .5 }); stools([[-9, 1], [-8.3, 1.4], [-6.6, 1], [-5.8, 1.5], [-3, 1.2], [-2.4, 1.6]], '#b8322c');
  // low white shop
  box(-17.9, -11, -.4, 2.6, -14, -2.4, '#dfe5e6'); box(-17.9, -11, 2.6, 4.2, -14, -1.8, '#d9e1e4'); panel(-17.6, -11.3, .05, 2.5, -2.3, '#ffffff', { cell: inside, su: 3.2, sv: 2.5, glow: .5 }); awn(-17.9, -11, 3.05, -1.8, 2.6, .2, cloth('#a4604c', '#d9cdb8', 8), { drop: .22, col: '#a4604c' }); for (const x of [-17.7, -14.4, -11.3]) box(x, x + .14, -.3, 2.6, 0, .14, '#d9dcda');
  kit.lamp(19, 3, 1, 6); kit.lamp(8, 3, 1, 6); kit.lamp(-4, 3, 1, 6);
  return pack();
};
