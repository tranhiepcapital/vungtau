// Vũng Tàu Melody, 149A Trương Công Định. Seen: 903023208210542, 1600498210819451, 595309136178573, 8769137183144835, 572432755738504: two white towers with an orange-yellow strip
// down every corner and pale green recesses between the wings, thin white roof frame; beige base of seven storeys with arches on top, white hall with tall windows on the south front.
// Guessed: the west side and the yards; the base outline between the towers is joined up from the mapped pieces. The brown board on the south front is too blurred to read and stays blank.
// Foot of the north-west front (939983211364522, 1194113745022319, 552420114221224, 937494238429428, 1599090950734574) and the three-sided board on the island (2040975286330466, 454131770650902), all 2024-11-09; sale banners and the inflatable arch left out.
import { block } from '../caotang.js';
import { RINGS } from './plan.js';
import { shops } from '../hh2.js';

export default kit => {
  const { T, local, walls, out, shaft, rim, pic, glass, loggia, face } = block(kit), white = '#f3f1ea', gold = '#dfb263', beige = '#e6cca2', pale = '#e6ead2';
  const row = pic(128, 48, white, ...glass(10, 12, 16, 18), ...loggia(38, 8, 24, 32, '#e4e2da'), ...loggia(68, 8, 24, 32, '#e4e2da'), ...glass(102, 12, 16, 18), ['#dedbd2', 0, 46, 128, 2]);
  const slim = pic(48, 48, pale, ...glass(14, 12, 20, 18, '#6d8576'), ['#d3d8be', 0, 46, 48, 2]);
  for (const k of ['S', 'N']) {
    const p = local(RINGS[k]); T.plan(p, 28, 86, white);
    for (const e of walls(p)) e.on(w => {
      if (w < 12) { if (w > 2.5) T.panel(-w / 2, w / 2, 29, 86, .05, '#ffffff', { cell: slim, su: 4.5, sv: 3.2, glow: .22 }); return; }
      T.panel(-w / 2 + 1, w / 2 - 1, 29, 85, .06, '#ffffff', { cell: row, su: 8.6, sv: 3.2, glow: .22 });
      for (const s of [-1, 1]) T.box(s * (w / 2 - .6) - .7, s * (w / 2 - .6) + .7, 29, 85, -1, .35, gold);
      if (w > 20) for (const x of [-w / 6, w / 6]) T.box(x - .3, x + .3, 29, 86.4, -.2, .3, '#fbfaf5');
      T.box(-w / 2 - .4, w / 2 + .4, 87, 87.6, -1.6, .7, white); for (let i = 0; i <= Math.round(w / 6); i++) { const x = -w / 2 + .3 + i * (w - .6) / Math.round(w / 6); T.box(x - .2, x + .2, 86, 87, -.4, .1, white); }
    });
    const c = p.reduce((a, q) => [a[0] + q[0] / p.length, a[1] + q[1] / p.length], [0, 0]); T.at(c[0], 0, c[1], .53, () => T.box(-9, 9, 86, 90, -5, 5, '#e9e6dc'));
  }
  const b = local(RINGS.BASE), low = pic(96, 64, beige, ['#6b7a80', 20, 10, 56, 40], ['#93a5ab', 20, 10, 56, 14], ['#f0dfc0', 0, 58, 96, 4]);
  const arch = kit.paint(96, 96, g => { g.fillStyle = beige; g.fillRect(-2, -2, 100, 100); g.fillStyle = '#f4ead6'; g.beginPath(); g.arc(48, 46, 32, Math.PI, 0); g.lineTo(80, 86); g.lineTo(16, 86); g.fill(); g.fillStyle = '#66777f'; g.beginPath(); g.arc(48, 46, 27, Math.PI, 0); g.lineTo(75, 82); g.lineTo(21, 82); g.fill(); g.fillStyle = '#f4ead6'; g.fillRect(46, 18, 4, 64); g.fillRect(20, 46, 56, 4); });
  shaft(b, -1, 21.4, beige, low, 6, 4.2, { least: 4, glow: .3 }); T.plan(out(b, .5), 21.2, 21.8, '#f0dfc0'); T.plan(b, 21.8, 28.2, beige); face(b, 22.2, 27.8, arch, 6, 5.6, { least: 6, glow: .25 }); T.plan(out(b, .8), 28.2, 29.2, '#c98d4c');
  for (const [i, e] of walls(b).entries()) if (i === 0) e.on(w => { // the south front, on the roundabout
    T.box(3, 25, 5.5, 21, -.2, 4, '#f4f1ea'); for (let k = 0; k < 6; k++) T.panel(4.4 + k * 3.4, 6.8 + k * 3.4, 8, 18, 4.06, '#76868c', { glow: .4 }); T.box(2.4, 25.6, 21, 21.8, -.2, 4.6, '#dccaa6'); for (let k = 0; k < 5; k++) T.box(3.2 + k * 5.1, 4.6 + k * 5.1, 0, 5.5, 2.6, 4, beige);
    T.panel(-w / 2 + 2, 0, 5.2, 8.2, .2, '#5b3a30', { glow: .4 }); T.panel(-w / 2 + 2, 0, 4.4, 5.1, .22, '#3f9a5c', { glow: .5 });
  });
  const H = shops(kit), wide = kit.paint(96, 96, g => { g.fillStyle = '#6d7f86'; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#9fb2b8'; g.fillRect(-3, -3, 102, 30); g.fillStyle = '#e9e2d0'; for (const x of [0, 47, 93]) g.fillRect(x, -3, 3, 102); g.fillStyle = '#ffffff2e'; g.beginPath(); g.moveTo(8, 96); g.lineTo(60, 0); g.lineTo(82, 0); g.lineTo(30, 96); g.fill(); }), wares = kit.paint(160, 96, g => { g.fillStyle = '#4c565b'; g.fillRect(-3, -3, 166, 102); g.fillStyle = '#2f3639'; g.fillRect(-3, 62, 166, 40); g.fillStyle = '#e8dfc2'; for (const x of [22, 62, 102, 142]) g.fillRect(x - 6, 12, 12, 2); g.fillStyle = '#8c8f8b'; for (let i = 0; i < 12; i++) g.fillRect(6 + i * 13, 54 - i * 5 % 9, 9, 22); g.fillStyle = '#ffffff24'; g.beginPath(); g.moveTo(20, 96); g.lineTo(80, 0); g.lineTo(108, 0); g.lineTo(48, 96); g.fill(); g.fillStyle = '#c9c3b2'; for (const x of [0, 53, 106]) g.fillRect(x, -3, 2.5, 102); });
  // foot of the front on Hoàng Hoa Thám; m = metres from its north end, left to right as seen from the street
  H.on([309.4, -43.8], [330.8, -9], l => {
    const X = m => l + m, { text, cyl, hedge, pic } = H, box = (a, b, ...o) => H.box(Math.min(a, b), Math.max(a, b), ...o), panel = (a, b, ...o) => H.panel(Math.min(a, b), Math.max(a, b), ...o), stone = '#4a4745', Z = .25;
    box(X(40.6), X(4.6), -.4, 1.2, 0, .55, stone); box(X(40.8), X(0), 4.7, 5, 0, .45, '#f0dfc0'); panel(X(4.5), X(.1), .1, 4.6, Z, '#ffffff', { cell: wares, su: 4.4, sv: 4.5, glow: .8 }); box(X(4.7), X(4.4), 0, 9, 0, .5, '#f0dfc0');
    panel(X(24.2), X(4.8), 1.2, 4.7, Z, '#ffffff', { cell: wares, su: 4.85, sv: 3.5, glow: .7 }); panel(X(24.2), X(7.6), 5, 6.8, Z, '#ffffff', { cell: wide, su: 3.3, sv: 1.8, glow: .4 });
    box(X(7.2), X(3.6), 5.6, 7.9, 0, .5, '#b7996a'); text('TURBO KIDS', X(5.4), 6.15, .53, 3.2, 1.1, '#fbfaf5', { on: '#b7996a', glow: .7, font: '900' });
    H.slab([...Array.from({ length: 13 }, (_, i) => [X(7) + 17.4 * i / 12, 7.1 + 1.7 * Math.sin(i * Math.PI / 12)]), ...Array.from({ length: 13 }, (_, i) => [X(24.4) - 17.4 * i / 12, 6.8 + 1.3 * Math.sin((12 - i) * Math.PI / 12)])], 0, 2, '#26282b');
    box(X(21.2), X(14.2), 5.05, 6.25, .1, .5, '#3a3d40'); text('LocknLock', X(17.8), 5.12, .53, 6.2, 1.05, '#ffffff', { on: '#3a3d40', glow: .9 });
    for (let k = 0; k < 4; k++) { const m = 24.6 + k * 4; box(X(m + .5), X(m), 0, 21, 0, .5, '#f0dfc0'); panel(X(m + 3.7), X(m + .7), 1.4, 4.5, Z, '#ffffff', { cell: wide, su: 1.5, sv: 3.1, glow: .4 }); panel(X(m + 3.7), X(m + .7), 5.3, 9.2, Z, '#ffffff', { cell: wide, su: 1.5, sv: 3.9, glow: .35 }); }
    hedge([[X(40), 1], [X(25), 1]], .8, 1.1, pic.hedge()); hedge([[X(23.5), 1], [X(20), 1]], .7, 1, pic.hedge()); for (const m of [8.4, 12, 19.4]) cyl(X(m), 0, .7, 1.1, .35, .28, 8, '#e4dfd2', { fine: true });
  });
  // roundabout: three boards on a green mast
  const [ix, iz] = H.local([354.2, 32.4]), sea = kit.paint(256, 162, g => {
    const f = g.createLinearGradient(0, 0, 0, 162); f.addColorStop(0, '#dfeef6'); f.addColorStop(.55, '#a9d3e8'); f.addColorStop(1, '#3f8fbf'); g.fillStyle = f; g.fillRect(-3, -3, 262, 168); g.fillStyle = '#ffffffb0'; g.beginPath(); g.ellipse(70, 118, 90, 9, -.1, 0, 7); g.fill(); g.fillStyle = '#5f8f6a'; g.beginPath(); g.moveTo(150, 128); g.quadraticCurveTo(205, 86, 262, 118); g.lineTo(262, 130); g.fill();
    g.fillStyle = '#a3182c'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let [t, y, q] of [['VŨNG TÀU GIỮ VỮNG DANH HIỆU', 40, 17], ['“THÀNH PHỐ DU LỊCH', 72, 23], ['SẠCH ASEAN”', 100, 25]]) { g.font = `900 ${q}px "Helvetica Neue", Arial, sans-serif`; q *= Math.min(1, 236 / g.measureText(t).width); g.font = `900 ${q}px "Helvetica Neue", Arial, sans-serif`; g.fillText(t, 128, y); }
  });
  H.at(ix, 0, iz, 0, () => {
    const teal = '#3f8f7f', R = 7.4 / (2 * Math.sqrt(3)); for (let k = 0; k < 3; k++) H.at(0, 0, 0, Math.PI / 2 + Math.PI / 6 + k * Math.PI * 2 / 3, () => { H.panel(-3.7, 3.7, 6.4, 11.1, R, '#ffffff', { cell: sea, glow: .4 }); H.box(-3.75, 3.75, 6.25, 6.4, R - .15, R + .05, '#c9d2d4'); H.box(-3.75, 3.75, 11.1, 11.25, R - .15, R + .05, '#c9d2d4'); });
    for (const [x, z] of [[-.8, -.8], [.8, -.8], [.8, .8], [-.8, .8]]) H.box(x - .09, x + .09, 0, 6.3, z - .09, z + .09, teal); for (let k = 0; k < 4; k++) H.at(0, 0, 0, k * Math.PI / 2, () => { for (let j = 0; j < 4; j++) { H.beam([-.8, .2 + j * 1.5, .8], [.8, 1.7 + j * 1.5, .8], .07, .07, teal, { fine: true }); H.box(-.8, .8, 1.65 + j * 1.5, 1.75 + j * 1.5, .77, .83, teal); } }); H.stop(-1, -1, 1, -1, 1, 1, -1, 1);
    H.hedge([[-2, -2], [2, -2], [2, 2], [-2, 2]], .9, .9, H.pic.hedge(), true);
  });
  H.hedge([[344, 21], [360, 20.5], [359.5, 27], [356.8, 38]].map(H.local), 1.1, .7, kit.paint(64, 64, g => { g.fillStyle = '#a9bf3c'; g.fillRect(-3, -3, 70, 70); for (let i = 0; i < 90; i++) { g.fillStyle = ['#c3d04a', '#8fae35', '#d6d95c'][i % 3]; g.fillRect(i * 23 % 64, i * 37 % 64, 5, 4); } }), true);
  T.root.add(H.root); return T.root;
};
