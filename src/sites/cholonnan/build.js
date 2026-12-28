// The place of the slogan board was worked out from two pictures, then moved 6.7 m east, clear of the lane of the map that runs in on its west side. Seen: yellow and blue panels, pyramid, brand boards, glazed ground floor; white gatehouse, slogan, white fence.
// Guessed: depths, backs. Banners of a passing show and the flags are left out. The pyramid is drawn by hand; the name with its wings is the logo of the company.
import { street } from '../streetfront.js';
import { white } from '../front.js';
import { drawLogo } from '../logo.js';
import { F } from './plan.js';
export const logos = ['cholon-word-c'];

export default kit => {
  const { root, on, box, panel, pane, bars, stop } = street(kit), yel = '#edb52a', blue = '#1f56a4', put = (l, r, b, t, z, cell, glow = .7) => panel(l, r, b, t, z, white, { cell, glow });
  const board = (w, h, bg, f) => kit.paint(w, h, g => { g.fillStyle = bg; g.fillRect(-4, -4, w + 8, h + 8); g.textAlign = 'center'; g.textBaseline = 'middle'; f((t, x, y, size, col, font = '900', max) => { g.fillStyle = col; g.font = `${font} ${size}px Arial, sans-serif`; g.fillText(t, x, y, max); }, g); });
  on(...F.shop, a => {
    box(a, a + 17, -.6, 9.6, -14, 0, '#dfe2e2'); const P = (l, r, b, t, z, c, o) => panel(a + l, a + r, b, t, z, c, o), W = (l, r, ...q) => put(a + l, a + r, ...q);
    box(a + 2.9, a + 14.4, 4.5, 10.3, 0, .5, blue); box(a + 5.7, a + 11.5, 4.5, 11.2, .1, .8, yel); box(a + 4.4, a + 12.8, 9.9, 11.2, .1, .7, yel);
    W(4.4, 12.8, 9.75, 11.18, .82, board(700, 120, yel, (t, g) => { if (drawLogo(kit, g, 'cholon-word-c', [20, 5, 660, 110])) return; t('SIÊU THỊ ĐIỆN MÁY - NỘI THẤT', 350, 32, 40, blue, '900', 640); t('CHỢ LỚN', 350, 86, 58, blue, '900', 300); }), .8);
    W(6.9, 10.3, 6.3, 9.4, .82, board(280, 256, '#eceeec', (t, g) => { g.fillStyle = '#f0a21c'; g.beginPath(); g.moveTo(140, 24); g.lineTo(252, 190); g.lineTo(28, 190); g.fill(); g.strokeStyle = '#c4402a'; g.lineWidth = 7; for (const k of [0, .3, .6]) { g.beginPath(); g.moveTo(140 - 20 * (1 - k), 60 + 100 * k); g.lineTo(140 + 26 + 62 * k, 60 + 100 * k + 34); g.lineTo(140 - 24 - 62 * k, 60 + 100 * k + 34); g.stroke(); } t('CHỢ LỚN', 140, 222, 44, '#c4402a', '900', 220); }), .8);
    for (const [y, e] of [[5.9, 0], [5.45, .15], [5, .3]]) box(a + 6.4 + e, a + 10.8 - e, y, y + .3, .8, .95, blue);
    W(3.3, 5.4, 5.1, 9.3, .53, board(150, 300, '#f2dd2e', (t, g) => { g.strokeStyle = '#c0262e'; g.lineWidth = 5; g.strokeRect(12, 44, 126, 240); if (!drawLogo(kit, g, 'cholon-word-c', [8, 8, 134, 32])) t('CHỢ LỚN', 75, 24, 26, blue, '900', 120); t('TRẢ GÓP', 75, 72, 27, '#c0262e', '900', 110); t('0%', 75, 160, 98, '#c0262e', '900', 116); t('LÃI SUẤT', 75, 252, 27, '#c0262e', '900', 110); }));
    W(11.9, 14.1, 5.1, 9.3, .53, board(150, 290, '#e9efef', (t, g) => { g.fillStyle = '#4a9f96'; for (const [x, y] of [[82, 90], [52, 136], [86, 176]]) g.fillRect(x, y, 40, 32); g.fillStyle = '#9aa6a8'; g.fillRect(30, 40, 60, 8); }), .5);
    W(14.5, 16.9, 4.7, 9.5, .06, board(150, 300, '#cfd9e2', (t, g) => { g.fillStyle = '#16181c'; g.fillRect(24, 16, 102, 30); t('SAMSUNG', 75, 32, 20, white, '900', 92); t('Neo QLED 8K', 75, 78, 20, '#3a4a5c', 'bold', 120); g.fillStyle = '#28407c'; g.fillRect(18, 128, 114, 74); g.fillStyle = '#a8c4ea'; for (let i = 0; i < 9; i++) g.fillRect(24 + i * 12, 164 - i * 7 % 30, 3, 34); g.fillStyle = '#5f6f94'; g.fillRect(18, 206, 114, 60); }), .5);
    W(.4, 2.5, 8.2, 9, .04, board(150, 56, '#26282c', t => t('SONY', 75, 30, 40, white, '900')), .5);
    // ground floor: glass, brand boards, the two navy Samsung banners
    pane(a + .3, a + 16.7, .1, 3.2, .04, .7); box(a, a + 17, 3.2, 4.5, 0, .35, '#5a6470'); W(.2, 2.8, 3.3, 4.4, .37, board(200, 84, '#a9afb2', t => t('AQUA', 100, 44, 52, '#2a2d30', 'bold')), .5); W(2.9, 5.8, 3.3, 4.4, .37, board(230, 84, '#3d4650', (t, g) => { g.fillStyle = '#b3203c'; g.beginPath(); g.arc(70, 42, 24, 0, 7); g.fill(); t('LG', 140, 44, 50, white, 'bold'); }), .5);
    W(6, 12, 3.1, 4.1, .4, board(480, 80, '#b3202c', t => t('ĐIỆN MÁY CHỢ LỚN', 240, 42, 44, '#f6d85a', '900', 420))); W(12.2, 16.8, 3.2, 4.4, .37, board(360, 92, '#2475ac', t => { t('CAM KẾT GIÁ RẺ', 180, 48, 40, white, '900', 320); }), .5);
    const navy = board(56, 230, '#1a2350', (t, g) => { g.translate(28, 115); g.rotate(Math.PI / 2); t('SAMSUNG', 0, 2, 40, white, '900', 210); }); for (const x of [6.1, 11.2]) W(x, x + .85, .15, 3.05, .42, navy, .5);
    box(a - .2, a + 17.2, 9.6, 9.8, -14, .1, '#c3c7c7');
  });
  on(...F.gate, a => {
    box(a, a + 7.5, -.6, 4.4, -4, 0, '#e6e9e7'); panel(a + .8, a + 5, .7, 3.4, .03, '#2a2c26'); panel(a + .8, a + 5, .1, 1.1, .05, white, { cell: bars(white, 12), kind: 'cut', su: 2.1, sv: 1 }); box(a - .2, a + 7.7, 4.2, 4.5, -4.2, .3, white);
    box(a - .1, a + 7.6, 4.6, 7.6, -.15, .1, '#cfd6d3');
    put(a - .1, a + 7.6, 4.6, 7.6, .12, board(660, 256, '#eef2ee', (t, g) => { const s = g.createLinearGradient(0, 0, 0, 200); s.addColorStop(0, '#f2f4f0'); s.addColorStop(1, '#a9dccb'); g.fillStyle = s; g.fillRect(-4, -4, 668, 200); t('TOÀN DÂN RÈN LUYỆN THÂN THỂ', 330, 56, 56, '#c0262e', '900', 630); t('THEO GƯƠNG BÁC HỒ VĨ ĐẠI', 330, 138, 56, '#c0262e', '900', 580);
      ['#a9262c', '#6fbf3c', '#d88a2c', '#2f8f4a', '#3a8fd0', '#7cc043', '#2f8a4c', '#8a2024', '#3f9f50'].forEach((c, i) => { const x = 12 + i * 72; g.fillStyle = c; g.fillRect(x, 194, 60, 52); g.fillStyle = '#f4f4ee'; g.beginPath(); g.arc(x + 32, 206, 6, 0, 7); g.fill(); g.fillRect(x + 26, 213, 11, 15); g.fillRect(x + 18, 226, 9, 13); g.fillRect(x + 36, 226, 9, 13); }); }), .8);
  });
  on(...F.wall, (l, r) => { box(l, r, -.6, .7, -.12, .12, '#dfe3df'); panel(l, r, .7, 2, 0, white, { cell: bars('#e8ebe8', 9), kind: 'cut', su: 3, sv: 1.3 }); for (let x = l; x < r + .1; x += (r - l) / 8) box(x - .14, x + .14, -.6, 2.2, -.14, .14, '#eceeea'); stop(l, -.12, r, -.12, r, .12, l, .12); });
  return root;
};
