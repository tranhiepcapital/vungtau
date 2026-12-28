// green hoarding behind the palms, Sammy Hotel with its round corner, ribbon windows and stone sign. Guessed: what stands behind the hoarding (left empty), the back of Sammy, the thickness of the slabs.
import { build } from '../thuyvan.js';
const slab = { c: '#565b61' }, dark = { c: '#2a2d30' };
// 986546103561667. Số trên mặt nghiêng, sát mép bắc.
const hall1 = B => { const { W, D, wall, tri, quad, box, pic } = B, S = B.sides, h0 = 6.5, h1 = 11.5, con = { cell: pic(12, 5, 14, r => { r(0, 0, 12, 5, '#21252a'); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) r(i * 3 + .04, j * 2.5 + .04, 2.92, 2.42, ['#252a30', '#1c2228', '#292e34'][(i + j) % 3]); }) }; const y = u => h0 + (h1 - h0) * u; box(slab, -W, W, -D, 0, 0, .1, 'b');
  for (let i = 0; i < 3; i++) { const a = i / 3, b = (i + 1) / 3, x = -W + a * 2 * W, X = -W + b * 2 * W; quad(con, [x, 0, 0], [X, 0, 0], [X, y(b), 1.6], [x, y(a), 1.6]); quad({ c: '#6d7175' }, [x, y(a), 1.6], [X, y(b), 1.6], [X, y(b), -D], [x, y(a), -D]); } quad(con, [W, 0, 0], [W, 0, -D], [W, h1, -D], [W, h1, 1.6]); quad(con, [-W, 0, -D], [-W, 0, 0], [-W, h0, 1.6], [-W, h0, -D]); quad(slab, [W, 0, -D], [-W, 0, -D], [-W, h0, -D], [W, h1, -D]); const number = B.letters('98', 5, 4, '#d8d7c9');
  const point = (x, h) => [x, h, 1.6 * h / y((x + W) / (2 * W)) + .06];
  quad(number, point(W-7, 2.8), point(W-2, 2.8), point(W-2, 6.8), point(W-7, 6.8));
  wall({ c: '#1d2022' }, [W - 9, .5], [W - 2, .5], 0, 3.4); };
const hall2 = B => { const { W, D, box, pic, wall } = B; box(dark, -W, W, -D, 0, 0, 7, 'blrt'); wall({ cell: pic(14, 7, 14, r => { r(0, 0, 14, 7, '#2b2e30'); for (let i = 0; i < 7; i++) r(i * 2, 0, .08, 7, '#3c4043'); r(0, 0, 14, 2.6, '#1f2223'); r(2, 0, 4, 2.4, '#3b3a34'); }) }, ...B.sides.f, 0, 7, 1, 2); box({ c: '#3d6a52' }, -W, W, 0, 2.2, 2.7, 2.9, 'flrtu'); };
const newwave = B => { const { W, D, wall, quad, tri, letters } = B; B.box(dark, -W + 2, W - 2, -D, -2, 0, 6.5, 'fblrt');
  // big curved slabs, each a sail with a round upper corner, then the black fins
  const sail = (x, w, h, z, m, round) => { const n = 5, top = u => h - (u < .75 ? (1 - u / .75) ** 2 * h * .32 : ((u - .75) / .25) ** 3 * round * h), P = (u, y, k = 0) => [x + u * w, y, z + 1.4 * Math.sin(u * 2.6) - k]; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; quad(m, P(a, 0), P(b, 0), P(b, top(b)), P(a, top(a))); quad(m, P(b, 0, .5), P(a, 0, .5), P(a, top(a), .5), P(b, top(b), .5)); quad({ c: '#7d8288' }, P(a, top(a)), P(b, top(b)), P(b, top(b), .5), P(a, top(a), .5)); } quad(m, P(1, 0), P(1, 0, .5), P(1, top(1), .5), P(1, top(1))); };
  const M = c => ({ cell: B.pic(3.2, 10, 14, r => { r(0, 0, 3.2, 10, c); for (let j = 0; j < 4; j++) r(0, j * 2.5, 3.2, .05, '#484d53'); r(1.6, 0, .05, 10, '#484d53'); }) }), m = M('#646970'), m2 = M('#52575d'); sail(-W, 13, 9.5, 0, m, .5); sail(-W + 10.5, 15, 10.5, .6, m2, .42); sail(-W + 23, 12.5, 11.5, 1.2, m, .25); for (let i = 0; i < 4; i++) sail(-W + 34 + i * 3.2, 4.4, 9.8 - i * 1.1, 1.8 - i * .2, { c: '#24272b', kind: 'gloss' }, .4); wall(letters('NEW WAVE', 5.5, 1.2, '#e6e8e8'), [W - 14, 3.6], [W - 8.5, 3.6], .9, 2.1); };
// 1085974003352205. Hồi gỗ quay hướng bắc. Bảng đứng không đọc rõ.
const quan8 = B => {
  const { box, wall, quad, tri, pic } = B;
  const timber = { cell: pic(3, 4, 24, r => {
    r(0, 0, 3, 4, '#4c3428');
    for (let i = 0; i < 3; i++) r(i+.06, .7, .88, 2.9, '#241f1c');
  }) };
  const tiles = { cell: pic(4, 6, 28, r => {
    r(0, 0, 4, 6, '#a55637');
    for (let i = 0; i < 16; i++) r(i/4, 0, .055, 6, '#cd8358');
    for (let i = 0; i < 18; i++) r(0, i/3, 4, .04, '#713d2c');
  }) };
  const wood = { c: '#63402b' };
  box(wood, -6, 6, -15, 0, 0, 4, 'bl');
  wall(timber, [-6,0], [6,0], 0, 4, 1, 4);
  wall(timber, [6,0], [6,-15], 0, 4, 1, 5);
  for (const sign of [-1,1]) {
    const x = sign * 6;
    tri(wood, [[x,4,-7.5+7.5*sign],[x,4,-7.5-7.5*sign],[x,7,-7.5]], [[0,0],[1,0],[.5,1]]);
    for (const mid of [-4,0,4]) {
      const a = mid-2*sign, b = mid+2*sign, z = -7.5+8.5*sign;
      quad(tiles, [a,3.6,z], [b,3.6,z], [b,7,-7.5], [a,7,-7.5]);
    }
  }
  box({c:'#213b49'}, 2, 2.3, 2, 3.6, 0, 3.6);
  box({c:'#afc3be',fine:true}, 2.31, 2.36, 2.12, 3.48, .25, 1.05);
  B.stop([[2,2],[2.3,2],[2.3,3.6],[2,3.6]]);
};
// 1031454491858508. Mái xanh đen và ghế dưới mái, kích thước ước lượng.
const shelter = B => {
  const frame = { c: '#192e39' }, seat = { c: '#536c76', fine: true };
  B.box(frame,-3,3,-1.8,0,3,3.22,'fblrtu');
  for (const x of [-2.85,-.95,.95,2.85]) B.box(frame,x-.06,x+.06,-1.6,-1.46,0,3);
  B.box(seat,-2,2,-1.45,-.94,.45,.57,'fblrtu');
  for (const x of [-1.6,1.6]) B.box(seat,x,x+.09,-1.4,-1,0,.45);
  B.box({c:'#b9bba2'},-2.88,-2.8,-1.48,-.2,.32,2.9);
  B.stop([[-3,-1.6],[2.9,-1.6],[2.9,-.94],[-3,-.94]]);
};
const rao = B => { const { wall, pic, land, W } = B, m = { cell: pic(8, 2.8, 16, r => { r(0, 0, 8, 2.8, '#5b8272'); for (let x = 0; x < 8; x += .4) r(x, 0, .12, 2.8, '#527666'); r(0, 2.7, 8, .1, '#46675a'); }) }; for (let i = 0; i < 17; i++) { const a = -W + i * B.w / 17, b = a + B.w / 17, y = land((a + b) / 2, 0) - .15; wall(m, [a, 0], [b, 0], y, y + 2.9); wall({ c: '#7d9489' }, [b, -.1], [a, -.1], y, y + 2.9); } B.stop([[-W, 0], [W, 0], [W, -.4], [-W, -.4]]); };
// 662549943323031. Sáu tầng trên đế và một tầng tròn.
const sammy = B => { const { solid, pic, panes, wall, box, letters, stick, land } = B, F = 3.55, y0 = 7.4, n = 6, top = y0 + n * F, cream = { c: '#c3c2b4' }, R0 = B.ring, memo = new Map(), front = i => i >= 0 && i < 13;
  const rib = (l, round) => { const k = `${Math.round(l)}${round}`; if (!memo.has(k)) memo.set(k, { cell: pic(l, F, 15, r => { r(0, 0, l, F, '#c2c3ba'); if (round) { r(0, 1.2, l, 1.75, '#344850'); for (let x = .1; x < l; x += .75) { r(x, .1, .5, .3, '#b9b5a5'); r(x, .55, .5, .3, '#b9b5a5'); } r(0, 1.1, l, .1, '#cfcab8'); for (let x = 0; x < l; x += 1.1) r(x, 1.2, .1, 1.75, '#dedccf'); } else panes(r, .4, .9, l - .8, 1.6, Math.max(2, Math.round(l / 1.1)), 1, ['#5a6a72', '#78868c', '#8f9a9c'], '#eeece2', .1); }) }); return memo.get(k); };
  solid((l, i, p, q) => { const near = Math.max(p[1], q[1]) > -16 && (p[0] + q[0]) / 2 > -4; return l < 2.2 ? [near ? rib(l, 1) : cream, 1] : [rib(l, near ? 1 : 0), 1]; }, R0, y0, top, n); solid(() => [cream, 1], R0, top, top + 1, 1, { c: '#bdb8a8' }); solid(() => [{ c: '#cfcab8' }, 1], R0, 0, 3.4); solid(l => [{ cell: B.once('s2', () => pic(4, 2.4, 16, r => panes(r, 0, 0, 4, 2.4, 4, 1, ['#4a565c', '#5a686e'], '#d8d4c4', .1))) }, Math.max(1, Math.round(l / 4))], R0, 3.4, 5.8); solid(() => [cream, 1], R0, 5.8, y0);
  // the round tower rises one storey more, name over the porch
  const o = [9, -8.5], ring = (r, m = 14) => Array.from({ length: m }, (_, i) => [o[0] + r * Math.sin(i / m * Math.PI * 2), o[1] + r * Math.cos(i / m * Math.PI * 2)]); solid(l => [rib(l, 1), 1], ring(6.4), top + 1, top + 1 + F, 1); solid(() => [cream, 1], ring(6.9), top + 1 + F, top + 2 + F, 1, { c: '#bdb8a8' });
  const sign = [ring(9.6, 40)[2], ring(9.6, 40)[10]]; for (const f of [.35, 1.5]) { const c = [o[0] + 9.4 * Math.sin(f), o[1] + 9.4 * Math.cos(f)], a = Math.cos(f), b = -Math.sin(f), P = u => [c[0] + a * u, c[1] + b * u]; wall(letters('SAMMY', 3.6, 1.1, '#3a4650'), P(-4.6), P(-1), 6, 7.1); wall({ c: '#c43a34' }, P(-.6), P(.2), 5.9, 7.2); wall(letters('HOTEL', 3.4, 1.1, '#3a4650'), P(.6), P(4), 6, 7.1); }
  // stone sign and flags at the kerb
  const y = land(-4, 31.5); box({ c: '#6d6860' }, -9, 1, 31.1, 31.9, y - .2, y + 1.7); wall(letters('SAMMY HOTEL', 7, .9, '#d9c48a'), [-7.5, 31.96], [-.5, 31.96], y + .4, y + 1.3); ['#c83a34', '#e9ebe8', '#c83a34'].forEach((c, i) => { const x = 4 + i * 2.2; stick({ c: '#d6d6d0' }, [x, y, 28.5], [x, y + 8, 28.5], .05); wall({ c }, [x, 28.5], [x + 1.6, 28.8], y + 6.6, y + 7.8); wall({ c }, [x + 1.6, 28.8], [x, 28.5], y + 6.6, y + 7.8); }); B.lamp(-4, y + 2.4, 33.5, 7); B.lamp(9, 3.6, 4, 9); };
export default kit => build(kit, { quan8, shelter, hall1, hall2, newwave, rao, sammy });
