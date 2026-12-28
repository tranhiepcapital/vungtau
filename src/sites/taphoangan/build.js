// Seen: boards, awnings, balconies, colours. Guessed: heights, depths, the goods one by one. The small print of the boards and telephone numbers are left out.
import { tools } from '../nhathovungtau/build.js';
import plan from './plan.js';

export default kit => {
  const T = tools(kit, plan.turn), { box, panel, quad, cyl, beam } = T, small = kit.small, white = '#f4f3ee', fine = { fine: true }, F = '"Helvetica Neue", Arial, sans-serif';
  const board = (w, h, bg, rows, more) => kit.paint(w, h, g => { g.fillStyle = bg; g.fillRect(-4, -4, w + 8, h + 8); more?.(g); g.textBaseline = 'middle'; g.textAlign = 'center'; for (const [t, x, y, s, c = white, m = w, f = 'bold'] of rows) { g.fillStyle = c; g.font = `${f} ${s}px ${F}`; g.fillText(t, x, y, m); } });
  const put = (l, r, b, t, z, cell, glow = .8) => panel(l, r, b, t, z, '#ffffff', { cell, glow });
  const rail = (l, r, y, z, col, cap = col) => { box(l, r, y - .28, y, z - 1.1, z + .06, cap); box(l, r, y + .85, y + 1, z - .1, z + .08, cap); for (let x = l + .18; x < r; x += small ? .6 : .3) box(x - .07, x + .07, y, y + .85, z - .06, z + .04, col, fine); };
  const awning = (l, r, y, z0, z1, drop, col, o) => { quad([l, y, z1], [r, y, z1], [r, y + drop, z0], [l, y + drop, z0], o ? '#ffffff' : col, o); quad([r, y - .02, z1], [l, y - .02, z1], [l, y + drop - .02, z0], [r, y + drop - .02, z0], '#55514c'); };

  { // Karaoke Chiến
    const l = 5.2, r = 9.9, g1 = '#2f9a72', g2 = '#5cc39a'; box(l, r, -.5, 12, -12, -1.1, g1); box(l, r, -.5, 3.4, -1.1, 0, '#17151c');
    panel(l + 1, r - 1, .1, 2.8, .02, '#0d0b12', { glow: .4 }); for (const x of [l + .25, r - .8]) panel(x, x + .55, .1, 2.8, .03, '#3b2f8f', { glow: 1 }); put(l + .5, r - .5, 2.85, 3.35, .04, board(360, 46, '#120c22', [['KARAOKE CHIẾN', 180, 24, 32, '#c24fd0']]), 1);
    box(l, r, 3.4, 6.3, -.9, .3, '#17151c');
    put(l + .05, r - .05, 3.45, 6.25, .32, kit.paint(420, 250, g => { g.fillStyle = '#17171a'; g.fillRect(-4, -4, 428, 258); g.strokeStyle = '#d9d9d4'; g.lineWidth = 9; g.setLineDash([12, 5]); g.strokeRect(13, 13, 394, 224); g.setLineDash([]); g.textBaseline = 'middle'; g.textAlign = 'center'; g.font = '900 68px Georgia, serif';
      [...'KARAOKE'].forEach((c, i) => { g.fillStyle = ['#e14a3e', '#f0ead8', '#4aa3d8', '#7fbf4d', '#f0ead8', '#e58a2e', '#f0ead8'][i]; g.fillText(c, 60 + i * 50, 92, 50); }); g.fillStyle = '#ef7a2a'; g.font = '900 72px "Arial Black", Arial, sans-serif'; g.fillText('CHIẾN', 210, 178, 210); }), 1);
    cyl((l + r) / 2, 6.35, 7.35, .1, .5, .5, 12, '#a98a3c', fine); for (const y of [6.9, 9.8]) { rail(l, r, y, .1, g2, g1); panel(l + .8, r - .8, y + .1, y + 2.2, -1.08, '#26382f', { glow: .4 }); for (const x of [l + .15, r - .15]) box(x - .13, x + .13, y, y + 2.7, -.25, .05, g2); } box(l, r, 12, 12.3, -2, .2, g2);
  }
  { // Việt Thắng: yellow house, board on the left as seen from the road, balcony on the right
    const l = .1, r = 5.1, yel = '#d8b768', och = '#c98a2e'; box(l, r, -.5, 8.2, -13, -1, yel); box(l, r, 3.4, 3.75, -1, .1, och);
    panel(l + .1, r - .2, .1, 3.2, -.95, '#2a2420', { glow: .5 }); box(l, l + .25, 0, 3.4, -1, 0, yel); box(r - .25, r, 0, 3.4, -1, 0, yel);
    rail(l + 2.3, r, 4.1, .1, '#f0d27a', och); panel(l + 3, r - .5, 4.2, 6.4, -.97, '#33291e', { glow: .3 }); box(r - .3, r, 3.7, 7.2, -1, .05, yel); box(l, r, 6.95, 7.3, -1.1, .15, och); rail(l, r, 7.55, .1, '#f0d27a', och);
    box(l + .02, l + 2.75, 3.6, 7.1, .15, .32, '#d9c04e'); put(l + .05, l + 2.72, 3.65, 7.05, .34, board(300, 380, '#ecd95c', [['VIỆT THẮNG', 112, 40, 40, '#b3325f', 210], ['TRANG TRÍ NỘI THẤT', 156, 92, 46, '#23306e', 276], ['GIẤY DÁN TƯỜNG - TRANH 3D', 150, 148, 28, '#b3325f', 270], ['SÀN GỖ - SÀN NHỰA', 150, 194, 28, '#b3325f', 220], ['TẤM ỐP TƯỜNG - LAM SÓNG', 150, 240, 28, '#b3325f', 276], ['DECAL DÁN TƯỜNG - KÍNH', 150, 286, 28, '#b3325f', 270], ['THẢM CỎ - NHỰA - THẢM TRẢI SÀN', 150, 332, 28, '#b3325f', 282]]), .7);
    const stripe = kit.paint(64, 32, g => { g.fillStyle = '#d9c3a0'; g.fillRect(-2, -2, 68, 36); g.fillStyle = '#86604a'; g.fillRect(0, -2, 20, 36); }); awning(l + 2.1, r, 2.85, 0, 1.9, .65, '', { cell: stripe, su: .6, sv: 3 }); put(l + 2.1, r, 2.45, 2.88, 1.92, board(380, 54, '#2f8fc4', [['COFFEE NGUYÊN CHẤT', 190, 28, 40, '#e2384a', 350]]), .6);
    cyl(l + 3, 0, 2.2, 2.6, .03, .03, 5, '#c9cdd0'); cyl(l + 3, 1.95, 2.45, 2.6, 1.15, .05, 8, '#c9cfe0', { open: true }); cyl(l + 3, 1.88, 1.97, 2.6, 1.17, 1.17, 8, '#8c2030', { open: true });
    put(l + .5, l + 1.3, 1.6, 2.2, .3, board(120, 90, '#e2cf3a', [['SÀN GỖ', 60, 46, 32, '#3a2f1c', 106]]), .4); beam([l + .9, 0, .28], [l + .9, 1.6, .28], .04, .04, '#6d6d68', fine);
  }
  { // Tạp hóa Ngân: dark blue board with a red plate, blue awning low over the pavement, goods to the edge of it
    const l = -4.9, r = -.1; box(l, r, -.5, 7.2, -13, -.6, '#b9d6e4'); box(l, r, 3.3, 3.6, -.6, .15, '#5c6a72'); box(l, r, 6.5, 6.7, -.6, .6, '#8d9aa0'); for (const y of [6.95, 7.2, 7.45]) beam([l, y, .5], [r, y, .5], .05, .05, '#4d5a61', fine);
    const sign = board(560, 210, '#182350', [['TẠP HÓA', 250, 52, 40, white, 200], ['NGÂN', 262, 122, 84, white, 230, '900']], g => { g.fillStyle = '#c4212f'; g.beginPath(); g.moveTo(130, 82); g.lineTo(404, 72); g.lineTo(392, 164); g.lineTo(120, 170); g.fill(); g.fillStyle = '#7ec24a'; g.fillRect(440, 70, 34, 110); g.fillRect(486, 50, 40, 130); g.fillStyle = '#e9f0dc'; g.fillRect(440, 60, 34, 16); g.fillRect(486, 40, 40, 16); g.fillStyle = '#3f61a8'; g.fillRect(20, 40, 84, 150); });
    box(l, r, 3.6, 5.9, -.6, .3, '#182350'); put(l + .02, r - .02, 3.65, 5.85, .32, sign, .9);
    // same plate square to the street
    box(l - .1, l + .1, 3.7, 5.5, .3, 2, '#182350'); const plate = board(170, 180, '#182350', [['NGÂN', 85, 66, 52, white, 130, '900']], g => { g.fillStyle = '#c4212f'; g.fillRect(12, 34, 146, 62); g.fillStyle = '#7ec24a'; g.fillRect(30, 112, 40, 56); g.fillStyle = '#5b86c9'; g.fillRect(90, 112, 50, 56); }); for (const s of [1, -1]) T.at(l + s * .12, 0, 1.15, s * Math.PI / 2, () => put(-.82, .82, 3.75, 5.45, 0, plate, .9));
    awning(l, r, 2.45, .2, 2.7, .95, '#2a6cae'); put(l, r, 2.05, 2.47, 2.72, board(480, 44, '#2f7fc4', [['NGÂN', 240, 23, 34, '#e8384a']], g => { g.fillStyle = '#e9eef2'; g.fillRect(180, 3, 120, 38); }), .5); for (const x of [l + .1, r - .1]) beam([x, 0, 2.6], [x, 2.45, 2.6], .05, .05, '#7d868b');
    panel(l + .1, r - .1, .1, 3.2, -.57, '#2b2723', { glow: .7 });
    const goods = kit.paint(160, 96, g => { const c = ['#c93f3a', '#e8c53b', '#3f7fc0', '#f0efe8', '#4f9a55', '#d9762f', '#8a4f9a', '#e7a9b8']; g.fillStyle = '#3a342e'; g.fillRect(-2, -2, 164, 100); for (let y = 0; y < 6; y++) for (let x = 0; x < 13; x++) { g.fillStyle = c[Math.floor(kit.random() * 8)]; g.fillRect(x * 12.4 + 1, y * 16 + 2, 10, 12); } });
    for (const [a, b, h, z] of [[l + .1, l + 1.5, 1.9, 1.5], [l + 1.6, r - 1.5, 1.2, 2], [r - 1.4, r - .1, 1.9, 1.5]]) { box(a, b, 0, h, z - .8, z, '#4a4038'); put(a, b, .05, h, z + .01, goods, .5); T.at(a - .01, 0, z - .4, -Math.PI / 2, () => put(-.4, .4, .05, h, 0, goods, .4)); T.at(b + .01, 0, z - .4, Math.PI / 2, () => put(-.4, .4, .05, h, 0, goods, .4)); }
    if (!small) for (let i = 0; i < 9; i++) box(l + .3 + i * .5, l + .55 + i * .5, 1.75, 2.3 + .1 * (i % 2), 2.1, 2.2, ['#d9544a', '#f0d060', '#58a0d0', '#eeeeea'][i % 4], fine); box(l - .9, l - .1, 0, 1.5, 1, 1.6, '#2450a8');
    T.stop(l, -.6, r, -.6, r, 2, l, 2);
  }
  { // low white shop with a drink stall under a pale awning
    const l = -9.9, r = -5; box(l, r, -.5, 4, -13, -.4, '#e8e7e2'); quad([l, 3.9, .2], [r, 3.9, .2], [r, 4.7, -7], [l, 4.7, -7], '#a7b0b3'); panel(l + .4, r - .4, .1, 2.8, -.37, '#2f3436', { glow: .4 }); awning(l + .6, r - .2, 2.4, -.3, 2, .6, '#e6e6e0'); box(l + 1, l + 2.6, 0, 1, .9, 1.5, '#7fb8cf');
  }
  T.stop(-9.9, -13, 9.9, -13, 9.9, -.1, -9.9, -.1); for (const [x, y] of [[7.5, 3], [-2.5, 2.4], [3.6, 2.4]]) kit.lamp(x, y, 1.6, 6);
  return T.root;
};
