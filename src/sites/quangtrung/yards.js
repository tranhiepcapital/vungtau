// Fences, walls and gates further along: the garden café of the Grand Hotel, the children's house (Nhà Thiếu Nhi), Vungtau Ship, Phê La,
// the green fence and the hoarding of the Hilton site, as photographed on 9 November 2024. The drawings sprayed on the green fence are only
// hinted at. Guessed: all that stands behind the walls, and the end of the Phê La hoarding, moved off the game's crossing.
import { tools } from '../commercial.js';
import { painter, soft } from './brush.js';
import { quads } from './quads.js';
import { pictures } from './front-pictures.js';
import { spot, yards, yardHouses, sideWalls } from './fronts-plan.js';

export function yard(kit) {
  const { T, grp } = tools(kit), { block, show } = quads(kit), P = painter(kit), root = new T.Group(), [X, Z] = kit.site.at, HALF = Math.PI / 2;
  const cut = { mesh: { kind: 'cut' } }, lit = { mesh: { glow: .6 } };
  const spray = (b, x, y, w, h, c, n, t = .05) => { let l = []; for (let i = 0; i <= n; i++) l.push([x + w * i / n + Math.sin(i * 2.3) * w * .05, y + h * (.5 + .5 * Math.sin(i * 1.9 + x))]); b.line(l, c, t); };
  // fat round letters without a word, as the sprayers draw them
  const bubble = (b, x, y, r, n, c, edge) => { for (let i = 0; i < n; i++) { const u = x + i * r * 1.15 + r * .7, v = y + Math.sin(i * 2.1) * r * .2; const a = r * (.62 + i * 7 % 3 * .12), t = r * (.85 + i * 5 % 4 * .1); b.poly([[u - a, v - t], [u + a * .7, v - t * .9], [u + a, v + t * .2], [u + a * .5, v + t], [u - a * .8, v + t * .8]], edge).poly([[u - a * .75, v - t * .78], [u + a * .5, v - t * .7], [u + a * .74, v + t * .15], [u + a * .35, v + t * .76], [u - a * .58, v + t * .6]], c).line([[u - a * .3, v + t * .3], [u + a * .2, v + t * .1], [u - a * .2, v - t * .35]], edge, r * .1); } };
  const L = {
    arch: P(18, 6.4, 26, b => {
      const arc = (a, c, lift, col) => { const l = []; for (let i = 0; i <= 30; i++) { const t = i / 30 * 2 - 1; l.push([9 + t * a, c * (1 - t * t) + lift]); } b.line(l, col, .5); return l; };
      b.poly([[0, 0], [4.4, 0], [4.4, 3.8], [3.2, 3.1], [1.6, 1.7]], '#e3c3c4').poly([[18, 0], [13.6, 0], [13.6, 3.8], [14.8, 3.1], [16.4, 1.7]], '#e3c3c4'); arc(8.9, 5.7, .05, '#dba9a8'); arc(8.9, 5.7, .42, '#b9aea4');
      b.r(5.9, 0, .45, 5, '#4a8f8a').r(11.9, 0, .5, 5, '#4a8f8a').r(1.9, .7, 1.9, 1.3, '#e8ece8').r(2, .8, 1.7, .5, '#6b9a86').r(2.1, 1.5, 1.5, .1, '#3f6f8a');
      for (let x = 4.45; x < 13.6; x += .19) if (Math.abs(x - 6.1) > .3 && Math.abs(x - 12.1) > .3) b.r(x, .1, .05, 2, '#3c3f42'); for (const y of [.12, 1, 1.9]) b.r(4.4, y, 9.2, .06, '#3c3f42'); for (const x of [4.4, 9, 10.7]) b.poly([[x, .1], [x + 2.6, .1], [x + 2.6, .5], [x + 1.3, .95], [x, .5]], '#a79a80');
    }),
    ship: P(29, 8.4, 17, b => { b.r(-.1, -.1, 29.2, 8.6, '#d9beb0').r(0, 3.4, 29, 1.2, '#dfc6b8').r(0, 3.3, 29, .12, '#b99a90').r(0, 7.4, 29, 1, '#e2cbbf'); for (let i = 0; i < 7; i++) b.shade(i * 4.14 + .3, 0, 3.6, 3.2, .5, .15).shade(i * 4.14 + .3, 4.7, 3.6, 2.6, .55, .1).glass(i * 4.14 + .7, .6, 2.8, 1.9, 4, 1, '#7d8d96', '#33464f').glass(i * 4.14 + .7, 5, 2.8, 1.6, 4, 1, '#c9d2d6', '#33464f').r(i * 4.14 + .3, 5.2, 3.6, .06, '#e9e9e6').r(i * 4.14 + .3, 5.5, 3.6, .06, '#e9e9e6'); }),
    villa: P(13, 7, 26, b => { b.r(-.1, -.1, 13.2, 7.2, '#a3263c').r(0, 3.3, 13, .35, '#7d1a2c').r(0, 6.6, 13, .4, '#7d1a2c'); for (let i = 0; i < 6; i++) for (const y of [0, 3.7]) { const x = i * 2.15 + .35; b.r(x, y + .2, 1.45, 1.5, '#2e1216').oval(x + .72, y + 1.7, .72, .72, '#2e1216').r(x, y + .2, 1.45, .6, '#7d1a2c'); for (let k = 0; k < 6; k++) b.r(x + .1 + k * .23, y + .2, .08, .55, '#a3263c'); } }),
    kiosk: P(14, 3.9, 28, b => {
      b.r(-.1, -.1, 14.2, 4.1, '#d8cda9'); for (let y = 0; y < 2.5; y += .16) b.r(0, y, 14, .025, '#bfb48f'); b.r(0, 2.5, 14, 1.1, '#e3e6e6'); for (let i = 0; i < 14; i++) b.r(i, 2.5, .07, 1.1, '#aeb4b6').oval(i + .5, 3.05, .27, .33, '#c5cbcd').oval(i + .55, 3, .13, .18, '#9aa3a6'); b.r(0, 3.6, 14, .3, '#5f8fb6');
      b.text('SLKT', 2, 1.4, 1.1, '#d8cda9', { font: '900', max: 2.6, face: '"Arial Rounded MT Bold", Arial, sans-serif', edge: '#7fb0cf', thick: .08 }); b.text('SLUMP', 5.6, 1.35, 1.35, '#2f8a63', { font: '900', max: 3.9, face: '"Arial Rounded MT Bold", Arial, sans-serif', edge: '#26332d', thick: .1 }); spray(b, 9, .4, 1.6, .7, '#4a4a48', 17); spray(b, 11, .6, 1.8, 1.2, '#4a4a48', 15);
    }),
    hilton: P(22.5, 3.6, 21, b => {
      b.r(-.1, -.1, 22.7, 3.8, '#dfe5e8').poly([[0, 0], [4.6, 0], [5.4, 3.6], [0, 3.6]], '#7f9296').poly([[3.7, 0], [4.7, 0], [5.6, 3.6], [4.5, 3.6]], '#a9b7ba').text('BY HILTON', 3.1, 1.8, .55, '#eef3f3', { turn: HALF, max: 3 });
      b.oval(8.6, 2.35, .42, .42, '#54656c').r(8.56, 1.75, .08, .4, '#54656c').text('DOUBLETREE', 8.6, 1.35, .3, '#54656c', { font: '', face: 'Georgia, serif', max: 2.6 }).text('BY HILTON', 8.6, 1, .14, '#54656c', { max: 1.2 }); b.poly([[11.6, 3.6], [18.5, 3.6], [18.5, 2.6], [15, 2.2], [11.6, 2.7]], '#8fb9d3'); for (let i = 0; i < 16; i++) b.line([[11.7 + i * .42, 3.6], [11.4 + i * .42 + (i % 3) * .3, 2.6 - i % 4 * .12]], '#5d7f86', .06); b.oval(15, 2.9, .5, .5, '#e9e4d4').r(13.4, 1.8, 3.4, .12, '#9fb0b8').r(13.8, 1.45, 2.6, .14, '#8c9ca4'); for (const x of [11.5, 18.6]) b.r(x, 0, .06, 3.6, '#b7c1c5');
    }),
    green: P(10, 3.2, 26, b => { b.r(-.1, -.1, 10.2, 3.4, '#86b8a2'); for (let x = 0; x < 10; x += .2) b.r(x, .3, .07, 2.9, '#6c9f8a').r(x + .1, .3, .03, 2.9, '#a4cebb'); for (let i = 0; i < 10; i++) b.r(i, 0, 1, .28, i % 2 ? '#a3393f' : '#e4e2dc'); bubble(b, .5, 1.35, .5, 5, '#a9cbbd', '#23292c'); bubble(b, 3.6, 1.4, .4, 4, '#8fa9b8', '#59708c'); bubble(b, 5.9, 1.05, .3, 4, '#86b8a2', '#23292c'); bubble(b, 7.7, 1.4, .38, 5, '#86b8a2', '#e2ebe6'); spray(b, 5.6, 1.9, 1.3, .5, '#e2ebe6', 9, .035); }),
    laName: P(6, 3.4, 26, b => { b.r(-.1, -.1, 6.2, 3.6, '#e2e6e2').r(5.5, 0, .6, 3.6, '#8d1f33').text('Phê La', 3, 1.9, 1.05, '#2b2b2b', { font: '500', max: 2.3, face: 'Futura, "Avenir Next Condensed", sans-serif' }); }),
    la: P(10.5, 3.4, 20, b => { b.r(-.1, -.1, 10.7, 3.6, '#dfe5e1').r(7.4, 0, 2.7, 2.5, '#4a1a22').r(7.6, .2, 1, 1.6, '#8d1f33').r(9, .1, .9, 1, '#5c7a45'); for (let i = 0; i < 6; i++) b.r(1.6, 2.4 - i * .22, 2 - i % 3 * .4, .06, '#6d7472'); }),
    wall: P(6.4, 2.2, 28, b => { b.r(-.1, -.1, 6.6, 2.4, '#e9e8e2').r(0, 0, 6.4, .5, '#77756c'); for (let i = 0; i < 70; i++) b.oval((i * 71 % 640) / 100, (i * 29 % 46) / 100, .16, .09, ['#8d8a7e', '#605e56', '#a19d90'][i % 3]); b.r(0, 2, 6.4, .2, '#f4f3ee').r(0, .5, 6.4, .1, '#cfcdc4').box(.3, .75, 5.8, 1.1, '#d5d3ca', .05); }),
    wire: P(4, .85, 40, b => { b.r(0, 0, .06, .85, '#8f9a9c').r(0, .76, 4, .05, '#8f9a9c').r(0, .36, 4, .04, '#8f9a9c').r(0, .02, 4, .04, '#8f9a9c'); for (let i = -4; i < 24; i++) b.line([[i * .18, 0], [i * .18 + .8, .8]], '#a7b0b1', .014).line([[i * .18, .8], [i * .18 + .8, 0]], '#a7b0b1', .014); }),
    gate: P(4, 2.4, 30, b => { b.r(0, 0, 4, 2.4, '#8b9aa3'); for (let x = 0; x < 4; x += .2) b.r(x, .1, .06, 2.2, '#75858f'); for (const y of [0, 1.15, 2.3]) b.r(0, y, 4, .1, '#66757e'); for (const x of [0, 1.95, 3.9]) b.r(x, 0, .1, 2.4, '#66757e'); }),
    shipName: P(3, 1.9, 44, b => b.r(-.1, -.1, 3.2, 2.1, '#4a2526').text('CÔNG TY CỔ PHẦN', 1.5, 1.6, .13, '#d9b23c', { max: 1.5 }).r(.5, 1.33, 2, .06, '#a98a3a').text('VUNGTAU SHIP', 1.5, .9, .36, '#d9b23c', { font: '900', max: 2.6, face: 'Rockwell, Georgia, serif' })),
    grand: P(3.7, 1.3, 44, b => b.r(-.1, -.1, 3.9, 1.5, '#6b3a2c').r(0, 1.2, 3.7, .1, '#8d5a45').text('GRAND HOTEL', 1.85, .72, .34, '#d3b06a', { max: 3, face: 'Georgia, serif' }).r(.9, .35, 1.9, .05, '#a98a4c')),
    child: P(3.6, 1.1, 40, b => b.r(-.1, -.1, 3.8, 1.3, '#e4e7e8').text('NHÀ THIẾU NHI', 1.8, .72, .32, '#8b9499', { font: '900', max: 3.2 }).line([[2.3, .18], [2.5, .42], [2.7, .18], [2.2, .34], [2.8, .34]], '#9aa3a8', .04)),
    dic: P(6, 1, 36, b => b.r(-.1, -.1, 6.2, 1.2, '#e8e8e8').text('NHÀ THẦU CHÍNH', 1.35, .5, .24, '#2f3f5f', { max: 2.1 }).text('DIC HOLDINGS', 4.2, .5, .46, '#a5333c', { font: '900', max: 3.2 })),
    pink: P(4, 1.9, 30, b => { b.r(0, 0, .42, 1.9, '#e0bcbc').r(0, 1.78, .42, .12, '#f0dcda').r(.4, 0, 3.6, .5, '#e0bcbc'); for (let x = .55; x < 4; x += .18) b.r(x, .5, .045, 1.1, '#5d8f8c'); b.r(.4, 1.5, 3.6, .06, '#5d8f8c').r(.4, .7, 3.6, .05, '#5d8f8c'); }),
    rail: P(4, 1.2, 30, b => { b.r(0, 0, .45, 1.2, '#dcdcd6').r(0, 1.1, .45, .1, '#efeee8').r(.4, 0, 3.6, .3, '#c9c8c1'); for (let x = .6; x < 4; x += .16) b.r(x, .3, .04, .65, '#c3c4c0'); b.r(.4, .92, 3.6, .06, '#c3c4c0'); }),
  };
  const place = ([x, z], [u, v]) => { const y = Math.max(kit.land(x - X, z - Z), kit.land(u - X, v - Z)) + .05, p = grp(root, x - X, y, z - Z, -Math.atan2(v - z, u - x)); p.updateMatrixWorld(true); return [p, Math.hypot(u - x, v - z)]; };
  const stop = (p, a, b, d = .3) => kit.wall([[a, 0], [b, 0], [b, -d], [a, -d]].flatMap(([i, j]) => { const q = p.localToWorld(new T.Vector3(i, 0, j)); return [q.x, q.z]; }));
  const row = (p, pic, w, n, z, o) => { for (let i = 0; i < n; i++) show(p, pic, i * w / n, 0, z, { w: w / n, ...o }); };
  const at = (p, y, w, n) => { for (let i = 0; i < n; i++) show(p, L.wire, i * w / n, y, -.12, { w: w / n, ...cut }); };                       // wire fence on top of a wall
  const lamp = (p, x, y, z) => { const v = p.localToWorld(new T.Vector3(x, y, z)); kit.lamp?.(v.x, v.y, v.z, 3, true); };
  yards.forEach(([kind, n, a, s, b], i) => {
    const [p, w] = place(spot(n, a), spot(s, b)), H = L[kind].h, m = { pink: Math.round(w / 4), green: 2 }[kind] ?? (kind === 'wall' ? 2 : 1);
    if (kind === 'arch') { show(p, L.arch, 0, 0, .3, { w, ...cut }); show(p, L.arch, 0, 0, -.3, { w, ...cut }); stop(p, 0, w); return; }
    if (kind === 'pink') { row(p, L.pink, w, m, 0, cut); stop(p, 0, w); return; }
    row(p, L[kind], w, m, 0); stop(p, 0, w); block(p, w, H, .25, 0, 0, 0, { wall: '#e2e0d9', green: '#7a8f86', hilton: '#b9c0c3' }[kind] ?? '#cfd3cf', 'lrtb');
    if (kind === 'wall') block(p, .8, 2.9, .8, n > 410 ? w - .8 : 0, 0, .3, '#e9e8e2', 'flrtb');
    if (kind === 'wall') at(p, 2.2, w, 3);
    if (n === 397.5) { show(p, L.shipName, 1, .3, .12, lit); lamp(p, 2.5, 2.4, .5); }
    if (kind === 'hilton' && n === 1037) { show(p, L.dic, 12.4, 3.7, .05, lit); block(p, 6, 1, .15, 12.4, 3.7, .04, '#9aa0a3', 'lrtb'); }
  });
  for (const [kind, a, b] of sideWalls) {
    const [p, w] = place(a, b), pic = kind === 'wall' ? L.wall : L.gate; row(p, pic, w, kind === 'wall' ? 4 : 1, 0); stop(p, 0, w); block(p, w, pic.h, .25, 0, 0, 0, kind === 'wall' ? '#e2e0d9' : '#75858f', 'lrtb');
    if (kind === 'wall') { at(p, 2.2, w, 6); for (const x of [w - .3, w + 4.3]) block(p, .7, 2.7, .7, x, 0, .25, '#e9e8e2', 'flrtb'); }
  }
  for (const { id, w: W, ring: [x, z, u, v, bx, bz], h, wall, roof } of yardHouses) {
    const [p, w] = place([x, z], [u, v]), d = Math.hypot(bx - u, bz - v);
    if (id === 'garden') {                                                                       // black corrugated canopy, blinds, a white rail with the hotel's name before it
      block(p, w, .1, d + .6, 0, h, .5, '#2c2c2c', 'flrtbu'); for (let i = 0; i <= 4; i++) block(p, .14, h, .14, i * (w - .14) / 4, 0, -.2, '#2f2f30', 'flr'); for (const a of [1.5, 13.4]) block(p, 6, 2, .06, a, 2.1, -.3, '#19191b', 'fb'); block(p, w, .9, .05, 0, 2.2, -d, '#8f6a5a', 'fb');
      row(p, L.rail, w, 6, .15, cut); show(p, L.grand, 9.2, 0, .5, lit); block(p, 3.7, 1.3, .35, 9.2, 0, .48, '#5a3024', 'lrtb'); show(p, pictures(kit).saigon, 9.4, 4.35, .4, { mesh: { kind: 'cut', glow: .6 } }); block(p, 3, 2.6, 2.4, w - 3, 0, -.6, '#b98a72', 'flrtb'); lamp(p, 4, 3.6, .2); lamp(p, 18, 3.6, .2); continue;
    }
    block(p, w, h + 1, d, 0, -1, -.01, wall, 'lrb'); block(p, w, .1, d, 0, h - .1, 0, roof, 't'); show(p, L[id], 0, 0, .02, { w, h });
    if (id === 'kiosk') { block(p, w + .8, .15, d + .8, -.4, 3.75, .4, roof, 'flrt'); show(p, L.child, 5, 4, -.6, lit); }
    if (id === 'ship') { block(p, w, .35, 1.6, 0, 3.4, 1.6, '#dfc6b8', 'flrtu'); block(p, w + .4, .4, 1.4, -.2, 7.7, 1.4, '#e2cbbf', 'flrtu'); }
    if (id === 'villa') { const g = new T.BufferGeometry(), o = .4, y = 9; g.setAttribute('position', new T.Float32BufferAttribute([-o, h, o, w + o, h, o, w + o, y, -d / 2, -o, h, o, w + o, y, -d / 2, -o, y, -d / 2, w + o, h, -d - o, -o, h, -d - o, -o, y, -d / 2, w + o, h, -d - o, -o, y, -d / 2, w + o, y, -d / 2, -o, h, -d - o, -o, h, o, -o, y, -d / 2, w + o, h, o, w + o, h, -d - o, w + o, y, -d / 2], 3)); g.computeVertexNormals(); p.add(kit.mesh(g, soft(roof))); }
  }
  return root;
}
