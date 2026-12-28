import { inForecourt, nearWalk } from './parkLayout.js';
import { parkWalks } from './beachpark.js';
import * as THREE from 'three';
import { PLANTS } from './plants-models.js';
import { makeLeafMaterial } from './plants-shade.js';
import { small } from './quality.js';
import { hash, patch, nearMark } from './plants-place.js';

const CELL = 12, REACH = small ? 26 : 50, NAMES = Object.keys(PLANTS), MAX = small ? 1800 : 11000;

// Grass, weeds, flower beds and hedges round the eye, made cell by cell and kept while near.
export function makeGround(P, map) {
  const walks = parkWalks(P.front);
  const group = new THREE.Group(), { mat, depth } = makeLeafMaterial(map, 0, REACH - 5, 5, .06);
  const kinds = NAMES.map(name => {
    const cap = name === 'co' ? MAX : name === 'rao' ? 700 : MAX / 4 | 0, g = PLANTS[name](), m = new THREE.InstancedMesh(g, mat, cap);
    m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor.setUsage(THREE.DynamicDrawUsage);
    m.count = 0; m.frustumCulled = false; m.receiveShadow = true; m.customDepthMaterial = depth; m.castShadow = name === 'rao'; m.name = 'plants-' + name; group.add(m);
    return { m, cap };
  });
  const cells = new Map(), id = (i, j) => (i + 4096) * 8192 + j + 4096;

  function grow(i, j) {                                  // fills one cell: per kind a flat list x, y, z, turn, size, bright, warm
    const out = NAMES.map(() => []), X = i * CELL, Z = j * CELL;
    const add = (k, x, y, z, turn, size, b = 1, w = 0) => out[NAMES.indexOf(k)].push(x, y, z, turn, size, b, w);
    const free = (x, z, r) => P.clear(x, z, r), lived = (x, z) => { for (let a = 0; a < 24; a++) if (P.indoors(x + Math.cos(a * .785) * (4 + (a >> 3) * 4), z + Math.sin(a * .785) * (4 + (a >> 3) * 4))) return true; return false; };
    const ribbon = P.ribbonCells(X + CELL / 2, Z + CELL / 2) ?? P.ribbonCells(X, Z) ?? P.ribbonCells(X + CELL, Z + CELL);
    const park = (x, z) => {                             // [distance from the sea wall, depth, along] inside the front park
      for (const [k, s] of ribbon ?? []) {
        const r = P.front.ribbons[k], a = r[s], b = r[s + 1], ex = b[0] - a[0], ez = b[1] - a[1], l = ex * ex + ez * ez, t = ((x - a[0]) * ex + (z - a[1]) * ez) / l; if (t < 0 || t >= 1 || l > 400) continue;
        const d = (x - a[0] - ex * t) * a[2] + (z - a[1] - ez * t) * a[3], w = a[4] + (b[4] - a[4]) * t; if (d >= 0 && d <= w) return [d, w, a[5] + t * (b[5] - a[5]), k];
      }
    };
    const paved = (x, z, k, s, d) => Math.hypot(s-(k?109:1748),d-46)<18.5 || inForecourt(P.front.features,x,z) || (k === 1 && (Math.hypot(s-960,d-25) < 13 || Math.hypot(s-978,d-25) < 10 || Math.hypot(s-990,d-36) < 10)) || P.front.plazas.some(([q, p]) => q === k && inRing(p, s, d)) || nearWalk(walks,k,s,d,.5) || P.front.features.some(f => Math.hypot(f[1] - x, f[2] - z) < 13) || Math.hypot(P.square[0] - x, P.square[1] - z) < 125;
    const step = small ? 1.1 : .62;
    for (let a = 0; a < CELL; a += step) for (let b = 0; b < CELL; b += step) {
      const x = X + a + hash(X + a, Z + b, 1) * step, z = Z + b + hash(X + a, Z + b, 2) * step, h = hash(x, z, 3), s = hash(x, z, 4), t = h * 77, m = patch(x, z, 5), warm = (patch(x, z, 17) - .5) * .24;
      const f = ribbon && park(x, z);
      if (f) {
        const [d, w, along, k] = f; if (d < 14.8 + 1.6 * Math.sin(along * .07) || d > w - 11.6 || paved(x, z, k, along, d)) continue;
        const bed = patch(along, d * 2.6, 13); if (bed > .8) { if (h < .75) add(bed > .86 ? 'hoaA' : 'hoaB', x, P.top, z, t, .75 + s * .4); } else if (h < .95) add('co', x, P.top, z, t, .6 + s * .5, 1.05, .02 + warm);
        continue;
      }
      if (h > .97 && s > .97) continue;
      const y = P.land(x, z); if (y < 2.2) continue;
      const c = P.cover(x, z), rd = P.road(x, z), d = rd.d, walk = rd.w >= 8 ? 3 : rd.w >= 5 ? 1.5 : .2;
      if (d < walk + .15 || nearMark(P, x, z)) continue;
      if (c === 'grass') {
        const bed = patch(x, z, 9); if (!free(x, z, .4)) continue;
        if (bed > .86) { if (h < .7) add(hash(Math.floor(x / 27), Math.floor(z / 27), 8) < .6 ? 'hoaA' : 'hoaB', x, y, z, t, .8 + s * .5); } else if (h < .92) add(h < .03 ? 'coDai' : 'co', x, y, z, t, .55 + s * .5 + m * .25, 1, warm);
      } else if (c === 'wood' || c === 'scrub' || !c && P.hill(x, z, y)) {
        if (h < .1 + (d < walk + 3 ? .28 : 0) && free(x, z, .4)) add(s < .45 ? 'coDai' : s < .72 ? 'dai' : s < .9 ? 'rau' : 'co', x, y, z, t, .8 + hash(x, z, 6) * .9, .95, warm + .04);
      } else if (!c && d < walk + 2.6) {                 // road verge: patches of weeds where nobody walks or lives; before houses the ground is paved
        if (m > .69 && h < .045 && free(x, z, .3) && !lived(x, z)) add('co', x, y, z, t, .22 + s * .12, .68, warm);
      }
    }
    if (ribbon) for (const [k, q] of ribbon) {           // clipped hedge along the road side of the park, as on Thùy Vân
      const r = P.front.ribbons[k], a = r[q], b = r[q + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len > 20) continue;
      for (let e = .5; e < len; e++) { const t = e / len, w = a[4] + (b[4] - a[4]) * t - 1.5, x = a[0] + (b[0] - a[0]) * t + a[2] * w, z = a[1] + (b[1] - a[1]) * t + a[3] * w; if (w < 8 || Math.floor(x / CELL) !== i || Math.floor(z / CELL) !== j || (a[5] + e) % 46 < 3) continue; add('rao', x, P.top, z, -Math.atan2(b[1] - a[1], b[0] - a[0]), 1.06, .95, 0); }
    }
    for (const p of P.city.cover.grass) for (let n = 0; n + 3 < p.length; n += 2) {        // and round the lawns that touch a road
      const ex = p[n + 2] - p[n], ez = p[n + 3] - p[n + 1], len = Math.hypot(ex, ez);
      if (Math.min(p[n], p[n + 2]) > X + CELL || Math.max(p[n], p[n + 2]) < X || Math.min(p[n + 1], p[n + 3]) > Z + CELL || Math.max(p[n + 1], p[n + 3]) < Z || len < 6) continue;
      if (hash(p[0], p[1], 11) < .45) continue;
      for (let e = 1.5; e < len - 1.5; e++) {
        const x = p[n] + ex * e / len, z = p[n + 1] + ez * e / len; if (Math.floor(x / CELL) !== i || Math.floor(z / CELL) !== j || e % 31 < 4) continue;
        const { d, w } = P.road(x, z), walk = w >= 8 ? 3 : w >= 5 ? 1.5 : .2; if (d < walk + .5 || d > walk + 7 || !free(x, z, .5) || P.land(x, z) < 2) continue;
        add('rao', x, P.land(x, z) - .05, z, -Math.atan2(ez, ex), 1.05, .95, 0);
      }
    }
    return out.map(l => new Float32Array(l));
  }

  let ci = NaN, cj = NaN, dirty = false;
  // Called outside of drawing. Makes at most `n` new cells a call.
  function update(eye, low, n = 1) {
    group.visible = low; if (!low) return;
    const i = Math.floor(eye.x / CELL), j = Math.floor(eye.z / CELL), r = Math.ceil(REACH / CELL);
    if (i !== ci || j !== cj) { ci = i; cj = j; dirty = true; for (const [k, c] of cells) if (Math.max(Math.abs(c.i - i), Math.abs(c.j - j)) > r + 4) cells.delete(k); }
    if (!dirty) return;
    let left = 0, best = null, bd = Infinity;
    for (let a = i - r; a <= i + r; a++) for (let b = j - r; b <= j + r; b++) if (!cells.has(id(a, b))) { const d = (a - i) ** 2 + (b - j) ** 2; if (d > (r + .5) ** 2) continue; left++; if (d < bd) { bd = d; best = [a, b]; } }
    if (best) { cells.set(id(...best), { i: best[0], j: best[1], lists: grow(...best) }); if (n > 1) return update(eye, low, n - 1); }
    dirty = left > 1;
    kinds.forEach(({ m, cap }, k) => {
      let c = 0; const A = m.instanceMatrix.array, C = m.instanceColor.array;
      for (let ring = 0; ring <= r && c < cap; ring++) for (let a = i - ring; a <= i + ring && c < cap; a++) for (let b = j - ring; b <= j + ring && c < cap; b += Math.abs(a - i) === ring || !ring ? 1 : 2 * ring) {
        const L = cells.get(id(a, b))?.lists[k]; if (!L) continue;
        for (let q = 0; q < L.length && c < cap; q += 7, c++) write(A, C, c, L[q], L[q + 1], L[q + 2], L[q + 3], L[q + 4], L[q + 5], L[q + 6]);
      }
      m.count = c; m.visible = c > 0; send(m.instanceMatrix, c * 16); send(m.instanceColor, c * 3);
    });
  }
  return { group, update };
}

const inRing = (p, x, z) => { let odd = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if (p[i + 1] > z !== p[j + 1] > z && x < (p[j] - p[i]) * (z - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) odd = !odd; return odd; };
export const send = (a, n) => { a.clearUpdateRanges(); if (n) { a.addUpdateRange(0, n); a.needsUpdate = true; } };
export function write(A, C, c, x, y, z, turn, s, b, w, width = 1) {
  const o = c * 16, q = c * 3, cs = Math.cos(turn) * s * width, sn = Math.sin(turn) * s * width;
  A[o] = cs; A[o + 1] = 0; A[o + 2] = -sn; A[o + 3] = 0; A[o + 4] = 0; A[o + 5] = s; A[o + 6] = 0; A[o + 7] = 0; A[o + 8] = sn; A[o + 9] = 0; A[o + 10] = cs; A[o + 11] = 0; A[o + 12] = x; A[o + 13] = y; A[o + 14] = z; A[o + 15] = 1;
  if (turn >= 2 * Math.PI) { A[o + 4] = .2 * cs / width; A[o + 6] = -.2 * sn / width; }
  // Match the coast foliage in the distant impostors (plants-shade.js).
  C[q] = Math.abs(b) * (1 + w); C[q + 1] = b < 0 ? -.93 * b : b; C[q + 2] = Math.abs(b) * (1 - w);
}
