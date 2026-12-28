// Seen: white guard house with a tiled hip roof, red frame letters LẨU CÁ ĐUỐI with a bowl for one letter and green Vũng Tàu, black board Cơm niêu Rau tập tàng 2, yellow and green letters Cơm niêu Vũng Tàu; east: villa walls (white with slate fields, brown pickets),
// then the long cream wall with ochre panels on stone and the clipped green bank behind it; green sheet fence with BÃI GIỮ XE. Guessed: heights; the bank is given one even shape. Addresses and telephone numbers are left out.
import { yard } from '../yardwall.js';
import { street } from '../vothisau.js';
import { BEND } from './plan.js';
export default kit => {
  const T = yard(kit), { box, panel, quad, pic, sign, text, stop } = T, { wall, on, way, loc } = street(T, kit), stone = pic.rubble(), white = '#f0f1ee';
  // the wall round the gardens of the temple
  const pane = kit.paint(256, 128, g => { g.fillStyle = '#e3d5ad'; g.fillRect(-3, -3, 262, 134); g.fillStyle = '#c9b47e'; g.fillRect(-3, 104, 262, 5); g.fillRect(-3, 18, 262, 4); for (const [x, w] of [[16, 62], [178, 62], [98, 60]]) { g.fillStyle = '#f0e6c8'; g.fillRect(x - 5, 36, w + 10, 58); g.fillStyle = '#a8874f'; g.beginPath(); g.moveTo(x + 8, 42); g.lineTo(x + w - 8, 42); g.lineTo(x + w, 50); g.lineTo(x + w, 80); g.lineTo(x + w - 8, 88); g.lineTo(x + 8, 88); g.lineTo(x, 80); g.lineTo(x, 50); g.fill(); } g.fillStyle = '#5f6a58'; g.beginPath(); g.moveTo(128, 8); g.lineTo(146, 24); g.lineTo(128, 34); g.lineTo(110, 24); g.fill(); });
  const o = { base: .45, stone, cap: '#cdb98a', fence: 1.3, bay: 3.4, cell: () => pane, post: { w: .36, h: .22, col: '#e3d092', cap: '#c9a95e' }, depth: .3 }, bend = BEND.map(([x, z]) => [x - kit.site.at[0], z - kit.site.at[1]]).reverse();
  wall(1952, 2102, 10.9, o); T.run(bend, o); T.run([loc(1950, 22), loc(1950.4, 14), loc(1952, 10.9)].reverse(), o);
  const lawn = kit.paint(128, 128, g => { g.fillStyle = '#6f9a3c'; g.fillRect(-3, -3, 134, 134); for (let i = 0; i < 500; i++) { g.fillStyle = ['#7fae45', '#628c34', '#8dba50'][i % 3]; g.fillRect(i * 47 % 131, i * 83 % 131, 3, 2); } });
  const P = (s, off, h) => { const [x, z] = loc(s, off); return [x, T.land(x, z) + h, z]; }, H = s => 2.3 * Math.min(1, (s - 1953) / 14, (2101 - s) / 14);
  for (let i = 0; i < 12; i++) { const a = 1953 + i * 12.33, b = a + 12.33, lift = (s, k) => Math.max(.1, H(s) * k); for (const [u, v, h, k] of [[11.4, 16, .35, .7], [16, 21, .7, 1], [21, 27, 1, .8], [27, 33.6, .8, 0]]) quad(P(b, u, lift(b, h)), P(a, u, lift(a, h)), P(a, v, lift(a, k)), P(b, v, lift(b, k)), '#ffffff', { cell: lawn, su: 6 }); }
  // east: villa walls
  const field = kit.paint(256, 128, g => { g.fillStyle = white; g.fillRect(-3, -3, 262, 134); g.fillStyle = '#3d4246'; g.fillRect(26, 22, 204, 90); g.fillStyle = '#4d5357'; for (let i = 0; i < 24; i++) g.fillRect(30 + i * 53 % 190, 26 + i * 31 % 80, 20, 8); g.fillStyle = white; for (let x = 26; x < 230; x += 17) { g.beginPath(); g.arc(x + 8, 22, 7, 0, 3.2); g.fill(); } });
  const slats = kit.paint(192, 128, g => { g.fillStyle = '#3b2a24'; g.fillRect(-3, -3, 198, 134); g.fillStyle = '#7a4a39'; for (let i = 0; i < 15; i++) g.fillRect(i * 13 + 2, 10, 7, 108); g.fillStyle = '#d9d6cb'; g.fillRect(-3, -3, 198, 9); g.fillRect(-3, 119, 198, 12); });
  wall(1886, 1931, 11.6, { base: .7, stone, cap: white, fence: 1.45, bay: 3, cell: () => field, post: { w: .4, h: .08, col: white, cap: white } }); wall(1876.4, 1886, 11.6, { base: 1.7, stone, cap: '#8c857a', fence: 1.05, bay: 3.2, cell: () => slats, post: { w: .34, h: .06, col: '#8c857a' } }); wall(1845, 1872, 11.6, { base: .55, col: '#728b79', cap: '#d9d6cb', fence: .95, bay: 2.7, cell: () => pic.bars('#608066', 10, 8), post: { w: .34, h: .06, col: '#e3e0d6' } });
  on(1872, 1876.4, 11.6, (l, r) => { box(l, r, 0, .9, -.05, .05, '#6f8a6b'); panel(l, r, .9, 2.4, 0, '#ffffff', { cell: pic.bars('#7d8f7a', 12, 7), kind: 'cut', su: 2.2, sv: 1.5 }); stop(l, -.1, r, -.1, r, .1, l, .1); });
  // west: guard house and the frame with the letters
  on(1889.5, 1896, -14.6, (l, r) => { box(l, r, -.4, 2.6, -5.6, 0, '#eceff1'); box(l - .5, r + .5, 2.6, 2.95, -6.1, .5, '#dfe3e5'); const y = 2.95, h = 4.55, m = -2.8, e = [[l - .2, .2], [r + .2, .2], [r + .2, -5.8], [l - .2, -5.8]]; for (let i = 0; i < 4; i++) { const [a, b] = e[i], [c, d] = e[(i + 1) % 4]; T.tris([T.V(a, y, b), T.V(c, y, d), T.V(0, h, m)], ['#b4553a', '#9d4830'][i % 2]); } panel(-.8, .5, .9, 2, .02, '#4d565c'); panel(r - .9, r - .2, 1.8, 2.1, .02, '#2f3f86'); });
  on(1896.5, 1913, -14, (l, r) => {
    for (let i = 0; i <= 5; i++) box(l + i * (r - l) / 5 - .05, l + i * (r - l) / 5 + .05, 0, 7.4, -.35, -.25, '#6c6f72'); for (const y of [3.5, 5, 7.3]) box(l, r, y, y + .07, -.35, -.28, '#6c6f72');
    text('L', l + .8, 6, 0, 1.3, 2.2, '#cf2338', { glow: .9 }); const bowl = kit.paint(128, 128, g => { g.clearRect(-3, -3, 134, 134); g.fillStyle = '#d9d2c4'; g.beginPath(); g.arc(64, 74, 48, 0, 7); g.fill(); g.fillStyle = '#c9803a'; g.beginPath(); g.arc(64, 70, 38, 0, 7); g.fill(); for (let i = 0; i < 9; i++) { g.fillStyle = ['#5f9a3f', '#f0e3c0', '#c23b2c'][i % 3]; g.fillRect(40 + i * 17 % 48, 48 + i * 13 % 40, 11, 8); } g.fillStyle = '#cf2338'; g.fillRect(56, 4, 16, 10); }); panel(l + 1.5, l + 3.5, 5.1, 7.3, 0, '#ffffff', { cell: bowl, kind: 'cut', glow: .7 });
    text('U CÁ ĐUỐI', l + 7.4, 6, 0, 7.6, 2.2, '#cf2338', { glow: .9 }); text('Vũng Tàu', l + 13.8, 6.2, 0, 5, 1.8, '#2fa14c', { font: 'italic bold', glow: .9 }); panel(l + 1.4, r - 5, 3.65, 4, 0, '#e8e9e7', { glow: .5 }); T.cyl(r - 3.6, 4, 4.1, -.2, 0, 0, 3, white);
    const cup = kit.paint(96, 96, g => { g.clearRect(-3, -3, 102, 102); g.fillStyle = '#e9efec'; g.beginPath(); g.arc(48, 48, 45, 0, 7); g.fill(); g.strokeStyle = '#2f8f86'; g.lineWidth = 6; g.beginPath(); g.arc(48, 48, 34, 0, 7); g.stroke(); g.strokeStyle = '#c23b45'; g.beginPath(); g.arc(44, 38, 12, 0, 3); g.stroke(); g.beginPath(); g.arc(52, 58, 12, 3, 6); g.stroke(); }); panel(r - 4.6, r - 2.8, 3.5, 5.3, .02, '#ffffff', { cell: cup, kind: 'cut' });
    box(r - 5.4, r, 0, .5, -.6, 0, '#d8c39c'); stop(r - 5.4, -.6, r, -.6, r, 0, r - 5.4, 0);
  });
  on(1919.5, 1927, -14.2, (l, r) => { box(l, r, -.4, 3.1, -.3, 0, white); stop(l, -.3, r, -.3, r, 0, l, 0); });
  on(1927, 1935.6, -14, (l, r) => { box(l, r, 3.1, 5.3, -.2, 0, '#17181a'); text('Cơm niêu', l + 2.3, 4.6, .03, 3.6, .95, '#e9a92c', { glow: .9 }); text('Rau tập tàng 2', l + 6.2, 4.65, .03, 4.3, .95, '#35b45e', { font: 'italic bold', glow: .9 }); panel(l + 1.6, r - 1.6, 3.35, 3.5, .03, '#d9dad8'); box(r - .6, r, -.4, 3.1, -.3, 0, white); T.post(r - .3, 0, .4); });
  on(1936, 1949, -14, (l, r) => { box(l, r, -.4, .75, -.2, 0, '#dcd3bd'); for (const x of [l, l + 4.2, l + 8.4, r - .4]) box(x, x + .4, -.4, 2.3, -.3, .1, white); const net = kit.paint(128, 96, g => { g.clearRect(-3, -3, 134, 102); g.strokeStyle = '#7fb0bd'; g.lineWidth = 4; for (let i = -4; i < 9; i++) { g.beginPath(); g.moveTo(i * 24, 0); g.lineTo(i * 24 + 70, 96); g.stroke(); } g.strokeRect(1, 1, 126, 94); }); panel(l + .4, r - .4, .75, 2.1, -.1, '#ffffff', { cell: net, kind: 'cut', su: 3, sv: 1.4 }); stop(l, -.3, r, -.3, r, 0, l, 0);
    text('Cơm niêu', l + 5.2, 5.3, .1, 4.6, 1.25, '#e9b52c', { glow: .9 }); text('Vũng Tàu', l + 10, 5.3, .1, 4.6, 1.25, '#2fa95a', { font: 'italic bold', glow: .9 }); for (const x of [l + 2.8, l + 7.4, r - .7]) box(x - .05, x + .05, 0, 6.1, -.12, -.02, '#4a4d50'); });
  // parking behind green sheets
  on(2093, 2113, -12.8, (l, r) => { const tin = kit.paint(128, 96, g => { g.fillStyle = '#65ab89'; g.fillRect(-3, -3, 134, 102); g.fillStyle = '#6da384'; for (let i = 0; i < 12; i++) g.fillRect(i * 11, -3, 4, 102); }); quad([l, -.4, 0], [r, -.4, 0], [r, 2.1, 0], [l, 2.1, 0], '#ffffff', { cell: tin, su: 2.6 }); quad([r, -.4, -.1], [l, -.4, -.1], [l, 2.1, -.1], [r, 2.1, -.1], '#86bb9b'); sign('BÃI GIỮ XE', -.8, 6, 2.05, 2.1, .06, '#e9bd1f', '#b3262b'); box(-.8, 6, 2.05, 4.15, -.05, .04, '#c9a41b'); stop(l, -.1, r, -.1, r, .1, l, .1); });
  // 614839694201507, bãi giữ xe phía bắc. 1096941768224931, nhà xe
  // mở phía tây, chiều sâu mái và đuôi xe khuất là ước lượng.
  on(1996,2018,-14,(l,r) => {
    box(l,r,5,5.22,-17,0,'#687071');
    panel(l,r,4.8,5.2,.02,'#a25945');
    for (const x of [l,0,r]) {
      box(x-.09,x+.09,0,5,-.3,0,'#625d53');
      T.post(x,0,.15);
    }
    for (const [x,c] of [[-7,'#86ac50'],[-3,'#b64132'],[3,'#6d9e3f'],[7,'#487cac']]) {
      box(x-1.3,x+1.3,.35,3.55,-15,-4,c);
      panel(x-1.2,x+1.2,1.7,3.45,-3.97,'#283a40');
      panel(x-1.2,x+1.2,.8,1,-3.96,'#dedfd8',{ fine:true });
      stop(x-1.3,-15,x+1.3,-15,x+1.3,-4,x-1.3,-4);
    }
  });
  return T.root;
};
