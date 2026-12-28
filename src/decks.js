// here they get a carriageway in the look of the road itself, concrete sides, railings and piles.
import * as THREE from 'three';
import { groundMaterial } from './ground.js';

export function makeDecks(decks, land) {
  const group = new THREE.Group(), top = { p: [], n: [], i: [] }, side = { p: [], n: [], c: [] }; group.name = 'decks';
  const face = (a, b, c, d, n, col) => { for (const v of [a, b, c, a, c, d]) { side.p.push(...v); side.n.push(...n); side.c.push(...col); } };
  const box = (x, z, ux, uz, l, w, y0, y1, col) => { const P = (a, b, y) => [x + ux * a - uz * b, y, z + uz * a + ux * b], c = [[-l, -w], [l, -w], [l, w], [-l, w]]; for (let i = 0; i < 4; i++) { const [a, b] = c[i], [d, e] = c[(i + 1) % 4], nx = [0, 1, 0, -1][i], nz = [-1, 0, 1, 0][i]; face(P(d, e, y0), P(a, b, y0), P(a, b, y1), P(d, e, y1), [ux * nx - uz * nz, 0, uz * nx + ux * nz], col); } face(P(-l, w, y1), P(l, w, y1), P(l, -w, y1), P(-l, -w, y1), [0, 1, 0], col); };
  const GREY = [.5, .49, .46], DARK = [.33, .33, .31], RAIL = [.72, .73, .72];
  for (const { pts, w, low: flat } of decks) {
    const n = pts.length / 5, half = w / 2 + .3;
    for (let k = 0; k < n; k++) {
      const [x, z, ux, uz, y] = pts.subarray(k * 5, k * 5 + 5), q = top.p.length / 3; for (const e of [-half, half]) { top.p.push(x - uz * e, y + .02, z + ux * e); top.n.push(0, 1, 0); }
      if (k) { top.i.push(q - 2, q - 1, q, q, q - 1, q + 1);
        const [a, b, vx, vz, h] = pts.subarray(k * 5 - 5, k * 5);
        for (const e of [-1, 1]) { const A = [a - vz * half * e, h, b + vx * half * e], B = [x - uz * half * e, y, z + ux * half * e], N = [-uz * e, 0, ux * e], low = v => [v[0], v[1] - .75, v[2]], up = (v, d) => [v[0], v[1] + d, v[2]];
          face(...(e > 0 ? [low(A), low(B), up(B, .22), up(A, .22)] : [low(B), low(A), up(A, .22), up(B, .22)]), N, GREY);
          if (!flat && y - land(x, z) > .8) { for (const d of [.55, .95]) { const P = (v, o, d) => [v[0] - N[0] * o, v[1] + d, v[2] - N[2] * o], M = [-N[0], 0, -N[2]]; face(...(e > 0 ? [A, B] : [B, A]).flatMap((v, i) => i ? [P(v, .05, d), P(v, .05, d + .06)] : [P(v, .05, d)]), P(e > 0 ? A : B, .05, d + .06), N, RAIL); face(...(e > 0 ? [B, A] : [A, B]).flatMap((v, i) => i ? [P(v, .11, d), P(v, .11, d + .06)] : [P(v, .11, d)]), P(e > 0 ? B : A, .11, d + .06), M, RAIL); face(...(e > 0 ? [P(A, .05, d + .06), P(B, .05, d + .06), P(B, .11, d + .06), P(A, .11, d + .06)] : [P(B, .05, d + .06), P(A, .05, d + .06), P(A, .11, d + .06), P(B, .11, d + .06)]), [0, 1, 0], RAIL); } box(B[0] - N[0] * .08, B[2] - N[2] * .08, ux, uz, .05, .05, y, y + 1, RAIL); } }
        const u = v => [v[0], v[1] - .75, v[2]]; face(u([a - vz * half, h, b + vx * half]), u([a + vz * half, h, b - vx * half]), u([x + uz * half, y, z - ux * half]), u([x - uz * half, y, z + ux * half]), [0, -1, 0], DARK); }
      if (k % 7 === 3 && y - land(x, z) > 1.4) for (const e of w > 4 ? [-.35, .35] : [0]) box(x - uz * w * e, z + ux * w * e, ux, uz, .35, .35, land(x, z) - 1, y - .7, DARK);
    }
  }
  if (!decks.length) return group;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(top.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(top.n, 3)); g.setIndex(top.i);
  const mat = groundMaterial(false); mat.polygonOffset = true; mat.polygonOffsetFactor = -1; mat.side = THREE.DoubleSide;
  const s = new THREE.BufferGeometry(); s.setAttribute('position', new THREE.Float32BufferAttribute(side.p, 3)); s.setAttribute('normal', new THREE.Float32BufferAttribute(side.n, 3)); s.setAttribute('color', new THREE.Float32BufferAttribute(side.c, 3));
  for (const m of [new THREE.Mesh(g, mat), new THREE.Mesh(s, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: THREE.DoubleSide }))]) { m.castShadow = m.receiveShadow = true; group.add(m); }
  return group;
}
