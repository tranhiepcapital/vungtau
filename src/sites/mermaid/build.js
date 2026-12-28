// Mermaid Seaside, Trần Phú. Seen: 1126915896107371 (south), 3000043123482908 (west), 1315537723145228, 2271780656525390: white tower with a rounded southern tip and projecting balcony slabs,
// grey recessed storey at two thirds, lower western wing with its own rounded tip over a grey underside, northern part one storey lower.
// Guessed: everything below 27 m (hidden by trees), the north end.
import { block } from '../caotang.js';
import { RINGS } from './plan.js';

export default kit => {
  const { T, local, walls, out, shaft, pic, glass, loggia, face } = block(kit), white = '#f4f0e4', grey = '#7b8187', W = Math.PI;
  const row = pic(96, 48, white, ...glass(10, 14, 24, 16), ...loggia(48, 6, 38, 34, '#c3d2d6'), ['#d9dddd', 0, 45, 96, 3]);
  // a bar from the round tip s to the end e, half as wide as r
  const bar = (s, e, r) => { const a = Math.atan2(s[1] - e[1], s[0] - e[0]), p = []; for (let i = 0; i <= 8; i++) { const t = a - W / 2 + i * W / 8; p.push([s[0] + Math.cos(t) * r, s[1] + Math.sin(t) * r]); } for (const k of [1, -1]) p.push([e[0] - Math.sin(a) * r * k, e[1] + Math.cos(a) * r * k]); return p; };
  const o = kit.site.at, at = (x, z) => [x - o[0], z - o[1]], tower = bar(at(-2617.6, -3795.6), at(-2585.6, -3839), 9), wing = bar(at(-2626.4, -3799.5), at(-2612, -3820), 7), H = 63;
  const n = local(RINGS.NORTH); shaft(n, -4, 59, white, row, 6.4, 3.1); T.plan(out(n, .4), 59, 60.2, white); T.plan(out(n, -5), 60, 62.5, '#dfe3e3');
  T.plan(out(tower, -.3), -4, 47, white); face(out(tower, -.3), 0, 47, row, 6.4, 3.1, { least: 4 }); T.plan(out(tower, -1.6), 47, 50.4, grey); T.plan(out(tower, -.3), 50.4, H, white); face(out(tower, -.3), 50.4, H, row, 6.4, 3.1, { least: 4 });
  // 926430445611477, 1216467039650134: gầm đầu hồi cong để trống,
  // hai cột tròn màu đất và dải viền trắng. Độ cao sàn dưới ước tính.
  T.plan(out(wing, -.8), -4, 14, '#c9cbc8');
  const core = bar(at(-2620.6, -3807.7), at(-2612, -3820), 6);
  T.plan(core, 14, 26, '#bfa184');
  for(const i of [2,6]) {
    const [x,z]=wing[i], [u,v]=at(-2626.4,-3799.5);
    T.cyl(.84*x+.16*u,14,26,.84*z+.16*v,.65,.65,8,'#d4ad83');
  }
  T.plan(out(wing,.35),25.5,26.3,white); T.plan(out(wing, -.6), 26, 28, grey); T.plan(out(wing, -.3), 28, 45.6, white); face(out(wing, -.3), 28, 45.6, row, 6.4, 3.1, { least: 4 });
  for (let y = 50.4; y < H - 1; y += 3.15) T.plan(out(tower, .75), y, y + .9, '#fbfcfc'); for (let y = 28; y < 45; y += 3.1) T.plan(out(wing, .75), y, y + .9, '#fbfcfc');
  T.plan(out(tower, .4), H - .3, H + 1, white); T.plan(out(wing, .4), 45.4, 46.8, white); T.plan(out(tower, -5), H, H + 3.4, '#dfe3e3');
  // dark round windows' bands of the tips
  for (const [p, y0, y1] of [[tower, 50.4, H], [wing, 28, 45.4]]) for (const [i, e] of walls(p).entries()) if (i < 8 && i % 2) e.on(w => { for (let y = y0 + 1.2; y < y1 - 1.6; y += 3.12) T.panel(-w / 2, w / 2, y, y + 1.4, -.2, '#5b6d79', { glow: .25 }); });
  return T.root;
};
