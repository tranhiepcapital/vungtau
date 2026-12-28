// Seen, from the alley eastward: Sơn Hoàng Sinh, an ochre house, Quảng Cáo, Minh & Quân, 468, a tiled garage, Trà Cung Đình with its two tiled roofs and lanterns, balusters, Vũng Tàu Coffee & Tea; across the road Garage Thái.
// Widths were measured in the pictures and the row was hung on the mouth of the alley. Guessed: depths, backs, small print (left out, as are the telephone numbers).
import { street } from '../streetfront.js';
import { white } from '../front.js';
import { F } from './plan.js';

export default kit => {
  const { root, on, box, panel, quad, sign, roof, bars, ball, pane, beam, slab, arch, stop } = street(kit), tile = '#c46a4a', wood = '#33241d', dark = '#14100e', brick = '#8a4032', put = (l, r, b, t, z, cell, glow = .7) => panel(l, r, b, t, z, white, { cell, glow });
  const board = (w, h, bg, f) => kit.paint(w, h, g => { g.fillStyle = bg; g.fillRect(-4, -4, w + 8, h + 8); g.textBaseline = 'middle'; f((t, x, y, size, col, font = '900', face = 'Arial, sans-serif', max) => { g.fillStyle = col; g.font = `${font} ${size}px ${face}`; g.fillText(t, x, y, max); }, g); });
  const slats = (a, b) => kit.paint(64, 64, g => { g.fillStyle = a; g.fillRect(-4, -4, 72, 72); g.fillStyle = b; for (let y = 0; y < 64; y += 8) g.fillRect(-4, y, 72, 2); }), green = slats('#8fae97', '#6f8f79'), cream = slats('#e6e0a2', '#c9c184'), mint = slats('#74bd98', '#5a9f7d');
  const shut = (l, r, t, z, cell) => panel(l, r, .05, t, z, white, { cell, su: 2, sv: 2 }), body = (l, r, h, d, col) => box(l, r, -.6, h, -d, 0, col);
  const folding = bars('#8fa3a8', 12), script = 'Georgia, "Times New Roman", serif';
  on(...F.tea, l0 => {
    const at = f => (l, r, ...a) => f(l0 + l, l0 + r, ...a), B = at(box), P = at(panel), S = at(shut), W = at(put), D = at(body);
    // Vũng Tàu Coffee & Tea: dark stone walls, black gate, name over the opening, two old banners
    const rock = kit.paint(128, 96, g => { g.fillStyle = '#17181a'; g.fillRect(-4, -4, 136, 104); for (let i = 0; i < 60; i++) { g.fillStyle = ['#3c3f42', '#2b2d30', '#4d5053'][i % 3]; g.fillRect(i * 37 % 124, i * 53 % 94, 9 + i % 5, 3 + i % 4); } });
    for (const [l, r] of [[-7.4, .5], [6.2, 10.8]]) { B(l, r, -.6, .9, -.35, 0, brick); B(l, r, .9, 2.8, -.35, -.05, '#1c1d1f'); P(l, r, .9, 2.8, -.04, white, { cell: rock, su: 2.6, sv: 1.9 }); stop(l0 + l, -.35, l0 + r, -.35, l0 + r, 0, l0 + l, 0); }
    P(.5, 6.2, 0, 3.5, -3, dark); B(.3, .7, -.6, 3.7, -.4, .05, '#1c1d1f'); B(6, 6.4, -.6, 3.7, -.4, .05, '#1c1d1f'); B(-.2, 6.9, 3.5, 4.75, -.25, 0, '#191615');
    W(-.2, 6.9, 3.5, 4.75, .02, board(568, 100, '#191615', t => { t('Vũng Tàu', 10, 48, 78, '#d8587c', 'italic bold', script, 292); t('Coffee & Tea', 312, 50, 48, '#e2a63c', 'italic bold', script, 246); }), .9);
    W(-4.4, -.4, 2.95, 4.2, .02, board(200, 62, '#3b86a8', (t, g) => { g.fillStyle = '#7fb6c6'; g.fillRect(0, 34, 200, 12); g.fillStyle = '#2c5b52'; g.fillRect(0, 46, 200, 20); }), .3); P(-7.4, -4.5, 2.95, 4, .02, '#a2434a');
    quad([l0 + 2.2, 2.2, -1.2], [l0 + 4.4, 2.2, -1.2], [l0 + 3.3, 2.8, -2], [l0 + 3.3, 2.8, -2], '#d9cfae');
    // garden of Trà Cung Đình: brick footing, white balusters, bamboo poles, bunting
    B(10.8, 20.7, -.6, .75, -.3, 0, '#6b3b30'); B(10.8, 20.7, 1.45, 1.6, -.28, -.02, white); for (let x = 11; x < 20.6; x += kit.small ? .7 : .36) B(x, x + .15, .75, 1.45, -.22, -.08, white); P(10.8, 20.7, 1.6, 3, -2.6, '#1f1813'); stop(l0 + 10.8, -.3, l0 + 20.7, -.3, l0 + 20.7, 0, l0 + 10.8, 0);
    for (let x = 11.4; x < 20.6; x += 1.25) B(x, x + .09, 1.6, 3, -.2, -.11, '#c39a4c'); P(12, 20, 2.45, 2.5, -.08, '#dfe8ea'); for (let x = 12.2, i = 0; x < 19.6; x += .8, i++) quad([l0 + x, 2.46, -.07], [l0 + x + .25, 2.05, -.07], [l0 + x + .25, 2.05, -.07], [l0 + x + .5, 2.46, -.07], i & 1 ? '#8fd0e4' : '#3f9fc4');
    B(10.6, 21, 3, 3.25, -5, .3, '#4a2f25');
    // Trà Cung Đình
    const l = 20.7, r = 29.1; P(l, r, 0, 6.6, -4.5, dark, { glow: .1 }); B(l, r, -.6, 6.6, -9, -4.6, wood);
    for (const x of [l, 23.4, 26.3, r - .3]) B(x, x + .3, -.6, 6.8, -.35, -.05, wood); B(l, r, 3, 3.3, -4.6, 0, '#4b3226'); B(l, r, 4, 4.12, -.2, -.06, '#5a3b2c'); P(l, r, 3.3, 4, -.1, white, { cell: bars('#5a3b2c', 14), kind: 'cut', su: 2.8, sv: .7 });
    B(l - .1, r + .1, 4.2, 5.65, -.2, .05, '#15100e');
    W(l - .1, r + .1, 4.2, 5.65, .07, board(816, 138, '#15100e', (t, g) => { t('Coffee', 24, 78, 60, '#c9b8a8', 'bold', script, 160); t('Trà Cung Đình', 206, 72, 94, '#eda5a0', 'italic bold', script, 430); g.fillStyle = '#6fa79a'; g.fillRect(660, 12, 140, 114); g.fillStyle = '#d9e4dc'; g.beginPath(); g.ellipse(738, 72, 36, 26, 0, 0, 7); g.fill(); g.fillStyle = '#35594f'; g.beginPath(); g.ellipse(738, 60, 24, 8, 0, 0, 7); g.fill(); }), .9);
    at(roof)(l - 1, r + 1, -9.6, 1, 5.75, 1.9, tile, { under: wood }); B(l + .8, r - .8, 6.1, 7.05, -7.8, -.8, '#2a1c16'); at(roof)(l + .1, r - .1, -8.5, .1, 7, 1.75, tile, { under: wood });
    for (let i = 0; i < 6; i++) ball(l0 + l + 1.1 + i * 1.24, 6.72, -.15, .2, .22, .2, '#b8503e', { n: 7, m: 5, glow: .7 }); for (const x of [26.9, 28.3]) ball(l0 + x, 2.6, .1, .24, .26, .24, '#d0463c', { n: 7, m: 5, glow: .7 });
    B(r - .7, r, -.6, 2.7, -.3, .15, brick); B(25, 25.9, 0, .55, .3, 1.1, '#9a3f2e'); ball(l0 + 25.45, 1.5, .7, .6, .6, .6, '#3f6a34', { n: 6, m: 4 }); B(25.4, 25.5, .5, 1.2, .65, .75, '#6a5a48');
    // tiled garage, 468, Minh & Quân, Quảng Cáo, ochre house, Sơn Hoàng Sinh
    D(29.1, 33.9, 3.2, 8, '#ebe7dd'); S(29.8, 33.4, 2.75, .03, green); at(roof)(28.9, 34.1, -8, .5, 3.2, 1.5, tile);
    D(33.9, 38.7, 4, 8, '#c4705a'); P(33.9, 38.7, 3.35, 4, .02, '#aeaaa2'); P(34.4, 38.5, .05, 2.65, .03, '#767c80'); P(34.4, 38.5, .05, 2.65, .06, white, { cell: folding, kind: 'cut', su: 2, sv: 2.6 });
    D(38.7, 43.1, 4.1, 8, '#b88f3e'); S(39.3, 42.5, 3.3, .03, cream); B(38.7, 43.1, 4.1, 6.05, -.3, .12, '#1f3563'); W(38.7, 43.1, 4.1, 6.05, .14, board(352, 156, '#1f3563', (t, g) => { g.fillStyle = '#dfe5e8'; g.beginPath(); g.moveTo(-4, -4); g.lineTo(96, -4); g.quadraticCurveTo(50, 60, 40, 164); g.lineTo(-4, 164); g.fill(); g.fillStyle = '#b8343c'; g.beginPath(); g.arc(52, 78, 20, 0, 7); g.fill(); t('KHO HÀNG - NHÀ PHÂN PHỐI', 170, 34, 20, white, 'bold', undefined, 172); t('MINH & QUÂN', 160, 84, 42, white, '900', undefined, 182); }));
    D(43.1, 48.1, 5.3, 8, '#22a08a'); W(43.1, 48.1, 3.5, 5.3, .04, board(400, 144, '#22a08a', t => { t('Quảng Cáo', 110, 48, 62, '#e3a07c', 'bold', script, 270); t('BẢNG HIỆU - CHỮ NỔI - MICA', 26, 106, 25, '#dff0e8', 'bold', undefined, 350); })); P(44.4, 46.9, .05, 3.3, .05, '#2cc09f'); P(45.62, 45.68, .05, 3.3, .07, '#156a5a'); for (const [x, e] of [[44.7, 1], [46.6, -1]]) for (const s of [-1, 1]) beam([l0 + x, 1.7 + s * 1, .08], [l0 + x + e * .7, 1.7, .08], .1, .03, '#d8c23e');
    D(48.1, 52.7, 4.6, 8, '#d9a45a'); B(48, 52.8, 3.7, 4, 0, .25, '#c08a48'); P(48.3, 49.4, .05, 3, .03, '#2f2019'); slab([[l0 + 49.9, .05], [l0 + 52.4, .05], ...arch(l0 + 51.15, 2.5, 2.4, .5).reverse()], .01, .05, '#cfe0d2'); P(49.9, 52.4, .05, 2.4, .07, white, { cell: folding, kind: 'cut', su: 1.3, sv: 2.4 });
    D(52.7, 57.4, 3.8, 7, '#b5a894'); P(52.7, 57.4, 0, 3.8, .02, '#8f1f2c'); B(52.7, 57.4, 3.8, 7.25, -.4, .2, '#7d4148'); P(53.9, 56.2, .1, 2.9, .03, '#1b1716'); P(52.9, 53.8, .1, 2.2, .05, '#1f3b46'); P(56.2, 57.3, .1, 2.5, .05, '#d98a2c'); for (let y = .3; y < 2; y += .45) { P(53, 53.7, y, y + .3, .07, '#4fa9b4'); P(56.3, 57.2, y, y + .3, .07, '#e9e2dc'); } B(52.7, 57.4, 0, .22, 0, .6, '#b86a36');
    W(52.7, 57.4, 5.7, 7.25, .22, board(480, 158, '#b01f34', (t, g) => { g.fillStyle = '#1d5a62'; g.fillRect(84, 30, 246, 50); g.fillStyle = '#dfe8ea'; g.fillRect(22, 28, 52, 54); t('N', 34, 56, 44, '#c02338'); t('NIPPON PAINT', 92, 56, 34, white, 'italic 900', undefined, 228); t('Sơn đâu cũng đẹp', 160, 118, 26, white, 'italic bold', undefined, 170); t('HOÀNG SINH', 348, 82, 26, '#f1d9a6', '900', undefined, 124); }));
    W(52.7, 57.4, 4.55, 5.7, .22, board(480, 118, '#6b1a2c', (t, g) => { g.fillStyle = '#4fb8c4'; g.beginPath(); g.arc(172, 62, 32, 0, 7); g.fill(); g.fillStyle = '#e8c94a'; g.beginPath(); g.arc(140, 74, 12, 0, 7); g.fill(); g.fillStyle = '#86c6cf'; g.fillRect(24, 26, 56, 66); t('SON', 244, 64, 46, white, '300', undefined, 86); t('BOSS', 332, 64, 48, white, '900', undefined, 130); }));
    B(52.6, 57.5, 3.75, 4.5, .1, .34, '#2583c0'); W(52.6, 57.5, 3.75, 4.5, .36, board(490, 76, '#2583c0', t => t('HOÀNG SINH', 100, 40, 54, white, '900', undefined, 290)));
  });
  on(...F.thai, a => {
    box(a, a + 22, -.6, 5.2, -10, 0, '#7cc09c'); for (const [l, r] of [[1.1, 5.6], [8.1, 13.8]]) { panel(a + l, a + r, .05, 3.3, .02, '#17191a', { glow: .25 }); for (const x of [l, r]) box(a + x - .14, a + x + .14, .0, 1.3, 0, .12, '#d6a92e'), box(a + x - .15, a + x + .15, .0, .5, 0, .13, '#b8262c'); }
    shut(a + 14.4, a + 20, 3.4, .03, mint); box(a, a + 6.2, 3.65, 5.8, -.3, .2, '#1fa64a'); box(a + 6.2, a + 16.6, 3.6, 5.95, -.3, .2, '#2a3f7c'); box(a + 16.6, a + 22, 3.7, 5.9, -.3, .2, '#e4e6e2');
    put(a, a + 6.2, 3.65, 5.8, .22, board(420, 146, '#1fa64a', t => { t('ĐỒ CHƠI XE HƠI', 18, 78, 54, '#153a26', '900', undefined, 384); }));
    put(a + 6.2, a + 16.6, 3.6, 5.95, .22, board(700, 158, '#2a3f7c', t => { t('GARAGE', 54, 38, 46, white, 'italic 900', undefined, 180); t('MÁY - ĐIỆN LẠNH', 34, 86, 26, '#e9b93a', '900', undefined, 200); t('Thái', 262, 60, 128, white, '900', undefined, 260); t('SỬA CHỮA - BẢO DƯỠNG - PHỤ TÙNG Ô TÔ', 90, 136, 28, white, 'bold', undefined, 540); }));
    put(a + 16.6, a + 22, 3.7, 5.9, .22, board(360, 146, '#e4e6e2', (t, g) => { g.fillStyle = '#17803f'; g.fillRect(50, -4, 320, 92); g.fillStyle = '#c0262e'; g.beginPath(); g.moveTo(-4, -4); g.lineTo(58, -4); g.lineTo(26, 88); g.lineTo(-4, 88); g.fill(); t('GARAGE THÁI', 24, 120, 34, '#7c2024', '900', undefined, 220); }));
  });
  return root;
};
