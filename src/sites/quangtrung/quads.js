// Flat pieces: boxes with only the sides that can be seen, and pictures hung in the air.
import { tools } from '../commercial.js';
import { soft } from './brush.js';
export function quads(kit) {
  const { T, face } = tools(kit);
  // A box with only the sides that can be seen: f(ront) b(ack) l(eft) r(ight) t(op) u(nderside)
  const SIDES = { f: [0, 1, 5, 4], b: [3, 2, 6, 7], l: [2, 0, 4, 6], r: [1, 3, 7, 5], t: [4, 5, 7, 6], u: [2, 3, 1, 0] };
  function block(p, w, h, d, x, y, z, c, sides = 'flrt', o) {
    const P = [], I = []; for (const s of sides) { const n = P.length / 3; for (const k of SIDES[s]) P.push(x + (k & 1 ? w : 0), y + (k & 4 ? h : 0), z - (k & 2 ? d : 0)); I.push(n, n + 1, n + 2, n, n + 2, n + 3); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); const m = kit.mesh(g.toNonIndexed(), soft(c), o); m.geometry.computeVertexNormals(); p.add(m); return m;
  }                                                                                             // x: left edge, y: underside, z: front, d goes inland
  const show = (p, pic, x, y, z, o = {}) => face(p, o.w ?? pic.w, o.h ?? pic.h, x + (o.w ?? pic.w) / 2, y + (o.h ?? pic.h) / 2, z, o.turn ?? 0, '#ffffff', { cell: pic.cell, ...o.mesh });
  return { block, show };
}
