// Where people can be: walking lines along pavements, promenade and shore, and fixed scenes (stalls, players, families on the sand).
// Everything follows from the map and hashes of position; lines and scenes are worked out when somebody first comes near.
import * as THREE from 'three';
import { inIsland } from './circles.js';
import { inside } from './collide.js';
import { hash } from './people-looks.js';

const STEP = 2, ENTRY = 6, CELL = 60;                    // metres between points of a line, points between entries, size of a cell
const key = (i, j) => i * 100003 + j, { floor, hypot, min, max, abs, sin, cos, PI, atan2 } = Math;
const pick = (a, r) => a[min(a.length - 1, r * a.length | 0)];

export function makePlaces(ctx, seafrontRoot) {
  const { city, land } = ctx, front = city.seafront, top = front.top, walkTop = (x, z) => ctx.height(x, z);
  const { indoors, ready } = ctx;                         // ready(x, z, r): are the houses there loaded

  const [ox, oz, turn] = front.square, ca = cos(turn), sa = sin(turn), square = (a, b) => [ox + a * ca + b * sa, oz - a * sa + b * ca], local = (x, z) => [(x - ox) * ca - (z - oz) * sa, (x - ox) * sa + (z - oz) * ca];
  const wetAt = (x, z) => { const [a, b] = local(x, z); return abs(a) < 22.6 && b > -37.7 && b < -22.7; }, paving = (x, z) => top + (wetAt(x, z) ? .125 : .065);   // the fountain floor lies a little higher

  // ---- things to walk round, on a 1 m grid near the seafront landmarks, and trunks and stalls everywhere
  const posts = new Map(), post = (x, z, r) => { for (let i = floor((x - r - .5) / 4); i <= floor((x + r + .5) / 4); i++) for (let j = floor((z - r - .5) / 4); j <= floor((z + r + .5) / 4); j++) { const k = key(i, j), v = posts.get(k); v ? v.push(x, z, r) : posts.set(k, [x, z, r]); } };
  const grow = trees => { for (let i = 0; i < trees.length; i += 3) post(trees[i], trees[i + 1], .3); }; grow(front.trees);
  const postsAt = (x, z) => posts.get(key(floor(x / 4), floor(z / 4)));
  const hits = (x, z, r) => { const l = postsAt(x, z); if (l) for (let i = 0; i < l.length; i += 3) if (hypot(l[i] - x, l[i + 1] - z) < l[i + 2] + r) return true; return false; };
  const solid = new Set();
  (() => {                                               // whatever stands between knee and head height on the paving
    const v = new THREE.Vector3(), m = new THREE.Matrix4(), P = new Float32Array(9);
    const bake = (o, mat) => { const p = o.geometry.attributes.position, ix = o.geometry.index, n = ix ? ix.count : p.count; for (let i = 0; i + 2 < n; i += 3) {
      let y0 = 1e9, y1 = -1e9; for (let k = 0; k < 3; k++) { v.fromBufferAttribute(p, ix ? ix.getX(i + k) : i + k).applyMatrix4(mat); P[k * 3] = v.x; P[k * 3 + 1] = v.y; P[k * 3 + 2] = v.z; y0 = min(y0, v.y); y1 = max(y1, v.y); }
      if (y1 < top + .3 || y0 > top + 1.8) continue;
      const l = max(hypot(P[3] - P[0], P[5] - P[2]), hypot(P[6] - P[0], P[8] - P[2]), hypot(P[6] - P[3], P[8] - P[5])), c = min(24, Math.ceil(l / .8) + 1);
      for (let a = 0; a <= c; a++) for (let b = 0; a + b <= c; b++) { const e = 1 - (a + b) / c, s = a / c, t = b / c, y = P[1] * e + P[4] * s + P[7] * t; if (y > top + .3 && y < top + 1.8) solid.add(key(floor(P[0] * e + P[3] * s + P[6] * t), floor(P[2] * e + P[5] * s + P[8] * t))); }
    } };
    const visit = o => { if (o.isMesh && !['jets', 'sparks', 'pools', 'people', 'stand', 'sit', 'standCloth', 'sitCloth', 'umbrellas', 'loungers'].includes(o.name) && !o.userData.plants) { if (o.isInstancedMesh) { if (o.geometry.attributes.position.count < 700) for (let i = 0; i < min(o.count, 400); i++) { o.getMatrixAt(i, m); bake(o, m.premultiply(o.matrixWorld)); } } else if (o.geometry.attributes.position.count < 120000) bake(o, o.matrixWorld); } o.children.forEach(visit); };
    for (const o of seafrontRoot?.children ?? []) if (o.isGroup && !/plant|tree|people|beachLife/i.test(o.name)) { o.updateWorldMatrix(true, true); visit(o); }
  })();
  const built = (x, z) => solid.has(key(floor(x), floor(z)));

  // ---- carriageways, to keep off them
  const lanes = new Map(), known = new Uint8Array(city.roads.length), boxes = city.roads.map(([, , r]) => { const b = [1e9, -1e9, 1e9, -1e9]; for (let i = 0; i < r.length; i += 2) { b[0] = min(b[0], r[i]); b[1] = max(b[1], r[i]); b[2] = min(b[2], r[i + 1]); b[3] = max(b[3], r[i + 1]); } return b; });
  function lane([, w, r], id) { if (w >= 5) for (let i = 2; i < r.length; i += 2) {
    const n = max(1, Math.ceil(hypot(r[i] - r[i - 2], r[i + 1] - r[i - 1]) / 12)); let last;
    for (let k = 0; k <= n; k++) { const c = key(floor((r[i - 2] + (r[i] - r[i - 2]) * k / n) / 24), floor((r[i - 1] + (r[i + 1] - r[i - 1]) * k / n) / 24)); if (c !== last) { last = c; lanes.has(c) ? lanes.get(c).push(id, i) : lanes.set(c, [id, i]); } }
  } }
  const MAIN = /^(primary|secondary|tertiary)$/;
  function onRoad(x, z, gap, except = -1, along = null) {              // on some carriageway, or nearer to it than `gap`
    const ci = floor(x / 24), cj = floor(z / 24);
    for (let a = ci - 1; a <= ci + 1; a++) for (let b = cj - 1; b <= cj + 1; b++) { const l = lanes.get(key(a, b)); if (l) for (let q = 0; q < l.length; q += 2) {
      if (l[q] === except) continue; const [, w, r] = city.roads[l[q]], i = l[q + 1], ex = r[i] - r[i - 2], ez = r[i + 1] - r[i - 1], t = min(max(((x - r[i - 2]) * ex + (z - r[i - 1]) * ez) / (ex * ex + ez * ez || 1), 0), 1);
      if (hypot(x - r[i - 2] - ex * t, z - r[i - 1] - ez * t) < w / 2 + gap) { if (along && !(abs(ex * along.nx + ez * along.nz) < .3 * hypot(ex, ez) && MAIN.test(city.roads[l[q]][0]))) continue; return true; }
    } }
    return false;
  }

  // ---- lines: { x, z, nx, nz (to the left of the way), ok, half: how far one may stray, y } per point
  const lines = [], cells = new Map(), at = (x, z) => { const k = key(floor(x / CELL), floor(z / CELL)); let c = cells.get(k); if (!c) cells.set(k, c = { entries: [], sites: null, road: false }); return c; };
  function line(pts, o, id = lines.length) {             // pts: flat x, z. o: { kind, busy: people per 100 m, half, off, w, road, y }
    const X = [], Z = [], NX = [], NZ = []; let rest = 0;
    for (let i = 2; i < pts.length; i += 2) {
      const ex = pts[i] - pts[i - 2], ez = pts[i + 1] - pts[i - 1], l = hypot(ex, ez); if (l < .01) continue;
      for (let d = rest; d < l; d += STEP) { X.push(pts[i - 2] + ex * d / l); Z.push(pts[i - 1] + ez * d / l); NX.push(ez / l); NZ.push(-ex / l); rest = d + STEP - l; }
    }
    if (X.length < 4) return;
    const L = { ...o, id, n: X.length, x: Float32Array.from(X), z: Float32Array.from(Z), nx: Float32Array.from(NX), nz: Float32Array.from(NZ), ok: null };
    lines[id] = L; for (let i = 0; i < L.n; i += ENTRY) at(X[i], Z[i]).entries.push(id, i);
  }
  const BUSY = { primary: 6.5, secondary: 6, tertiary: 5, residential: 3, unclassified: 1.2 };
  // The roads of a tile are taken in when the tile is loaded; what has been worked out once stays. Lines of roads have fixed numbers.
  function add(t, trees, foot = []) {
    for (let i = 0; i < foot.length; i += 3) post(foot[i], foot[i + 1], foot[i + 2]);
    grow(trees); boxes.forEach(([a, b, c, d], road) => {
      if (known[road] || a > t.x + t.size + 60 || b < t.x - 60 || c > t.z + t.size + 60 || d < t.z - 60) return; known[road] = 1; const R = city.roads[road], [c_, w, r] = R; lane(R, road);
      if (w >= 5 && BUSY[c_]) for (const side of [1, -1]) line(r, { kind: 'road', side, road, w, busy: BUSY[c_] }, road * 2 + (side > 0 ? 0 : 1));
    });
  }
  function drop(t, trees, foot = []) {
    for (const list of [trees, foot]) for (let q = 0; q < list.length; q += 3) {
      const x = list[q], z = list[q + 1], r = (list === trees ? .3 : list[q + 2]) + .5;
      const c = [floor((x - r) / 4), floor((x + r) / 4)], d = [floor((z - r) / 4), floor((z + r) / 4)];
      for (let i = c[0]; i <= c[1]; i++) for (let j = d[0]; j <= d[1]; j++) { const k = key(i, j), l = posts.get(k); if (!l) continue; for (let e = 0; e < l.length; e += 3) if (l[e] === x && l[e + 1] === z) { l.splice(e, 3); break; } if (!l.length) posts.delete(k); }
    }
  }
  lines.length = city.roads.length * 2;
  front.ribbons.forEach(r => {
    const run = (d, o) => { let p = []; for (const v of r) { const k = d(v); if (k === null) { if (p.length > 4) line(p, o); p = []; } else p.push(v[0] + v[2] * k, v[1] + v[3] * k); } if (p.length > 4) line(p, o); };
    for (const d of [4.6, 7, 9.6]) run(() => d, { kind: 'front', half: .7, busy: 9 });
    run(v => v[4] > 26 ? v[4] - 6.6 : null, { kind: 'front', half: 1.6, busy: 6 });
    const reach = (v, y) => { for (let d = 6; d < 110; d += 2) if (land(v[0] - v[2] * d, v[1] - v[3] * d) < y) return d; return null; }, shore = y => v => { const d = reach(v, y); return d && d > 9 ? -d : null; };
    run(shore(.42), { kind: 'sand', half: 2.6, busy: 12 }); run(shore(.12), { kind: 'sand', half: 1.6, busy: 13 }); run(shore(-.35), { kind: 'wade', half: 2, busy: 7 });
  });
  for (const p of [[-104, -45, 104, -45], [-104, -38, 104, -38], [-100, -30, 100, -30], [-90, -22, 90, -22], [-100, 14, -40, 14], [40, 14, 100, 14], [-70, -46, -36, 18], [70, -46, 36, 18], [-20, -46, -46, 10], [20, -46, 46, 10]]) line([...square(p[0], p[1]), ...square(p[2], p[3])], { kind: 'square', half: 1.3, busy: 9 });

  // Which points of a line can be walked on, and where exactly: worked out in runs of about 100 m, once the houses there are loaded.
  const RUN = 48;
  function open(L, at) {
    const n = L.n, run = at / RUN | 0; if (!L.ok) { L.ok = new Uint8Array(n); L.half_ = new Float32Array(n); L.y = new Float32Array(n).fill(NaN); L.free = new Uint8Array(n); L.done = new Uint8Array(Math.ceil(n / RUN)); }
    if (L.done[run]) return L; const i0 = run * RUN, i1 = min(i0 + RUN, n), { ok, half_: half } = L;
    if (!ready(L.x[i0], L.z[i0], 12) || !ready(L.x[i1 - 1], L.z[i1 - 1], 12) || !ready(L.x[i0 + i1 >> 1], L.z[i0 + i1 >> 1], 12)) return L; L.done[run] = 1;
    const off = new Float32Array(n), road = L.kind === 'road', tries = !road ? [0] : L.w >= 8 ? [1.5, .8, .35, -.55] : [.75, .35, -.5];
    const good = (x, z) => road ? !indoors(x, z) && land(x, z) > .3 : L.kind === 'sand' || L.kind === 'wade' ? !built(x, z) : !built(x, z) && !built(x + .5, z) && !built(x, z + .5) && !indoors(x, z);
    for (let i = i0; i < i1; i++) for (let k = 0; k < tries.length; k++) {
      const o = road ? L.side * (L.w / 2 + tries[k]) : 0, x = L.x[i] + L.nx[i] * o, z = L.z[i] + L.nz[i] * o, e = L.nx[i] * L.side * .45, f = L.nz[i] * L.side * .45;
      if (!good(x, z) || road && !good(x + e, z + f)) continue;
      ok[i] = 1; off[i] = o; half[i] = road ? k ? .15 : L.w >= 8 ? .85 : .35 : L.half; L.free[i] = road && k ? 0 : 1; break;
    }
    if (road) for (let i = i0, run = 0; i <= i1; i++) {  // short stretches on another road are crossings, long ones are no place to walk
      if (i < i1 && ok[i] && onRoad(L.x[i] + L.nx[i] * off[i], L.z[i] + L.nz[i] * off[i], -.3, L.road)) { run++; L.free[i] = 0; continue; }
      if (run * STEP > 26) for (let j = i - run; j < i; j++) ok[j] = 0; run = 0;
    }
    if (road && MAIN.test(city.roads[L.road][0])) for (let i = i0; i < i1; i++) if (ok[i]) {      // the median of a divided road: nobody walks or sells there
      const way = { nx: L.nx[i], nz: L.nz[i] }; for (let d = 1.2; d < 8; d += 2) { const o = L.side * (L.w / 2 + d); if (onRoad(L.x[i] + L.nx[i] * o, L.z[i] + L.nz[i] * o, -.2, L.road, way)) { ok[i] = 0; break; } }
    }
    const s = Float32Array.from(off); for (let i = i0; i < i1; i++) { let a = 0, c = 0; for (let j = max(i0, i - 2); j <= min(i1 - 1, i + 2); j++) if (ok[j]) { a += s[j]; c++; } if (ok[i]) off[i] = a / c; L.x[i] += L.nx[i] * off[i]; L.z[i] += L.nz[i] * off[i]; }
    for (let i = i0; i < i1; i++) if (ok[i]) { if (road && indoors(L.x[i], L.z[i])) ok[i] = 0; const l = postsAt(L.x[i], L.z[i]); if (l) for (let q = 0; q < l.length; q += 3) { const d = (L.x[i] - l[q]) * L.nx[i] + (L.z[i] - l[q + 1]) * L.nz[i], e = hypot(L.x[i] - l[q], L.z[i] - l[q + 1]), m = l[q + 2] + .5; if (e < m) { const g = (d < 0 ? -1 : 1) * (m - abs(d)); if (!indoors(L.x[i] + L.nx[i] * g, L.z[i] + L.nz[i] * g)) { L.x[i] += L.nx[i] * g; L.z[i] += L.nz[i] * g; } half[i] = .15; } } }
    return L;
  }
  const levelAt = (L, i) => { let y = L.y[i]; if (y !== y) y = L.y[i] = L.kind === 'sand' || L.kind === 'wade' ? land(L.x[i], L.z[i]) : L.kind === 'square' ? paving(L.x[i], L.z[i]) : walkTop(L.x[i], L.z[i]); return y; };

  // ---- scenes. slots: [x, z, turn, clip, kinds, tool or option]; props: [name, x, z, turn, colour]. Local +z looks at the street.
  const COL = ['#c8322c', '#2f62b8', '#2f8a4a', '#d8a020', '#2f62b8', '#c8322c'], scenes = {
    banhmi: r => ({ r: 1.3, props: [['banhmi', 0, 0], ['parasol', -.95, -.25, 0, COL[r(1) * 6 | 0]], ['stool', 1.3, -.3, 0, '#c8322c']], slots: [[0, -.72, 0, 'sell', 'seller', 'glove'], [-.3, .95, PI, 'phone', 'any', 'phone', .6], [.45, 1.0, PI - .3, 'stand', 'any', 0, .5]] }),
    banhkhot: r => { const c = COL[r(1) * 6 | 0]; return { r: 2.6, props: [['banhkhot', -1.5, 0], ['parasol', -1.0, -.75, 0, COL[r(2) * 6 | 0]], ...table(1.0, 0, c, r)], slots: [[-1.5, -.78, 0, 'sell', 'seller', 0], ...seats(1.0, 0, r, 'any')] }; },
    coffee: r => { const c = COL[r(1) * 6 | 0]; return { r: 3, props: [['coffee', -2.4, -.15], ['parasol', -1.6, -.7, 0, COL[r(2) * 6 | 0]], ...table(-.35, .1, c, r), ...table(1.75, 0, c, r)], slots: [[-2.4, -.8, 0, 'sell', 'seller', 0], ...seats(-.35, .1, r, 'any', 3), ...seats(1.75, 0, r, 'any', 6)] }; },
    coconut: r => ({ r: 1.4, props: [['coconut', 0, 0], ['parasol', .85, -.35, 0, COL[r(1) * 6 | 0]], ['stool', -1.1, -.1, 0, '#2f62b8']], slots: [[-.1, -.74, .1, 'sell', 'seller', 0], [.2, .95, PI, 'stand', 'any', 0, .5], [-1.1, -.1, .6, 'drink', 'any', 'glass', .5]] }),
    fruit: r => ({ r: 1.1, props: [['baskets', 0, .1]], slots: [[0, -.5, 0, 'squat', 'hat', 0], [.35, .85, PI + .2, 'talk', 'woman', 'sack', .55]] }),
    chat: r => ({ r: 1, props: [], slots: ring(2 + r(1) * 2.6 | 0, .52, r, ['talk', 'stand', 'hips', 'talk']) }),
    sweep: r => ({ r: .8, props: [], slots: [[0, 0, r(1) * 6.3, 'sweep', 'seller', 'broom']] }),
    badminton: r => ({ r: 6, play: 'badminton', props: [['net', 0, 0, PI / 2]], slots: [[-3, 0, PI / 2, 'racquet', 'jogger', 'racquet', 1, 0], [3, 0, -PI / 2, 'racquet', 'jogger', 'racquet', 1, .5], ...(r(1) < .5 ? [[1, 2.6, PI, 'stand', 'any', 0]] : [])] }),
    dacau: r => { const n = 3 + (r(1) > .5); return { r: 3, play: 'dacau', props: [], slots: ring(n, 1.7, r, ['kick']).map((s, i) => [...s.slice(0, 4), 'jogger', 0, 1, i / n]) }; },
    photo: r => ({ r: 2, props: [], slots: [[0, -1.3, 0, 'photo', 'any', 'phone'], [-.3, 1.2, PI, 'pose', 'woman', 0], ...(r(1) < .6 ? [[.4, 1.25, PI, 'hips', 'any', 0]] : [])] }),
    family: r => ({ r: 1.6, props: [['mat', 0, 0, 0, pick(['#3f7fc0', '#c9503f', '#5a9a5a', '#c98aa0', '#d9b45a'], r(1))]], slots: [[-.45, .1, .2, 'lean', 'bather', 0], [.45, .05, -.2, 'sand', 'bather', 0], ...(r(2) < .6 ? [[1.7, .9, -2.2, 'squat', 'child', 0]] : [])], more: r(2) < .6 ? [['castle', 1.35, .45, 0, '#ffffff']] : [] }),
    castle: r => ({ r: 1.2, props: [['castle', 0, 0, r(1) * 6, '#3a9ad8']], slots: [[-.55, .1, PI / 2, 'squat', 'child', 0], [.1, .62, PI, 'squat', 'child', 0], ...(r(2) < .6 ? [[.75, -.2, -PI / 2, 'sand', 'bather', 0]] : [])] }),
    floats: r => ({ r: 1.6, props: [['floats', 0, 0]], slots: [[1.6, .35, .3, 'stand', 'hat', 0]] }),
    night: r => { const c = '#6fd23a'; return { r: 3.4, props: [['seafood', -2.6, 0], ...table(-.4, .3, c, r), ...table(1.7, .1, c, r), ...table(.7, 2, c, r)], slots: [[-2.6, -.8, 0, 'sell', 'seller', 0], ...seats(-.4, .3, r, 'any', 3), ...seats(1.7, .1, r, 'any', 6), ...seats(.7, 2, r, 'any', 9)] }; },   // low bright green tables on the sand
    bathe: r => ({ r: 1.5, sea: 1, props: [], slots: ring(2 + r(1) * 3 | 0, .9 + r(2) * .5, r, ['splash', 'stand', 'splash', 'hips']).map(s => [...s.slice(0, 4), 'bather', 0]) }),
    splash: r => ({ r: 1.2, props: [], slots: ring(2 + r(1) * 3 | 0, .8 + r(2) * .5, r, ['splash', 'hips', 'splash']).map(s => [...s.slice(0, 4), 'child', 0]) }),   // children in the fountain
    swim: r => ({ r: 1.5, sea: 2, props: [], slots: r(1) < .55 ? [[0, 0, r(2) * 6.3, 'float', 'bather', 'ring'], [1.1, .3, r(3) * 6.3, 'splash', 'bather', 0]] : [[0, 0, r(2) * 6.3, 'crawl', 'bather', 0]] }),
    angler: r => ({ r: .8, props: [['bucket', -.6, -.35, 0, '#3f7fc0']], slots: [[0, 0, 0, 'fish', 'angler', 'rod']] }),
  };
  function table(x, z, c) { return [['table', x, z, 0, c], ...[0, 1, 2].map(i => { const a = i * 2.1 + .5; return ['stool', x + sin(a) * .72, z + cos(a) * .72, a, c]; })]; }
  function seats(x, z, r, kind, s = 3) { return [0, 1, 2].filter(i => i < 1 || r(s + i) < .72).map(i => { const a = i * 2.1 + .5, c = pick(['sittalk', 'sit', 'drink', 'sitphone', 'sittalk'], r(s + i + 20)); return [x + sin(a) * .72, z + cos(a) * .72, a + PI, c, kind, c === 'drink' ? 'glass' : c === 'sitphone' ? 'phone' : 0]; }); }
  function ring(n, d, r, clips) { return Array.from({ length: n }, (_, i) => { const a = i / n * 2 * PI + r(9) * 6; return [sin(a) * d, cos(a) * d, a + PI + (r(i + 11) - .5) * .4, clips[i % clips.length], 'any', 0]; }); }

  function site(cell, type, x, z, h, y) {
    const seed = hash(x * 1.7, z * .9) * 1e4, r = k => hash(seed, k), s = scenes[type](r); cell.sites.push({ type, x, z, h, y, seed, live: null, ...s, props: s.props.concat(s.more ?? []) });
    if (!s.sea) post(x, z, s.r * .62);
  }
  const clear = (x, z, r, own) => { for (let i = 0; i < 6; i++) { const a = i * PI / 3, u = x + sin(a) * r, v = z + cos(a) * r; if (indoors(u, v) || onRoad(u, v, .15, own)) return false; } return !indoors(x, z); };
  const parks = [...city.cover.grass ?? [], ...city.cover.pitch ?? []].map(p => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < p.length; i += 2) { a = min(a, p[i]); b = max(b, p[i]); c = min(c, p[i + 1]); d = max(d, p[i + 1]); } return [p, a, b, c, d]; });
  const stations = new Map(); front.ribbons.forEach((r, k) => r.forEach((v, i) => { const c = key(floor(v[0] / CELL), floor(v[1] / CELL)); stations.has(c) ? stations.get(c).push(v, i + k * 500) : stations.set(c, [v, i + k * 500]); at(v[0], v[1]); }));

  function fill(cell, ci, cj) {                          // the scenes of one cell; false: its houses are not loaded yet
    if (!ready((ci + .5) * CELL, (cj + .5) * CELL, CELL * .7)) return false; cell.sites = [];
    for (let e = 0; e < cell.entries.length; e += 2) {
      const L = lines[cell.entries[e]], i = cell.entries[e + 1], q = hash(L.id * 3.7 + i, 5); open(L, i); if (!L.ok[i] || !L.free[i]) continue;
      if (L.kind === 'square') { if (q < .3) { const wet = wetAt(L.x[i], L.z[i]); const s = hash(i, L.id) < .5 ? 2.6 : -2.6, x = L.x[i] + L.nx[i] * s, z = L.z[i] + L.nz[i] * s; if (!built(x, z) && !built(x + 1.3, z) && !built(x - 1.3, z) && !built(x, z + 1.3) && !built(x, z - 1.3) && !hits(x, z, 1)) site(cell, wet ? 'splash' : pick(['photo', 'chat', 'photo', 'dacau', 'chat', 'coconut'], q / .3), x, z, hash(i, 3) * 6.28, paving(x, z)); } continue; }
      if (L.kind === 'front') { if (L.half > 1 ? q < .1 : q < .035) { const side = L.half > 1 ? -1 : 1, x = L.x[i] + L.nx[i] * 2.1 * side, z = L.z[i] + L.nz[i] * 2.1 * side; if (!built(x, z) && !hits(x, z, 1.5)) site(cell, pick(['coconut', 'fruit', 'chat', 'photo', 'coffee', 'sweep'], hash(i, 8)), x, z, atan2(-L.nx[i] * side, -L.nz[i] * side), walkTop(x, z)); } continue; }
      if (L.kind !== 'road') continue;
      const wide = L.w >= 8; if (q > (wide ? .16 : .075)) continue;
      const type = pick(wide ? ['coffee', 'banhmi', 'banhkhot', 'coconut', 'fruit', 'chat', 'coffee', 'sweep'] : ['fruit', 'chat', 'banhmi', 'chat', 'coffee', 'sweep', 'banhkhot'], hash(i * 1.3, L.id)), s = L.side, big = type === 'coffee' || type === 'banhkhot';
      const o = wide ? 1.0 : .55, x = L.x[i] + L.nx[i] * s * o, z = L.z[i] + L.nz[i] * s * o, h = atan2(-L.nx[i] * s, -L.nz[i] * s);
      if (inIsland(x,z) || !clear(x, z, wide ? .75 : .45, L.road) || hits(x, z, big ? 2.2 : 1.1) || ctx.parked?.(x, z, big ? 2.8 : 1.3)) continue;
      const u = cos(h), v = -sin(h), far = big ? 2.6 : 1.1; if ([-far, -far / 2, far / 2, far].some(k => hits(x + u * k, z + v * k, .8) || indoors(x + u * k, z + v * k) || onRoad(x + u * k, z + v * k, .15, L.road))) continue;
      site(cell, type, x, z, h, walkTop(x, z));
      const span = Math.ceil(far / STEP) + 1; if (type !== 'sweep') for (let j = max(0, i - span); j <= min(L.n - 1, i + span); j++) { const t = wide ? 1.35 : 1.05; L.x[j] -= L.nx[j] * s * t; L.z[j] -= L.nz[j] * s * t; L.half_[j] = .15; }  // passers-by keep to the kerb here
    }
    for (const [p, x0, x1, z0, z1] of parks) for (let a = 0; a < 7; a++) {
      const x = (ci + hash(ci * 7 + a, cj)) * CELL, z = (cj + hash(cj * 5 + a, ci)) * CELL; if (x < x0 || x > x1 || z < z0 || z > z1 || !inside(p, x, z)) continue;
      const y = land(x, z); if (y < 1 || abs(land(x + 5, z) - y) > .5 || abs(land(x, z + 5) - y) > .5 || !clear(x, z, 4.5) || [0, 1, 2, 3, 4, 5, 6, 7].some(i => hits(x + sin(i * .785) * 3, z + cos(i * .785) * 3, 1.2)) || hits(x, z, 1)) continue;
      site(cell, pick(['badminton', 'dacau', 'chat', 'badminton', 'family'], hash(x, z)), x, z, hash(z, x) * 6.28, walkTop(x, z)); break;
    }
    const st = stations.get(key(ci, cj)); if (st) for (let e = 0; e < st.length; e += 2) {
      const [x, z, nx, nz] = st[e], n = st[e + 1], h = atan2(-nx, -nz), p = d => [x - nx * d, z - nz * d];
      for (let k = 0; k < 12; k++) {
        const q = hash(n * 7 + k, 21), side = (hash(n * 7 + k, 22) - .5) * 7, d = k < 6 ? 11 + hash(n * 7 + k, 23) * 62 : 30 + hash(n * 7 + k, 23) * 75, [u0, v0] = p(d), u = u0 + nz * side, v = v0 - nx * side, y = land(u, v);
        if (k < 6) {
          if (y < .3 || y > 3 || q > .62 || built(u, v)) continue;
          const row = abs(((n % 500) % 13) - 6) * 8 < 15 && d > 15 && d < 34; if (row) continue;          // the rows of umbrellas are already there
          if (hits(u, v, 1.6)) continue;
          site(cell, q < .045 ? 'floats' : q < .16 ? 'castle' : q < .23 ? 'night' : q < .33 ? 'chat' : q < .42 ? 'photo' : q < .45 ? 'coconut' : 'family', u, v, h + (hash(n, k) - .5) * .8, y);
        } else if (y < -.3 && y > -.95) site(cell, 'bathe', u, v, h, y); else if (y <= -.95 && y > -2.4 && q < .75) site(cell, 'swim', u, v, h, 0);
      }
    }
    if (hash(ci, cj + .5) < .6) for (let a = 0; a < 14; a++) {      // anglers on rocks and sea walls, facing the water
      const x = (ci + hash(ci + a * 3, cj)) * CELL, z = (cj + hash(cj + a * 3, ci)) * CELL, y = land(x, z); if (y < .7 || y > 3.6 || hypot(x - ox, z - oz) < 1500 && x > 300) continue;
      let best = 0, dir = 0; for (let i = 0; i < 12; i++) { const t = i * PI / 6, w = land(x + sin(t) * 9, z + cos(t) * 9); if (w < best) { best = w; dir = t; } }
      if (best > -.2 || !clear(x, z, .8) || onRoad(x, z, .8)) continue; site(cell, 'angler', x, z, dir, walkTop(x, z)); break;
    }
    return true;
  }
  const cellAt = (ci, cj) => cells.get(key(ci, cj)) ?? (cells.set(key(ci, cj), { entries: [], sites: null }), cells.get(key(ci, cj)));
  return { add, drop, lines, open, levelAt, cellAt, fill, indoors, onRoad, postsAt, built, STEP, CELL, clearWay(x0, z0, x1, z1) { for (let i = 1; i < 6; i++) { const x = x0 + (x1 - x0) * i / 6, z = z0 + (z1 - z0) * i / 6; if (indoors(x, z) || built(x, z)) return false; } return true; } };
}
