// Asphalt bays with yellow lines between the road and the wall of Khu 5 tầng, inner kerb. Photos: see plan.js. Guessed: the width of a stall (2.75 m, counted against cars).
import { tools } from '../nhathovungtau/build.js';
import plan, { at, BAYS, IN, OUT, STALL } from './plan.js';

export default kit => {
  const T = tools(kit, 0), { V } = T, H = .165;
  const p = (u, v, h) => { const [x, z] = at(u, v), X = x - plan.at[0], Z = z - plan.at[1]; return V(X, T.land(X, Z) + h, Z); };
  const quads = (l, col, o) => { const P = []; for (const [a, b, c, d] of l) P.push(a, b, c, a, c, d); T.tris(P, col, o); };
  const lie = (u0, u1, v0, v1, h0, h1 = h0) => [p(u0, v1, h1), p(u1, v1, h1), p(u1, v0, h0), p(u0, v0, h0)];
  for (const [a, b] of BAYS) {
    const tar = [], line = [], top = [], face = [], n = Math.ceil((b - a) / 5), m = Math.floor((b - a) / STALL);
    for (let i = 0; i < n; i++) {
      const s = a + (b - a) * i / n, e = a + (b - a) * (i + 1) / n;
      tar.push(lie(s, e, IN, OUT, H), lie(s, e, OUT, OUT + .7, H, .012)); line.push(lie(s, e, 9.3, 9.42, H + .012), lie(s, e, IN + .12, IN + .22, H + .012));
      top.push(lie(s, e, IN - .2, IN, H + .13)); face.push([p(s, IN, H), p(e, IN, H), p(e, IN, H + .13), p(s, IN, H + .13)]);
    }
    for (let i = 0; i <= m; i++) line.push(lie(a + i * STALL + .02, a + i * STALL + .13, IN + .2, 9.34, H + .012));
    quads(tar, '#3f4143'); quads(line, '#c99a2e'); quads(top, '#a9a69d'); quads(face, '#8f8c84');
  }
  return T.root;
};
