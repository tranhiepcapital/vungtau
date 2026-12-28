// 3140140016153713, 2269820666774999, 4248395568762964, 1929864844454414,
// 2119022405278412 (2025-06-22): timber-style gate with tiled roof and lettering,
// two low side gates, folding gate, ticket booth, raised pavilion with steps,
// green board above a rubble wall, red electric car. The banner for 30/4/2025 is
// left out (dated). Sizes judged from the angles (about 0.5 m), place about 5 m:
// the photos lie west of the mapped road. Guessed: rear sides, pavilion inside.
import { tools } from '../nhathovungtau/build.js';

export default kit => {
  const T = tools(kit, kit.site.turn), { box, panel, beam, quad, at, land } = T, fine = { fine: true };
  const WOOD = '#4d2a22', DARK = '#34201a', STONE = '#c9c1b3', TILE = '#94634d';
  const tile = T.pic.tile(), rubble = T.pic.stone([140, 128, 108], 46, '#8b8272');
  const mid = g => { g.textAlign = 'center'; g.textBaseline = 'middle'; }, fit = (g, t, x, y, w, s, f = 'bold') => { g.font = `${f} ${s}px "Helvetica Neue", Arial, sans-serif`; g.save(); g.translate(x, y); g.scale(Math.min(1, w / g.measureText(t).width), 1); g.fillText(t, 0, 0); g.restore(); };
  const name = kit.paint(640, 80, g => { g.clearRect(-4, -4, 648, 88); mid(g); g.lineWidth = 7; g.strokeStyle = '#f0dcc8'; for (const [t, x, w, c] of [['HỒ MÂY PARK', 190, 350, '#8e3a2c'], ['WELCOME', 510, 236, '#12866c']]) { g.font = 'bold 52px "Helvetica Neue", Arial, sans-serif'; g.save(); g.translate(x, 47); g.scale(Math.min(1, w / g.measureText(t).width), 1); g.strokeText(t, 0, 0); g.fillStyle = c; g.fillText(t, 0, 0); g.restore(); } });
  const booth = kit.paint(300, 60, g => { g.fillStyle = '#f2f2ee'; g.fillRect(-3, -3, 306, 66); mid(g); g.fillStyle = '#c62f33'; fit(g, 'QUẦY BÁN VÉ', 150, 32, 280, 50); });
  const price = kit.paint(150, 150, g => { g.fillStyle = '#e9edf0'; g.fillRect(-3, -3, 156, 156); g.fillStyle = '#2a7fc0'; g.fillRect(8, 6, 134, 34); g.fillStyle = '#58727f'; g.fillRect(8, 46, 134, 48); g.fillStyle = '#9db7c0'; g.fillRect(12, 50, 60, 40); g.fillStyle = '#2f93cc'; g.fillRect(-3, 100, 156, 53); mid(g); g.fillStyle = '#fff'; fit(g, 'GIÁ VÉ TRỌN GÓI', 75, 22, 118, 18); g.globalAlpha = .7; for (const x of [14, 80]) g.fillRect(x, 110, 56, 28); });
  const green = kit.paint(420, 170, g => { g.fillStyle = '#1f8653'; g.fillRect(-3, -3, 426, 176); g.fillStyle = '#5a2c78'; g.fillRect(-3, 158, 426, 15); g.fillRect(6, 6, 54, 30); mid(g); g.fillStyle = '#f4f6ee'; fit(g, 'DU LỊCH HỒ MÂY PARK', 240, 28, 330, 36, 'italic bold'); fit(g, 'HỒ MÂY PARK', 33, 21, 46, 11); g.fillStyle = '#f0dc5a'; fit(g, 'THAM QUAN VUI CHƠI TẠI HỒ MÂY PARK', 210, 56, 330, 15); for (let i = 0; i < 18; i++) { g.fillStyle = ['#7fa7b8', '#b79a6d', '#6c8f5c', '#a4574b', '#c9cfc6'][i * 7 % 5]; g.fillRect(16 + i % 6 * 66, 72 + (i / 6 | 0) * 28, 58, 23); } });
  const fold = kit.paint(128, 128, g => { g.clearRect(-4, -4, 136, 136); for (let i = 0; i < 8; i++) { g.fillStyle = '#7e8587'; g.fillRect(i * 16 + 2, 4, 11, 122); g.fillStyle = '#d8dcdc'; g.fillRect(i * 16 + 4, 4, 5, 122); } g.fillStyle = '#9ea5a6'; for (const y of [10, 62, 112]) g.fillRect(-2, y, 132, 5); });
  // tiled roof, ridge along x: hollow slopes, eaves that turn up at the ends
  const roof = (x0, x1, z, d, ye, yr, lift = .3) => { const n = 6, S = [[1.06, 0], [.5, .42], [0, 1]], p = (i, j, s) => { const u = i / n, e = Math.abs(2 * u - 1) ** 3 * lift; return [x0 + (x1 - x0) * u + (2 * u - 1) * (j ? 0 : .12), ye + (yr - ye) * S[j][1] + e * (1.2 - S[j][1] * .5), z + s * d * S[j][0]]; };
    for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const o = { cell: tile, su: 1.6, sv: 1.6 }; quad(p(i, j, 1), p(i + 1, j, 1), p(i + 1, j + 1, 1), p(i, j + 1, 1), TILE, o); quad(p(i + 1, j, -1), p(i, j, -1), p(i, j + 1, -1), p(i + 1, j + 1, -1), TILE, o); }
    for (let i = 0; i < n; i++) { beam(p(i, 2, 1), p(i + 1, 2, 1), .22, .2, '#7d5140'); for (const s of [-1, 1]) { beam(p(i, 0, s), p(i + 1, 0, s), .1, .16, WOOD); quad(...[p(i, 0, s), p(i, 2, 1), p(i + 1, 2, 1), p(i + 1, 0, s)].map(([a, b, c]) => [a, b - .1, c])[s > 0 ? 'slice' : 'reverse'](), DARK); } }
    for (const i of [0, n]) { const e = i ? -.35 : .35, a = p(i, 0, 1), b = p(i, 0, -1), c = p(i, 2, 1); T.tris([a, b, c, b, a, c].map(q => T.V(q[0] + e, q[1] - .06, q[2])), WOOD); } };
  const post = (x, z, h, w = .34, b = .9) => { const y = land(x, z); box(x - w * 1.25, x + w * 1.25, y - .5, y + .35, z - w * 1.25, z + w * 1.25, STONE); box(x - w * .8, x + w * .8, y + .35, y + b, z - w * .8, z + w * .8, WOOD); box(x - w / 2, x + w / 2, y + b, h, z - w / 2, z + w / 2, WOOD); T.post(x, z, w); };

  const tar = kit.paint(128, 128, g => { g.fillStyle = '#8b8b8a'; g.fillRect(-3, -3, 134, 134); for (let i = 0; i < 900; i++) { const v = T.r(108, 168) | 0; g.fillStyle = `rgb(${v},${v},${v - 3})`; g.fillRect(T.r(0, 127), T.r(0, 127), 1.6, 1.6); } });
  T.drape([[-6.4, -5], [4.8, -5], [4.8, 19], [-6.4, 19]], .07, '#a6a5a2', { cell: tar, su: 4 });

  // main gate
  for (const x of [-3.2, 3.2]) { post(x, 1, 5.5); post(x, -1, 5.5); box(x - .1, x + .1, 4.5, 4.75, -1.7, 1.7, WOOD); }
  for (const z of [-1, 1]) { box(-4, 4, 5.15, 5.5, z - .15, z + .15, WOOD); box(-3.2, 3.2, 4.55, 4.75, z - .1, z + .1, DARK); for (let i = 0; i < 9; i++) box(-2.9 + i * .72, -2.84 + i * .72, 4.75, 5.15, z - .05, z + .05, DARK, fine); }
  roof(-4.5, 4.5, 0, 2.1, 5.6, 7.3, .38); box(-3.9, 3.9, 5.75, 5.9, 2.2, 2.32, WOOD); panel(-3.85, 3.85, 5.8, 6.75, 2.36, '#ffffff', { kind: 'cut', cell: name, glow: .5 }); for (const x of [-3, 0, 3]) beam([x, 5.8, 1.6], [x, 5.8, 2.3], .08, .08, WOOD);
  // side gates
  for (const s of [-1, 1]) { for (const x of [4.3, 6.1]) for (const z of [-.8, .8]) post(s * x, z, 3.75, .24, .7); for (const z of [-.8, .8]) box(s * 5.2 - 1.3, s * 5.2 + 1.3, 3.45, 3.7, z - .1, z + .1, WOOD); roof(s * 5.2 - 1.55, s * 5.2 + 1.55, 0, 1.5, 3.8, 4.95, .22); }
  { const y = land(4.7, .9); panel(3.6, 6.6, y + .1, y + 1.95, 1.35, '#ffffff', { kind: 'cut', cell: fold, su: 1, sv: 1.85 }); box(3.35, 3.7, y, y + 2, 1.1, 1.5, '#a9afb0'); T.stop(3.4, 1.2, 6.8, 1.2, 6.8, 1.5, 3.4, 1.5); }

  // ticket booth
  at(-4.4, land(-4.4, 6), 6, 0, () => { box(-1.05, 1.05, -.3, 2.6, -1.05, 1.05, '#dfe5e8'); for (let k = 0; k < 4; k++) at(0, 0, 0, k * Math.PI / 2, () => { panel(-1, 1, .15, 2.55, 1.07, '#ffffff', { cell: price, glow: .3 }); panel(-1.3, 1.3, 2.62, 3.15, 1.33, '#ffffff', { cell: booth, glow: .5 }); }); box(-1.3, 1.3, 2.58, 3.12, -1.3, 1.3, '#eceeea'); }); T.stop(-5.5, 4.9, -3.3, 4.9, -3.3, 7.1, -5.5, 7.1);
  // raised pavilion
  { const y = land(-9.8, 2.4) + .75; box(-13, -6.6, y - 1.6, y, -3.2, 2.2, '#9d9184'); box(-13, -6.6, y - .06, y + .02, -3.2, 2.2, '#8e5140'); for (let i = 0; i < 4; i++) box(-11.6, -7.4, y - 1.6, y - .18 * (i + 1), 2.2 + i * .34, 2.55 + i * .34, i % 2 ? '#a59c8f' : '#b3aa9c');
    for (const x of [-12.8, -9.8, -6.9]) for (const z of [-3, 2]) box(x - .13, x + .13, y, y + 2.75, z - .13, z + .13, WOOD); box(-9.8, -6.9, y, y + .95, -3, -.6, '#b9bec4'); box(-9.8, -6.9, y + .95, y + 2.75, -3, -.6, WOOD); panel(-9.4, -7.4, y + 1.1, y + 2.3, -.57, '#7f9a98', { glow: .5 }); for (const z of [-3, 2]) box(-13, -6.7, y + 2.6, y + 2.8, z - .1, z + .1, WOOD); box(-12.8, -9.8, y + .85, y + .93, 1.95, 2.05, WOOD); roof(-13.6, -6.2, -.5, 3.3, y + 2.8, y + 4.3, .25); T.stop(-13, -3.2, -6.6, -3.2, -6.6, 2.2, -13, 2.2); }
  // rubble wall with the green board, on the uphill side
  T.kerb([[5.3, 1.9], [5.5, 7], [5.9, 13], [6.2, 18.5]], .75, .85, '#ffffff', { cell: rubble }); T.kerb([[5.3, 1.9], [5.5, 7], [5.9, 13], [6.2, 18.5]], .82, .1, '#cfc4ae', { y: .85, down: 0 }); T.stop(5, 1.9, 5.6, 18.5, 6.5, 18.5, 5.8, 1.9);
  at(6.5, land(6.5, 7), 7, -1.35, () => { panel(-3.7, 3.7, .95, 3.35, .05, '#ffffff', { cell: green, glow: .2 }); quad([3.7, .95, -.03], [-3.7, .95, -.03], [-3.7, 3.35, -.03], [3.7, 3.35, -.03], '#8f9694'); for (const x of [-3.5, 0, 3.5]) box(x - .05, x + .05, -.5, 3.3, -.12, -.03, '#7d8583'); });
  T.kerb([[-6.8, 3.9], [-6.9, 11], [-7, 18.5]], .6, .5, '#ffffff', { cell: rubble });

  // red electric car waiting on the left
  at(-5.1, land(-5.1, 14.5), 14.5, 0, () => { const R = '#b3221f', g = { kind: 'gloss' }; box(-.75, .75, .35, .85, -2, 1.5, R, g); box(-.45, .45, .4, 1, 1.4, 2.1, R, g); box(-.85, .85, .3, .38, -2.1, 2, '#d9d9d4'); for (const z of [-1.8, -.9, 0]) { box(-.68, .68, .85, 1, z, z + .5, '#7a4633'); box(-.68, .68, 1, 1.4, z - .06, z + .06, '#7a4633'); } for (const x of [-.7, .7]) for (const z of [-1.95, -.5, 1.3]) box(x - .03, x + .03, .8, 2.05, z - .03, z + .03, '#2c2c2c'); box(-.9, .9, 2.05, 2.12, -2.2, 1.7, R); box(-.7, .7, 2.12, 2.22, -2, 1.5, '#c43a32'); for (const x of [-.78, .78]) for (const z of [-1.4, 1.45]) T.put(new kit.THREE.CylinderGeometry(.32, .32, .16, 10).rotateZ(Math.PI / 2).translate(x, .32, z), '#1c1d1f'); T.stop(-.9, -2.2, .9, -2.2, .9, 2.1, -.9, 2.1); });
  kit.lamp(0, 5.2, 1.6, 7); kit.lamp(-4.4, 2.9, 7.6, 5); kit.lamp(-8.5, 3, 1.5, 5);
  return T.root;
};
