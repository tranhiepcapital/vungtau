// Places along the street and heights from the lines of sight of these three. Guessed: depths, the inside of the shops, storeys of the brick house below the boards. The wedding tent of that day is left out.
import { tools } from '../nhathovungtau/build.js';
import { drawLogo } from '../logo.js';
import plan from './plan.js';
export const logos = ['vuanem-full-w'];

export default kit => {
  const T = tools(kit, plan.turn), { box, panel, beam, slab, cyl } = T, small = kit.small, white = '#f4f5f4', blue = '#1c3070', F = '"Helvetica Neue", Arial, sans-serif';
  const board = (w, h, bg, rows, more) => kit.paint(w, h, g => { g.fillStyle = bg; g.fillRect(-4, -4, w + 8, h + 8); more?.(g); g.textBaseline = 'middle'; for (const [t, x, y, s, c = white, m = w, al = 'center', f = 'bold'] of rows) { g.fillStyle = c; g.textAlign = al; g.font = `${f} ${s}px ${F}`; g.fillText(t, x, y, m); } });
  const put = (l, r, b, t, z, cell, glow = .8) => panel(l, r, b, t, z, '#ffffff', { cell, glow });
  const star = (g, x, y, r) => { g.fillStyle = '#f39a1f'; g.beginPath(); for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + i * Math.PI / 2, b = a + Math.PI / 4; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.lineTo(x + Math.cos(b) * r * .42, y + Math.sin(b) * r * .42); } g.fill(); };
  const slats = kit.paint(64, 64, g => { g.fillStyle = '#39424c'; g.fillRect(-2, -2, 68, 68); g.fillStyle = '#d3d8dc'; for (let y = 0; y < 64; y += 16) g.fillRect(-2, y, 68, 8); });

  { // Vua Nệm: blue ground floor with three bays, banner, board over the whole width, slats above
    const l = -17.2, r = -5.5, W = r - l, z = 1.2;
    box(l, r, -.5, 8.4, -9, z, blue);
    for (const [a, b, door] of [[l + .7, l + 3.6], [l + 4.4, l + 7.4, 1], [l + 8, r - .5]]) {
      panel(a, b, .1, 3.3, z + .02, '#3a434a', { glow: .75 }); panel(a + .2, b - .2, 2.5, 3.1, z + .03, '#e9dfc4', { glow: 1 });
      if (door) { put(a + .1, b - .1, .5, 1.3, z + .05, board(300, 80, '#c3202b', [['GỐI', 150, 42, 46]])); box((a + b) / 2 - .04, (a + b) / 2 + .04, .1, 3.3, z, z + .06, '#1b222a'); }
      else { for (const s of [0, 1]) { const x = s ? b - .55 : a; panel(x, x + .55, .1, 3.3, z + .04, '#eef0ef', { glow: .5 }); } box(a + .8, b - .8, .3, .75, z + .03, z + .06, '#e8e6e0'); }
    }
    box(l - .05, r + .05, 3.6, 4.3, z, z + .28, '#a3154f'); put(l, r, 3.65, 4.25, z + .3, board(1000, 54, '#a3154f', [['NỆM BÔNG ÉP KHÁNG KHUẨN CAO CẤP HÀN QUỐC', 420, 28, 32, white, 790]], g => { g.fillStyle = '#dfe36a'; g.beginPath(); g.ellipse(920, 27, 74, 25, 0, 0, 7); g.fill(); }));
    box(l - .1, r + .1, 4.35, 8.5, z - .3, z + .5, blue);
    put(l - .05, r + .05, 4.4, 8.45, z + .52, board(1000, 346, blue, [], g => {
      if (!drawLogo(kit, g, 'vuanem-full-w', [40, 34, 690, 226])) { star(g, 806, 78, 62); g.fillStyle = white; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 176px ${F}`; g.fillText('vuanệm', 420, 168, 640); }
      g.fillStyle = '#e39a22'; g.fillRect(-4, 290, 1008, 60); g.fillStyle = white; g.textAlign = 'left'; g.font = `600 32px ${F}`; g.textBaseline = 'middle'; g.fillText('HỆ THỐNG BÁN LẺ NỆM CHĂN GA GỐI & GIƯỜNG', 40, 320, 760); }), .95);
    panel(l + .4, r - .4, 8.5, 11, z - .6, '#ffffff', { cell: slats, su: 1, sv: 1 }); panel(r - .4, l + .4, 8.5, 11, z - .62, '#59626b'); put(l + 3, r - .8, 9.4, 10.9, z - .55, board(600, 110, '#1b2440', [['THƯƠNG HIỆU HÀNG ĐẦU', 300, 32, 40, '#e8a531'], ['100% CHÍNH HÃNG', 300, 80, 40]]), .6);
    for (const x of [l + .5, (l + r) / 2, r - .5]) beam([x, 8.4, z - 2], [x, 11, z - .65], .07, .07, '#8d959b');
    // blade boards at both ends, read along the street
    for (const [x, y] of [[l + .2, 5.6], [r + .1, 9.6]]) { box(x - .12, x + .12, y, y + 1.35, z + .5, z + 2.9, blue); for (const s of [1, -1]) T.at(x + s * .14, y + .67, z + 1.7, s * Math.PI / 2, () => put(-1.15, 1.15, -.6, .6, 0, board(230, 120, blue, [], g => { if (!drawLogo(kit, g, 'vuanem-full-w', [12, 24, 206, 72])) { star(g, 200, 34, 18); g.fillStyle = white; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `bold 50px ${F}`; g.fillText('vuanệm', 100, 66, 165); } }))); }
    T.stop(l, -9, r, -9, r, z, l, z);
  }

  { // Nhà hàng Của Bé: red tin board with a round badge, grey shutter
    const l = -22.8, r = -17.3, z = .8; box(l, r, -.5, 7.6, -9, z - .1, '#8f1f27'); panel(l + .3, l + 2.6, .1, 2.9, z - .08, '#8d9294'); for (let y = .4; y < 2.9; y += small ? .5 : .25) panel(l + .3, l + 2.6, y, y + .05, z - .07, '#73787a'); panel(l + 2.9, r - .3, .1, 2.9, z - .08, '#7a1219', { glow: .5 });
    box(l, r, 3.2, 7.4, z - .1, z + .35, '#b3262c'); put(l + .03, r - .03, 3.25, 7.35, z + .37, board(400, 300, '#b3262c', [['NHÀ HÀNG CỦA BÉ', 200, 266, 38, '#f2e8d4', 370, 'center', '900']], g => { g.fillStyle = '#9c1d24'; for (let x = 0; x < 400; x += 16) g.fillRect(x, -4, 5, 308); g.fillStyle = '#f2e8d4'; g.beginPath(); g.arc(200, 128, 62, 0, 7); g.fill(); g.fillStyle = '#e08a35'; g.beginPath(); g.arc(200, 128, 50, 0, 7); g.fill(); g.fillStyle = '#2f6f8f'; g.fillRect(158, 128, 84, 24); }), .6);
    T.stop(l, -9, r, -9, r, z, l, z);
  }

  { // Dunlopillo and "Nệm giá kho", one big board bent round the corner of the shop
    const l = -5.3, r = 4.6, z = 1.2;
    box(l, r, -.5, 4.6, -9, z - .1, '#dfe1e0'); panel(l + .3, r - .3, .1, 3.2, z - .08, '#2b3238', { glow: .6 }); box(l + .2, l + 1.2, .1, 2.4, z - .08, z + .3, '#2f6fae'); for (let i = 0; i < 4; i++) box(l + 2.2 + i * 1.6, l + 3.6 + i * 1.6, .1, .9 + .25 * (i % 2), z - .06, z + .25, i % 2 ? '#e9e7e1' : '#c9d3dc');
    box(l, r, 4.6, 8.9, -9, z + .3, white);
    put(l + .05, -.2, 4.65, 8.6, z + .33, board(512, 400, white, [['Dunlopillo', 256, 170, 96, '#2b8a93', 470, 'center', '900'], ['moments', 370, 246, 40, '#8a3b46', 200, 'center', '500'], ['DUNLOPILLO HƯNG PHÁT', 200, 350, 26, '#29436f', 360]]), .6);
    put(-.2, r - .1, 7.7, 8.9, z + .33, board(480, 116, white, [['AROMA MATTRESS', 268, 60, 40, '#2c2f6b', 330]], g => { g.strokeStyle = '#6d7490'; g.lineWidth = 5; g.beginPath(); g.arc(58, 58, 30, 0, 7); g.stroke(); }), .6);
    const kho = board(480, 300, '#1c66ad', [['NỆM GIÁ KHO', 240, 96, 84, '#f3cf2e', 440, 'center', '900'], ['KHÔNG LO VỀ GIÁ', 240, 196, 50, white, 430]], g => { g.fillStyle = '#d8e02f'; g.fillRect(-4, 262, 488, 44); });
    put(-.2, r - .05, 4.65, 7.65, z + .33, kho, .9); T.at(r + .03, 0, -1.2, Math.PI / 2, () => put(-2.6, 2.6, 4.65, 7.65, 0, kho, .9));
    T.stop(l, -9, r, -9, r, z, l, z);
  }

  { // narrow brick house with balconies and a gable, over the boards
    const l = -4.7, r = .4, z = -2, brick = kit.paint(64, 64, g => { g.fillStyle = '#b5683f'; g.fillRect(-2, -2, 68, 68); g.fillStyle = '#a2552f'; for (let y = 0; y < 64; y += 16) for (let x = y % 32 ? 0 : 12; x < 64; x += 24) g.fillRect(x, y, 20, 12); });
    box(l, r, 0, 18, -14, z - 1.2, '#c98a5c'); for (const x of [l, r - .55]) { box(x, x + .55, 6, 17.6, z - 1.2, z, '#b5683f'); panel(x, x + .55, 6, 17.6, z + .02, '#ffffff', { cell: brick, su: .6, sv: .8 }); }
    for (let y = 8.6; y < 17; y += 3) { box(l, r, y - .25, y, z - 1.2, z + .25, '#dcae74'); box(l + .5, r - .5, y + .85, y + 1, z, z + .18, '#dcae74'); for (let x = l + .75; x < r - .5; x += small ? .7 : .36) box(x - .07, x + .07, y, y + .85, z + .02, z + .16, '#cf8f55', { fine: true }); panel(l + .9, r - .9, y + .1, y + 2.3, z - 1.17, '#4a3a32', { glow: .3 }); box(l + .6, r - .6, y + .95, y + 1.2, z, z + .3, '#5c8a45', { fine: true }); }
    box(l - .2, r + .2, 17.5, 17.9, z - 1.4, z + .4, '#dcae74'); slab([[l - .35, 17.9], [r + .35, 17.9], [(l + r) / 2, 19.6]], -14, z + .45, '#b5683f'); slab([[l + .5, 18.05], [r - .5, 18.05], [(l + r) / 2, 19.1]], z + .45, z + .5, '#e5c08a');
  }

  // low shop with a grey tin front and a red and cream awning
  box(4.6, 9.1, -.5, 4.2, -8, .8, '#8a8f92'); for (let y = 2.95; y < 4.1; y += .4) box(4.65, 9.05, y, y + .06, .8, .84, '#6f7579', { fine: true }); panel(5, 8.7, .1, 2.5, .83, '#262b30', { glow: .5 }); T.quad([4.6, 2.4, 2.1], [9.1, 2.4, 2.1], [9.1, 2.9, .8], [4.6, 2.9, .8], '#c98a86'); box(4.6, 9.1, 2.15, 2.4, 2.06, 2.12, '#e6d3cc'); T.stop(4.6, -8, 9.1, -8, 9.1, .8, 4.6, .8);

  // VinHome: blue board on two blue posts, white side wall behind
  { const l = 9.1, r = 14.6, z = 1.2; box(l, r, -.5, 8, -10, z - 1.2, '#eceae4'); box(l, r, -.5, 3.7, z - 1.2, z - .05, '#2a2f34'); panel(l + .3, r - .3, .1, 3.2, z - .04, '#30373d', { glow: .7 }); for (let i = 0; i < 3; i++) box(l + 1.2 + i * 1.3, l + 2.3 + i * 1.3, .1, .9, z - .04, z + .3, '#eef0f1'); for (const x of [l, r - .3]) box(x, x + .3, 0, 3.8, z - .05, z + .3, '#1d5aa6');
    box(l - .05, r + .05, 3.7, 6.7, z - .1, z + .35, '#1d5a9e'); put(l, r, 3.75, 6.65, z + .37, kit.paint(440, 232, g => { g.fillStyle = '#1d5a9e'; g.fillRect(-4, -4, 448, 240); g.fillStyle = white; g.textAlign = 'center'; g.font = '600 48px Georgia, serif'; g.fillText('Nệm', 220, 66); g.font = '600 78px Georgia, serif'; g.fillText('VinHome', 220, 142, 390); g.fillRect(110, 170, 220, 3); }), .8);
    for (const x of [l + 1, l + 2.75, r - 1]) beam([x, 6.7, z], [x + .1, 7.2, z + 1.2], .05, .05, '#4a5258', { fine: true }); T.stop(l, -10, r, -10, r, z, l, z); }
  for (const x of [-15, -8, 0, 11.8]) kit.lamp(x, 4.2, 2.4, 6, x !== -15);
  return T.root;
};
