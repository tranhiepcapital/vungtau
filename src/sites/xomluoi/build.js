// Mouth of the Xóm Lưới seafood market: alley Nguyễn Công Trứ at Hoàng Hoa Thám / Trương Công Định.
// 921432499427473, 1966583857149607, 1103124164944058: banner over the alley,
// hall with fins and ochre pillars (its name is not legible), long yard wall, bar
// fence, "Cấm" sign, Vựa hải sản Cô Đào 2, stacked crab cages.
// Plan and heights triangulated (about 0.5 m). Guessed: stalls inside the alley
// (press texts tell of blue awnings, basins with air hoses, scales), rear of the
// hall. The shops after Cô Đào 2 are in src/sites/hh2oc. Phone numbers left out.
import { tools } from '../nhathovungtau/build.js';

export default kit => {
  const T = tools(kit, kit.site.turn), { at, box, panel, beam, plan, quad, slab } = T, fine = { fine: true }, S = Math.PI / 2;
  const CREAM = '#ece3d2', PINK = '#e6d9cb', OCHRE = '#c29f68', FIN = '#c3ccd2', BLUE = '#2f7fb6', TEAL = '#1f6f8f';
  const mid = g => { g.textAlign = 'center'; g.textBaseline = 'middle'; };
  const fit = (g, t, x, y, w, s, f = 'bold', face = '"Helvetica Neue", Arial, sans-serif') => { g.font = `${f} ${s}px ${face}`; g.save(); g.translate(x, y); g.scale(Math.min(1, w / g.measureText(t).width), 1); g.fillText(t, 0, 0); g.restore(); };
  const star = (g, x, y, r) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, q = i % 2 ? r * .4 : r; g.lineTo(x + Math.sin(a) * q, y - Math.cos(a) * q); } g.fill(); };
  const net = kit.paint(128, 32, g => { g.clearRect(-4, -4, 136, 40); g.strokeStyle = '#4f9a86'; g.lineWidth = 2; for (let i = -3; i < 17; i++) { g.beginPath(); g.moveTo(i * 8, 0); g.lineTo(i * 8 + 24, 32); g.moveTo(i * 8 + 24, 0); g.lineTo(i * 8, 32); g.stroke(); } });
  const banner = kit.paint(640, 90, g => { g.fillStyle = '#c4232f'; g.fillRect(-3, -3, 646, 96); g.fillStyle = '#28469c'; g.fillRect(150, -3, 340, 96); g.fillStyle = '#f7d436'; star(g, 565, 46, 32); g.strokeStyle = '#f7d436'; g.lineWidth = 7; g.beginPath(); g.arc(74, 42, 23, -1.2, 2.3); g.stroke(); g.beginPath(); g.moveTo(56, 26); g.lineTo(92, 68); g.stroke(); g.lineWidth = 11; g.beginPath(); g.moveTo(48, 34); g.lineTo(66, 18); g.stroke(); mid(g); g.fillStyle = '#fff'; fit(g, 'KHU PHỐ VĂN HÓA', 320, 54, 310, 44, 'bold', 'Georgia, "Times New Roman", serif'); });
  const cam = kit.paint(150, 150, g => { g.fillStyle = '#b3202b'; g.fillRect(-3, -3, 156, 156); g.strokeStyle = '#fff'; g.lineWidth = 3; g.strokeRect(6, 6, 138, 138); g.fillStyle = '#fff'; mid(g); fit(g, 'CẤM', 75, 40, 110, 46); fit(g, 'KINH DOANH, BUÔN BÁN', 75, 84, 128, 19); fit(g, 'TRÊN LÒNG ĐƯỜNG, VỈA HÈ', 75, 114, 128, 19); });
  const board = kit.paint(520, 130, g => { g.fillStyle = '#c2cad0'; g.fillRect(-3, -3, 526, 136); for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${i % 2 ? '255,255,255' : '120,135,148'},.16)`; g.fillRect(T.r(0, 500), T.r(0, 120), T.r(20, 70), T.r(6, 20)); } g.fillStyle = '#3d5f93'; g.fillRect(-3, 116, 526, 17); mid(g); g.fillStyle = '#d9c23e'; fit(g, 'VỰA HẢI SẢN', 112, 32, 196, 42); g.fillStyle = '#39424c'; fit(g, 'Cung Cấp Sỉ & Lẻ', 104, 70, 160, 25, 'italic', 'Georgia, serif'); g.fillStyle = '#8d99a6'; fit(g, 'CÔ ĐÀO 2', 372, 40, 262, 62); g.fillStyle = '#5d6b7a'; fit(g, 'GHẸ - ỐC - TÔM - MỰC - CÁ', 372, 92, 260, 20); });
  const valance = kit.paint(520, 44, g => { g.fillStyle = '#2c7f8f'; g.fillRect(-3, -3, 526, 50); mid(g); g.fillStyle = '#e8df9a'; fit(g, 'VỰA HẢI SẢN', 150, 22, 230, 32); g.fillStyle = '#e27a5c'; fit(g, 'CÔ ĐÀO 2', 375, 22, 190, 36); });
  const win = kit.paint(70, 110, g => { g.fillStyle = '#f3f3ee'; g.fillRect(-3, -3, 76, 116); g.fillStyle = '#4b86b4'; g.fillRect(6, 6, 58, 98); g.fillStyle = '#a9c3cf'; g.fillRect(11, 11, 48, 22); g.fillStyle = '#7f9dac'; g.fillRect(11, 38, 22, 61); g.fillRect(37, 38, 22, 61); });
  const bars = kit.paint(64, 64, g => { g.clearRect(-4, -4, 72, 72); g.fillStyle = '#8b9296'; for (const x of [3, 19, 35, 51]) g.fillRect(x, 0, 7, 64); g.fillRect(-2, 4, 68, 4); g.fillRect(-2, 56, 68, 4); });
  const tiles = kit.paint(128, 128, g => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const d = (i * 3 + j * 5 + (i * j) % 3) % 5 === 0, v = T.r(-8, 8); g.fillStyle = d ? `rgb(${84 + v},${80 + v},${76 + v})` : `rgb(${182 + v},${160 + v},${132 + v})`; g.fillRect(i * 32, j * 32, 31, 31); } });
  // dim shop: shelves, tanks with a pale shine, a doorway, lamps
  const goods = kit.paint(200, 124, g => { g.fillStyle = '#20262a'; g.fillRect(-3, -3, 206, 130); g.fillStyle = '#4c5253'; g.fillRect(-3, 40, 206, 90); g.fillStyle = '#2a3033'; g.fillRect(84, 30, 34, 97); for (const y of [36, 56, 76]) { g.fillStyle = '#6d6a62'; g.fillRect(4, y + 11, 74, 2.5); for (let i = 0; i < 7; i++) { g.fillStyle = ['#6d7678', '#77736a', '#5f6b70', '#84827b', '#666461'][(i * 3 + y) % 5]; g.fillRect(6 + i * 10, y + T.r(0, 4), 8, 11); } } for (const y of [52, 84]) { g.fillStyle = '#51747f'; g.fillRect(126, y, 68, 22); g.fillStyle = '#7fa0a6'; g.fillRect(126, y, 68, 3); g.fillStyle = '#8c8f8c'; g.fillRect(124, y + 22, 72, 4); } g.fillStyle = '#e9e3c8'; for (const x of [34, 98, 158]) g.fillRect(x - 9, 14, 18, 3); });
  const tin = kit.paint(64, 64, g => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#b6bcbd' : '#8f9899'; g.fillRect(i * 8, -2, 8, 68); } });
  const cloth = (a, b) => kit.paint(64, 64, g => { g.fillStyle = a; g.fillRect(-2, -2, 68, 68); g.fillStyle = b; for (let i = 0; i < 4; i++) g.fillRect(i * 16, -2, 5, 68); }), blue = cloth('#376b86', '#2f5d78'), dark = cloth('#2d5563', '#274b58');
  const awn = (x0, x1, y1, z0, y0, z1, cell) => quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z0], [x0, y1, z0], '#ffffff', { cell, su: 2, sv: 4 });

  T.drape([[2.35, -1.5], [28, -1.5], [28, 0], [2.35, 11.8]], .06, '#e4e0da', { cell: tiles, su: 1.6 });
  T.drape([[-4.8, 8], [-4.8, 14.6], [-32, 27], [-32, 18.6], [-9.4, 8.2]], .06, '#e4e0da', { cell: tiles, su: 1.6 });

  // hall: overhanging upper floor, wide flat eaves, set-back clerestory under a low vault
  const X = -6.9, X0 = -25.3, Z = 1.2, Z0 = -42;
  box(X0, X - .9, 0, 3.7, Z0, Z - 2.4, '#8f8a82'); box(X0, X, 3.7, 8.2, Z0, Z - 1.4, PINK);
  box(X0 - 1.2, X + 1.5, 8.2, 8.75, Z0 - 1, Z + 2, CREAM); box(X0 - 1.25, X + 1.55, 8.75, 8.9, Z0 - 1.05, Z + 2.05, '#d8b87c');
  box(X0 + 1, X - .9, 8.9, 10, Z0 + 1, Z - 5, PINK); box(X0 + .2, X + .5, 10, 10.4, Z0 + .2, Z - 3.6, CREAM); box(X0 + .15, X + .55, 10.4, 10.5, Z0 + .15, Z - 3.55, '#d8b87c');
  at(X - .9, 0, Z - 5, S, () => { for (let i = 0; i < 22; i++) panel(.8 + i * 1.65, 1.7 + i * 1.65, 9.15, 9.75, .03, '#4b5457', fine); });
  { const c = [], w = X - X0 - 1, m = (X + X0) / 2 - .1; for (let i = 0; i <= 10; i++) c.push([m - w / 2 + w * i / 10, 10.5 + 1 * Math.sin(i / 10 * Math.PI) ** .8]); slab([[m - w / 2, 10.4], [m + w / 2, 10.4], ...c.reverse()], Z0 + 1, Z - 4.6, '#e9e4d8'); }
  for (const x of [X - .55, -12.4, -18.2, X0 + .55]) { box(x - .55, x + .55, 0, 8.2, Z - .9, Z + .2, OCHRE); box(x - .12, x + .12, 3.9, 7.9, Z + .2, Z + .24, '#f3efe4'); }
  panel(X0 + 1, X - 1, 4, 8.1, Z - 1.3, '#9db3b8', { kind: 'gloss', glow: .25 }); panel(X0 + 1, X - 1, .2, 3.6, Z - 2.3, '#3d4645', { glow: .1 }); box(X0, X, 3.7, 4, Z - 1.5, Z + .1, CREAM);
  for (let i = 0; i < 26; i++) { const x = X - 1.3 - i * .68; if (i < 25) box(x - .09, x + .09, 6.3 + .9 * Math.sin(i * .5), 8.2, Z - .1, Z + .1, '#eef0ee', fine); const y = 6.3 + .55 * Math.sin(i * .42 + 1), z = Z + 1.7 + .5 * Math.sin(i * .3); box(x - .14, x + .14, 2.6 + .3 * Math.sin(i * .6), y, z - .1, z + .1, FIN); }
  box(X0, X - 1, 2.9, 3.1, Z + 1.3, Z + 2, '#aeb6ba');
  at(X, 0, Z - 1.4, S, () => { panel(1.4, 2.7, 4.8, 7.5, .04, '#ffffff', { cell: win, glow: .3 }); panel(4.8, 5.4, 6.2, 6.9, .04, '#4a5558'); for (let i = 0; i < 8; i++) { const x = 9 + i * 4; box(x - .2, x + 1.8, 4.4, 7.1, 0, .16, '#f2efe6'); panel(x + .1, x + 1.5, 4.7, 6.8, .18, '#ffffff', { cell: win, glow: .3 }); } for (let i = 0; i < 8; i++) box(5 + i * 4.8, 5.5 + i * 4.8, 0, 3.7, -.8, -.1, CREAM); });

  // yard wall along the alley, metal sheets, bar fence along the street
  at(-4.9, 0, 7.9, S, () => { box(0, 50, -.4, 2.15, -.12, 0, PINK); box(0, 50, 2.1, 2.24, -.2, .08, '#e8dcc4'); box(0, 50, -.4, .3, -.14, .04, '#b8ad9c'); for (let i = 0; i <= 17; i++) { const x = .2 + i * 2.9; box(x - .2, x + .2, -.4, 2.5, -.28, .14, OCHRE); box(x - .27, x + .27, 2.5, 2.62, -.34, .2, '#cdab76', fine); } });
  T.stop(-5.2, 8, -5.2, -42, -4.7, -42, -4.7, 8); T.stop(-9.4, 8, -4.7, 7.7, -4.7, 8.1, -9.4, 8.4);
  box(-9.2, -5, -.3, 2.3, 7.92, 8, '#a8adae'); for (const x of [-9.2, -7.1]) box(x, x + .1, 0, 2.35, 8, 8.06, '#878d8f'); for (const x of [-9.55, -9.95]) box(x - .13, x + .13, -.3, 2.9, 8, 8.4, x < -9.6 ? OCHRE : '#f1efe8');
  at(-10.2, 0, 8.55, Math.PI + .43, () => { for (let i = 0; i < 8; i++) { const x = i * 3; box(x - .2, x + .2, -.6, 2.35, -.2, .2, '#e5e4df'); box(x, x + 3, -.6, .4, -.1, .1, '#d6d3cc'); quad([x + .2, .4, 0], [x + 2.8, .4, 0], [x + 2.8, 2.2, 0], [x + .2, 2.2, 0], '#ffffff', { kind: 'cut', cell: bars, su: .66, sv: 1.8 }); } T.stop(0, -.2, 24, -.2, 24, .2, 0, .2); });
  T.hedge([[-12, 6.5], [-30, 14.8]], .9, 1, T.pic.hedge());

  // banner across the alley with flags, "Cấm" sign
  for (const x of [-4.5, 2.75]) { T.cyl(x, 0, 6.2, -3.7, .06, .06, 7, BLUE); T.post(x, -3.7, .12); }
  box(-4.5, 2.75, 5, 6, -3.76, -3.7, '#28469c'); panel(-4.5, 2.75, 5, 6, -3.67, '#ffffff', { cell: banner, glow: .12 }); quad([2.75, 5, -3.79], [-4.5, 5, -3.79], [-4.5, 6, -3.79], [2.75, 6, -3.79], '#ffffff', { cell: banner });
  [['#d6493e', -4], ['#c8232c', -2.2], ['#3fa58c', -.6], ['#d6493e', 1], ['#3f8fb0', 2.4]].forEach(([c, x], i) => { beam([x, 6, -3.73], [x + .12, 7, -3.73], .025, .025, '#d8d8d2', fine); T.tris([T.V(x + .1, 6.95, -3.7), T.V(x + .06, 6.35, -3.7), T.V(x + .75, 6.5 - i % 2 * .1, -3.62), T.V(x + .06, 6.35, -3.71), T.V(x + .1, 6.95, -3.71), T.V(x + .75, 6.5 - i % 2 * .1, -3.63)], c); });
  for (let i = 0; i < 8; i++) T.cyl(3.1, i * .3, i * .3 + .3, 6.4, .04, .04, 7, i % 2 ? '#c5282c' : '#f0efea'); box(2.5, 3.7, 2.4, 3.6, 6.36, 6.42, '#b3202b'); panel(2.5, 3.7, 2.4, 3.6, 6.45, '#ffffff', { cell: cam }); T.post(3.1, 6.4, .12);

  // Cô Đào 2 on the corner, in line with the row of hh2oc along Hoàng Hoa Thám (899391471901425, 1966583857149607)
  const basin = (x, z, r, c, y = 0) => { T.cyl(x, y, y + .34, z, r * .78, r, 9, c, { open: true }); T.cyl(x, y + .02, y + .24, z, r * .8, r * .92, 9, '#5f8f9d', { kind: 'gloss' }); };
  at(3.4, 0, 4.03, .382, () => {
    const F = -1.5, R = 10.3; T.plan([[2.9, F - 3], [R, F - 3], [R, F - 14.7], [8.7, F - 14.7]], 0, 4.5, '#d9d5c8'); T.plan([[2.9, F], [R, F], [R, F - 3], [4.1, F - 3]], 3.1, 4.7, '#cfcabb'); T.plan([[2.7, F + .1], [R, F + .1], [R, F - 14.9], [8.7, F - 14.9]], 4.7, 4.85, '#a3abac');
    for (const x of [3.05, 6.7, 10.1]) box(x - .18, x + .18, 0, 4.6, F - .4, F, '#dedbd0'); panel(3, R, 0, 3.1, F - 2.9, '#ffffff', { cell: goods, su: 5.1, sv: 3.1, glow: .5 }); box(2.9, R, -.3, .12, F - 3, F + .1, '#a9a294');
    box(2.6, 10.2, 4.7, 6.65, F + .05, F + .2, '#98a1a8'); panel(2.6, 10.2, 4.7, 6.65, F + .22, '#ffffff', { cell: board, glow: .3 }); for (const x of [3.6, 6.3, 9]) { beam([x, 6.6, F + .1], [x + .1, 6.95, F + .9], .03, .03, '#333', fine); box(x - .1, x + .3, 6.85, 7, F + .8, F + 1, '#24282a', fine); }
    awn(2.2, 10.3, 4.6, F + .1, 3.4, F + 2, blue); quad([2.2, 2.95, F + 2], [10.3, 2.95, F + 2], [10.3, 3.4, F + 2], [2.2, 3.4, F + 2], '#ffffff', { cell: valance, glow: .15 }); quad([10.3, 3.4, F + 1.98], [2.2, 3.4, F + 1.98], [2.2, 4.55, F + .08], [10.3, 4.55, F + .08], '#27607f'); T.stop(2.9, F - .5, R, F - .5, R, F, 2.9, F);
    // stall front "Cô Đào", crab cages, basins, stools
    box(3, 5.6, .5, .9, F + .5, F + 1.4, '#c6cbcc'); panel(3, 5.6, .35, 1, F + 1.43, '#ffffff', { cell: kit.sign('CÔ ĐÀO', { w: 4, h: 1, bg: '#24439a', fg: '#f3d34a' }), glow: .3 }); for (const x of [3.1, 5.5]) box(x - .04, x + .04, 0, 2.4, F + .55, F + .63, '#9aa2a5', fine); for (let i = 0; i < 5; i++) box(3.15 + i * .5, 3.55 + i * .5, .9, 1.02, F + .6, F + 1.25, ['#c8553c', '#d8c6a6', '#8f9ea6', '#b9503a', '#d3b98a'][i], fine);
    for (let k = 0; k < 2; k++) for (let i = 0; i < 6 - k * 2; i++) { T.cyl(5.2 + k * .8, i * .3, i * .3 + .27, 1.6, .34, .32, 9, '#ffffff', { cell: net, kind: 'cut' }); T.cyl(5.2 + k * .8, i * .3 + .26, i * .3 + .3, 1.6, .36, .36, 9, '#2f6f60'); }
    [[7.1, .3, '#2d78b8'], [8, .5, '#2b9fae'], [8.9, .2, '#bf352e']].forEach(([x, z, c]) => basin(x, z, .42, c)); for (const [x, z, c] of [[6.4, 1, '#4aa53c'], [7.4, 1.3, '#4aa53c'], [9.6, 1.2, '#c03a30']]) box(x - .16, x + .16, .06, .42, z - .16, z + .16, c, fine); kit.lamp(5, 3, .2, 6); kit.lamp(9, 3, .2, 6);
  });
  // guessed market stalls on the right-hand side of the alley
  at(5.45, 0, -.9, -S, () => { for (let i = 0; i < 4; i++) { const x = -(i + 1) * 3.4; quad([x + .1, 2.35, 1], [x + 3.2, 2.35, 1], [x + 3.2, 3.2, .05], [x + .1, 3.2, .05], '#ffffff', { cell: i % 3 === 2 ? dark : blue, su: 1.6, sv: 3 }); quad([x + 3.2, 2.34, .99], [x + .1, 2.34, .99], [x + .1, 3.19, .04], [x + 3.2, 3.19, .04], '#285e7c'); panel(x + .1, x + 3.2, .2, 2.4, .03, '#ffffff', { cell: goods, glow: .5 }); box(x + .3, x + 3, .38, .45, .1, .75, '#b9c1c4'); for (let j = 0; j < 3; j++) basin(x + .75 + j * .9, .42, .32, ['#2d78b8', '#2b9fae', '#bf352e'][(i + j) % 3], .45); } });
  T.stop(4.5, -14.5, 4.5, -1, 5.45, -1, 5.45, -14.5); for (const z of [-3, -8, -13]) kit.lamp(4.7, 2.3, z, 5);
  [[-3.9, 3.8, '#26282b'], [-3.9, 1.9, '#a02a2a'], [-3.9, .2, '#33485f'], [-3.9, -9, '#d9dad8']].forEach(([x, z, c]) => T.scooter(x, z, -S, c)); [[6.6, 5.4, '#e7e7e2'], [7.6, 5.2, '#8fb0c4'], [8.6, 4.9, '#b8c1c2'], [9.7, 4.6, '#2b3f6b'], [12.4, 3.6, '#a5262b']].forEach(([x, z, c]) => T.scooter(x, z, Math.PI, c));
  T.giant(4.2, 4.7, 9, T.pic.leaves([78, 116, 46]), { bark: '#8b7f70', col: '#a9c07e', wide: 3.4, clumps: 6 });
  return T.root;
};
