// 3893391087656585, 558582806776448, 1285235899325289, 600495552323661,
// 1260197028439428: swept white arch with burgundy foot, louvres, guard room,
// folding gate, box sign, office with two boards, benches, walls with posters.
// Plan and heights triangulated from them (about 0.3 m). Guessed: rear sides,
// depth of the rooms, yard, small print; address and phone line left out.
import { tools } from '../nhathovungtau/build.js';

export default kit => {
  const T = tools(kit, kit.site.turn), { box, panel, beam, slab, quad, at } = T, F = -3.5, fine = { fine: true };
  const WHITE = '#f3f1e8', CREAM = '#ece6d3', GREY = '#8d9291', BLUE = '#27468c', LILAC = '#d5d6e6';
  const logo = (g, x, y, s) => { g.save(); g.translate(x, y); g.fillStyle = '#2bb7bd'; g.beginPath(); g.moveTo(0, -s); g.lineTo(s, 0); g.lineTo(0, s); g.lineTo(-s, 0); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-s * .52, s * .02); g.quadraticCurveTo(0, s * .5, s * .52, s * .02); g.lineTo(s * .1, s * .1); g.lineTo(s * .3, -s * .42); g.lineTo(-s * .12, -s * .1); g.lineTo(-s * .4, -s * .3); g.fill(); g.restore(); };
  const fit = (g, t, x, y, w, s, f = 'bold') => { const q = () => g.font = `${f} ${s}px "Helvetica Neue", Arial, sans-serif`; q(); g.save(); g.translate(x, y); g.scale(Math.min(1, w / g.measureText(t).width), 1); g.fillText(t, 0, 0); g.restore(); };   // narrow letters, as painted
  const board = kit.paint(1000, 160, g => {
    g.fillStyle = '#f7f8fa'; g.fillRect(-3, -3, 1006, 166); g.strokeStyle = BLUE; g.lineWidth = 7; g.strokeRect(3, 3, 994, 154);
    logo(g, 72, 62, 42); g.fillStyle = '#24272d'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, 'BC Tech', 72, 128, 110, 30, 'italic'); g.fillStyle = '#1f3165'; fit(g, 'UBND TỈNH BÀ RỊA - VŨNG TÀU', 560, 34, 400, 25); fit(g, 'TRƯỜNG CAO ĐẲNG KỸ THUẬT CÔNG NGHỆ BÀ RỊA - VŨNG TÀU', 562, 92, 850, 56);
  });
  const office = kit.paint(500, 118, g => { g.fillStyle = '#f2f4f7'; g.fillRect(-3, -3, 506, 124); g.fillStyle = BLUE; g.fillRect(60, 3, 200, 4); g.fillRect(90, 110, 330, 5); logo(g, 46, 40, 25); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3a78c8'; fit(g, 'VĂN PHÒNG', 280, 36, 190, 40); g.fillStyle = '#c93648'; fit(g, 'BCTECH', 46, 78, 56, 14); fit(g, 'TUYỂN SINH VÀ GIẢI QUYẾT VIỆC LÀM', 286, 86, 400, 40); });
  const motto = kit.paint(480, 118, g => { g.fillStyle = '#f2f4f7'; g.fillRect(-3, -3, 486, 124); g.fillStyle = BLUE; g.fillRect(3, 110, 230, 5); g.fillRect(280, 4, 180, 5); g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, 'LUÔN LUÔN ĐỔI MỚI', 220, 48, 200, 25); fit(g, 'VÌ NGUỒN NHÂN LỰC CHẤT LƯỢNG CAO', 225, 84, 390, 25); g.fillStyle = '#8f979f'; fit(g, 'SKILL', 380, 26, 60, 18); g.fillStyle = '#d23a35'; fit(g, 'CUP', 440, 27, 50, 18); });
  const win = kit.paint(120, 110, g => { g.fillStyle = '#f7f7f3'; g.fillRect(-3, -3, 126, 116); g.fillStyle = '#b9cbbd'; g.fillRect(5, 5, 53, 24); g.fillRect(62, 5, 53, 24); g.fillStyle = '#cfdccb'; g.fillRect(5, 34, 53, 71); g.fillRect(62, 34, 53, 71); g.fillStyle = 'rgba(70,90,90,.35)'; g.fillRect(5, 98, 110, 7); });
  const door = kit.paint(140, 150, g => { g.fillStyle = '#f6f6f2'; g.fillRect(-3, -3, 146, 156); for (const [x, w] of [[5, 20], [30, 37], [73, 37], [115, 20]]) { g.fillStyle = '#c4d3c8'; g.fillRect(x, 5, w, 20); g.fillRect(x, 31, w, 70); g.fillStyle = '#20272a'; g.fillRect(x, 105, w, 36); } });
  const poster = (bg, bar, head, list) => kit.paint(200, 130, g => { g.fillStyle = bg; g.fillRect(-3, -3, 206, 136); g.fillStyle = bar; g.fillRect(-3, 112, 206, 22); g.beginPath(); g.arc(0, 0, 46, 0, 7); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = head; list.forEach((t, i) => fit(g, t, 112, 26 + i * 24, 150, i ? 15 : 19)); });
  const P1 = poster('#eef3f4', '#2474a6', '#2d6a8c', ['THỜI GIAN ĐÀO TẠO', 'TRÌNH ĐỘ CAO ĐẲNG', 'TRÌNH ĐỘ TRUNG CẤP']), P2 = poster('#f3f5f4', '#1c6f9f', '#c47a23', ['GIẢM 70% HỌC PHÍ']), P3 = kit.paint(260, 140, g => { g.fillStyle = '#36a6cf'; g.fillRect(-3, -3, 266, 146); g.fillStyle = '#1c7fae'; g.fillRect(-3, 120, 266, 24); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, 'TRƯỜNG CAO ĐẲNG KỸ THUẬT CÔNG NGHỆ', 130, 18, 240, 16); fit(g, 'BÀ RỊA - VŨNG TÀU', 130, 36, 160, 16); g.globalAlpha = .8; g.fillRect(24, 50, 98, 38); g.fillRect(138, 50, 98, 38); g.globalAlpha = 1; fit(g, 'TRUNG CẤP - CAO ĐẲNG - ĐẠI HỌC', 130, 105, 230, 18); });
  const P4 = kit.paint(260, 140, g => { g.fillStyle = '#eef2f3'; g.fillRect(-3, -3, 266, 146); g.fillStyle = '#2f9ec6'; g.fillRect(-3, 124, 266, 20); for (let i = 0; i < 15; i++) { g.fillStyle = ['#8fa3ad', '#6f8b80', '#b3a58d'][i % 3]; g.fillRect(16 + i % 5 * 34, 18 + (i / 5 | 0) * 34, 24, 20); } g.fillStyle = '#30363c'; g.fillRect(206, 52, 26, 66); g.fillRect(200, 36, 38, 7); });
  const fold = kit.paint(128, 128, g => { g.clearRect(-4, -4, 136, 136); g.lineCap = 'round'; for (const [c, w] of [['#4f4a48', 12], ['#a39b96', 4.5]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (const x of [0, 64, 128]) { g.moveTo(x, 6); g.lineTo(x, 126); } for (const y of [10, 66]) for (const x of [0, 64]) { g.moveTo(x, y); g.lineTo(x + 64, y + 54); g.moveTo(x + 64, y); g.lineTo(x, y + 54); } g.stroke(); } });
  const bars = kit.paint(64, 64, g => { g.clearRect(-4, -4, 72, 72); g.fillStyle = '#d9dcde'; for (const x of [5, 21, 37, 53]) g.fillRect(x, 0, 5, 64); g.fillRect(-2, 14, 68, 4); g.fillRect(-2, 50, 68, 5); });
  const slats = kit.paint(64, 64, g => { g.clearRect(-4, -4, 72, 72); g.fillStyle = '#9aa1a6'; for (let i = 0; i < 6; i++) g.fillRect(-2, i * 10.7 + 2, 68, 6); });

  const tar = kit.paint(128, 128, g => { g.fillStyle = '#8b8b8a'; g.fillRect(-3, -3, 134, 134); for (let i = 0; i < 900; i++) { const v = T.r(108, 168) | 0; g.fillStyle = `rgb(${v},${v},${v - 3})`; g.fillRect(T.r(0, 127), T.r(0, 127), 1.6, 1.6); } });
  T.drape([[-26, F], [20, F], [20, 10], [-26, 10]], .05, '#a3a3a4', { cell: tar, su: 5 });

  // arch: a wide white sheet that rises from the pavement and passes under the sign
  const A = [[-17.1, -.3], [-16.1, 1.05], [-14.9, 2.3], [-13.4, 3.55], [-11.7, 4.65], [-9.8, 5.45], [-7.4, 6.05], [-4.4, 6.42], [-1, 6.6], [2.6, 6.68]], low = A.map(([x, y], i) => [x + .42 * (1 - i / 9), y - .4]).reverse();
  slab([...A, ...low], F - 3.6, F + .25, WHITE);
  slab([[-16.75, 0], [-12.9, 0], [-12.9, 3.55], [-13.2, 3.3], [-14.7, 2.05], [-15.9, .82]], F - 3, F - .02, '#6e1d24');
  for (const y of [.8, 1.6, 2.4]) box(-15.7 + (y - .8) * .95, -12.92, y, y + .035, F, F + .01, '#a4605f', fine);
  panel(-14.35, -13.45, 1.5, 2.4, F + .02, '#ffffff', { kind: 'cut', cell: kit.paint(64, 64, g => { g.clearRect(-4, -4, 72, 72); g.fillStyle = '#e9efe9'; g.beginPath(); g.moveTo(32, 0); g.lineTo(64, 32); g.lineTo(32, 64); g.lineTo(0, 32); g.fill(); logo(g, 32, 32, 28); }) });
  box(-12.9, -8.5, 0, 3.75, F - 3, F, CREAM); box(-16.4, -8.45, 0, .42, F - 3.02, F + .06, GREY);
  panel(-12.75, -9.05, 1.15, 3.1, F + .03, '#ffffff', { cell: win, kind: 'gloss', glow: .55, su: 1.85, sv: 1.95 }); panel(-12.6, -11.75, 1.2, 2.55, F + .04, '#262b2c', { fine: true });
  T.at(-8.5, 0, F, Math.PI / 2, () => panel(.5, 2.3, 1.1, 3.05, .03, '#ffffff', { cell: win, glow: .5 }));
  box(-8.95, -8.45, 0, 6.1, F - .5, F + .05, WHITE);                            // post and its fins
  for (let i = 0; i < 5; i++) { const y = 3.98 + i * .33, x = -13 + i * .56; box(x, -8.9, y, y + .13, F - .16, F, WHITE); T.at(-8.5, 0, F, Math.PI / 2, () => box(.4, 3, y, y + .13, -.12, .03, WHITE)); }
  box(-8.5, -5.9, 3.3, 3.5, F - 3, F + .35, WHITE); box(-7.1, -6.6, 0, 3.3, F - .45, F, WHITE); box(-7.12, -6.58, 0, .42, F - .47, F + .02, GREY);
  panel(-8.45, -7.1, .1, 1.95, F - .2, '#a9adae', { kind: 'cut', cell: bars, su: .7, sv: 1.8 });
  panel(-5.3, 2.4, .08, 1.65, F - .4, '#ffffff', { kind: 'cut', cell: fold, su: 1.5 }); box(-5.6, -5.2, 0, 1.7, F - .7, F - .15, '#b9bab8'); for (const x of [-4.5, -3, -1.5, 0, 1.5]) box(x, x + .07, .05, 1.72, F - .6, F - .2, '#c9c9c6', fine);
  T.stop(-8.5, F - .5, 2.5, F - .5, 2.5, F - .2, -8.5, F - .2);

  // box sign on its lattice, floodlights leaning over the top
  box(-10.2, 10.9, 6.42, 9.75, F + .02, F + .3, BLUE); panel(-10.1, 10.8, 6.5, 9.66, F + .32, '#ffffff', { cell: board, glow: .35 });
  for (const x of [-10.1, 10.8]) T.at(x, 0, F, Math.PI / 2 * Math.sign(x), () => panel(x < 0 ? -.1 - 1.7 : 0.1, x < 0 ? 0 : 1.8, 6.5, 9.7, 0, '#ffffff', { kind: 'cut', cell: slats, su: 1.6 }));
  quad([10.8, 6.5, F - 1.7], [-10.1, 6.5, F - 1.7], [-10.1, 9.7, F - 1.7], [10.8, 9.7, F - 1.7], '#ffffff', { kind: 'cut', cell: slats, su: 1.7 });
  for (const x of [-10, -3, 4, 10.7]) { beam([x, 6.3, F - 1.65], [x, 9.7, F - 1.65], .1, .1, GREY); beam([x, 9.6, F - 1.65], [x, 9.6, F], .08, .08, GREY); }
  for (let i = 0; i < 10; i++) { const x = -9.2 + i * 2.13; beam([x, 9.7, F + .1], [x, 10.1, F + 1.05], .035, .035, '#33383b', fine); box(x - .16, x + .16, 10, 10.16, F + .95, F + 1.2, '#2b2f31', fine); if (i % 3 === 0) kit.lamp(x, 10, F + 1.1, 5, false); }

  // office
  box(2.5, 18.9, 0, 4.35, F - 5, F, WHITE); box(2.45, 12, 0, .4, F - 5.02, F + .03, GREY); box(2.5, 18.9, 4.35, 6.28, F - 5, F + .02, '#e9ebee');
  panel(2.55, 11, 4.4, 6.3, F + .1, '#ffffff', { cell: office, glow: .22 }); panel(11, 18.9, 4.4, 6.3, F + .1, '#ffffff', { cell: motto, glow: .22 });
  box(2, 12.1, 3.78, 4.05, F, F + 1.55, '#a7acae'); box(1.95, 12.15, 3.72, 4.1, F + 1.45, F + 1.68, '#c3c7c8');
  box(2.3, 11.6, -.4, .24, F, F + 1.4, '#cfc8b7');
  panel(3.4, 6, 1.15, 3.45, F + .04, '#ffffff', { cell: win, kind: 'gloss', glow: .6 }); panel(6.3, 9, .3, 3.45, F + .04, '#ffffff', { cell: door, kind: 'gloss', glow: .6 }); panel(9.2, 11.4, .75, 3.3, F + .05, '#ffffff', { cell: P1 });
  for (const x of [12.5, 15.8]) { panel(x, x + 2.35, 1.35, 3.3, F + .04, '#ffffff', { cell: win, kind: 'gloss', glow: .45 }); box(x - .1, x + 2.45, 1.25, 1.35, F, F + .1, WHITE, fine); }
  for (const x of [4, 5.4, 10.3, 12.4, 13.7, 14.9, 16.1, 18.1]) { const y = x < 11.6 ? .24 : .05, z = F + .75, c = '#cfccb4'; box(x - .55, x + .55, y + .4, y + .47, z - .2, z + .2, c); box(x - .55, x + .55, y + .55, y + .9, z - .25, z - .19, c); for (const s of [-.4, .4]) box(x + s - .05, x + s + .05, y, y + .4, z - .16, z + .16, '#b3b09b', fine); }
  kit.lamp(7, 3.6, F + 1, 6); kit.lamp(-7.8, 3.2, F + .2, 5); T.stop(2.3, F, 18.9, F, 18.9, F + 1.1, 2.3, F + 1.4);

  // walls with bars, posters to the right, hoardings to the left
  const wall = (x0, x1) => { box(x0, x1, -.5, 2.35, F - .2, F, LILAC); panel(x0, x1, 2.35, 3.55, F - .1, '#ffffff', { kind: 'cut', cell: bars, su: 1, sv: 1.2 }); for (let x = x0; x <= x1 + .1; x += (x1 - x0) / Math.round((x1 - x0) / 4.6)) box(x - .17, x + .17, -.5, 2.5, F - .25, F + .08, LILAC); T.stop(x0, F - .25, x1, F - .25, x1, F + .1, x0, F + .1); };
  wall(18.9, 45); wall(-35, -17);
  [P1, P2, P1, P2].forEach((c, i) => panel(19.3 + i * 4.36, 23 + i * 4.36, .45, 2.35, F + .06, '#ffffff', { cell: c }));
  panel(-34, -26.2, .3, 4, F + .45, '#ffffff', { cell: P3 }); panel(-26.1, -18.2, .3, 3.9, F + .4, '#ffffff', { cell: P4 }); box(-34, -18.2, .25, 3.95, F + .3, F + .38, GREY);
  // plan of the grounds beyond the gate, trees behind the wall
  panel(-4.6, -2.2, 1.9, 3.7, F - 13, '#ffffff', { cell: kit.paint(96, 72, g => { g.fillStyle = '#eaf1f4'; g.fillRect(-3, -3, 102, 78); g.fillStyle = '#2f9ec6'; g.fillRect(-3, -3, 102, 11); g.fillRect(-3, 66, 102, 9); g.strokeStyle = '#6f8f76'; g.lineWidth = 3; for (let i = 0; i < 4; i++) g.strokeRect(14 + i * 17, 22 + i % 2 * 14, 13, 11); }) }); for (const x of [-4.4, -2.4]) box(x - .04, x + .04, 0, 1.9, F - 13.1, F - 13.02, GREY);
  const leaf = T.pic.leaves([70, 106, 40]); for (const [x, z, h, r] of [[-30, -8, 6.4, 3], [-23.5, -7.5, 7, 3.2], [-19, -9, 5.6, 2.4], [21, -11, 6, 3], [27, -9.5, 7, 3.2], [33, -11, 6.2, 3], [40, -9.5, 7.2, 3.3], [-13, -17, 7, 3], [10, -20, 7.5, 3.5], [-7, -26, 7.5, 3.6], [-1, -24, 6.5, 3.2], [4.5, -28, 8, 3.8], [-2.5, -34, 8.5, 4.2]]) T.tree(x, z, h, r, leaf, { n: 40, size: r * .8 });
  return T.root;
};
