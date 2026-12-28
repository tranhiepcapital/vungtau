// Places and heights from lines of sight. Guessed: backs, the north block of the hotel, windows of the villas. The two hanging posters of the market keep their colours only.
import { street } from '../streetfront.js';
import { drawLogo } from '../logo.js';
import { side } from '../tranhungdao.js';
export const logos = ['vietinbank-full-c'];

export default kit => {
  const T = street(kit), { box, panel, quad, cyl, slab, text, stop, roof } = T, small = kit.small, { root, lamp, lawn, E, W, S, N, board, put, grid, wall } = side(kit, T, 255);
  const white = '#f0f2f2', dark = '#2c3238', cream = '#f3f1e8';
  { // hotel: glass foot, orange canopy, six rows of white balconies
    const win = kit.paint(128, 96, g => { g.fillStyle = white; g.fillRect(-3, -3, 134, 102); g.fillStyle = dark; g.fillRect(14, 14, 58, 78); g.fillStyle = '#55636c'; g.fillRect(18, 18, 24, 74); g.fillRect(45, 18, 24, 74); g.fillStyle = '#8f999f'; g.fillRect(88, 14, 12, 78); });
    const gl = kit.paint(128, 96, g => { g.fillStyle = '#20272c'; g.fillRect(-3, -3, 134, 102); for (let i = 0; i < 4; i++) { g.fillStyle = ['#6f7f86', '#d9c48a', '#5e6e76', '#c7b27a'][i]; g.fillRect(3 + i * 32, 4, 27, 60); g.fillStyle = '#4b575d'; g.fillRect(3 + i * 32, 68, 27, 26); } });
    const side7 = kit.paint(96, 96, g => { g.fillStyle = '#f3f4f4'; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#5b656c'; g.fillRect(14, 26, 40, 42); g.fillStyle = '#8b98a0'; g.fillRect(17, 29, 34, 16); g.fillStyle = '#6b757b'; g.fillRect(70, 20, 10, 52); });
    W(232, 15.7, () => {
      const l = -22, r = 22; box(l, r, -.6, 27, -18, 0, white); box(l, r, 26.7, 27.9, -.3, .2, '#dfe3e4');
      grid(l + .3, r - .3, .1, 4.6, .03, gl, 5.5, 4.5, .8); grid(l + .3, r - .3, 5.2, 8.7, .03, gl, 5.5, 3.5, .7); box(l, r, 4.6, 5.2, -.1, .25, '#d9a24e');
      grid(l, r, 8.9, 26.6, .04, win, 4.4, 2.95, .25);
      for (let j = 0; j < 6; j++) for (let i = 0; i < 10; i++) { const x = l + 1.45 + i * 4.4, y = 8.95 + j * 2.95; box(x - 1.25, x + 1.25, y - .12, y + .1, 0, 1.15, '#fbfbfa'); panel(x - 1.2, x + 1.2, y + .1, y + .95, 1.1, '#565d63', { glow: .1 }); if (!small) { T.at(x, y, 0, Math.PI / 2, () => panel(-1.1, 0, .1, .95, 1.2, '#4b5258')); T.at(x, y, 0, -Math.PI / 2, () => panel(0, 1.1, .1, .95, 1.2, '#4b5258')); } }
      // canopy, folded like a tent, lit from below
      const a = -.5, b = 16.5, m = 4.5, y = 5; quad([a, y, .2], [m, y + 1.4, .2], [m, y + 1.7, 4.6], [a, y, 4.6], '#c9832a', { glow: .9 }); quad([m, y + 1.4, .2], [b, y + .3, .2], [b, y + .3, 4.6], [m, y + 1.7, 4.6], '#c9832a', { glow: .9 });
      quad([a, y + .45, 4.6], [m, y + 2.1, 4.6], [m, y + 1.85, .2], [a, y + .5, .2], '#e09a35', { glow: .4 }); quad([m, y + 2.1, 4.6], [b, y + .8, 4.6], [b, y + .8, .2], [m, y + 1.85, .2], '#e09a35', { glow: .4 });
      slab([[a, y - .05], [m, y + 1.6], [b, y + .25], [b, y + .8], [m, y + 2.15], [a, y + .5]], 4.55, 4.7, '#e39a34', { glow: .6 }); for (const x of [a + 1, b - 1]) box(x - .2, x + .2, 0, 5.3, 4, 4.4, '#ece7dc');
      for (const x of [2, 7, 12]) lamp(x, 4.6, 2.5);
      stop(l, -18, r, -18, r, 0, l, 0);
    });
    S(254, 25, () => { grid(-9, 6.2, 8.8, 26.6, .05, side7, 3.8, 2.95); });
    N(210, 25, () => grid(-6, 9, 13.4, 26.6, .05, side7, 3.8, 2.95));
    W(198, 16.5, () => { box(-12, 12, -.6, 13.4, -16, 0, '#e9ebeb'); grid(-11.7, 11.7, .1, 4.4, .03, gl, 4.7, 4.3, .8); grid(-11.7, 11.7, 5.4, 9, .03, gl, 4.7, 3.6, .6); box(-12.1, 12.1, 4.5, 5.3, -.1, .5, '#c9602f'); box(-12.1, 12.1, 9.1, 10, -.1, .5, '#c9602f'); panel(-11.6, 11.6, 10.2, 12.4, .03, '#5d6a72', { glow: .5 }); for (let x = -11.8; x < 12; x += 3.9) box(x, x + .3, 10, 12.6, -.1, .3, '#f4f4f2'); box(-12.3, 12.3, 12.6, 13.3, -1, .7, '#f4f4f2'); stop(-12, -16, 12, -16, 12, 0, -12, 0); });
  }
  W(277.8, 16.5, () => { // the white Petro House with its pediment, round balconies and balustrade
    const l = -21.2, r = 21.3, door = kit.paint(96, 96, g => { g.fillStyle = cream; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#d9d6ca'; for (let y = 0; y < 96; y += 12) g.fillRect(-3, y, 102, 1.4); g.fillStyle = '#fff'; g.fillRect(24, 14, 48, 84); g.fillStyle = '#8b98a0'; g.fillRect(29, 19, 18, 77); g.fillRect(50, 19, 18, 77); g.fillStyle = '#fff'; for (const y of [38, 58, 78]) g.fillRect(28, y, 42, 3); });
    const bal = T.bars('#fbfaf5', 8); box(l, r, -.6, 10.6, -17, 0, cream); for (const y of [3.5, 7, 10.4]) box(l - .1, r + .1, y, y + .28, -.1, .22, '#fbfaf5');
    for (const [a, b] of [[l, -7.2], [7.2, r]]) { grid(a, b, .1, 10.4, .03, door, 3.5, 3.45); box(a, b, 11.5, 11.65, -.1, .1, '#fbfaf5'); panel(a, b, 10.65, 11.55, .02, '#ffffff', { cell: bal, kind: 'cut', su: 1.6, sv: .9 }); panel(a, b, 10.65, 11.55, -.2, '#dedbd0');
      for (let i = 0; i < 4; i++) for (const y of [3.5, 7]) { const x = a + (b - a) * (i + .5) / 4; cyl(x, y - .18, y + .06, 0, 1.25, 1.3, small ? 8 : 12, '#fbfaf5'); cyl(x, y + .06, y + .85, 0, 1.2, 1.2, small ? 8 : 12, '#ffffff', { open: true, cell: bal, kind: 'cut' }); cyl(x, y + .85, y + .95, 0, 1.25, 1.25, small ? 8 : 12, '#fbfaf5'); T.ball(x + .3, y + 1, .7, .45, .3, .3, '#5f8a48', { n: 6, m: 4, fine: true }); }
      for (let i = 0; i <= 4; i++) { const x = a + (b - a) * i / 4; box(x - .22, x + .22, 0, 10.4, 0, .16, '#fbfaf5'); } }
    // portico
    box(-7.2, 7.2, 0, 10.6, -1, 1, cream); grid(-6.6, 6.6, .1, 7.6, 1.03, door, 3.3, 3.75); for (const x of [-6.6, -2.4, 2.4, 6.6]) { cyl(x, 0, 8.2, 1.7, .42, .36, small ? 8 : 12, '#fcfbf6'); box(x - .55, x + .55, 8.1, 8.5, 1.1, 2.3, '#fcfbf6'); box(x - .55, x + .55, -.4, .4, 1.1, 2.3, '#fcfbf6'); }
    box(-7.5, 7.5, 8.5, 10.4, 0, 2.3, '#fcfbf6'); text('PETRO HOUSE', 0, 8.9, 2.33, 10.5, 1.15, '#41586f'); box(-7.9, 7.9, 10.4, 10.75, -1, 2.7, '#fcfbf6'); slab([[-7.6, 10.75], [7.6, 10.75], [0, 13.6]], -1, 2.2, cream); for (const e of [-1, 1]) T.beam([e * 7.9, 10.8, 2.4], [0, 13.75, 2.4], .5, .3, '#fcfbf6');
    box(-3, 3, -.3, .35, 1, 3.6, '#d9d7cf'); stop(l, -17, r, -17, r, .2, l, .2);
  });
  E(249.5, 14, () => { // Chợ hải sản: light-blue shed, red letters standing on the edge of the roof
    const l = -8.5, r = 8.5, blue = '#74bde0'; box(l, r, -.6, 4.2, -18, -5, '#8fb9c8'); box(l, l + 1.7, -.6, 5, -5, 0, blue); box(r - 5.2, r - 4.9, -.6, 5, -5, 0, blue); box(l, r, 3.2, 5.1, -5, .1, blue); box(l, r, 5.1, 5.2, -18, .3, '#b9c9ce'); box(r - .2, r, -.6, 3.2, -5, 0, blue); panel(l + 1.7, r - .2, 0, 3.2, -4.9, '#2a3a44', { glow: .5 }); for (let i = 0; i < 5; i++) box(l + 2.2 + i * 2, l + 3.6 + i * 2, 0, .8, -3.6, -2.6, ['#2f62b0', '#9ccbe0'][i & 1]); for (const x of [-3.4, 0]) box(x, x + .14, 0, 3.2, -.2, -.05, '#d8e2e6');
    text('CHỢ HẢI SẢN VŨNG TÀU', -2.1, 5.25, .05, 11.6, 1.05, '#c3252c', { glow: .7 }); put(l + 1.7, 3.3, 3.35, 4.95, .13, board(600, 90, blue, [['Kính Chào Quý Khách', 300, 48, 50, '#2b4f9b', 420, 'center', 'italic bold']]));
    const vt = (y, t) => board(420, 120, '#eaf4f9', t, g => drawLogo(kit, g, 'vietinbank-full-c', [30, y, 360, 60])); put(3.5, r, 4.2, 5.6, .16, vt(30, [])); put(3.5, r, 3.2, 4.15, .16, board(420, 78, '#2f86c4', [['VIETINBANK XIN CHÀO', 210, 42, 34]])); put(l + .05, l + 1.6, 1.6, 3, .06, board(140, 120, '#eaf4f9', [], g => drawLogo(kit, g, 'vietinbank-full-c', [8, 30, 124, 60])));
    panel(3.7, r - .3, 0, 3.1, .02, '#5fa9cd', { glow: .2 }); for (let x = 4; x < 8.2; x += .5) panel(x, x + .06, .2, 3, .05, '#d9edf5');
    const food = kit.paint(64, 160, g => { g.fillStyle = '#e9f0ee'; g.fillRect(-3, -3, 70, 166); g.fillStyle = '#c8352f'; g.fillRect(4, 6, 56, 20); for (let i = 0; i < 4; i++) { g.fillStyle = ['#e08a2e', '#d9b23c', '#c9542e', '#7fa04a'][i]; g.beginPath(); g.arc(32, 46 + i * 30, 12, 0, 7); g.fill(); } }); put(l + 1.75, l + 2.9, .3, 3.1, .15, food, .5); T.at(l - 2.4, 0, 2.4, .5, () => { put(-.7, .7, .3, 3, 0, food, .3); box(-.75, .75, .1, 3.05, -.08, -.02, '#7c8488'); });
    for (const x of [-7, -1, 5]) T.beam([x, 5.1, -.2], [x, 6.4, .7], .05, .05, '#7c8488', { fine: true }); quad([l - 2.6, 2.4, 2.6], [l + 1.8, 2.4, 2.6], [l + 1.8, 2.9, .1], [l - 2.6, 2.9, .1], '#3c4aa0'); quad([l + 1.8, 2.38, 2.6], [l - 2.6, 2.38, 2.6], [l - 2.6, 2.88, .1], [l + 1.8, 2.88, .1], '#343f86'); stop(l, -18, r, -18, r, -5, l, -5); lamp(-3, 3, .4, 6, false);
  });
  const villa = (s, w, h, shutter, tile, wallCol) => E(s, 23, () => { // two-storey villa, tiled hipped roof, shutters
    const win = T.window(wallCol, { glass: shutter, w: .4, h: .56, bars: 1 }), o = [win, 2.7, h / 2, .1]; box(-w / 2, w / 2, -.6, h, -10, 0, wallCol); grid(-w / 2, w / 2, 0, h, .03, ...o); for (const e of [-1, 1]) T.at(e * w / 2, 0, -5, e * Math.PI / 2, () => grid(-5, 5, 0, h, .03, ...o)); box(-w / 2 - .1, w / 2 + .1, h / 2 - .1, h / 2 + .12, -10, .15, '#fbfaf5'); roof(-w / 2 - .9, w / 2 + .9, -10.9, .9, h, 2.2, tile); stop(-w / 2, -10, w / 2, -10, w / 2, 0, -w / 2, 0);
  });
  villa(225.5, 13, 6, '#6f93b4', '#a8432f', '#ece3cf'); villa(295.5, 11, 6.2, '#9fc6d4', '#8a4a3a', '#efeeea');
  { // low walls: fenced one with pillars, tall whitewashed one round the corner of Ba Cu
    E(222, 12, () => T.fence(-17, 16, 0, { base: .7, h: 1.8, post: 3.3, w: .4, col: '#efece2', cell: T.bars('#f2f2ee', 10) })); E(215, 11.4, () => { box(-2.2, 2.2, 1.3, 2.4, -.1, .02, '#1f4f9c'); for (const x of [-2, 2]) box(x - .05, x + .05, 0, 1.4, -.08, 0, '#8d9599'); });
    wall(302, 312.4, -10, 2.3, '#e8e6df'); T.at(312.4 - 255, T.land(57, -22), -22, Math.PI / 2, () => { box(-12, 12, -.6, 2.3, -.1, .1, '#e8e6df'); for (let x = -12; x <= 12; x += 3) box(x - .16, x + .16, -.6, 2.45, -.16, .16, '#efeee8'); stop(-12, -.2, 12, -.2, 12, .2, -12, .2); }); E(287, 10, () => { box(-1.5, 15, -.6, .5, -.1, .1, '#d9d6cc'); for (let x = -1.5; x < 15; x += 3.2) box(x - .2, x + .2, -.6, 2, -.2, .2, '#e8e6df'); });
  }
  lawn([[176, 233], [260, 307]], -1); lawn([[187, 208], [287, 312]], 1);
  return root;
};
