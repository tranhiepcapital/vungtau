// Places and heights from lines of sight. Guessed: backs, number of columns of the frame. The green net and the site fence round the frame are left out.
import { street } from '../streetfront.js';
import { towers } from '../towers.js';
import { drawLogo } from '../logo.js';
import { side } from '../tranhungdao.js';
import { S0, P } from './plan.js';
export const logos = ['bidv-full-w', 'eximbank-word-w', 'eximbank-word-c'];

export default kit => {
  const T = street(kit), { box, panel, quad, text, stop, beam } = T, small = kit.small, { root, lamp, lawn, E, W, N, S, board, put, grid, shut, block, local } = side(kit, T, S0), { walls, out } = towers(T, kit);
  { // BIDV: cream tower with a broken front, turquoise ribbons of glass, white blades, brown granite foot
    const L = local(P.bidv), cream = '#e9dfc6', gran = '#6a5a52';
    const stone = kit.paint(96, 96, g => { g.fillStyle = gran; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#574a44'; for (let y = 0; y < 96; y += 16) g.fillRect(-3, y, 102, 1.6); for (let x = 0; x < 96; x += 32) g.fillRect(x, -3, 1.6, 102); });
    const rib = kit.paint(128, 64, g => { g.fillStyle = '#3f9fa3'; g.fillRect(-3, -3, 134, 70); const q = g.createLinearGradient(0, 0, 128, 64); q.addColorStop(0, '#8fdce0'); q.addColorStop(.5, '#57b9c0'); q.addColorStop(1, '#2f8b92'); g.fillStyle = q; g.fillRect(0, 2, 128, 60); g.fillStyle = '#e8f3f1'; for (const x of [0, 42, 85]) g.fillRect(x, 0, 2.4, 64); g.fillStyle = '#d5ebe9'; g.fillRect(0, 44, 128, 2); });
    block(P.bidv, -.6, 23.4, cream); T.plan(out(L, .7), 23.1, 23.6, '#f3ecd9'); T.plan(out(L, 3), 4.1, 4.6, '#d8d0bd'); T.plan(out(L, 2.7), 4.04, 4.1, '#b9b3a5');
    walls(L).slice(0, 3).forEach((w, i) => w.on(k => { const l = -k / 2, r = i < 2 ? k / 2 : -k / 2 + 9.5;
      grid(l, i < 2 ? k / 2 : k / 2, -.4, 4.05, .04, stone, 3, 3); panel(l, r, 5.4, 8, .12, '#1f6f6a', { glow: .25 }); grid(l, r, 5.4, 8, .14, rib, 5, 2.6, .25);
      box(l, r, 8.4, 10, -.1, .3, '#0c6a5e');
      for (let j = 0; j < 4; j++) { const y = 10.6 + j * 3.1; grid(l, r, y, y + 2, .12, rib, 5, 2, .3); box(l, r, y - .18, y, 0, .32, '#f6f3ea'); for (const e of [.35, .7]) box(l, r, y + 2.05 + e * .35, y + 2.12 + e * .35, .3, .55 + e * .4, '#fbfaf4'); }
      box(l - .06, l + .3, 4.6, 23, 0, .36, '#f3ecd9'); }));
    const green = walls(L)[0]; green.on(k => { put(-k / 2 + .4, k / 2 - .2, 8.45, 9.95, .33, board(700, 118, '#0c6a5e', [['NGÂN HÀNG TMCP ĐẦU TƯ VÀ PHÁT TRIỂN VIỆT NAM', 462, 60, 25, '#dcefe9', 430]], g => { if (!drawLogo(kit, g, 'bidv-full-w', [14, 14, 215, 90])) { g.fillStyle = '#fff'; g.font = '900 80px Arial'; g.fillText('BIDV', 20, 88); } }), .9);
      // steps up to a deep doorway, green board over it
      for (let i = 0; i < 5; i++) box(-3.4, 1.6, -.4, 1.2 - i * .22, .02, .5 + i * .36, '#7d6c62'); panel(-3.2, 1.4, 1.2, 3.6, .1, '#22403c', { glow: .55 }); put(-3.6, 3.6, 3.1, 4, 1.4, board(620, 78, '#0c6a5e', [], g => drawLogo(kit, g, 'bidv-full-w', [16, 10, 200, 58])), .9); for (const x of [-4.4, 2.6]) box(x - .35, x + .35, -.4, 4.1, 1.6, 2.3, gran); panel(-4.9, -3.7, .4, 3.7, .08, '#174f49', { glow: .4 }); });
    walls(L)[1].on(k => { box(-3.2, .2, -.3, .25, 2.2, 5, '#2a2e30'); box(-3, 0, .25, 2.7, 2.4, 4.8, '#0d6f62'); panel(-2.6, -.4, .4, 2.2, 4.83, '#9fd0c8', { glow: .9 }); box(-3.4, .4, 2.7, 3.2, 2.1, 5.2, '#0f7d6e'); put(-3.2, .2, 2.72, 3.18, 5.23, board(300, 42, '#0f7d6e', [['ATM', 240, 22, 30]], g => drawLogo(kit, g, 'bidv-full-w', [10, 5, 130, 32]))); quad([.6, 3.1, 4.4], [4, 3.1, 4.4], [4, 4, 2.6], [.6, 4, 2.6], '#d9ddd9'); T.stop(-3.4, 2.1, .4, 2.1, .4, 5.2, -3.4, 5.2); lamp(-1.5, 2.6, 5, 5, false); });
    walls(L)[2].on(k => { for (let x = -k / 2 + 1; x < k / 2 - 2; x += 4.2) { panel(x, x + 2.8, 1, 3.4, .08, '#1d4b47', { glow: .35 }); } for (let y = 10.6; y < 22; y += 3.1) for (const x of [3.4, 6]) panel(x, x + 1, y + .3, y + 1.7, .04, '#4b8a8c'); });
    N(433, -14.8, () => { for (let y = 6; y < 22; y += 3.1) panel(-.5, .1, y, y + 1.8, .05, '#cbbf9e'); });
    E(433.2, 8.6, () => { box(-1.2, 1.4, 0, 2.4, -1.6, 0, '#e8ebea'); panel(-1, 1.2, .3, 1.5, .02, '#1f3f86'); box(-1.4, 1.6, 2.4, 2.55, -1.8, .2, '#cfd4d3'); }); T.stop(...L.flat());
    E(431.2, 8, () => { const stain = kit.paint(96, 128, g => { g.fillStyle = '#b3a68c'; g.fillRect(-3, -3, 102, 134); for (let i = 0; i < 26; i++) { g.fillStyle = ['#5d584f55', '#8a7a5f55', '#d8cdb355'][i % 3]; g.fillRect(i * 29 % 90, i * 41 % 110, 6 + i % 9, 14 + i % 23); } g.fillStyle = '#3c3a36'; g.fillRect(16, 34, 64, 6); g.fillRect(16, 46, 64, 6); }); box(-1.7, 1.7, -.6, 6, -12, 0, '#a39a88'); put(-1.7, 1.7, 0, 6, .03, stain, 0); T.slab([[-1.7, 6], [1.7, 6], [.6, 7.6], [-1.7, 7]], -.3, 0, '#a89a7c'); panel(-1.5, 1.5, 0, 2.6, .05, '#3b3d3e'); stop(-1.7, -12, 1.7, -12, 1.7, 0, -1.7, 0); });
  }
  { // Eximbank: blue glass box with a rounded corner, louvred white crown
    const name = (w, h, bg, file, fg, [x, y, a, b], more) => board(w, h, bg, [], g => { more?.(g); if (!drawLogo(kit, g, file, [x, y, a, b])) { g.fillStyle = fg; g.font = `900 ${b}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EXIMBANK', x + a / 2, y + b / 2, a); } });
    const L = local(P.exim), glass = kit.paint(96, 96, g => { const q = g.createLinearGradient(0, 0, 96, 96); q.addColorStop(0, '#4a80bd'); q.addColorStop(1, '#1d4478'); g.fillStyle = q; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#15396d'; for (const x of [0, 48]) g.fillRect(x, -3, 2, 102); g.fillRect(-3, 48, 102, 2); }), ribs = kit.paint(32, 64, g => { g.fillStyle = '#e9eef2'; g.fillRect(-3, -3, 38, 70); g.fillStyle = '#a9b6c1'; for (let y = 0; y < 64; y += 10) g.fillRect(-3, y, 38, 3); });
    block(P.exim, -.6, 13.4, '#2a5a94'); T.plan(out(L, .9), 4.6, 6.7, '#173f86');
    walls(L).slice(0, 4).forEach(w => w.on(k => { grid(-k / 2, k / 2, 6.8, 11.9, .05, glass, 2.4, 2.4, .2); grid(-k / 2, k / 2, 11.9, 13.5, .12, ribs, 2, 1.6, .1); }));
    W(484.2, 16.3, () => { panel(-8.8, 8.8, 0, 4.5, .04, '#28343e', { glow: .5 }); for (let x = -8.6; x < 9; x += 2.9) { box(x, x + .22, -.4, 4.6, 0, .2, '#dfe4e8'); } put(3, 8.6, .2, 3.6, .08, shut, .1); put(-8.4, 8.4, 4.75, 6.6, .93, name(900, 100, '#173f86', 'eximbank-word-w', '#fff', [40, 12, 520, 60], g => { g.fillStyle = '#b9c6de'; g.fillRect(84, 80, 432, 5); }), 1); put(.6, 6.4, 12.1, 13.2, .2, name(420, 80, '#e9eef2', 'eximbank-word-c', '#2f7fd0', [10, 8, 400, 64]), .3); lamp(0, 4.3, 1.6, 6, false);
      T.at(-9, 0, .7, Math.PI / 2, () => { for (const e of [1, -1]) T.at(0, 0, 0, e > 0 ? 0 : Math.PI, () => put(-.6, .6, 8.6, 12.6, .08, kit.paint(64, 210, g => { g.fillStyle = '#1f3f8c'; g.fillRect(-3, -3, 70, 216); g.save(); g.translate(32, 105); g.rotate(-Math.PI / 2); if (!drawLogo(kit, g, 'eximbank-word-w', [-98, -16, 196, 32])) { g.fillStyle = '#fff'; g.font = '900 34px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EXIMBANK', 0, 0, 196); } g.restore(); }), .8)); }); });
    T.stop(...L.flat());
  }
  { // seven bare floors on grey columns
    const [a, b, c, d] = [411 - S0, 446 - S0, 17, 36], g = '#a9a8a3', y0 = T.land((a + b) / 2, c); T.at(0, y0, 0, 0, () => { box(a + 6, b - 14, -.6, 20.6, c + 7, d - 1, '#6f6e6a');
      for (let j = 0; j < 7; j++) { const y = 3.4 + j * 3; box(a, b, y - .45, y, c, d, g); if (j < 6) for (const [p, q] of [[a + 1, a + 9], [b - 10, b - 4]]) box(p, q, y, y + .9, c + .1, c + .3, '#94938e'); }
      for (let i = 0; i <= 5; i++) for (const z of [c, d - .6]) box(a + i * 6.88, a + i * 6.88 + .6, -.6, 21, z, z + .6, g); for (const z of [c + 6, c + 12]) for (const x of [a, b - .6]) box(x, x + .6, -.6, 21, z, z + .6, g); });
    stop(a, c, b, c, b, d, a, d);
  }
  lawn([[408, 449], [467, 474]], 1);
  return root;
};
