// Seen: preschool in pale blue and white with a glass stair bay, a cream bay with the words of the school song and a round window, blue pillars, folding gate, brown name board; PVI gate with brown pillars;
// black timber gable with a white folded frame, brick arches, orange 88; round corner building with a red band, cream and yellow panels above Highlands, small windows above the ticket shop; pink rounded frame; crab over a white and orange gantry with the letters behind it.
// Guessed: heights, depths and the backs. The Highlands lettering itself comes from brand-fronts.json. Small print, telephone numbers and passing banners are left out.
import { yard } from '../yardwall.js';
import { street, W } from '../vothisau.js';
import { CORNER } from './plan.js';
export default kit => {
  const T = yard(kit), { box, panel, quad, sign, text, beam, pic, slab, stop, cyl } = T, { on, wall } = street(T, kit), white = '#f2f3f0', sky = '#8fc3df';
  // preschool; left is north
  on(524.5, 545.5, 15, (l, r) => {
    const m = l + 5.2; box(l, r, -1, 13.4, -18.6, 0, '#dfe6ea'); box(l - .5, r + .5, 13.4, 13.8, -19, .9, white); box(l + .2, m, 8.8, 9.9, 0, .5, '#dbe4ea'); panel(l + .4, m + 3.6, 10, 13.1, .04, '#7f8d92'); for (let i = 0; i < 4; i++) box(l + .3 + i * 2.8, l + .6 + i * 2.8, 9.9, 13.4, 0, .35, white);
    cyl(l + 2.6, 6.6, 6.7, .04, .75, .75, 12, '#e9e0d2'); box(m, m + 6.6, 7.3, 10, 0, 1.2, '#9cc4d8'); T.pane(m + .1, m + 6.5, 7.4, 2.5, 1.22); T.pane(m + .1, m + 1.6, 3.7, 3.5, 1.2);
    box(m + 1.7, m + 6.8, 3.3, 7.3, 0, 1.6, '#f0e8cf'); panel(m + 1.8, m + 6.7, 5.8, 7.1, 1.62, '#ffffff', { cell: kit.paint(320, 96, g => { g.fillStyle = '#f0e8cf'; g.fillRect(-3, -3, 326, 102); g.fillStyle = '#3f7ea8'; g.textAlign = 'center'; g.font = 'bold 34px Arial'; g.fillText('TRẺ EM HÔM NAY', 160, 40); g.fillText('THẾ GIỚI NGÀY MAI', 160, 82, 306); }) });
    const eye = kit.paint(96, 96, g => { g.fillStyle = '#f0e8cf'; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#5d9fc0'; g.beginPath(); g.arc(48, 48, 42, 0, 7); g.fill(); g.fillStyle = '#b9dbe6'; g.beginPath(); g.arc(48, 48, 36, 0, 7); g.fill(); g.fillStyle = '#5d9fc0'; g.fillRect(46, 12, 4, 72); g.fillRect(12, 46, 72, 4); }); panel(m + 3.1, m + 5.4, 3.5, 5.75, 1.62, '#ffffff', { cell: eye, glow: .3 });
    const row = kit.paint(128, 128, g => { g.fillStyle = '#d5dedd'; g.fillRect(-3, -3, 134, 134); g.fillStyle = '#c3cecd'; for (let y = 0; y < 128; y += 10) g.fillRect(-3, y, 134, 3); }); quad([m + 7, 3.3, .05], [r, 3.3, .05], [r, 13.2, .05], [m + 7, 13.2, .05], '#ffffff', { cell: row, su: 4 }); box(m + 7, m + 10, 3.3, 6.3, 0, .12, '#a9cf9f'); T.pane(m + 7.2, m + 9.4, 7, 2.2, .1); T.pane(m + 7.2, m + 9.4, 10, 2.2, .1);
    panel(m + 1, m + 7, 0, 3.3, .1, '#2c3338'); for (const x of [m + .7, m + 7]) box(x, x + .55, 0, 3.4, 1.8, 2.4, sky); box(m + .6, m + 7.6, 3.1, 3.5, 0, 2.6, '#e7cf87'); box(l, m, 0, 2.7, -.1, 1.8, '#dfeae4'); T.pane(l + 1, l + 2.2, 1.1, 1, 1.83);
  });
  // fence, folding gate and boards on the pavement line
  on(524.5, 545.5, 11.6, (l, r) => {
    const m = l + 5.2; box(l, m, -.5, 1.4, -.15, .1, '#bfe0cf'); box(m + 7.6, r, -.5, .5, -.15, .15, '#a8584a'); box(m + 7.6, r, .5, 1.5, -.12, .08, '#bfe0cf'); for (let x = m + 7.8; x < r; x += 3.2) box(x, x + .4, 0, 2.2, -.2, .2, sky);
    panel(m + 1.1, m + 7.1, 0, 1.35, 0, '#ffffff', { cell: pic.bars('#c9ced2', 14, 5), kind: 'cut', su: 1.6, sv: 1.4 }); sign(['TRƯỜNG MẦM NON', 'LÊ KI MA'], m + 8.4, m + 11.2, .55, 1.65, .16, '#5e2f22', '#e4c47a'); panel(m + 8.2, r - .4, 2.2, 2.8, .02, '#b23a56'); stop(l, -.2, m, -.2, m, .2, l, .2); stop(m + 7.6, -.2, r, -.2, r, .2, m + 7.6, .2);
  });
  // PVI gate
  on(506.5, 515.5, 12.4, (l, r) => {
    for (const x of [l, l + 1.3, l + 5.4, r - .5]) box(x, x + .5, -.4, 2.7, -.25, .25, '#6a3a30'); panel(l + 1.8, l + 5.4, 0, 1.8, 0, '#ffffff', { cell: pic.bars('#b9a68e', 12, 5), kind: 'cut', su: 1.6, sv: 1.8 }); box(l + 5.9, r - .5, 0, .6, -.15, .15, '#6a3a30');
    sign('PVI', l + 6.1, l + 7.6, .9, 1.2, .05, '#6d4a24', '#f1cf55'); box(l + 1.5, l + 5.7, 3.5, 4.4, -.6, 0, '#e3b23a'); panel(l + 1.6, l + 5.6, 3.55, 3.85, .02, '#2c5fa3'); stop(l + 5.4, -.2, r, -.2, r, .2, l + 5.4, .2);
  });
  // 88: black gable behind, white folded frame, brick front with arches; left is south
  on(574, 588.2, -15.6, (l, r) => {
    const plank = kit.paint(128, 96, g => { g.fillStyle = '#26282a'; g.fillRect(-3, -3, 134, 102); for (let i = 0; i < 16; i++) { g.fillStyle = i % 3 ? '#3a3d3f' : '#17191a'; g.fillRect(i * 8 + 1, -3, 5, 102); } }), brick = kit.paint(128, 96, g => { g.fillStyle = '#b07a68'; g.fillRect(-3, -3, 134, 102); g.fillStyle = '#c99a89'; for (let j = 0; j < 12; j++) for (let i = -1; i < 7; i++) if ((i * 3 + j * 5) % 4) g.fillRect(i * 20 + (j % 2) * 10, j * 8, 18, 6); });
    const e = l + 12.3, c = l + 6.4, b = c + 1.4; // black outline: wall 6.2, ridge 10.4
    slab([[l, 0], [e, 0], [e, 6.4], [c, 10.4], [l, 6.2]], -.5, -.35, '#ffffff'); quad([l, 0, -.33], [l + 3.6, 0, -.33], [l + 3.6, 7.9, -.33], [l, 6.2, -.33], '#ffffff', { cell: plank, su: 1.8, sv: 7 }); quad([l + 3.6, 6.4, -.33], [e, 6.4, -.33], [c + .02, 10.4, -.33], [c, 10.4, -.33], '#ffffff', { cell: plank }); quad([l + 3.6, 6.4, -.32], [c, 6.4, -.32], [c, 10.4, -.32], [l + 3.6, 7.95, -.32], '#ffffff', { cell: plank });
    for (const [x, d, y] of [[0, 1, 0], [.42, .55, -.38], [.84, .1, -.76]]) { const L = l + 3.5 + x, R = e - x * .55, t = 8.7 + y, h = 5.6 + y * .6; slab([[L, 0], [L + .42, 0], [L + .42, h - .12], [b, t - .5], [R - .42, h - .12], [R - .42, 0], [R, 0], [R, h], [b, t], [L, h]], -.1, d, x ? (x > .5 ? '#d2d4d2' : '#e2e4e2') : '#f4f5f2'); }
    quad([l + 4.8, 0, -.3], [e - .4, 0, -.3], [e - .4, 5.2, -.3], [l + 4.8, 5.2, -.3], '#ffffff', { cell: brick, su: 2.4, sv: 1.8 }); for (const [x, w, h] of [[l + 6.1, 1.7, 1.5], [l + 8.3, 2, 2], [l + 10.7, 1.6, 1.5]]) panel(x - w / 2, x + w / 2, 0, h, -.26, '#2d211c', { glow: .5 }), slab(T.arch(x, w, h, w / 2), -.27, -.24, '#2d211c');
    text('196', l + 8.3, 3.15, -.2, 1.2, .6, '#3c4650'); quad([l + 6.7, .3, .1], [l + 7.4, .1, .1], [l + 7.7, 2.7, .1], [l + 6.3, 2.4, .1], '#c9cf2f'); quad([l + 9.2, .1, .1], [l + 9.9, .3, .1], [l + 10.4, 2.4, .1], [l + 9, 2.7, .1], '#c9cf2f');
    text('88', l + 1.75, 4.9, -.25, 1.7, 1.35, '#f0662c', { glow: .9 }); panel(l + .5, l + 3.1, 3.85, 4.1, -.28, '#f0662c', { glow: .7 }); text('HẢI SẢN TƯƠI SỐNG', l + 1.8, 3.45, -.25, 2.8, .32, white);
    quad([e, 0, -.4], [e + 1.9, 0, -.4], [e + 1.9, 3.3, -.4], [e, 3.9, -.4], '#ffffff', { cell: brick, su: 2, sv: 1.8 }); box(l - .3, r, -.4, .16, -.4, 2.6, '#9b958b'); for (let x = 0; x < 5; x++) box(l + .1 + x * .9, l + .16 + x * .9, 6, 6.9 + x * .75, -.4, -.35, '#6c6f70');
  });
  // corner with the lottery shop
  { const [X, Z] = kit.site.at, p = Array.from({ length: CORNER.length / 2 }, (_, i) => [CORNER[i * 2] - X, CORNER[i * 2 + 1] - Z]), y = T.land(...p[0]); T.plan(p, y - 1, y + 6.6, '#e4ddc8'); T.plan(p, y + 6.6, y + 7, '#eceae2');
    // facing outwards from left to right: the wall on Võ Thị Sáu, the rounded corner, the wall on the roundabout
    const side = (a, b, f) => { const w = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2; T.at((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => f(-w, w)); }, P = (x, z) => [x - X, z - Z];
    const loud = kit.paint(256, 96, g => { g.fillStyle = '#dcc98a'; g.fillRect(-3, -3, 262, 102); g.fillStyle = '#efe5bd'; g.beginPath(); g.arc(70, 60, 44, 0, 7); g.arc(200, 20, 38, 0, 7); g.fill(); g.strokeStyle = '#b5313d'; g.lineWidth = 7; g.beginPath(); g.arc(120, 90, 62, 3.4, 5.6); g.stroke(); g.beginPath(); g.arc(230, 90, 40, 3.2, 5); g.stroke(); g.fillStyle = '#6d4b32'; for (const [x, z] of [[30, 30], [150, 22], [176, 66], [96, 40]]) g.fillRect(x, z, 9, 6); });
    const cafe = (l, r) => { panel(l, r, 3.9, 6.6, .08, '#ffffff', { cell: loud, su: 7, sv: 2.7 }); for (let x = l + .5; x + 2 < r; x += 2.7) T.pane(x, x + 2.1, .4, 2.3, .06, .6); };
    side(P(389.3, 144.8), P(382.5, 138.5), cafe); side(P(382.5, 138.5), P(369.4, 138), cafe); side(P(369.4, 138), P(362.9, 140.6), cafe); side(P(362.9, 140.6), P(356.6, 147.5), (l, r) => { cafe(l, r); });
    for (const [a, b] of [[P(389.3, 144.8), P(382.5, 138.5)], [P(382.5, 138.5), P(369.4, 138)], [P(362.9, 140.6), P(356.6, 147.5)]]) side(a, b, (l, r) => box(l, r, 3, 3.85, 0, .22, '#a51f2d'));
    side(P(356.6, 147.5), P(355.2, 154.2), (l, r) => { sign(['ĐẠI LÝ VÉ SỐ PHÚ QUÝ', 'VÉ SỐ KIẾN THIẾT'], l, r, 2.9, 1.5, .5, '#b51f35', '#f6d64a'); box(l, r, 2.85, 4.4, 0, .48, '#b51f35'); panel(l + .2, r - .2, 0, 2.7, .05, '#3a2a28', { glow: .5 }); box(l + .4, l + 3.2, 0, 1, .2, .8, '#c5262e'); box(r - 2.6, r - .4, 0, 1.1, .2, .8, '#e8c44b'); for (let x = l + .3; x < r - .4; x += .75) panel(x, x + .34, 5, 6, .04, '#44525c'); });
  }
  // Pink Billiards Club
  on(402, 419, -14.4, (l, r) => {
    // 1604919600233256, 870002948633239. Mái tôn hồng có hồi phía đường ngang.
    box(l, r, -.4, 5, -15, -.35, '#e6dedb');
    for (const d of [-1, 1]) {
      const a = d < 0 ? -15 : -3.5, b = d < 0 ? -3.5 : 0;
      const h = z => 8.2 - Math.abs(z + 3.5) * (z < -3.5 ? .27 : .84);
      quad([l,h(b),b], [r,h(b),b], [r,h(a),a], [l,h(a),a], d < 0 ? '#b55270' : '#ec7398');
      quad([r,5,b], [r,5,a], [r,h(a),a], [r,h(b),b], '#efb7bb');
    }
    const out = (d, h) => [[l + d, 0], [l + d, h - 1.6], [l + d + .5, h - .5], [l + d + 1.7, h], [r - d - 1.7, h], [r - d - .5, h - .5], [r - d, h - 1.6], [r - d, 0]]; slab([...out(0, 6.2), ...out(.55, 5.65).reverse()], -.2, .7, '#e2289a', { glow: .5 }); slab(out(.55, 5.65), -.3, 0, '#f1f1ef');
    text('PINK BILLIARDS CLUB', 0, 4.4, .1, 12, 1.5, '#d9258f', { glow: .8 }); const pale = kit.paint(96, 96, g => { g.fillStyle = '#33434a'; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#8aadae'; g.fillRect(4, 3, 88, 90); g.fillStyle = '#527476'; g.fillRect(8, 6, 40, 84); }); panel(l + .9, r - .9, .4, 3.4, .03, '#ffffff', { cell: pale, su: 1.6, sv: 3, glow: .3 }); panel(2.2, 4.2, .3, 3.1, .06, '#262a2c'); box(l + .6, r - .6, 0, .3, 0, 1.2, '#c8c5be');
    for (const x of [l + 1.2, r - 4.7]) { quad([x, 2.7, 4.2], [x + 3.4, 2.7, 4.2], [x + 3.4, 3.1, 1.6], [x, 3.1, 1.6], '#b3225f'); quad([x + 3.4, 2.68, 4.2], [x, 2.68, 4.2], [x, 3.08, 1.6], [x + 3.4, 3.08, 1.6], '#8a2a50'); beam([x + 1.7, 0, 2.9], [x + 1.7, 2.8, 2.9], .1, .1, '#6d7376'); sign('PINK BILLIARDS CLUB', x, x + 3.4, 2.4, .32, 4.22, '#f5eef2', '#c2247f'); }
  });
  // Bánh canh ghẹ Anh Vy: open hall under a black net, white gantry with crab, letters on the frame behind
  on(478.4, 498.4, -13.5, (l, r) => {
    box(l, r, 3, 3.12, -14, 0, '#3b3e3f'); for (let i = 0; i <= 4; i++) for (const z of [-13, -6, -.3]) box(l + i * 5 - .06, l + i * 5 + .06, 0, 3, z - .06, z + .06, '#777c7e'); box(l, r, 0, 3, -14.2, -14, '#4a5348');
    box(l, l + 8, 3.1, 4.6, .1, .3, '#eeeae2'); box(l, l + 11, 4.6, 5, .1, .3, '#e0963c'); panel(l + .1, l + 2.2, 3.2, 4.4, .31, '#2e2f31');
    const crab = kit.paint(192, 128, g => { g.clearRect(-3, -3, 198, 134); g.strokeStyle = '#d8d2c4'; g.lineWidth = 11; for (const s of [-1, 1]) for (const [a, b, c, d] of [[34, 58, 78, 34], [36, 66, 86, 66], [34, 76, 76, 100]]) { g.beginPath(); g.moveTo(96 + s * a, b); g.lineTo(96 + s * c, d); g.lineTo(96 + s * (c - 14), d + 16); g.stroke(); } g.fillStyle = '#e7dfcc'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(96 + s * 58, 22, 22, 13, s * -.5, 0, 7); g.fill(); } g.beginPath(); g.ellipse(96, 66, 42, 34, 0, 0, 7); g.fill(); g.fillStyle = '#4f9a5c'; g.beginPath(); g.arc(96, 68, 22, 0, 7); g.fill(); });
    panel(l + 4, l + 8.4, 5, 7.9, .25, '#ffffff', { cell: crab, kind: 'cut', glow: .6 }); for (const x of [l + 4, l + 8.4]) box(x - .05, x + .05, 5, 8, .1, .2, '#d9dad6');
    text('ĐẶC SẢN VŨNG TÀU', l + 14.6, 6.6, -1, 10, 1.1, '#46b56a', { glow: .7 }); text('BÁNH CANH GHẸ', l + 12.2, 5, -1, 6.6, 1.1, '#e58aa4', { glow: .7 }); text('ANH VY', l + 17.9, 5, -1, 3.8, 1.1, '#3f6fc4', { glow: .7 }); for (let i = 0; i < 4; i++) box(l + 9.4 + i * 3.3, l + 9.5 + i * 3.3, 3, 7.4, -1.2, -1.1, '#8c9193'); for (const y of [4.3, 5.9, 7.3]) box(l + 9.4, l + 19.4, y, y + .06, -1.2, -1.1, '#8c9193');
    for (let i = 0; i < 4; i++) { box(l + 2 + i * 4.6, l + 3.4 + i * 4.6, .7, .76, -9, -8.2, '#c9ccce'); box(l + 2.6 + i * 4.6, l + 2.8 + i * 4.6, 0, .7, -8.7, -8.5, '#8a8e90'); } box(r - 3, r - .8, 0, 1.1, -.9, -.1, '#d9cf2e'); quad([r - 5, 2.5, .8], [r - .4, 2.5, .8], [r - 1, 3, -1], [r - 4.4, 3, -1], '#d3c62e');
  });
  on(498.8, 504.3, -12.95, (l, r) => { box(l, r, -.4, 3, -4, 0, '#e9d5a4'); box(l - .1, r + .1, 2.5, 3.1, -.1, .35, '#e6b9a4'); panel(l + .8, l + 2.6, .9, 2.4, .02, '#37302a', { glow: .4 }); panel(l + 3, r - .5, .9, 2.4, .02, '#d9b877'); box(l, r, -.3, .5, 0, .08, '#9b8f7f'); text('HỦ TIẾU MỰC TÔM TÍCH', 0, 4, .1, 5.4, .8, '#b52349', { glow: .7 }); for (const y of [3.7, 5]) box(l, r, y, y + .05, 0, .05, '#8c9193'); });
  // 1604919600233256. Biển vàng bên hông không đọc rõ.
  on(417, 419, -14.4, () => T.at(.45, 0, 1.85, 1.12, () => {
    box(-.07,.07,0,2.8,-.1,0,'#626565',{fine:true});
    T.post(0,0,.12);
    box(-.8, .8, 2.8, 4.1, -.12, 0, '#edbd43');
    panel(-.76, .76, 3.8, 4, .02, '#982f32');
  }));
  on(398, 409, 12.2, (l,r) => {
    box(l,r,2.8,3,-.2,2.4,'#305e52');
    panel(l,r,2.4,2.9,2.41,'#457864');
  });
  // 2252664618440129. Chữ đỏ và xanh trên nền vàng, góc biển nhô ra vỉa hè.
  on(625, 633, -12, (l,r) => {
    box(l,r,0,3.2,-4.3,0,'#3c3130');
    box(l,r,2.9,5,-.3,.2,'#efd854');
    sign('HỦ TIẾU MỰC', l,r,3.95,1,.23,'#efd854','#af1d24');
    sign('BÁNH CANH GHẸ', l,r,2.95,1,.23,'#efd854','#183773');
    sign('CÔ TƯ', l,r,2.5,.44,.24,'#f7ede1','#ab302a');
    stop(l,0,r,0,r,-4.3,l,-4.3);
  });
  return T.root;
};
