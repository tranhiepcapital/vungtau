// The hoardings of DIC in the road of May 2025 (works of the square, finished since) are left out. Guessed: back walls, the inside of the forecourts, the order of the smaller shops.
import { build } from '../thuyvan.js';
const rail = { c: '#a9c4cc', kind: 'gloss' }, white = { c: '#eceeed' }, len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]), along = (p, q, u, o = 0) => { const l = len(p, q), a = (q[0] - p[0]) / l, b = (q[1] - p[1]) / l; return [p[0] + a * u - b * o, p[1] + b * u + a * o]; };
const fin = (B, m, p, q, u, w, o, y0, y1) => { const a = along(p, q, u), b = along(p, q, u, o), c = along(p, q, u + w, o), d = along(p, q, u + w); B.wall(m, a, b, y0, y1); B.wall(m, b, c, y0, y1); B.wall(m, c, d, y0, y1); };
const round = (x0, x1, z0, z1, r, n = 4) => { const c = (cx, cz, a) => Array.from({ length: n + 1 }, (_, i) => { const t = a + Math.PI / 2 * i / n; return [cx + r * Math.sin(t), cz + r * Math.cos(t)]; }); return [[x0, z0], ...c(x0 + r, z1 - r, -Math.PI / 2), ...c(x1 - r, z1 - r, 0), [x1, z0]]; };

const ibis = B => { const { wall, solid, win, pic, panes, box, letters } = B, [a, b, c, d] = B.ring, F = 3.1, y0 = 9.5, n = 11, top = y0 + n * F, L = len(d, a);
  const tint = ['#c8c96a', '#8fb8c9', '#d8dcdc'], side = { cell: pic(L / 3, F, 20, r => { const w = L / 9; r(0, 0, L / 3, F, '#e3e6e6'); for (let i = 0; i < 3; i++) { const x = i * w; r(x + .4, .2, w - .8, 2.6, '#454e56'); r(x + .7, 2.5, w - 1.4, .3, tint[i]); win(r, x + 1.3, .2, w - 2.8, 2.1, '#3a4148', '#4b5b66', 4); } }) };
  for (const [p, q] of [[d, a], [b, c]]) { const l = len(p, q), m = l / 9; wall(side, p, q, y0, top, n, 3); for (let i = 0; i <= 9; i++) fin(B, white, p, q, Math.min(i * m, l - .3), .3, 1.3, y0 - 1, top + 1.2); for (let j = 0; j < n; j++) { const e = along(p, q, .4, 1.1), f = along(p, q, l - .4, 1.1), g = along(p, q, l - .4), h = along(p, q, .4), y = y0 + j * F; wall({ c: '#cfd5d6' }, e, f, y - .1, y + .15); wall(rail, e, f, y + .15, y + 1); B.quad({ c: '#cfd5d6' }, [e[0], y + .15, e[1]], [f[0], y + .15, f[1]], [g[0], y + .15, g[1]], [h[0], y + .15, h[1]]); } }
  const w = len(a, b); wall({ cell: pic(w, F, 20, r => { r(0, 0, w, F, '#e6e8e8'); for (const x of [1.4, 7.6, 13.8]) for (let i = 0; i < 4; i++) r(x + i * 1.05, i % 2 ? .1 : 0, .62, i % 2 ? 2.3 : F, '#2c363f'); }) }, a, b, y0, top, n); wall({ c: '#d5d9d9' }, c, d, 0, top); solid(() => [{ c: '#dfe2e2' }, 1], B.ring, top, top + 1.1, 1, { c: '#a9aca9' });
  wall({ cell: pic(w, 9.5, 16, r => { r(0, 0, w, 9.5, '#6d747b'); for (let i = 0; i < 12; i++) r(i * w / 12, 0, w / 24, 9.5, i % 3 ? '#7f878d' : '#5c636a'); r(2, 0, w - 4, 3.6, '#2b3238'); }) }, a, b, 0, y0); for (const [p, q] of [[d, a], [b, c]]) wall({ cell: pic(L / 2, 9.5, 12, r => { r(0, 0, L / 2, 9.5, '#737a81'); for (let i = 0; i < 16; i++) r(i * 2, 0, .9, 9.5, i % 3 ? '#858d93' : '#5f666d'); }) }, p, q, 0, y0, 1, 2);
  for (const z of [-8, -20, -34, -48]) { box({ c: '#8d8a80' }, -9 - z * .13, 5 - z * .13, z - 4, z, top + 3.4, top + 3.6, 'fblrtu'); for (const x of [-8, 4]) box({ c: '#dfe2e2' }, x - z * .13, x + .3 - z * .13, z - .3, z, top + 1, top + 3.4, 'fblr'); }
  // low wall with the name at the kerb
  const y = B.land(-20, 11); box({ c: '#7d8388' }, -26, -13, 10.6, 11, y, y + 2.2, 'fblrt'); wall(letters('ibis styles', 6, 1.3, '#4fae5a'), [-22.5, 11.1], [-16.5, 11.1], y + .5, y + 1.8); B.stop([[-26, 11], [-13, 11], [-13, 10.6], [-26, 10.6]]); B.lamp(-3, 5, 2, 9); };

// 1426150312156376, 590770687366866. Mặt nam cong, mặt biển vát lục, chiếu nghỉ hở. Ước lượng bán kính.
const mepros = B => {
  const { solid, pic, ring } = B;
  const panel = (glass, frame, belt) => ({ cell: pic(4, 3.4, 36, r => {
    r(0, 0, 4, 3.4, frame);
    r(.09, belt, 3.82, 3.32 - belt, glass);
    r(.09, belt, 3.82, .77, '#203b4c');
    r(1.96, belt, .08, 3.32 - belt, '#243944');
    r(0, 3.31, 4, .09, '#869499');
  }) });
  const blue = ['#214972','#29577e','#305e86','#28567b'].map(c => panel(c, '#626b70', .28));
  const green = panel('#235058', '#182f35', .09);
  const north = panel('#26323a', '#b2b2a6', .6);
  const face = (len, i) => [i < 4 || i === 8 ? blue[i % 4] : i < 6 ? green : north, Math.max(1, Math.round(len / 4))];
  solid({ c: '#303d45' }, ring, 0, 6);
  solid(face, ring, 6, 13.6, 2);
  solid(face, ring, 13.6, 61.2, 14);
  solid({ c: '#46575c' }, ring, 61.2, 62, 1, { c: '#757d80' });
  for (let j = 0; j < 14; j++) {
    const y = 13.6 + j * 3.4;
    B.wall(j % 4 === 2 ? rail : green, [-2, .04], [2.5, 1.1], y, y + (j % 4 === 2 ? 1 : 3.4));
    B.wall(green, [2.5, 1.1], [3.6, -.2], y, y + 3.4);
    B.flat({ c: '#65747a' }, [[-2,.04],[2.5,1.1],[3.6,-.2]], y);
  }
};

const green = B => { const { wall, solid, pic, panes, win, box, letters, ledge } = B, [a, b, c, d] = B.ring, F = 3.05, y0 = 6.4, n = 7, top = y0 + n * F, h = top + 4, w = len(a, b), l = len(b, c);
  const f = { cell: pic(w, F, 18, r => { r(0, 0, w, F, '#e4e7e7'); r(3.5, 0, 1.2, F, '#b4babd'); r(13.4, 0, 1.2, F, '#b4babd'); win(r, .8, .8, 1.8, 1.7, '#cfd6d6', '#5a7474', 2); win(r, 16.4, .8, 1.8, 1.7, '#cfd6d6', '#5a7474', 2); }) }, sd = { cell: pic(l, F, 16, r => { r(0, 0, l, F, '#e4e7e7'); for (const x of [1.6, 7, 13.6, 20]) win(r, x, .8, 1.7, 1.6, '#cfd6d6', '#56696b', 2); for (const x of [4, 10.4]) { r(x, .1, 2.3, 2.5, '#6d7676'); win(r, x + .3, .1, 1.7, 2.2); } }) };
  solid(() => [{ c: '#737c80' }, 1], B.ring, 0, y0); wall(f, a, b, y0, top, n); wall(sd, b, c, y0, top, n); wall({ c: '#dde0df' }, d, a, y0, h); wall({ c: '#d3d6d5' }, c, d, y0, h); solid(() => [{ c: '#9da6ab' }, 1], B.ring.map(([x, z], i) => [x + (i % 3 ? .4 : -.4), z + (i < 2 ? .4 : 0)]), top, top + .7, 1, { c: '#b4b9b9' }); wall({ c: '#e4e7e7' }, a, b, top + .7, h); wall({ c: '#e4e7e7' }, b, c, top + .7, h); B.flat({ c: '#b4b9b9' }, B.ring, h);
  const G = { kind: 'gloss', cell: pic(8, 7, 22, r => panes(r, 0, 0, 8, 7, 8, 7, ['#4f7d76', '#5d8d84', '#436c67', '#6f9c92'], '#35564f', .08)) }, q = u => along(a, b, u, .5); for (let i = 0; i < 4; i++) { const u = 5 + i * 2.1, y = top - 1.6 + 1.6 * Math.sin(Math.PI * (i + .5) / 4); wall({ ...G, cell: [G.cell[0] + (G.cell[2] - G.cell[0]) * i / 4, G.cell[1], G.cell[0] + (G.cell[2] - G.cell[0]) * (i + 1) / 4, G.cell[3]] }, q(u), q(u + 2.1), y0 + 1, y, 3); }
  for (const x of [4, 10.4]) for (let j = 0; j < n; j++) { const p = along(b, c, x - .2, 1), e = along(b, c, x + 2.5, 1), g = along(b, c, x + 2.5), i = along(b, c, x - .2), y = y0 + j * F; for (const [u, v] of [[i, p], [p, e], [e, g]]) wall({ c: '#aab3b7' }, u, v, y - .1, y + .9); B.flat({ c: '#c9cfd0' }, [i, p, e, g], y + .1); }
  wall(letters('GREEN HOTEL', 11, 1.7, '#2f8a63', { edge: '#e8eeea' }), along(b, c, 3, .15), along(b, c, 14, .15), top + 1.6, top + 3.3); wall(letters('GREEN HOTEL', 11, 1.7, '#2f8a63', { edge: '#e8eeea' }), along(a, b, 4.8, .15), along(a, b, 15.8, .15), top + 1.6, top + 3.3);
  const o = [1, -12]; for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) { const P = (i, j) => { const t = i * Math.PI / 6, r = 4.4 * Math.cos(j * Math.PI / 6); return [o[0] + r * Math.sin(t), h + 1 + 2.4 * Math.sin(j * Math.PI / 6), o[1] + r * Math.cos(t)]; }; B.quad({ c: i % 2 ? '#3f86a8' : '#5a9cba', kind: 'gloss' }, P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)); } box({ c: '#dfe3e3' }, o[0] - 4.6, o[0] + 4.6, o[1] - 4.6, o[1] + 4.6, h, h + 1);
  B.lit(b, c, y0, F, n, [1.6, 7, 13.6, 20], 1.7, 1.6, .8); B.lamp(0, 4, 2, 7); };

const victory1 = B => { const { W, D, wall, box, pic, win, ledge, letters } = B, F = 3.3, S = B.sides, n = 5, top = n * F, y = '#ecdfae'; const f = l => ({ cell: pic(l, F, 18, (r, g, a, b) => { r(0, 0, l, F, y); r(0, 0, l, .3, '#d3c184'); for (let x = 1.2; x + 2 < l; x += 4.1) { r(x, .3, 2, 1.9, '#5a625f'); g.fillStyle = '#5a625f'; g.beginPath(); g.ellipse((x + 1) * a / l, b * (1 - 2.2 / F), a / l, .55 * b / F, 0, 0, 7); g.fill(); r(x + .95, .3, .12, 2.3, y); } }) });
  wall(f(W * 2), ...S.f, 0, top, n); wall(f(D), ...S.l, 0, top, n); wall(f(D), ...S.r, 0, top, n); wall({ c: y }, ...S.b, 0, top); box({ c: '#f3e9c4' }, -W - .4, W + .4, -D, .4, top, top + .8, 'fblrt'); for (let j = 1; j < n; j++) for (const x of [-W + .8, -1.8, W - 5]) ledge({ c: '#f3e9c4' }, [[x, .4], [x + .8, 1.3], [x + 3.4, 1.3], [x + 4.2, .4]], 0, j * F, .8);
  for (const [p, q, t, c] of [[-8, -.6, 'VICTORY', '#c43a34'], [0, 6, 'HOTEL', '#2f5f9c']]) wall(letters(t, q - p, 1.6, c), [p, .1], [q, .1], top + .8, top + 2.4); for (const [p, q, t, c] of [[-2, -9.4, 'VICTORY', '#c43a34'], [-10, -16, 'HOTEL', '#2f5f9c']]) wall(letters(t, p - q, 1.6, c), [W, p], [W, q], top + .8, top + 2.4); };
const nhahang = B => { const { W, D, wall, box, letters, pic, quad } = B; box({ c: '#2b4437' }, -W, W, -D, 0, 0, 3.9, 'blrt'); wall({ cell: pic(17.5, 2.8, 18, r => { r(0, 0, 17.5, 2.8, '#2a2f29'); for (let i = 0; i < 5; i++) { r(i * 3.5, 0, .3, 2.8, '#274034'); r(i * 3.5 + .8, .1, 2, .8, '#7a5a3a'); r(i * 3.5 + .3, .9, 3.2, .1, '#4a6a54'); } }) }, ...B.sides.f, 0, 2.8, 1, 2); wall({ c: '#274034' }, [-W, 1], [W, 1], 2.9, 4.4); wall({ cell: pic(4, .4, 40, r => { for (let i = 0; i < 10; i++) r(i * .4, 0, .4, .4, i % 2 ? '#f0f0ea' : '#2f5a45'); }) }, [-W, 1.7], [W, 1.7], 2.5, 2.9, 1, 9); quad({ c: '#2f5a45' }, [-W, 2.9, 1.7], [W, 2.9, 1.7], [W, 3.1, 1], [-W, 3.1, 1]); wall(letters('VICTORY RESTAURANT', 17, 1.2, '#d9b45a'), [-10, 1.1], [7, 1.1], 3, 4.2); for (let i = 0; i < 4; i++) B.lamp(-W + 5 + i * 8, 2.7, 1.6, 5); };

const victory2 = B => { const { W, D, wall, solid, flat, box, pic, panes, win, letters, ledge } = B, F = 3.1, y0 = 13, n = 13, top = y0 + n * F, out = round(-W + 2, W - 1, -40, -10, 5.5).slice(0, -1), inn = round(-W + 3.2, W - 2.2, -40, -11.2, 4.4).slice(0, -1), rear = [out.at(-1), [W - 1, -D + 2], [-W + 2, -D + 2], out[0]];
  const inside = B.once('v', () => pic(5, F, 22, r => { r(0, 0, 5, F, '#d8d3ca'); r(.3, 0, 2, 2.5, '#3e4b54'); r(2.6, 0, 2, 2.5, '#4c5b64'); r(1.25, 0, .08, 2.5, '#d9dcdc'); r(0, 2.85, 5, .25, '#6b4640'); })), band = (m, l, a, b, k) => { for (let i = 0; i + 1 < l.length; i++) wall(m, l[i], l[i + 1], a, b, 1, k ? Math.max(1, Math.round(len(l[i], l[i + 1]) / 5)) : 1); };
  for (let j = 0; j < n; j++) { const y = y0 + j * F; band(white, out, y - .15, y + .65); band(rail, out, y + .65, y + 1.05); band({ cell: inside }, inn, y + .1, y + F - .15, 1); for (let i = 0; i + 1 < out.length; i++) { const [p, q, a, b] = [out[i], out[i + 1], inn[i], inn[i + 1]]; B.quad({ c: '#8a6a62' }, [a[0], y - .15, a[1]], [b[0], y - .15, b[1]], [q[0], y - .15, q[1]], [p[0], y - .15, p[1]]); B.quad(white, [p[0], y + .3, p[1]], [q[0], y + .3, q[1]], [b[0], y + .3, b[1]], [a[0], y + .3, a[1]]); } }
  const sd = { cell: pic(6, F, 20, r => { r(0, 0, 6, F, '#e9ebea'); win(r, .8, .9, 1.8, 1.5, '#f3f4f2', '#3f4c55', 2); win(r, 3.7, .9, 1.8, 1.5, '#f3f4f2', '#3f4c55', 2); }) }; wall(sd, rear[0], rear[1], y0, top, n, 5); wall(sd, rear[1], rear[2], y0, top, n, 8); wall(sd, rear[2], rear[3], y0, top, n, 4); wall(white, inn.at(-1), out.at(-1), y0, top); solid(() => [white, 1], [...out, rear[1], rear[2]], top - .15, top + 1.2, 1, { c: '#b4b7b5' });
  // the blind white stripes with the raised crown
  box(white, -8, -2.5, -12, -9.6, y0, top + 1, 'flr'); wall({ cell: pic(2, F, 24, r => { r(0, 0, 2, F, '#eceeed'); r(.6, .8, .8, 1.5, '#49555c'); }) }, [-6.3, -9.55], [-4.3, -9.55], y0, top, n); solid(() => [white, 1], round(-W + 4, -2.5, -34, -10.2, 5), top + 1.2, top + 4.4, 1, { c: '#b4b7b5' });
  // podium
  const s = B.sides; box({ c: '#b9bdbc' }, -W, W, -D, -3, 0, 3.6, 'lrb'); wall({ cell: pic(18, 3.6, 18, r => { r(0, 0, 18, 3.6, '#54606a'); for (let i = 0; i < 6; i++) { r(i * 3 + .2, .1, 2.6, 3.1, '#6d838d'); r(i * 3, 0, .4, 3.6, '#b9a78c'); } }) }, [-W, -3], [W, -3], 0, 3.6, 1, 3); flat({ c: '#c9ccca' }, [[-W, -3], [W, -3], [W, 1.4], [-W, 1.4]], 3.6, false); const pod = round(-W, W, -D, 1.4, 3);
  band(white, pod, 3.6, 4.8); band({ cell: B.once('vp', () => pic(5, 2.4, 20, r => { panes(r, 0, 0, 5, 2.4, 5, 1, ['#566a76', '#627985', '#4a5c67'], '#c9ced0', .12); })) }, pod, 4.8, 7.2, 1); band({ cell: B.once('vf', () => pic(5, 2.6, 20, r => { r(0, 0, 5, 2.6, '#eceeed'); for (let i = 0; i < 10; i++) r(i * .5 + .3, .3, .18, 2.3, '#aab0b1'); })) }, pod, 7.2, 9.8, 1); flat({ c: '#c9ccca' }, pod, 9.8); band(rail, pod, 9.8, 10.7); band({ cell: B.once('vp', () => 0) }, inn, 9.8, y0 - .15, 1);
  for (let i = 0; i < 6; i++) box({ c: '#cbb99a' }, -W + 2 + i * 8.6, -W + 2.8 + i * 8.6, .2, 1, 0, 3.6, 'fblr'); wall(letters('VICTORY HOTEL', 11, 1.3, '#2f7a5c'), [W - 14, 1.55], [W - 3, 1.55], 7.4, 8.7);
  const t = letters('VICTORY HOTEL', 17, 2.2, '#2c6b58', { edge: '#dfe5e1' }); wall(t, [W - 1.2, -18], [W - 1.2, -35], top + 1.3, top + 3.5); wall(t, [0, -10.2], [17, -10.2], top + 1.3, top + 3.5); box({ c: '#c9ccca' }, 4, 16, -34, -24, top + 1.2, top + 4);
  // boulder with the greeting on the forecourt
  const y = B.land(-W - 4, 11), k = [[-2.7, 0], [-2.2, 1.2], [-.8, 1.5], [1.6, 1.35], [2.6, .8], [2.7, 0]]; for (let i = 1; i + 1 < k.length; i++) B.tri({ c: '#dcd6c8' }, [k[0], k[i + 1], k[i]].map(([u, v]) => [-W - 4 + u, y + v, 11.6]), [[0, 0], [1, 0], [1, 1]]); for (let i = 0; i + 1 < k.length; i++) B.quad({ c: '#c4bdad' }, [-W - 4 + k[i][0], y + k[i][1], 11.6], [-W - 4 + k[i + 1][0], y + k[i + 1][1], 11.6], [-W - 4 + k[i + 1][0], y + k[i + 1][1], 10.4], [-W - 4 + k[i][0], y + k[i][1], 10.4]); wall(letters('Vũng Tàu', 5, 1.1, '#6b4a3a', { font: 'italic bold' }), [-W - 5.7, 11.66], [-W - 2.4, 11.66], y + .35, y + 1.1); B.stop([[-W - 7, 11.6], [-W - 1, 11.6], [-W - 1, 10.4], [-W - 7, 10.4]]);
  B.lit([-W + 7, -11.14], [W - 7, -11.14], y0, F, n, [.4, 5.4, 15.4, 20.4, 25.4, 30.4], 1.9, 2.3, .1, .3); for (let i = 0; i < 4; i++) B.lamp(-W + 8 + i * 13, 3.4, 0, 8); };

export default kit => build(kit, { ibis, mepros, green, victory1, nhahang, victory2 });
