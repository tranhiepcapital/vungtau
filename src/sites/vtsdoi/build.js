// Seen east: rubble footing under white posts with brown boards, blue gate under a red board at 1693, low wire fence in front of a green slope, footing with white balusters, peach wall; west: fence grown over with creepers,
// orange wall with tiles and turned balusters, showroom UPC (green metal band, white wall, mascot), tiled gate. Guessed: heights, everything behind the walls. The red board says more than can be read, so no words; the web address and telephone are left out.
import { yard } from '../yardwall.js';
import { street } from '../vothisau.js';
export default kit => {
  const T = yard(kit), { box, panel, quad, pic, sign, text, stop } = T, { wall, on, way, loc } = street(T, kit), clay = '#b5522f';
  const board = kit.paint(192, 128, g => { g.fillStyle = '#4c2f26'; g.fillRect(-3, -3, 198, 134); for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#6d4436' : '#5c392d'; g.fillRect(i * 12 + 1, 8, 9, 114); } });
  const wire = kit.paint(192, 128, g => { g.clearRect(-3, -3, 198, 134); g.fillStyle = '#5b5a50'; g.fillRect(-3, 6, 198, 7); g.fillRect(-3, 62, 198, 5); for (let i = 0; i < 4; i++) g.fillRect(i * 48 + 20, 0, 6, 128); });
  const leaves = kit.paint(256, 128, g => { g.fillStyle = '#3f6128'; g.fillRect(-3, -3, 262, 134); for (let i = 0; i < 420; i++) { g.fillStyle = ['#57803a', '#6f9a45', '#2f4c20', '#83ab52'][i % 4]; g.beginPath(); g.ellipse((i * 71.3 + i * i * 13) % 262, i * i * 7.7 % 134, 7, 4.5, i, 0, 7); g.fill(); } });
  const hedge = (a, b, off, h, w = 1) => { const p = way(a, b, off); T.hedge(p, w, h, leaves, false, 0, 3.2); for (let i = 0; i + 1 < p.length; i++) stop(...p[i], ...p[i + 1], p[i + 1][0] + .3, p[i + 1][1] + .3, p[i][0] + .3, p[i][1] + .3); };
  const stone = pic.rubble(), old = { base: .85, stone, cap: '#9a8d7c', fence: 1, bay: 2.7, cell: () => board, post: { w: .34, h: .1, col: '#d9d5c4', cap: '#e6e2d3' } };
  hedge(1613, 1644, 12.6, 1.9, 1.4); wall(1613, 1644, 11.4, { base: .7, stone, cap: '#9a8d7c', bay: 4 }); wall(1645, 1690.6, 11.6, old); wall(1696.2, 1711, 11.6, old);
  on(1691, 1695.8, 11.5, (l, r) => { for (const x of [l, r - .4]) box(x, x + .4, -.4, 2.5, -.25, .25, '#b9ab98'); panel(l + .4, r - .4, .05, 1, 0, '#2f6fb3'); panel(l + .4, r - .4, 1, 2.2, 0, '#ffffff', { cell: pic.bars('#3c4f6b', 12, 6), kind: 'cut', su: 2, sv: 1.2 }); box(l - .2, r + .2, 2.55, 3.95, -.1, .12, '#b2263a'); for (const [y, h, d] of [[3.35, .28, .7], [2.95, .2, 1], [2.72, .1, 1.3]]) panel(l + d, r - d, y, y + h, .14, '#e8c65e'); stop(l, -.1, r, -.1, r, .1, l, .1); });
  // 1552606635915551. Dốc cỏ sau rào lưới.
  wall(1711, 1737, 11.4, { base: .15, col: '#8e8676', cap: '#8e8676', fence: 1.05, bay: 4, cell: () => wire }); for (let s = 1712; s < 1736; s += 12) quad(...[[s + 12, 13], [s, 13], [s, 20.8], [s + 12, 20.8]].map(([a, o], i) => { const [x, z] = loc(a, o); return [x, T.land(x, z) + (i < 2 ? .1 : 2.65), z]; }), '#8eaf50');
  wall(1737, 1760, 11.6, { base: .95, stone, cap: '#b98f78', fence: .9, bay: 5.5, cell: () => board, post: { w: .3, h: .1, col: '#c39b84' } }); wall(1760, 1792, 11.6, { base: 1, stone, cap: '#d6d3c8', fence: .95, bay: 2.6, cell: () => pic.urns('#dcd9ce', '#c9c5b8'), post: { w: .3, h: .45, col: '#dedbd0' } });
  wall(1792, 1816, 11.6, { base: 1.5, stone, cap: '#c99a80', bay: 4 }); wall(1792, 1816, 11.6, { base: 2, col: '#c99a80', cap: '#c99a80', bay: 8, depth: .2 }); on(1816, 1826, 11.6, (l, r) => { box(l, r - 3, -.4, 2.1, -.1, .1, '#39536e'); box(r - 3, r, -.4, 2.1, -.1, .1, '#7ba8a0'); stop(l, -.1, r, -.1, r, .1, l, .1); });
  // west: creepers over the fence
  hedge(1571, 1586, -13.4, 2.2, 1.3); wall(1562, 1571, -13.2, { base: 1.9, col: '#a85a48', cap: '#b86a56', bay: 5 }); hedge(1688, 1757, -13.4, 1.75, .9);
  // orange balustrade with tiles
  const tile = kit.paint(128, 64, g => { g.fillStyle = '#b8482b'; g.fillRect(-3, -3, 134, 70); for (let i = 0; i < 10; i++) { g.fillStyle = '#d4694a'; g.fillRect(i * 13 + 2, -3, 5, 70); g.fillStyle = '#8c321d'; g.fillRect(i * 13 + 10, -3, 3, 70); } }), roof = (a, b, off, y) => { const p = way(a, b, off + .55), q = way(a, b, off), k = way(a, b, off - .7); for (let i = 0; i + 1 < p.length; i++) { const P = (v, h) => [v[0], T.land(...v) + h, v[1]]; quad(P(p[i], y), P(p[i + 1], y), P(q[i + 1], y + .3), P(q[i], y + .3), '#ffffff', { cell: tile, su: 2.2 }); quad(P(k[i + 1], y), P(k[i], y), P(q[i], y + .3), P(q[i + 1], y + .3), '#ffffff', { cell: tile, su: 2.2 }); } };
  const warm = c => ({ base: .5, col: c, cap: c, fence: 1.25, bay: 3, cell: () => pic.urns('#f5e0ac', c, 9), post: { w: .32, h: .02, col: c } });
  for (const [a, b, c] of [[1791, 1818, '#c9782f'], [1824.5, 1829.6, '#c9782f'], [1849.2, 1857.8, '#e8be86'], [1862.4, 1877, '#e6cfa0']]) { wall(a, b, -13.4, warm(c)); roof(a, b, -13.3, 1.95); }
  const post = (s, h, c = '#c99f7c') => on(s - .35, s + .35, -13.3, (l, r) => { box(l, r, -.5, h, -.35, .35, c); T.post(0, 0, .45); }); post(1824.4, 2.4); post(1877.4, 2.6); post(1858.1, 2.5); post(1862.1, 2.5);
  on(1857.2, 1863, -13.3, (l, r) => { quad([l, 2.6, .9], [r, 2.6, .9], [r - .5, 3.5, 0], [l + .5, 3.5, 0], '#ffffff', { cell: tile, su: 2.2 }); quad([r, 2.6, -.9], [l, 2.6, -.9], [l + .5, 3.5, 0], [r - .5, 3.5, 0], '#ffffff', { cell: tile, su: 2.2 }); box(l + .2, r - .2, 2.4, 2.6, -.4, .4, '#7a2b20'); panel(l + 1.2, r - 1.2, .1, 2, 0, '#ffffff', { cell: pic.bars('#5a2f2c', 12, 6), kind: 'cut', su: 1.8, sv: 1.9 }); stop(l, -.1, r, -.1, r, .1, l, .1); });
  // potted plants along the wall
  for (let s = 1795; s < 1876; s += 4.4) if (s < 1816 || s > 1864 || s > 1850 && s < 1857) on(s - .5, s + .5, -12.2, () => { T.cyl(0, 0, .42, 0, .2, .28, 7, ['#8a8d8b', '#2f6f9e', '#a34d2c'][s * 3 % 3 | 0]); T.ball(0, .75, 0, .5, .45, .45, ['#4f7a35', '#6d9440'][s * 5 % 2 | 0], { n: 6, m: 4 }); });
  // UPC; left is south
  on(1830, 1849, -14, (l, r) => {
    box(l, r, -.4, 3.4, -9.8, 0, '#eeefea'); const rib = kit.paint(96, 64, g => { g.fillStyle = '#157a48'; g.fillRect(-3, -3, 102, 70); g.fillStyle = '#0f6239'; for (let i = 0; i < 12; i++) g.fillRect(i * 8, -3, 2, 70); }); box(l - .3, r + .3, 3.4, 3.5, -10, .5, '#157a48'); quad([l - .3, 3.45, .5], [r + .3, 3.45, .5], [r + .3, 4.5, .3], [l - .3, 4.5, .3], '#ffffff', { cell: rib, su: 1.6 }); quad([l - .3, 3.45, -10], [l - .3, 3.45, .5], [l - .3, 4.5, .3], [l - .3, 4.5, -10], '#157a48'); quad([r + .3, 3.45, .5], [r + .3, 3.45, -10], [r + .3, 4.5, -10], [r + .3, 4.5, .3], '#157a48'); T.floor(l - .3, r + .3, -10, .3, 4.5, '#2b8156');
    text("Let's go green", l + 5.6, 3.95, .47, 3.4, .55, '#dfeadf'); text('SHOWROOM', l + 5.6, 3, .04, 2.2, .36, '#b0434b'); text('UP', l + 4.75, 1.9, .04, 3.2, 2.3, '#2b2d30'); text('C', l + 6.75, 1.9, .04, 1.8, 2.3, '#cf2849'); text('CÔNG VIÊN CÂY XANH', l + 5.4, .82, .04, 4.6, .34, '#2fa59b');
    const elf = kit.paint(128, 160, g => { g.clearRect(-3, -3, 134, 166); g.fillStyle = '#2f9a45'; g.beginPath(); g.moveTo(64, 4); g.quadraticCurveTo(120, 40, 110, 104); g.quadraticCurveTo(64, 160, 18, 104); g.quadraticCurveTo(8, 40, 64, 4); g.fill(); g.fillStyle = '#f3e9c8'; g.beginPath(); g.arc(64, 90, 32, 0, 7); g.fill(); g.fillStyle = '#25282a'; for (const x of [52, 76]) { g.beginPath(); g.arc(x, 84, 6, 0, 7); g.fill(); } g.strokeStyle = '#c23b45'; g.lineWidth = 5; g.beginPath(); g.arc(64, 94, 14, .3, 2.8); g.stroke(); }); panel(l + .9, l + 2.9, .9, 3.2, .05, '#ffffff', { cell: elf, kind: 'cut' });
    for (const [a, b] of [[l + 8.8, l + 12.6], [l + 13.8, l + 17.8]]) { panel(a, b, 0, 2.9, .03, '#2a2420', { glow: .5 }); for (let i = 1; i < 4; i++) panel(a + .4, b - .4, i * .7, i * .7 + .06, .05, '#6f5b46'); } box(l + 12.6, l + 13.8, 0, 3.1, 0, .35, '#f6f6f2'); box(l + 12.6, r, 3, 3.12, 0, 1.4, '#f6f6f2');
    for (let i = 0; i < 9; i++) if (i !== 5) { T.ball(l + 1 + i * 2.05, .45, 1, .7, .5, .45, ['#4f7a35', '#6d9440', '#3f6a33'][i % 3], { n: 6, m: 4 }); }
  });
  // 914796143932126. Bụi chuối vượt mái ngói, lá dài xòe hai bên.
  on(1872,1877,-16, () => {
    for (const x of [-1.4,0,1.3]) {
      const h = x ? 3 : 3.9;
      T.cyl(x,0,h,0,.18,.11,5,'#899452');
      for (let i=0; i<7; i++) T.at(x,h,0,i*2.4+x, () => {
        const y = 1.8 - i*.27;
        const leaf = [ [0,0,0], [-.36,y*.8+.3,1.2], [0,y,2.4], [.36,y*.8+.3,1.2] ];
        const green = i%2 ? '#759739' : '#58813a';
        quad(...leaf, green);
        quad(...leaf.reverse(), green, { fine:true });
      });
    }
  });
  return T.root;
};
