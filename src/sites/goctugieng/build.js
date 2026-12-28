// Seen: the big advertising board over the corner, HOA & PHỤ KIỆN HOA in green, SÀN GỖ - GIẤY DÁN TƯỜNG in orange, HOA MAI HÂN,
// the direction board over the median, the round signs at both ends of the median, three boards on the opposite corner.
// Worked out from bearings of three photos: place and size of the big board and of the direction board, good to a metre or two.
// Not seen: the front of the second direction board (left plain blue), back walls.
import { front, white, ink } from '../front.js';

export default kit => {
  const T = front(kit), { root, box, panel, quad, beam, cyl, at, pane, rail, sign } = T, [X, Z] = kit.site.at;
  const put = (x, z, turn, f) => at(x - X, 0, z - Z, turn, f), steel = '#8f9596';
  const stripes = (a, b) => kit.paint(128, 32, g => { g.fillStyle = a; g.fillRect(-2, -2, 132, 36); g.fillStyle = b; for (let i = 0; i < 8; i++) g.fillRect(i * 16, -2, 8, 36); });
  const awning = (l, r, y, out, cell) => { quad([l, y, out], [r, y, out], [r, y + .75, 0], [l, y + .75, 0], white, { cell, kind: 'cut' }); panel(l, r, y - .22, y, out, white, { cell }); };
  const cooler = (x, y) => { box(x, x + .85, y, y + .6, .05, .4, '#d9d9d2', { fine: true }); };

  // flowers and flooring: two narrow shops under the big board
  put(43, -3485.1, 2.774, () => {
    box(0, 9.75, -1, 8, -10.1, -.3, '#a9a49a');
    box(0, 4.3, 2.7, 3.2, -.35, 0, '#c9c4b8'); box(4.2, 4.42, -.2, 5.6, -.3, .12, '#b9b4a8');
    // left: green board, striped awning, glass door
    pane(.35, 4, .1, 2.35, -.24); for (const x of [.3, 1.6, 2.9, 4.05]) box(x - .04, x + .04, 0, 2.5, -.26, -.16, '#dfe2df', { fine: true });
    awning(.1, 4.2, 2.45, 1.5, stripes('#2f7a55', '#cdbb6a'));
    panel(.15, 4.15, 3.35, 5.15, .1, '#ffffff', { cell: kit.paint(480, 216, g => {
      g.fillStyle = '#12795a'; g.fillRect(-4, -4, 488, 224); g.fillStyle = '#1b56a8'; g.fillRect(-4, 176, 488, 48); g.textAlign = 'center';
      g.fillStyle = '#e8f3e6'; g.font = 'bold 52px Georgia, serif'; g.fillText('MINH THANH', 240, 60, 440); g.font = 'italic bold 66px Georgia, serif'; g.fillText('Hoa & Phụ Kiện Hoa', 240, 140, 460);
    }), glow: .8 });
    box(.1, 4.2, 3.3, 5.2, -.3, .07, '#4c5a50');
    pane(.4, 2, 5.7, 1.35, -.26, .25); rail(2.1, 4.2, 5.4, .05, .9, '#4b4f50'); box(2.1, 4.2, 5.4, 7.6, -.29, -.24, '#2f3437');
    // right: the orange board
    box(4.45, 9.7, -.2, 2.7, -.34, -.27, '#4b3c30', { glow: .3 });
    for (let i = 0; i < 9; i++) box(4.7 + i * .5, 4.7 + i * .5 + .4, .05, 1.5 + (i * 7 % 4) * .2, -.25, -.1, ['#a9794c', '#d8d3c6', '#8a5a36', '#c9a877'][i % 4], { fine: true });
    box(4.5, 9.65, 3.25, 5.55, -.3, .12, '#c0651f');
    panel(4.5, 9.65, 3.25, 5.55, .14, '#ffffff', { cell: kit.paint(640, 288, g => {
      const q = g.createLinearGradient(0, 0, 0, 288); q.addColorStop(0, '#e58a1e'); q.addColorStop(1, '#f3b324'); g.fillStyle = q; g.fillRect(-4, -4, 648, 296); g.textAlign = 'center';
      g.fillStyle = '#7a1f12'; g.font = 'bold 40px Arial, sans-serif'; g.fillText('VIỆT THẮNG', 170, 52, 260);
      g.lineWidth = 12; g.lineJoin = 'round'; g.font = 'bold 92px Arial, sans-serif'; g.strokeStyle = '#f7e6a4'; g.strokeText('SÀN GỖ - GIẤY DÁN TƯỜNG', 320, 152, 600); g.fillStyle = '#c42a1c'; g.fillText('SÀN GỖ - GIẤY DÁN TƯỜNG', 320, 152, 600);
      g.fillStyle = '#6a2413'; g.font = 'bold 40px Arial, sans-serif'; g.fillText('TRANH DÁN TƯỜNG - NHỰA ỐP TƯỜNG', 320, 218, 600);
    }), glow: .85 });
    sign('THẢM CỎ - THẢM XỐP - SIMILI TRẢI SÀN', 4.5, 9.65, 2.72, .42, .3, '#f0bb35', '#a3301c');
    box(5.4, 6, 1.75, 2.6, .1, .2, '#16301f'); panel(5.42, 5.98, 1.78, 2.57, .21, '#ffffff', { cell: kit.sign(['NHỰA', 'ỐP', 'TƯỜNG'], { w: 96, h: 128, bg: '#10301c', fg: '#58e07a' }), glow: 1 });
    box(4.5, 9.7, 5.6, 7.6, -.29, -.2, '#77726a'); for (const x of [5, 6.6, 8.2]) pane(x, x + 1.1, 6, 1.2, -.18, .15);

    // the big board: steel frame on both roofs, lamps on arms
    for (const x of [-6, -2, 1.5, 4.5]) { beam([x, 7.6, -.9], [x, 14.6, -.9], .14, .14, steel); beam([x, 8, -3.4], [x, 13.4, -1], .1, .1, steel); }
    box(-7, 5, 8.5, 14.7, -.75, -.55, '#b9bcbc');
    panel(-7, 5, 8.5, 14.7, -.53, '#ffffff', { cell: kit.paint(840, 434, g => {
      const q = g.createLinearGradient(0, 0, 500, 434); q.addColorStop(0, '#6f86d6'); q.addColorStop(.5, '#a9a3dc'); q.addColorStop(1, '#d9a9d6'); g.fillStyle = q; g.fillRect(-4, -4, 848, 442);
      g.fillStyle = '#cf9bd0'; g.beginPath(); g.moveTo(-4, 370); g.quadraticCurveTo(300, 300, 844, 420); g.lineTo(844, 440); g.lineTo(-4, 440); g.fill();
      const bottle = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s);
        g.fillStyle = '#3f7fd2'; g.beginPath(); g.moveTo(-70, -60); g.quadraticCurveTo(-90, 120, -60, 130); g.lineTo(75, 130); g.quadraticCurveTo(120, 40, 88, -40); g.quadraticCurveTo(60, -95, 10, -90); g.lineTo(-40, -90); g.closePath(); g.fill();
        g.fillStyle = '#9ec3ee'; g.beginPath(); g.ellipse(78, 5, 14, 42, .2, 0, 7); g.fill(); g.fillStyle = '#2a5fb4'; g.fillRect(-44, -128, 62, 42);
        g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-4, 40, 62, 50, 0, 0, 7); g.fill(); g.fillStyle = '#1c3f94'; g.textAlign = 'center'; g.font = 'bold 44px Arial, sans-serif'; g.fillText('Max', -4, 38); g.fillText('Kleen', -4, 76, 104); g.restore(); };
      bottle(130, 190, 1.05); bottle(290, 220, 1.2);
      g.textAlign = 'center'; g.fillStyle = '#f7f4ff'; g.font = 'bold 58px Arial, sans-serif'; g.fillText('NƯỚC GIẶT XẢ', 630, 130, 380); g.font = 'bold 86px Arial, sans-serif'; g.fillText('MaxKleen', 630, 215, 390);
      g.fillStyle = '#4c8fa8'; g.fillRect(450, 250, 200, 64); g.fillStyle = '#c03a96'; g.fillRect(650, 250, 170, 64); g.fillStyle = '#ffffff'; g.font = 'bold 30px Arial, sans-serif'; g.fillText('SẠCH KHUẨN', 550, 293, 180); g.fillText('THƠM MỀM', 735, 293, 150);
    }), glow: .9 });
    for (let i = 0; i < 7; i++) { const x = -6.2 + i * 1.75; beam([x, 14.6, -.7], [x, 15.3, .7], .05, .05, steel, { fine: true }); box(x - .2, x + .2, 15.2, 15.3, .6, .95, '#d6d8d6', { fine: true }); }
  });

  // the wider plot east of it: a dark two-storey shop, then HOA MAI HÂN with its balconies
  put(55.6, -3481.6, 2.739, () => {
    box(6.7, 12.5, -1, 8, -18, -.3, '#a59f93'); box(0, 6.7, -1, 9.6, -18, -.3, '#d8d0ba');
    box(6.9, 12.3, -.2, 2.9, -.34, -.25, '#4a4c4c', { glow: .2 }); box(6.8, 12.4, 2.9, 3.3, -.3, .5, '#5f6a62');
    pane(7.2, 11.8, 4.6, 2.3, -.27, .2); for (let i = 0; i < 5; i++) box(7.2 + i * 1.12, 7.32 + i * 1.12, 4.5, 7, -.28, -.18, '#24427c', { fine: true }); cooler(8, 3.6); cooler(9.4, 3.6);
    for (const y of [3.4, 6.5]) { box(0, 6.7, y, y + .3, -.3, 1, '#e4dcc6'); rail(.05, 6.65, y + .3, .95, .85, '#5e6a5e'); for (const x of [.8, 3.9]) { pane(x, x + 1.9, y + .4, 2.1, -.27, .25); } }
    box(.1, 6.6, -.2, 2.6, -.34, -.25, '#2f3a30', { glow: .3 });
    const leaves = T.pic.leaves([92, 128, 52], 260, '#d8607c'); for (let i = 0; i < 6; i++) { cyl(.7 + i, 0, .4, .55, .14, .18, 7, '#4e5a54', { fine: true }); T.crown(.7 + i, .75, .55, .32, .36, .32, 7, .42, leaves, '#ffffff', { fine: true }); }
    awning(.1, 6.6, 2.5, 1.7, stripes('#1f7a4e', '#2b8a5a')); sign('HOA MAI HÂN', .2, 6.5, 3.3, .95, 1.08, '#0f6e46', '#e9f2e2');
  });

  // boards on the corner across 30 Tháng 4
  put(49.2, -3526.4, 1.051, () => {
    box(.1, 3.1, 3.4, 7.6, .05, .25, '#e0a52a'); panel(.15, 3.05, 3.9, 6.6, .27, '#ffffff', { cell: kit.paint(256, 238, g => { g.fillStyle = '#167a3c'; g.fillRect(-4, -4, 264, 246); g.fillStyle = '#eef6ea'; g.textAlign = 'center'; g.font = 'bold 120px Arial, sans-serif'; g.fillText('69', 128, 150); }), glow: .8 });
    panel(3.2, 6.4, 3.9, 7.6, .27, '#ffffff', { cell: kit.paint(288, 333, g => { g.fillStyle = '#b81c22'; g.fillRect(-4, -4, 296, 341); g.textAlign = 'center'; g.fillStyle = '#f0ece6'; g.beginPath(); g.moveTo(144, 30); g.lineTo(184, 118); g.lineTo(104, 118); g.fill(); g.fillStyle = '#f0b02c'; g.font = 'italic bold 66px Georgia, serif'; g.fillText('Quảng Cáo', 144, 196, 264); g.fillStyle = '#f4f0ea'; g.font = 'bold 56px Arial, sans-serif'; g.fillText('ĐỨC MẠNH', 144, 262, 250); g.fillStyle = '#157a50'; g.fillRect(-4, 292, 296, 50); }), glow: .85 });
    box(3.2, 6.4, 3.9, 7.6, .02, .25, '#a81a20');
  });
  const ringOf = i => { const r = kit.site.houses[i].ring, o = []; for (let k = 0; k < r.length; k += 2) o.push([r[k] - X, r[k + 1] - Z]); return o; };
  const roller = (l, r, h, col) => { box(l, r, -.2, h, -.06, .03, col); for (let y = .3; y < h; y += .3) box(l, r, y, y + .04, .03, .06, '#7d7f7e', { fine: true }); };
  const letters = (text, l, r, y, h, z, bg, fg, sub) => { box(l, r, y, y + h, .02, z - .02, bg); panel(l, r, y, y + h, z, '#ffffff', { cell: kit.paint(Math.min(720, Math.round(150 * (r - l) / h)), 150, (g, w) => { g.fillStyle = bg; g.fillRect(-4, -4, w + 8, 158); g.fillStyle = fg; g.textAlign = 'center'; g.font = 'bold 84px Arial, sans-serif'; g.fillText(text, w / 2, sub ? 88 : 104, w * .92); if (sub) { g.font = 'bold 30px Arial, sans-serif'; g.fillText(sub, w / 2, 132, w * .9); } }), glow: .8 }); };

  // yellow shop at the mouth of the lane
  T.plan(ringOf(3), -1, 7.8, '#dcc23a');
  put(55.3, -3530.5, .464, () => {
    panel(.05, 3.55, 3.3, 7.6, .08, '#ffffff', { cell: kit.paint(256, 336, g => { g.fillStyle = '#e2cf1f'; g.fillRect(-4, -4, 264, 344); g.fillStyle = '#4a4416'; g.textAlign = 'center'; g.font = 'bold 27px Arial, sans-serif'; g.fillText('ĐẠI LÝ CHÍNH THỨC', 128, 64, 236); g.font = 'bold 48px Arial, sans-serif'; g.fillText('BESTSILY', 128, 124, 236); }), glow: .75 });
    box(.3, 3.3, -.2, 2.5, -.05, .04, '#4a4030', { glow: .25 }); quad([.05, 2.5, 1.7], [3.55, 2.5, 1.7], [3.55, 3.2, .05], [.05, 3.2, .05], '#e3b63a', { kind: 'cut' });
  });
  // low row: BÌNH AN with its long awning, a dark painted wall, shutters
  T.plan(ringOf(2), -1, 5.2, '#c9c3b6');
  put(82.9, -3543.7, .395, () => {
    box(.3, 12.7, -.2, 2.8, -.05, .04, '#4d4a44', { glow: .3 }); for (const x of [.15, 4.3, 8.6, 12.85]) box(x - .14, x + .14, -.2, 3, 0, .14, '#b9b2a6');
    quad([0, 3, 2], [13, 3, 2], [13, 4.1, .1], [0, 4.1, .1], '#dcdad2', { kind: 'cut' }); panel(0, 13, 2.35, 3.05, 2, '#ffffff', { cell: kit.paint(900, 62, g => { g.fillStyle = '#eceae3'; g.fillRect(-4, -4, 908, 70); g.fillStyle = '#c4261d'; g.textAlign = 'center'; g.font = 'bold 52px Arial, sans-serif'; g.fillText('BÌNH AN BUÔN BÁN XE CŨ', 330, 50, 640); g.fillStyle = '#23407c'; g.fillText('SỬA XE', 780, 50, 220); }), glow: .6 });
    ['#a3242a', '#2b3f66', '#d8d6d0', '#27282b', '#7a1f24', '#c9c7c1'].forEach((q, i) => T.scooter(1.4 + i * 1.95, 1.3, .25, q));
  });
  put(60.6, -3536.2, .395, () => {
    box(12.2, 16.6, -.2, 3.6, 0, .07, '#1d1c1d'); panel(12.4, 16.4, .3, 3.4, .09, '#ffffff', { cell: kit.paint(320, 248, g => { g.fillStyle = '#1d1c1d'; g.fillRect(-4, -4, 328, 256); g.textAlign = 'center'; g.fillStyle = '#e9e2cf'; g.font = 'italic bold 46px Georgia, serif'; g.fillText('TRÀ SỮA NHÀ LÀM', 160, 176, 300); g.fillStyle = '#e4b52f'; g.beginPath(); g.moveTo(138, 60); g.lineTo(182, 60); g.lineTo(174, 124); g.lineTo(146, 124); g.fill(); g.beginPath(); g.arc(160, 48, 17, 0, 7); g.fill(); }) });
    roller(6.4, 11.9, 2.9, '#8b8c89'); quad([6.2, 2.9, 1.4], [12.1, 2.9, 1.4], [12.1, 3.6, .05], [6.2, 3.6, .05], '#3f7f68', { kind: 'cut' }); roller(.4, 5.9, 2.9, '#9a8f7c'); box(.2, 6.1, 3, 4.4, .02, .2, '#d9822b');
  });
  // the white corner block: windows over the lane side
  put(49.2, -3526.4, 1.051, () => { for (const y of [8.4]) for (const x of [.6, 3.6]) pane(x, x + 2, y, 2, .05, .2); roller(.3, 3, 2.8, '#3f7a56'); roller(3.3, 6, 2.8, '#b5642c'); });
  put(40.5, -3519.3, 1.051, () => { for (const y of [4.2, 7, 9.8]) for (const x of [1, 4.2, 7.4]) pane(x, x + 1.8, y, 1.6, .05, .2); roller(.6, 4.6, 2.9, '#8f918e'); roller(5.2, 9.6, 2.9, '#8f918e'); box(0, 10.4, 3.1, 3.4, 0, .9, '#d8d5cc'); });

  // Phạm Hồng Thái: DÉP GIÁ CỰC RẺ with its yellow board and heaps of sandals
  T.plan(ringOf(4), -1, 4.8, '#c9b98c');
  put(29, -3483.4, -2.7, () => {
    box(1.7, 5.3, -.2, 2.6, -.05, .04, '#3a332b', { glow: .3 }); box(0, 1.6, -.2, 3, 0, .5, '#b5251f'); panel(.1, 1.5, .8, 2.6, .52, '#ffffff', { cell: kit.paint(96, 128, g => { g.fillStyle = '#c42a22'; g.fillRect(-4, -4, 104, 136); g.fillStyle = '#f0e6d8'; for (const y of [28, 66, 104]) { g.beginPath(); g.arc(48, y, 14, 0, 7); g.fill(); } }) });
    letters('DÉP GIÁ CỰC RẺ', 1.7, 5.35, 3.1, 1.7, .2, '#dfc437', '#b3261f', '100.000Đ / 3 ĐÔI'); quad([1.7, 2.5, 1.4], [5.35, 2.5, 1.4], [5.35, 3.05, .05], [1.7, 3.05, .05], '#4c5a66', { kind: 'cut' });
    for (let i = 0; i < 26; i++) box(2 + T.r(0, 2.7), 2.35 + T.r(0, 2.7), 0, T.r(.15, .75), T.r(.2, .6), T.r(.7, 1.1), ['#c9b48e', '#a8543c', '#3f5f86', '#e0ddd2', '#55524c'][i % 5], { fine: true });
  });
  // Đại Lộc: tyre board standing out over the pavement
  put(5.9, -3492.5, .446, () => { box(-.06, .06, 4.6, 8.4, .3, 1.75, '#c9cccc'); for (const [k, x] of [[1, .07], [-1, -.07]]) at(x, 0, 1.02, k * Math.PI / 2, () => panel(-.72, .72, 4.65, 8.35, 0, '#ffffff', { cell: kit.paint(144, 370, g => { g.fillStyle = '#f2f2ee'; g.fillRect(-4, -4, 152, 378); g.fillStyle = '#23479a'; g.fillRect(-4, -4, 152, 74); g.textAlign = 'center'; g.fillStyle = '#f0d23a'; g.font = 'bold 24px Arial, sans-serif'; g.fillText('ĐẠI LÝ PHỤ TÙNG', 72, 28, 134); g.fillText('VỎ XE CHÍNH HÃNG', 72, 58, 134); g.fillStyle = '#26282b'; g.beginPath(); g.arc(72, 170, 48, 0, 7); g.arc(72, 170, 24, 0, 7, true); g.fill(); g.fillStyle = '#23479a'; g.font = 'bold 30px Arial, sans-serif'; g.fillText('MICHELIN', 72, 278, 130); g.fillStyle = '#c4261d'; g.fillRect(-4, 306, 152, 70); g.fillStyle = '#ffffff'; g.fillText('ĐẠI LỘC', 72, 350, 124); }), glow: .8 })); });
  // the four shops after it: 1295031082247585, 734555405711925
  put(-17.2, -3482.3, .446, () => {
    const shop = (l, r, h, wall, inside) => { box(l, r, -1, h, -10, 0, wall); box(l + .25, r - .25, -.2, 2.7, -.02, .05, inside, { glow: .25 }); };
    at(16.5, 0, 0, 0, () => { shop(0, 6, 8.4, '#2b49a0', '#23262b'); box(3.6, 6, 6, 7.6, 0, 1.1, '#cfc9bb'); pane(.6, 3, 6, 1.7, .04, .2); box(.5, 3.1, 5.9, 7.9, 0, .03, '#6f6a55'); letters('CD LUYỆN', .1, 5.9, 3.7, 1.9, .3, '#e3e6ea', '#2a4596'); awning(.1, 5.9, 2.6, 1.7, stripes('#2a54a8', '#b9c8dc')); });
    at(5, 0, 0, 0, () => { shop(6, 11.5, 7.2, '#b9a59a', '#2f3230'); box(6, 11.5, 6.5, 7.3, 0, .15, '#a6453d'); box(6, 11.5, 3.2, 3.45, 0, 1, '#a89c90'); rail(6.1, 11.4, 3.45, .95, .8, '#7f8a88'); for (const x of [6.8, 9.3]) pane(x, x + 1.4, 4, 1.8, .04, .15); quad([6.1, 2.6, 1.5], [11.4, 2.6, 1.5], [11.4, 3.2, .05], [6.1, 3.2, .05], '#2f7f6a', { kind: 'cut' }); });
    at(-6.5, 0, 0, 0, () => { shop(11.5, 17.5, 8, '#dcdad2', '#4b4a45'); roller(11.9, 17.1, 2.7, '#8c887c'); box(11.6, 17.4, 4, 6.9, .02, .22, '#e0b321'); panel(11.6, 17.4, 4, 6.9, .24, '#ffffff', { cell: kit.paint(480, 240, g => { g.fillStyle = '#e4b71f'; g.fillRect(-4, -4, 488, 248); g.textAlign = 'center'; g.fillStyle = '#6a4a10'; g.font = 'bold 34px Arial, sans-serif'; g.fillText('Chuyên Cung Cấp Vật Liệu Ngành', 240, 70, 450); g.fillStyle = '#f0efe8'; for (let i = 0; i < 6; i++) g.fillRect(22 + i * 74, 96, 62, 66); g.fillStyle = '#6a4a10'; g.fillText('221 Phạm Hồng Thái', 240, 212, 430); }), glow: .7 }); quad([11.6, 2.7, 2], [17.4, 2.7, 2], [17.4, 3.9, .05], [11.6, 3.9, .05], '#e2b52a', { kind: 'cut' }); });
    at(-17.5, 0, 0, 0, () => { shop(17.5, 22.5, 7.6, '#e4e2dc', '#33363a'); roller(17.9, 22.1, 2.7, '#5a625f'); box(17.5, 22.5, 3.3, 6.2, 0, .1, '#4aa3c4'); letters('PHÚ THỊNH', 17.7, 22.3, 3.5, 2.5, .25, '#23272b', '#e9ecec', 'SPORT  FASHION  ENTERTAINMENT'); });
    ['#26282b', '#8a2a2a', '#d3d1cb', '#2c4a70'].forEach((q, i) => T.scooter(17.5 + i * 1.3 - (i > 1 ? 7 : 0), 1.2, .3, q));
  });

  // over the median: the board that sends riders to Bãi Sau, Núi Lớn and Bến Đình
  const arrow = (g, x, y, a, l, w) => { g.save(); g.translate(x, y); g.rotate(a); g.fillRect(-w / 2, -l, w, l); g.beginPath(); g.moveTo(-w * 1.25, -l + 1); g.lineTo(0, -l - w * 1.7); g.lineTo(w * 1.25, -l + 1); g.fill(); g.restore(); };
  put(122.5, -3543.3, 2.093, () => {
    cyl(0, -.2, 9.9, 0, .17, .11, 10, steel); T.post(0, 0, .3);
    for (const y of [7.6, 9]) box(-3.9, 3.9, y - .05, y + .05, -.05, .05, steel); for (const x of [-.7, .7]) box(x - .04, x + .04, 7.6, 9, -.04, .04, steel, { fine: true });
    box(.95, 4.25, 7.1, 9.6, .06, .11, steel); box(-4.25, -.95, 7.1, 9.6, -.11, -.06, '#a3a7a5');
    panel(.95, 4.25, 7.1, 9.6, .12, '#ffffff', { cell: kit.paint(396, 300, g => {
      g.fillStyle = '#1458b4'; g.fillRect(-4, -4, 404, 308); g.strokeStyle = '#f2f5f8'; g.lineWidth = 6; g.strokeRect(8, 8, 380, 284); g.fillStyle = '#f2f5f8';
      g.lineWidth = 15; g.beginPath(); g.arc(198, 200, 26, 0, 7); g.stroke(); g.fillRect(190, 226, 16, 54); arrow(g, 198, 176, 0, 72, 16); arrow(g, 174, 200, -Math.PI / 2, 104, 16); arrow(g, 222, 200, Math.PI / 2, 104, 16);
      g.textAlign = 'center'; g.font = 'bold 40px Arial, sans-serif'; g.fillText('NÚI LỚN', 198, 56, 170); g.fillText('BÃI SAU', 86, 160, 136); g.fillText('BẾN ĐÌNH', 312, 160, 140);
    }), glow: .7 });
    quad([-.95, 7.1, -.12], [-4.25, 7.1, -.12], [-4.25, 9.6, -.12], [-.95, 9.6, -.12], '#1458b4', { glow: .5 });
  });
  const disc = (y, f) => { T.put(new kit.THREE.CylinderGeometry(.375, .375, .03, 20).rotateX(Math.PI / 2).translate(0, y, .09), '#a7aaa8', { fine: true }); panel(-.375, .375, y - .375, y + .375, .115, '#ffffff', { kind: 'cut', cell: kit.paint(128, 128, g => { g.beginPath(); g.arc(64, 64, 62, 0, 7); g.clip(); f(g); }), glow: .6 }); };
  const nose = (x, z, turn, col) => put(x, z, turn, () => {
    for (let i = 0; i < 8; i++) cyl(0, i * .42, i * .42 + .42, 0, .055, .055, 8, i % 2 ? '#e9e7e0' : col, { fine: true }); T.post(0, 0, .2);
    disc(2.98, g => { g.fillStyle = '#c81f27'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#f5f5f2'; g.fillRect(22, 52, 84, 24); });
    disc(2.16, g => { g.fillStyle = '#1458b4'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#f5f5f2'; arrow(g, 40, 40, Math.PI * .75, 58, 16); });
  });
  nose(137.5, -3551.8, 2.093, '#e0641c'); nose(81, -3520.6, 2.093 + Math.PI, '#c8322c');
  return root;
};
