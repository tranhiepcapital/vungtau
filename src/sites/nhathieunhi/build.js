// Seen: the hall with a wall cut like clouds under a sheet-metal roof shaped like a wing, glazed corner and dark entrance; the balconies in the middle with the
// name in letters on the roof and a small green spire; the three-storey block with a wavy roof; blue shed beside the pool; boards TAEKWONDO, NÓI KHÔNG VỚI
// RÁC THẢI NHỰA (Mobifone) and the big blue board at the corner of Nguyễn Du. Hall and board measured from two photographs each; they meet the map's outline.
// Guessed: sides and backs, storey heights to about a metre. Phone numbers and the portrait on the balcony are left out.
import { tools } from '../commercial.js';
import { painter } from '../quangtrung/brush.js';
import { quads } from '../quangtrung/quads.js';
import { spot } from '../quangtrung/fronts-plan.js';
import plan, { F } from './plan.js';

export const logos = ['mobifone-word-w'];
export default kit => {
  const { T, grp } = tools(kit), { block, show } = quads(kit), P = painter(kit), [X, Z] = kit.site.at, root = new T.Group(), small = kit.small, cream = '#e3d9bd';
  const L = {
    hall: P(21.5, 15, 24, b => {
      const cloud = [[0, 0], [0, 12.6]]; for (let i = 0; i < 4; i++) for (let k = 0; k <= 10; k++) { const a = Math.PI * (1 - k / 10); cloud.push([1.65 + i * 3.3 + Math.cos(a) * 1.65, 12.6 + Math.sin(a) * 1.5]); } cloud.push([13.2, 0]);
      b.r(13, 0, 8.5, 14, '#d9cfb4').poly(cloud, cream).r(0, 0, 13.2, .5, '#c5bb9f'); for (let i = 0; i < 12; i++) b.r(i * 1.9 + .3, 8 + i % 3, .08, 3, 'rgba(110,98,74,.14)');
      for (const x of [2.2, 4.1, 5]) b.r(x, 7.6, .85, 1.1, '#3f474b').box(x, 7.6, .85, 1.1, '#cfc6ad', .07);
      b.r(13.4, 8.6, 7.6, 5, '#6f8a90'); for (let i = 0; i <= 6; i++) b.r(13.4 + i * 1.27, 8.6, .12, 5, '#eef0ec'); for (let i = 0; i <= 5; i++) b.r(13.4, 8.6 + i, 7.6, .11, '#eef0ec');
      b.r(14.6, 6.2, 1, 1, '#3f474b').r(6.6, .2, 14.2, 4.3, '#3a3835').shade(6.6, .2, 14.2, 4.3, .4); for (const x of [7.2, 11, 17.4]) b.glass(x, .3, 2, 2.6, 2, 1); for (const x of [10.2, 16.4]) b.r(x, .2, .7, 4.3, '#b9b09a');
    }),
    mid: P(19, 12.6, 22, b => {
      b.r(-.1, -.1, 19.2, 12.8, '#d6c997').r(0, 0, 19, 3.4, '#6d6552').shade(0, 0, 19, 3.4, .5); for (let f = 1; f < 4; f++) for (let i = 0; i < 6; i++) { const x = i * 3.17 + .25, y = f * 3.1 + .2; b.r(x, y, 2.65, 2.5, '#5d574a').shade(x, y, 2.65, 2.5, .5).r(x + .5, y + .1, .8, 1.9, '#8c6b4c').r(x + 1.6, y + .8, .8, 1, '#93a0a0').r(x, y, 2.65, .95, '#d9cda0'); for (let u = .2; u < 2.6; u += .3) b.r(x + u, y + .1, .1, .7, '#a39670'); b.r(x - .25, f * 3.1 - .05, 3.2, .3, '#e4d9b4'); }
    }),
    north: P(24.3, 10.5, 18, b => { b.r(-.1, -.1, 24.5, 10.7, '#d9cfae').r(0, 9.6, 24.3, .9, '#777a7c'); for (let f = 0; f < 3; f++) for (let i = 0; i < 7; i++) { const x = i * 3.4 + .9, y = f * 3.1 + 1; b.r(x, y, 1.7, 1.5, '#4a4f50').box(x, y, 1.7, 1.5, '#cbbf9c', .08).r(x + .8, y, .07, 1.5, '#cbbf9c').r(x - .15, y - .18, 2, .14, '#bfb391'); } for (let i = 0; i < 16; i++) b.r(i * 1.53 + .4, 6 + i % 4, .07, 2.6, 'rgba(90,82,62,.16)'); }),
    side: P(10, 10, 6, b => { b.r(-.1, -.1, 10.2, 10.2, '#d8cda9'); for (let f = 0; f < 3; f++) for (const x of [1.6, 6]) b.r(x, f * 3.1 + 1, 1.8, 1.5, '#565a59'); }),
    name: P(13.5, .9, 34, b => b.text('NHÀ THIẾU NHI TỈNH BÀ RỊA - VŨNG TÀU', 6.75, .45, .62, '#7e8c98', { font: '900', max: 13.2 })),
    tkw: P(3.9, 2.3, 60, b => {
      b.r(-.1, -.1, 4.1, 2.5, '#eceeee').oval(.42, 1.85, .26, .26, '#5d6a70').oval(3.45, 1.85, .26, .26, '#5d6a70').text('HỘI TAEKWONDO TỈNH BÀ RỊA - VŨNG TÀU', 1.95, 2.05, .1, '#3a4043', { max: 2.5 }).text('TAEKWONDO', 1.95, 1.35, .42, '#1d1f20', { font: '900', max: 3.1 });
      for (const x of [.95, 1.95, 2.95]) b.oval(x, .92, .08, .08, '#1d1f20').line([[x, .82], [x - .08, .5], [x - .22, .18]], '#1d1f20', .09).line([[x - .08, .5], [x + .32, .62]], '#1d1f20', .08).line([[x - .2, .72], [x + .2, .74]], '#1d1f20', .06);
    }),
    clean: P(2.4, 4, 56, b => {
      b.r(-.1, -.1, 2.6, 4.2, '#5fb3d3').r(0, 1.2, 2.4, 1.1, '#2f86b4').oval(1.2, 3.72, .12, .17, '#24435c').text('NÓI', .42, 3.05, .24, '#24435c', { max: .6 }).text('KHÔNG', 1.45, 3.08, .38, '#c22b36', { font: '900', max: 1.4 }).text('VỚI', 1.2, 2.76, .16, '#24435c').text('RÁC THẢI NHỰA', 1.45, 2.5, .2, '#c22b36', { max: 1.6 });
      b.oval(.5, 2.2, .42, .16, '#d98a5a').poly([[.4, 1.6], [1, 1.95], [1.7, 1.85], [2.1, 1.5], [1.6, 1.5], [1, 1.4]], '#33495a').r(-.1, -.1, 2.6, .8, '#22499a');
      const l = kit.logos?.get('mobifone-word-w'); if (l) { const w = 1.5 * b.q; b.c.drawImage(l, .45 * b.q, (4 - .36) * b.q - w * l.height / l.width / 2, w, w * l.height / l.width); } else b.text('mobifone', 1.2, .36, .28, '#ffffff', { max: 1.6 });
    }),
    vov: P(4, 2.2, 60, b => { b.r(-.1, -.1, 4.2, 2.4, '#2e78ad').oval(.35, 1.85, .22, .22, '#e8d56a').oval(3.65, 1.85, .22, .22, '#e6eef2').text('VOVINAM', 1.35, 1.72, .36, '#f2f6f7', { font: '900', max: 1.7 }).text('VIỆT VÕ ĐẠO', 2.8, 1.72, .22, '#f2f6f7', { max: 1.1 }).text('CHIÊU SINH', 2, 1.28, .26, '#f0dc6a', { font: '900', max: 2 }); for (const y of [1, .78, .56, .34]) b.r(.3, y, 2.3, .08, 'rgba(240,248,252,.75)'); b.oval(3.2, .65, .5, .3, '#e6eef2').line([[2.9, .5], [3.2, .75], [3.5, .55]], '#2a4f70', .08); }),
    globe: P(2.4, 3.6, 56, b => { b.r(-.1, -.1, 2.6, 3.8, '#d5ebe3').r(-.1, 2.9, 2.6, .9, '#e8f3ee').oval(1.2, 3.35, .13, .17, '#1f6b60').r(.35, 3, 1.7, .08, '#2f8f80').oval(1.2, 1.9, .82, .82, '#7cc7b4').oval(1.2, 1.9, .7, .7, '#3f9f8c').oval(1, 2.1, .3, .22, '#a9dccb').oval(1.45, 1.65, .28, .3, '#a9dccb').r(-.1, -.1, 2.6, .85, '#1f5fa8');
      const l = kit.logos?.get('mobifone-word-w'); if (l) { const w = 1.6 * b.q; b.c.drawImage(l, .4 * b.q, (3.6 - .36) * b.q - w * l.height / l.width / 2, w, w * l.height / l.width); } }),
    big: P(9.8, 4.4, 40, b => {
      b.r(-.1, -.1, 10, 4.6, '#1d5fae'); for (let i = 0; i < 46; i++) b.r(i * 2.71 % 9.8, i * 1.37 % 2.2, .1 + i % 3 * .1, .4 + i % 5 * .35, ['rgba(90,190,235,.45)', 'rgba(40,120,200,.6)', 'rgba(150,225,250,.35)'][i % 3]); b.poly([[0, 0], [3, .9], [6, .25], [9.8, 1.1], [9.8, 0]], 'rgba(120,215,245,.6)');
      b.text('CHUYỂN ĐỔI SỐ', 4.9, 3.5, .62, '#e0485a', { font: '900', max: 5.4, edge: '#f3e9ee', thick: .07 }).text('THÚC ĐẨY PHÁT TRIỂN XÃ HỘI', 4.9, 2.55, .48, '#f0dc6a', { font: '900', max: 7.6 }); for (const y of [1.95, 1.6, 1.25]) b.r(1.3, y, 7.2, .1, 'rgba(240,250,255,.7)');
    }),
  };
  const place = ([l, r], dy = 0) => { const y = Math.max(kit.land(l[0] - X, l[1] - Z), kit.land(r[0] - X, r[1] - Z)) + dy, g = grp(root, l[0] - X, y, l[1] - Z, -Math.atan2(r[1] - l[1], r[0] - l[0])); g.updateMatrixWorld(true); return [g, Math.hypot(r[0] - l[0], r[1] - l[1])]; };
  const walls = (p, w, d, h) => { for (const [x, t] of [[0, -Math.PI / 2], [w, Math.PI / 2]]) for (const k of [0, 1]) { const m = show(p, L.side, 0, 0, 0, { w: d / 2, h, turn: t }); m.position.set(x, h / 2, -d / 4 - k * d / 2); } const m = show(p, L.side, 0, 0, 0, { w, h, turn: Math.PI }); m.position.set(w / 2, h / 2, -d); };
  { // hall under the wing
    const [p, w] = place(F.hall), d = 40; show(p, L.hall, 0, 0, 0, { w, mesh: { kind: 'cut' } }); block(p, w, 13.4, d, 0, 0, -.6, '#cfc5aa', 'flrb'); walls(p, w, d, 13);
    const n = small ? 6 : 12, l = -2.5, r = w + 3, f = 2.6, y = t => 14.6 + 2.6 * Math.sin(Math.PI * (.16 + t * .74)) - t * 1.1, pos = [], und = [], lip = [];
    for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, x = l + (r - l) * a, u = l + (r - l) * b, A = y(a), B = y(b), th = t => .35 + 1.3 * Math.sin(Math.PI * t);
      const q = (o, c, e, g, k) => o.push(...c, ...e, ...g, ...c, ...g, ...k); q(pos, [x, A, f], [u, B, f], [u, B, -d], [x, A, -d]); q(und, [u, B - th(b), f], [x, A - th(a), f], [x, A - th(a), -d], [u, B - th(b), -d]); q(lip, [x, A - th(a), f], [u, B - th(b), f], [u, B, f], [x, A, f]); }
    for (const [v, c] of [[pos, '#9fb6c6'], [und, '#6d7577'], [lip, '#a9bccb']]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); p.add(kit.mesh(g, c)); }
  }
  { const [p, w] = place(F.mid); show(p, L.mid, 0, 0, 0, { w }); walls(p, w, 26, 12.6); block(p, w, .15, 26, 0, 12.5, 0, '#a8a294', 't'); block(p, w, .5, .3, 0, 12.6, 0, '#e4d9b4', 'flrt'); show(p, L.name, 1.8, 13.2, .1, { mesh: { kind: 'cut' }, w: 13.5 });
    for (const f of [3.05, 6.15, 9.25]) block(p, w, .2, 1.1, 0, f, 1.1, '#e4d9b4', 'flrtu');
    block(p, 2.2, 16, 2.2, w - 2.4, 0, .6, '#d9d2c2', 'flr'); const c = kit.mesh(new T.ConeGeometry(1.7, 3.4, 8), '#5f9a8a'); c.position.set(w - 1.3, 17.7, -.5); p.add(c); }
  { const [p, w] = place(F.north); show(p, L.north, 0, 0, 0, { w }); walls(p, w, 24, 10.5); const n = small ? 8 : 16, v = [], e = [], y = t => 10.6 + .75 * Math.sin(t * 7.5 + .6);
    for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, x = a * w, u = b * w; v.push(x, y(a), .7, u, y(b), .7, u, y(b), -24, x, y(a), .7, u, y(b), -24, x, y(a), -24); e.push(x, 9.4, .7, u, 9.4, .7, u, y(b), .7, x, 9.4, .7, u, y(b), .7, x, y(a), .7); }
    for (const [q, c] of [[v, '#8a8d8e'], [e, '#6f7375']]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); p.add(kit.mesh(g, c)); }
    block(p, 4.6, 14, 5, w - 7, 0, -3, '#d6cba8', 'flrbt'); block(p, 3.2, 1.8, 2.4, w - 6.3, 14, -4, '#8b8a84', 'flrbt'); }
  { const [p, w] = place(F.shed); block(p, w + .6, .12, 5.6, -.3, 3.1, .4, '#4a7fb5', 'flrbtu'); block(p, w, .9, .1, 0, 3.4, -.2, '#8ea6b8', 'fb'); for (let i = 0; i < 5; i++) for (const z of [0, -4.8]) block(p, .12, 3.1, .12, i * (w - .12) / 4, 0, z, '#c4cacb', 'flr'); block(p, w, 1.1, .1, 0, 0, -5, '#3f6f63', 'f'); }
  { const [p, w] = place(F.big), y = 1.9; show(p, L.big, 0, y, .06, { w }); block(p, w, 4.4, .12, 0, y, .05, '#6d7f8c', 'lrtb'); for (let i = 0; i < 6; i++) block(p, .12, y, .12, i * (w - .12) / 5, 0, 0, '#a8433a', 'flrb'); kit.lamp?.(-868 - X + 2, 6, -775.5 - Z, 5, false); }
  { const [p] = place(F.tkw); show(p, L.tkw, 0, 1.5, .06); block(p, 3.9, 2.3, .08, 0, 1.5, .05, '#b9bdbd', 'lrtb'); for (const x of [.4, 3.4]) block(p, .08, 1.6, .08, x, 0, 0, '#8d3f38', 'flr');
    show(p, L.clean, 6.4, .7, .5); block(p, 2.4, 4, .14, 6.4, .7, .49, '#c9d2d4', 'lrtb'); block(p, .3, 5.2, .3, 7.5, 0, .3, '#9a978f', 'lrb'); }
  { const [p] = place([spot(313.5, 10.4), spot(309.5, 10.4)]); show(p, L.vov, 0, 1.6, .06); block(p, 4, 2.2, .08, 0, 1.6, .05, '#8fa6b2', 'lrtb'); for (const x of [.3, 3.6]) block(p, .08, 1.6, .08, x, 0, 0, '#8a8f90', 'flr'); }
  { const [p] = place([spot(390.4, 8.1), spot(388, 8.1)]); show(p, L.globe, 0, .6, .06); block(p, 2.4, 3.6, .1, 0, .6, .05, '#b9cfc8', 'lrtb'); for (const x of [.15, 2.15]) block(p, .1, .7, .1, x, 0, 0, '#8d9494', 'flr'); kit.wall([spot(390.4, 8.1), spot(388, 8.1), spot(388, 8.4), spot(390.4, 8.4)].flatMap(([x, z]) => [x - X, z - Z])); }
  for (const [x, z] of plan.garden) kit.post(x, z, .28);
  return root;
};
