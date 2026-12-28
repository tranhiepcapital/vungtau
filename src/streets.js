import * as THREE from 'three';
import { groundMaterial } from './ground.js';
import { KERB, hash } from './roads.js';
import { freed } from './facadeMesh.js';
import { COVER } from './cover.js';
import { Q } from './quality.js';
import { RAMP as ramp } from './walk.js';
import { makeNormal } from './height.js';
import { pavedAt } from './sites/index.js';

const TILE = 80, GRID = 2, N = TILE / GRID;              // raised pavements are cut in 80 m tiles on a 2 m lattice inside the terrain triangles
const SLOPE = .06;                                       // how far a kerb face leans out

// `roadInfo(x, z)` tells what kind of place it is. Pavements are cut from the road field, which covers the whole area; ramps come with their tile.
export function makeStreets(ctx, world, windows, heights) {
  const { roads, land, small, walk, indoors } = ctx, { probe, streets } = roads, { x0, z0, nx, nz, step } = ctx.city.grid;
  const group = new THREE.Group();

  const { onFront } = walk, rampsOf = new Map(), covers = new Map(), { x0: tx0, z0: tz0, size } = ctx.city.tile;
  // fine ground cover: into the window of the ground shader, and kept here for the grass
  world.layer({ kind: 'cover', channel: 1, weight: .95, wants: () => Q.n < 2, reach: () => (windows.WIN / 2 - 1) * size - 60, hold: 1, add(t, d) { windows.setCover(t.i, t.j, d.A, d.B); covers.set(t.n, d); }, drop(t) { covers.delete(t.n); } });
  const coverAt = (x, z, out) => { const t = world.tileAt(x, z), c = t && covers.get(t.n); if (!c) return out.fill(0); const i = (Math.min((z - t.z) / size * COVER | 0, COVER - 1) * COVER + Math.min((x - t.x) / size * COVER | 0, COVER - 1)) * 4; for (let k = 0; k < 4; k++) { out[k] = c.A[i + k] / 255; out[k + 4] = c.B[i + k] / 255; } return out; };
  const height = walk.height;

  // Nearest road within about 40 m: { road, class, width, distance (to the centre line), side (+ right of the drawn direction),
  // along, dx, dz (drawn direction), oneWay, zone: 'carriageway' | 'pavement' | null }, or null.
  function roadInfo(x, z) {
    const look = (a, b) => { const f = probe(a, b); let best = -1; for (let i = 0; i < f.n; i++) if (best < 0 || Math.abs(f.t[i]) + Math.max(f.d[i], 0) < Math.abs(f.t[best]) + Math.max(f.d[best], 0)) best = i; return best; };
    const tell = (i, d, zone) => { const f = roads.probeState, st = streets[f.id[i]]; return { road: f.id[i], class: st.cls, width: st.w, distance: d, side: Math.sign(f.t[i]) || 1, along: f.s[i], dx: f.ux[i], dz: f.uz[i], oneWay: roads.oneWay(st, f.s[i]), zone }; };
    let i = look(x, z); const f = roads.probeState;
    if (i >= 0) {
      const own = f.dc < 0 ? f.own : i;
      return tell(own, Math.hypot(Math.max(f.d[own] + streets[f.id[own]].w / 2, 0)), onFront(x, z) ? null : f.dc < 0 ? 'carriageway' : f.dp < 0 ? 'pavement' : f.d[i] < 0 ? 'path' : null);
    }
    for (let r = 8; r <= 40; r += 8) for (let a = 0; a < 12; a++) {
      const u = x + Math.cos(a * .5236) * r, v = z + Math.sin(a * .5236) * r; i = look(u, v);
      if (i >= 0) return tell(i, Math.abs((x - u) * -f.uz[i] + (z - v) * f.ux[i] + f.t[i]), null);
    }
    return null;
  }

  // --- raised pavements
  const mat = groundMaterial(true), tiles = new Map(), W = N + 1;
  const D = new Float32Array(W * W), P = new Float32Array(W * W), F = new Float32Array(W * W);
  const normalAt = makeNormal(ctx.city.grid, heights);
  let pos, nor, lift, face, count;
  const nn = [0, 0, 0], reset = () => { pos = []; nor = []; lift = []; face = []; count = 0; };
  const put = (x, z, l, f, a, b, c) => { pos.push(x, land(x, z), z); nor.push(a, b, c); lift.push(l); face.push(f); count++; };
  const top = v => { normalAt(v.x, v.z, nn); put(v.x, v.z, v.f ? -.12 : KERB, 0, nn[0], nn[1], nn[2]); };
  // walls stand between two border points; n is the way they face
  function side(a, b, kind) {
    if (Math.hypot(a.x - b.x, a.z - b.z) > .6) { const f = probe((a.x + b.x) / 2, (a.z + b.z) / 2); if (Math.abs(kind === 1 ? f.dc : f.dp) > .35) return; }
    const g = [a, b].map(v => {                          // slope of the distance: smooth normals round the corners
      const e = .03, k = kind === 1 ? 'dc' : 'dp', x1 = probe(v.x + e, v.z)[k], x2 = probe(v.x - e, v.z)[k], z1 = probe(v.x, v.z + e)[k], z2 = probe(v.x, v.z - e)[k];
      let gx = x1 - x2, gz = z1 - z2; const l = Math.hypot(gx, gz) || 1, s = kind === 1 ? -1 : 1; return [gx / l * s, gz / l * s];
    });
    const out = kind === 1 ? SLOPE : 0, quad = [[a, g[0], 0], [b, g[1], 0], [b, g[1], 1], [a, g[0], 1]];
    const mx = b.x - a.x, mz = b.z - a.z, turn = (mz * g[0][0] - mx * g[0][1]) > 0;      // wind so the face looks along n
    for (const i of turn ? [0, 3, 2, 0, 2, 1] : [0, 1, 2, 0, 2, 3]) { const [v, n, up] = quad[i]; put(v.x + n[0] * out * (1 - up), v.z + n[1] * out * (1 - up), up ? KERB : -.03, kind, n[0] * .9, .43, n[1] * .9); }
  }
  // clip a polygon by a distance (keep = +1: positive side); the cut is moved onto the exact line where it bends
  function clip(poly, k, keep) {
    const out = [], key = k === 'c' ? 'dc' : 'dp';
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length], u = a[k] * keep, v = b[k] * keep;
      if (u > 0) out.push(a);
      if (u > 0 !== v > 0) {
        const inA = u > 0; let lo = inA ? 0 : 1, hi = 1 - lo, t = u / (u - v), x, z;    // lo stays inside, hi outside
        for (let n = 0; n < 7; n++) { x = a.x + (b.x - a.x) * t; z = a.z + (b.z - a.z) * t; const m = probe(x, z)[key] * keep; if (Math.abs(m) < .015) break; if (m > 0) lo = t; else hi = t; t = (lo + hi) / 2; }
        out.push({ x, z, c: k === 'c' ? 0 : a.c + (b.c - a.c) * t, p: k === 'p' ? 0 : a.p + (b.p - a.p) * t, f: a.f && b.f, [k === 'c' ? 'onC' : 'onP']: true, ...(k === 'p' && a.onC && b.onC ? { onC: true } : null) });
      }
    }
    return out;
  }
  // Where the true distance differs from the straight one between the corners (round corners, narrow medians), use smaller triangles.
  const half = (a, b) => { const x = (a.x + b.x) / 2, z = (a.z + b.z) / 2, f = probe(x, z), m = { x, z, c: f.dc || 1e-6, p: f.dp || 1e-6, f: a.f && b.f }; m.off = Math.max(Math.abs(m.c - (a.c + b.c) / 2), 0); return m; };
  function tri(a, b, c, deep = 0) {
    if (deep < 2 && Math.min(Math.abs(a.c), Math.abs(b.c), Math.abs(c.c)) < 1.6 && Math.min(a.p, b.p, c.p) < .5) {
      const d = half(a, b), e = half(b, c), f = half(c, a);
      if (Math.max(d.off, e.off, f.off) > .07) { tri(a, d, f, deep + 1); tri(d, b, e, deep + 1); tri(f, e, c, deep + 1); tri(d, e, f, deep + 1); return; }
    }
    if (a.c <= 0 && b.c <= 0 && c.c <= 0 || a.p >= 0 && b.p >= 0 && c.p >= 0) return;
    const m = clip(clip([a, b, c], 'c', 1), 'p', -1);
    for (let i = 2; i < m.length; i++) { top(m[0]); top(m[i - 1]); top(m[i]); }
    for (let i = 0; i < m.length; i++) { const u = m[i], v = m[(i + 1) % m.length]; if (u.f || v.f || Math.abs(u.x - v.x) + Math.abs(u.z - v.z) < .002) continue; if (u.onC && v.onC) side(u, v, 1); else if (u.onP && v.onP) side(u, v, 2); }
  }
  function wedge(r) {
    const c = (s, d, l) => [r.x + r.ux * s + r.nx * d, r.z + r.uz * s + r.nz * d, l], w = r.w, A = c(-w, 0, ramp.h), B = c(w, 0, ramp.h), a = c(-w, ramp.d, .004), b = c(w, ramp.d, .004), a0 = c(-w, 0, -.02), b0 = c(w, 0, -.02);
    const flip = r.ux * r.nz - r.uz * r.nx < 0, t = (p, q, s, n) => { for (const v of flip ? [p, s, q] : [p, q, s]) put(v[0], v[1], v[2], r.w < .7 ? 4 : 3, n[0], n[1], n[2]); };
    const up = [r.nx * .3, .95, r.nz * .3]; t(A, a, B, up); t(B, a, b, up); t(A, a0, a, [-r.ux, .1, -r.uz]); t(B, b, b0, [r.ux, .1, r.uz]);
  }
  // A tile is built a few rows at a time, so riding never waits for it.
  function* build(tx, tz) {
    const ox = x0 + tx * TILE, oz = z0 + tz * TILE; let any = false;
    for (let j = 0; j < W; j++) { for (let i = 0; i < W; i++) { const x = ox + i * GRID, z = oz + j * GRID, f = probe(x, z), k = j * W + i; D[k] = Math.max(Math.min(f.dc, 50), -50); P[k] = Math.max(Math.min(f.dp, 50), -50); F[k] = P[k] < 3 && (onFront(x, z) || walk.deck(x, z) > land(x, z)) ? 1 : 0; any ||= P[k] < 0 && D[k] > -3; } if (j % 4 === 3) yield; }
    reset();
    const v = (i, j) => { const k = j * W + i; return { x: ox + i * GRID, z: oz + j * GRID, c: D[k] || 1e-6, p: P[k] || 1e-6, f: F[k] === 1 }; };
    if (any) for (let j = 0; j < N; j++) { for (let i = 0; i < N; i++) { const a = v(i, j), b = v(i + 1, j), c = v(i, j + 1), d = v(i + 1, j + 1); tri(a, c, b); tri(b, c, d); } if (j % 3 === 2) yield; }
    for (const list of rampsOf.values()) for (const r of list) if (r.x >= ox && r.x < ox + TILE && r.z >= oz && r.z < oz + TILE) wedge(r);
    if (!count) return null;
    const g = new THREE.BufferGeometry(), up = (a, s) => new THREE.Float32BufferAttribute(a, s).onUpload(freed);
    g.setAttribute('position', up(pos, 3)); g.setAttribute('normal', up(nor, 3));
    g.setAttribute('aLift', up(lift, 1)); g.setAttribute('aFace', up(face, 1)); g.computeBoundingSphere();
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true; return m;
  }

  // --- grass and weeds that stand up, close to the camera only
  const SPAN = 14, SIDE = 5, PER = small ? 22 : 64, tuft = new THREE.InstancedBufferGeometry();
  {
    const p = [], n = [], c = [];
    for (let b = 0; b < 11; b++) { const a = b * 2.4, r = .02 + .12 * hash(b), h = .6 + .4 * hash(b, 2), x = Math.cos(a) * r, z = Math.sin(a) * r, bx = Math.cos(a) * .3 * hash(b, 4), bz = Math.sin(a) * .3 * hash(b, 4), w = .03, q = Math.cos(a + 1.6) * w, s = Math.sin(a + 1.6) * w;
      p.push(x - q, 0, z - s, x + q, 0, z + s, x + bx, h, z + bz); n.push(0, 1, 0, 0, 1, 0, 0, 1, 0); c.push(.55, .55, 1.15); }
    tuft.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); tuft.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); tuft.setAttribute('aTip', new THREE.Float32BufferAttribute(c, 1));
  }
  const slots = SPAN * SPAN, at = new Float32Array(slots * PER * 4), tint = new Float32Array(slots * PER * 3), held = new Int32Array(slots * 2).fill(1e9);
  const aAt = new THREE.InstancedBufferAttribute(at, 4).setUsage(THREE.DynamicDrawUsage), aTint = new THREE.InstancedBufferAttribute(tint, 3).setUsage(THREE.DynamicDrawUsage);
  tuft.setAttribute('aAt', aAt); tuft.setAttribute('aTint', aTint); tuft.instanceCount = slots * PER;
  const far = SPAN * SIDE / 2 - SIDE, gm = new THREE.MeshStandardMaterial({ roughness: .9, side: THREE.DoubleSide });
  gm.onBeforeCompile = s => {
    s.uniforms.uTime = ctx.uniforms.uTime;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aAt; attribute vec3 aTint; attribute float aTip; varying vec3 vTint; uniform float uTime;')
      .replace('#include <begin_vertex>', `vTint=aTint*aTip; float k=aAt.w*(1.-smoothstep(${(far * .6).toFixed(1)},${far.toFixed(1)},distance(cameraPosition,aAt.xyz))), r=aAt.x*17.3; vec3 transformed=vec3(cos(r)*position.x-sin(r)*position.z,position.y,sin(r)*position.x+cos(r)*position.z)*k;
      ${ctx.still ? '' : 'transformed.xz+=position.y*position.y*k*.12*vec2(sin(uTime*1.7+aAt.x*.6),cos(uTime*1.3+aAt.z*.7));'} transformed+=aAt.xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vTint;').replace('#include <color_fragment>', 'diffuseColor.rgb=vTint;').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);');
  };
  const grass = new THREE.Mesh(tuft, gm); grass.frustumCulled = false; grass.receiveShadow = true; grass.visible = false; group.add(grass);
  const cov = new Float32Array(8), dirty = [];
  function sow(slot, cx, cz) {
    for (let i = 0; i < PER; i++) {
      const o = slot * PER + i, a = hash(cx * 3.1 + i, cz), b = hash(cz * 5.7 + i, cx), x = (cx + a) * SIDE, z = (cz + b) * SIDE; let k = 0, lawn = 0;
      const f = probe(x, z);
      if (x > x0 && z > z0 && f.dc > .3 && f.dp > .15 && (f.n === 0 || f.d[f.n - 1] > .2) && !onFront(x, z) && !pavedAt(x, z)) {
        coverAt(x, z, cov); lawn = cov[0]; const y = land(x, z), wild = cov[1] + Math.min(Math.max((y - 10) / 8, 0), 1);
        if (y > 1.9 && cov[2] < .4 && cov[4] < .4 && cov[3] < .3 && cov[6] < .4) {
          const want = lawn * .95 + wild * .7 + (1 - Math.min(cov[7] * 2, 1)) * .3 + (f.dp < .8 && cov[7] < .3 ? .12 : 0), clump = hash(Math.floor(x / 1.6), Math.floor(z / 1.6));
          if (f.dp < 2.6 && lawn < .5 && wild < .5) k = hash(i, cx + cz) < .025 && !indoors(x, z) ? .035 : 0;
          else if (hash(i + cz * PER, cx) < want * (lawn > .5 ? 1 : clump * clump * 1.8) && !indoors(x, z)) k = lawn > .5 ? .05 + .08 * a * clump : .07 + .13 * clump * b + .22 * wild * b;
        }
      }
      at[o * 4] = x; at[o * 4 + 1] = k ? land(x, z) - .01 : -99; at[o * 4 + 2] = z; at[o * 4 + 3] = k;
      const dry = hash(i, cx + cz) * (lawn > .5 ? .5 : 1); tint[o * 3] = .12 + .16 * dry; tint[o * 3 + 1] = .17 + .08 * dry; tint[o * 3 + 2] = .03 + .03 * dry;
    }
  }

  // --- hedges and fences between the halves of big streets (streets-median.js): one mesh per tile
  const strips = new Map(), leafy = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, side: THREE.DoubleSide, map: leafTexture() });
  leafy.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `
    if(vMapUv.y<0.){
      vec2 q=vec2(vMapUv.x,vMapUv.y+3.);
      float petal=texture2D(map,q*.29).r;
      if(dot(q,q)>.13+petal*.5 || petal<.14) discard;
      diffuseColor.rgb*=.76+petal;
    }else if(vMapUv.y>10.){
      if(vMapUv.y>20.5){
        float y=fract(vMapUv.y), u=vMapUv.x+(vMapUv.y>23.?.35:.17)*abs(y-.5);
        if(vMapUv.y>23.){
          float k=fract(3.*u);
          diffuseColor.rgb*=k<.34 ? vec3(.94) : vec3(.014,.075,.32);
        }else if(fract(u)<.5) diffuseColor.rgb*=vMapUv.y<22. ? vec3(.76,.03,.026) : vec3(.024,.026,.03);
        else if(vMapUv.y>22.) diffuseColor.rgb*=vec3(.96,.42,.024);
      }else if(vMapUv.y<13.){
        float u=vMapUv.x, y=vMapUv.y-11., bars=u<0.?u*16.:u*5.5;
        float w=fwidth(bars), k=abs(fract(bars)-.5)*2.;
        if(k>.33&&w<.9&&y>.075&&y<.92) discard;
        vec2 arch=vec2((fract(u)-.5)*2.45,(y-.08)*1.36);
        if(u<0.&&y>.08&&length(arch)<.97) diffuseColor.rgb*=vec3(.68,.092,.066);
        if(w>=.9) diffuseColor.rgb*=.72;
      }
    }
    else diffuseColor.rgb*=texture2D(map,vMapUv).rgb*2.1;`); };
  function addGreen(t, d) {
    if (!d) return; const g = new THREE.BufferGeometry(), at = (n, a, s, norm) => g.setAttribute(n, new THREE.BufferAttribute(a, s, norm).onUpload(freed));
    at('position', d.pos, 3); at('normal', d.nor, 3, true); at('uv', d.uv, 2); at('color', d.col, 3); g.computeBoundingSphere();
    const m = new THREE.Mesh(g, leafy); m.receiveShadow = true; m.name = 'medians'; group.add(m); strips.set(t.n, m);
  }
  function dropGreen(t) { const m = strips.get(t.n); if (m) { group.remove(m); m.geometry.dispose(); strips.delete(t.n); } }

  let job = null, jobKey = '';
  const key = (a, b) => `${a},${b}`;
  // Ramps arrive with the tile: pavements already cut without them are cut again, one after the other, the old piece staying until then.
  function addRamps(t, list) { rampsOf.set(t.n, list); walk.addRamps(list); for (const r of list) { const q = tiles.get(key(Math.floor((r.x - x0) / TILE), Math.floor((r.z - z0) / TILE))); if (q) q.stale = true; } }
  function dropRamps(t) { walk.dropRamps(rampsOf.get(t.n) ?? []); rampsOf.delete(t.n); }
  function stream(budget) {
    const c = ctx.camera.position, tx = Math.floor((c.x - x0) / TILE), tz = Math.floor((c.z - z0) / TILE), RANGE = Q.kerbs, R = Math.ceil(RANGE / TILE), end = performance.now() + budget;
    const gap = (a, b) => Math.hypot(Math.max(x0 + a * TILE - c.x, c.x - x0 - (a + 1) * TILE, 0), Math.max(z0 + b * TILE - c.z, c.z - z0 - (b + 1) * TILE, 0), Math.max(c.y - 40, 0));
    for (const [k, t] of tiles) if (gap(t.a, t.b) > RANGE + TILE) { if (t.mesh) { group.remove(t.mesh); t.mesh.geometry.dispose(); } tiles.delete(k); }
    do {
      if (!job) {
        let best = RANGE, pick = null;
        for (let a = tx - R; a <= tx + R; a++) for (let b = tz - R; b <= tz + R; b++) { if (a < 0 || b < 0 || a * TILE >= (nx - 1) * step || b * TILE >= (nz - 1) * step) continue; const d = gap(a, b); const old = tiles.get(key(a, b)); if (d < best && (!old || old.stale)) { best = d; pick = [a, b]; } }
        if (!pick) return;
        job = build(...pick); jobKey = key(...pick); job.at = pick;
      }
      const s = job.next();
      if (s.done) { const old = tiles.get(jobKey)?.mesh; if (old) { group.remove(old); old.geometry.dispose(); } if (s.value) group.add(s.value); tiles.set(jobKey, { a: job.at[0], b: job.at[1], mesh: s.value }); job = null; }
    } while (performance.now() < end);
  }
  let first = true;
  function update() {
    stream(first ? 30 : 2); first = false;               // the first view gets what is right at your feet at once
    const c = ctx.camera.position, low = Q.n < 2 && c.y - land(c.x, c.z) < far;
    grass.visible = low;
    if (!low) return;
    const cx = Math.floor(c.x / SIDE), cz = Math.floor(c.z / SIDE); let done = 0;
    for (let a = cx - SPAN / 2; a < cx + SPAN / 2; a++) for (let b = cz - SPAN / 2; b < cz + SPAN / 2; b++) {
      const s = ((a % SPAN) + SPAN) % SPAN * SPAN + ((b % SPAN) + SPAN) % SPAN;
      if (held[s * 2] === a && held[s * 2 + 1] === b) continue;
      if (done++ > (small ? 6 : 12)) continue;
      held[s * 2] = a; held[s * 2 + 1] = b; sow(s, a, b); aAt.addUpdateRange(s * PER * 4, PER * 4); aTint.addUpdateRange(s * PER * 3, PER * 3); aAt.needsUpdate = aTint.needsUpdate = true;
    }
  }
  return { group, ground: height, roadInfo, update, addRamps, dropRamps, addGreen, dropGreen };
}

function leafTexture() {                                 // small leaves, light over dark
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); g.fillStyle = '#4a4a4a'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 1500; i++) { const x = hash(i, 1) * N, y = hash(i, 2) * N, r = 4 + hash(i, 3) * 6, v = 70 + i / 1500 * 130 + hash(i, 4) * 50 | 0; g.fillStyle = `rgb(${v},${v},${v * .92 | 0})`; for (const a of [-N, 0, N]) for (const b of [-N, 0, N]) if (x + a > -12 && x + a < N + 12 && y + b > -12 && y + b < N + 12) { g.beginPath(); g.ellipse(x + a, y + b, r, r * .45, hash(i, 5) * 6.3, 0, 7); g.fill(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
