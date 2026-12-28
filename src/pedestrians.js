import * as THREE from 'three';
import { Q, changed } from './quality.js';
import { makeBody, makeTools, clamp, OPT } from './people-body.js';
import { makeMoves } from './people-anim.js';
import { makeLooks, makeBatch } from './people-material.js';
import { dress, hash, tool } from './people-looks.js';
import { makePlaces } from './people-places.js';
import { makeProps } from './people-props.js';

const { sin, cos, hypot, min, max, abs, floor, PI, atan2, exp } = Math, TAU = PI * 2;
// hour, how many are out, and how many bathe
const DAY = [[0, .07, 0], [4, .1, 0], [5, .75, .5], [6, 1, 1], [8, .9, 1], [10, .6, .7], [12, .3, .25], [14, .36, .3], [16, .9, 1], [17.5, 1, 1], [19, 1, .06], [21, .85, 0], [22.5, .35, 0], [24, .07, 0]];
const BODIES = ['tee', 'shirt', 'dobo', 'dress', 'aodai', 'jacket', 'trunks', 'swim', 'bikini'], FAR = { tee: 'tee', shirt: 'shirt', jacket: 'shirt', dobo: 'dobo', aodai: 'dobo', dress: 'dress', swim: 'dress', trunks: 'trunks', bikini: 'bikini' };

// People on foot. Everybody within reach of the camera is a small record moved here; bodies are posed on the graphics card.
// A generator: the bodies are built one after another.
export function* makePedestrians(ctx) {
  const { scene, camera, city, uniforms, small, still } = ctx, group = new THREE.Group(); group.name = 'pedestrians';
  // The older still figures give way: they are found by name, so seafront.js and beachpark.js stay as they are.
  let sea = null; scene.traverse(o => { if (o.name === 'people') sea = o.parent; });
  const places = makePlaces(ctx, sea); yield; const { clips, texture } = makeMoves(); yield; const looks = makeLooks(texture); yield; const props = makeProps(uniforms, small ? 220 : 600); group.add(props.mesh);

  const MAX = small ? 190 : 560; let WALK = Q.walkers, [NEAR, MID] = Q.body; const far_ = () => { WALK = Math.min(Q.walkers, MAX - 40); [NEAR, MID] = Q.body; for (const b of all) b.mesh.castShadow = b.casts && Q.n < 2; }; changed.push(far_);
  const sets = [[], [], []].map(() => ({})), all = [];
  const batch = (level, name, n, cast) => { const b = makeBatch(name === 'tools' ? makeTools(level) : makeBody(name, level), level ? looks.far : looks.near, looks.depth, n, cast); b.mesh.name = 'people'; b.casts = b.mesh.castShadow; b.mesh.castShadow &&= Q.n < 2; group.add(b.mesh); all.push(b); sets[level][name] = b; };
  for (const n of BODIES) { batch(0, n, 18, true); yield; batch(1, n, small ? 40 : 90, true); yield; }
  for (const n of ['tee', 'shirt', 'dobo', 'dress', 'trunks', 'bikini']) { batch(2, n, small ? 110 : 320, false); yield; }
  batch(0, 'tools', 14, true); batch(1, 'tools', 90, true); yield;

  const people = Array.from({ length: MAX }, () => ({ on: false, x: 0, y: 0, z: 0, turn: 0, size: 1, row: 0, row0: 0, mix: 0, seen: 0, clip: null, was: null, phase: 0, phase0: 0, opt: 0, tool: 0, c0: 0, c1: 0, c2: 0, c3: 0, skin: 0, hair: 0, print: 0, head: 1, girth: 0, fem: 0, seed: 0, body: 'tee', child: false, kind: '',
    line: null, i: 0, dir: 1, lat: 0, speed: 1, pace: 0, hop: false, hx: 0, hz: 0, hl: null, hi: 0, mate: null, side: 0, site: null, sx: 0, sz: 0, st: 0, sclip: null, ex: 0, ez: 0, vy: 0, wait: 0, leave: false, gait: null, rate: 1, floor: 0, d: 0 }));
  const sites = [], cand = []; let candSum = 0, count = 0, walkers = 0, tick = 0, scan = 0, first = true, hour = -1, crowd = 1, bathing = 1, now = 0;
  const eye = new THREE.Vector3(), look = new THREE.Vector3(), mid = new THREE.Vector3(), last = new THREE.Vector3(1e9, 0, 0), ride = { on: false, x: 0, z: 0, vx: 0, vz: 0 }, frustum = new THREE.Frustum(), mat = new THREE.Matrix4(), ball = new THREE.Sphere(new THREE.Vector3(), 1.1);
  let R = 170, scale = 1;
  const clock = document.getElementById('time');          // main.js does not pass the hour on, so read its slider
  const readHour = () => { const h = ctx.hour?.() ?? +(clock?.value ?? 9); if (h === hour) return; const big = abs(h - hour) > .4; hour = h; let i = 1; while (i < DAY.length - 1 && DAY[i][0] < h) i++; const a = DAY[i - 1], b = DAY[i], f = clamp((h - a[0]) / (b[0] - a[0])); crowd = a[1] + (b[1] - a[1]) * f; bathing = a[2] + (b[2] - a[2]) * f; if (big) { while (sites.length) close(sites.pop()); scan = 0; } };

  const play = (p, name) => { const c = clips[name]; if (p.clip === c) return; if (p.clip) { p.was = p.clip; p.phase0 = p.phase; p.mix = 1; } if (!p.clip || !(p.clip.stride && c.stride)) p.phase = hash(p.seed * 77, 4); p.clip = c; };
  const free = () => { for (let k = 0; k < MAX; k++) { const p = people[(tick + k) % MAX]; if (!p.on) { p.on = true; count++; p.clip = p.was = null; p.mix = 0; p.ex = p.ez = p.pace = p.wait = 0; p.mate = p.line = p.site = null; p.hop = p.leave = false; p.seen = first ? 1 : 0; p.tool = 0; return p; } } return null; };
  const gone = p => { p.on = false; count--; if (p.line) walkers--; p.line = null; p.site = null; };

  function someone(place, r) {                           // who goes where at what time
    const school = hour > 6 && hour < 7.4 || hour > 11 && hour < 12 || hour > 16 && hour < 17.6, fit = hour > 4.5 && hour < 7.5 || hour > 16.3 && hour < 19.5;
    if (place === 'sand' || place === 'wade') return r < .5 ? 'bather' : r < .66 ? 'woman' : r < .82 ? 'man' : r < .92 ? 'girl' : 'boy';
    if (fit && r < (place === 'road' ? .07 : .2)) return 'jogger';
    if (school && place === 'road' && r > .8) return 'pupil';
    if (place === 'road' && r < .16 && hour > 5 && hour < 20) return 'seller';
    return r < .3 ? 'office' : r < .58 ? 'woman' : r < .78 ? 'man' : r < .83 ? 'grandma' : r < .88 ? 'grandpa' : r < .94 ? 'girl' : 'boy';
  }

  // ------------------------------------------------------------ people on the move
  function enter(p, L, i, dir, lat, kind) {
    dress(p, kind, Math.random() * 1e5); p.line = L; walkers++; p.i = i; p.dir = dir; p.lat = lat; p.gait = 'walk'; p.speed = (p.child ? .95 : 1.02) + Math.random() * .3; p.tool = 0;
    if (kind === 'jogger') { p.gait = 'jog'; p.speed = 2.1 + Math.random() * .6; } else if (kind === 'grandma' || kind === 'grandpa') p.speed = .72 + Math.random() * .15;
    else if (kind === 'seller' && Math.random() < .55) { p.gait = 'carry'; p.tool = tool('pole'); p.speed = 1; if (!(p.opt >> OPT.nonla & 1)) p.opt += 2 ** OPT.nonla; }
    else if (L.kind === 'wade') { p.gait = 'wade'; p.speed = .5; } else if (L.kind === 'sand') p.speed *= .8;
    else if (!p.child && L.kind !== 'road' && Math.random() < .05) { p.gait = 'stroll'; p.tool = tool('pram'); p.speed = .8; p.opt &= ~(2 ** OPT.sack | 2 ** OPT.tote); }
    if (p.opt >> OPT.sack & 1) p.gait = 'bag';
    p.x = L.x[i] + L.nx[i] * lat; p.z = L.z[i] + L.nz[i] * lat; p.y = p.floor = places.levelAt(L, i); p.turn = atan2(-L.nz[i] * dir, L.nx[i] * dir); play(p, p.gait);
  }
  function spawn(hidden) {
    if (!candSum) return false; let r = Math.random() * candSum, k = 0; while (k < cand.length - 3 && (r -= cand[k + 2]) > 0) k += 3;
    const M = places.lines[cand[k]], i = min(M.n - 1, cand[k + 1] + (Math.random() * 6 | 0)), L = places.open(M, i); if (!L.ok[i]) return false;
    const x = L.x[i], z = L.z[i], dx = x - eye.x, dz = z - eye.z, d = hypot(dx, dz);
    if (!hidden && d < 85 * max(scale, .6)) { ball.center.set(x, eye.y, z); if (d < 9 || frustum.intersectsSphere(ball)) return false; }
    const p = free(); if (!p) return false; const dir = Math.random() < .5 ? 1 : -1, h = L.half_[i], a = Math.random(), kind = someone(L.kind, Math.random());
    enter(p, L, i, dir, (a * 2 - 1) * h, kind);
    if (h > .3 && p.gait === 'walk' && !p.child && Math.random() < .42) {               // friends, couples, a parent with a child
      const q = free(); if (q) { enter(q, L, i, dir, 0, Math.random() < .3 ? (Math.random() < .5 ? 'girl' : 'boy') : someone(L.kind, .3 + Math.random() * .48)); q.gait = q.gait === 'bag' ? 'bag' : 'walk'; q.tool = 0; play(q, q.gait); q.mate = p; q.side = p.lat > 0 ? -1 : 1; q.speed = p.speed; q.x += L.nx[i] * q.side * .6; q.z += L.nz[i] * q.side * .6; }
    }
    return true;
  }
  function turnAt(p) {                                   // the end of a line: cross to another one nearby, or turn round
    const L = p.line; let best = null, bi = 0, n = 0;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = places.cellAt(floor(p.x / places.CELL) + a, floor(p.z / places.CELL) + b).entries; for (let e = 0; e < c.length; e += 2) {
      const M = places.lines[c[e]]; if (M === L || (M.kind === 'road') !== (L.kind === 'road') || (M.kind === 'wade') !== (L.kind === 'wade')) continue;
      const i = c[e + 1]; if (abs(M.x[i] - p.x) > 24 || abs(M.z[i] - p.z) > 24) continue; places.open(M, i); if (!M.ok[i]) continue;
      const d = hypot(M.x[i] - p.x, M.z[i] - p.z); if (d < 1 || d > 22 || Math.random() * ++n > 1 || !places.clearWay(p.x, p.z, M.x[i], M.z[i])) continue; best = M; bi = i;
    } }
    if (best && Math.random() < .8) { p.hop = true; p.hl = best; p.hi = bi; p.hx = best.x[bi]; p.hz = best.z[bi]; } else p.dir = -p.dir;
  }
  function walk(p, dt) {
    const L = p.line; let tx, tz, v = p.speed;
    if (p.wait > 0) { p.wait -= dt; v = 0; }
    if (p.mate && !p.mate.on) p.mate = null;
    if (p.mate) {
      const m = p.mate, c = cos(m.turn), s = sin(m.turn), gap = p.line.half_[min(L.n - 1, m.i | 0)] < .3 ? 0 : .6, back = gap ? 0 : -.9; tx = m.x + c * p.side * gap + s * (back + .9); tz = m.z - s * p.side * gap + c * (back + .9);
      p.i = m.i; p.dir = m.dir; p.line = m.line; const d = (tx - p.x) * s + (tz - p.z) * c; v = clamp(m.pace + (d - .9) * .9, 0, m.speed * 1.5); if (m.pace < .05 && abs(d - .9) < .2) v = 0;
    } else if (p.hop) { tx = p.hx; tz = p.hz; if (hypot(tx - p.x, tz - p.z) < .7) { p.hop = false; p.line = p.hl; p.i = p.hi; p.dir = Math.random() < .5 ? 1 : -1; } }
    else {
      let k = clamp(floor(p.i + .5), 0, L.n - 1); const lat = clamp(p.lat, -L.half_[k], L.half_[k]); tx = L.x[k] + L.nx[k] * lat; tz = L.z[k] + L.nz[k] * lat;
      let g = 0; while (hypot(tx - p.x, tz - p.z) < 1.7 && g++ < 3) {                     // the point aimed at runs ahead
        const m = k + p.dir; if (m >= 0 && m < L.n) places.open(L, m); if (m < 0 || m >= L.n || !L.ok[m]) { if (m < 0 || m >= L.n || Math.random() < .5) turnAt(p); else p.dir = -p.dir; break; }
        p.i = k = m; const w = clamp(p.lat, -L.half_[k], L.half_[k]); tx = L.x[k] + L.nx[k] * w; tz = L.z[k] + L.nz[k] * w;
      }
    }
    let dx = tx - p.x, dz = tz - p.z; const l = hypot(dx, dz) || 1; dx /= l; dz /= l;
    // trunks, posts and stalls
    const o = p.d < 120 && places.postsAt(p.x + dx * .8, p.z + dz * .8); if (o) for (let q = 0; q < o.length; q += 3) { const ax = p.x - o[q], az = p.z - o[q + 1], e = hypot(ax, az), m = o[q + 2] + .75; if (e < m && e > .01 && ax * dx + az * dz < .1) { const w = (m - e) / m * 2.2; dx += ax / e * w; dz += az / e * w; } }
    dx += p.ex; dz += p.ez; p.ex *= exp(-dt * 5); p.ez *= exp(-dt * 5);                   // pushes from other people
    const a = atan2(dx, dz); let e = a - p.turn; e = atan2(sin(e), cos(e)); p.turn += clamp(e, -3.4 * dt, 3.4 * dt) + e * (1 - exp(-dt * 2.5)) * .5;
    v *= clamp(1.25 - abs(e) * .8, .12, 1); p.pace += (v - p.pace) * (1 - exp(-dt * 5));
    p.x += sin(p.turn) * p.pace * dt; p.z += cos(p.turn) * p.pace * dt;
    const moving = p.pace > .18; if (!moving && p.clip.stride && p.gait !== 'wade' && p.gait !== 'carry' && p.gait !== 'stroll') play(p, 'stand'); else if (moving && !p.clip.stride) play(p, p.gait);
    p.phase += p.clip.stride ? p.pace * dt / (p.clip.stride * p.size) : dt * .3;          // feet keep pace with the ground
    if ((tick + p.id) % (p.d < 50 ? 6 : 30) === 0) p.floor = L.kind === 'sand' || L.kind === 'wade' ? ctx.land(p.x, p.z) : L.kind === 'road' ? ctx.height(p.x, p.z) : places.levelAt(L, clamp(floor(p.i), 0, L.n - 1));
    p.y += clamp(p.floor - p.y, -1.6 * dt, 1.6 * dt);
  }

  // ------------------------------------------------------------ fixed scenes
  function shown(s) { return s.sea ? bathing : s.type === 'night' ? (hour > 17.5 || hour < .5 ? 1 : 0) : ['family', 'castle', 'floats'].includes(s.type) ? max(bathing, .0) * .9 : s.type === 'sweep' ? (hour < 8 && hour > 4 || hour > 17 && hour < 21 ? .8 : .12) : s.play ? (hour > 5 && hour < 9 || hour > 15.5 && hour < 20.5 ? .9 : .08) : s.type === 'angler' ? .75 : crowd; }
  function start(s) {
    const c = cos(s.h), n = sin(s.h), ids = s.ids = []; s.men = []; s.live = true; sites.push(s);
    for (const [name, x, z, t = 0, color] of s.props) { const u = s.x + x * c + z * n, v = s.z - x * n + z * c; ids.push(props.add(name, u, s.y, v, s.h + t, color)); }
    s.slots.forEach(([x, z, t, clip, who, what, odds = 1, ph], k) => {
      const r = q => hash(s.seed + k * 13.7, q); if (r(1) > odds || !s.play && k && r(2) > .35 + crowd * .75) return; const p = free(); if (!p) return;
      const seated = clip.startsWith('sit') || clip === 'drink' || clip === 'squat' || clip === 'sand' || clip === 'lean';
      let kind = who === 'any' ? pickKind(r(3), seated) : who === 'child' ? (r(3) < .5 ? 'boy' : 'girl') : who === 'hat' ? 'seller' : who === 'angler' ? (r(3) < .4 ? 'grandpa' : 'man') : who, seed = s.seed + k * 31;
      for (let q = 0; q < 6; q++) { dress(p, kind, seed + q * 7.7); if (!(seated && ['dress', 'aodai'].includes(p.body)) && !(who === 'angler' && p.child)) break; }
      if (who === 'hat' && !(p.opt >> OPT.nonla & 1)) p.opt += 2 ** OPT.nonla; if (what === 'phone') p.opt += 2 ** OPT.phone; else if (what && what in { glass: 1, broom: 1, racquet: 1, rod: 1, ring: 1 }) p.tool = tool(what);
      if (seated || p.tool || s.sea) p.opt &= ~(2 ** OPT.sack | 2 ** OPT.tote | 2 ** OPT.pack); if (s.sea) p.opt &= ~(2 ** OPT.mask);
      if (seated && !p.child && !s.sea) p.size = .97 + r(5) * .05;
      p.site = s; p.sx = s.x + x * c + z * n; p.sz = s.z - x * n + z * c; p.st = s.h + t; p.x = p.sx; p.z = p.sz; p.turn = p.st; p.sclip = clip; p.gait = 'walk'; play(p, clip); if (ph !== undefined) p.phase = ph + now / 1.9; else p.phase = r(6); p.rate = ph !== undefined ? 1 / 1.9 : (clip === 'crawl' ? .7 : clip === 'splash' ? .55 : clip === 'sweep' ? .62 : .16 + r(7) * .08);
      const g = s.sea === 1 ? ctx.land(p.x, p.z) : s.sea ? 0 : s.y; p.y = p.floor = s.sea === 2 ? (clip === 'float' ? -1.05 : clip === 'crawl' ? -.98 : -1.02) * p.size : max(g, s.sea ? -1.12 * p.size : g); s.men.push(p);
    });
    if (s.play) s.ball = props.add('shuttle', s.x, s.y + 1, s.z);
  }
  const pickKind = (r, seated) => r < .34 ? 'man' : r < .6 ? 'woman' : r < .76 ? 'office' : r < .85 ? 'grandpa' : r < .93 ? 'grandma' : r < .97 ? 'boy' : 'girl';
  function close(s) { for (const i of s.ids) if (i >= 0) props.drop(i); if (s.play && s.ball >= 0) props.drop(s.ball); for (const p of s.men) if (p.site === s) gone(p); s.live = false; s.men = s.ids = null; }
  function stay(p, dt) {                                 // keeps to a place, but makes room for the rider
    const mx = p.sx + p.ex, mz = p.sz + p.ez, dx = mx - p.x, dz = mz - p.z, d = hypot(dx, dz), stands = p.clip.stride || p.sclip === 'talk' || p.sclip === 'stand' || p.sclip === 'hips' || p.sclip === 'phone' || p.sclip === 'photo' || p.sclip === 'pose' || p.sclip === 'sweep' || p.sclip === 'racquet' || p.sclip === 'kick';
    p.ex *= exp(-dt * .5); p.ez *= exp(-dt * .5);
    if (stands && d > (p.pace ? .06 : .3)) { p.pace = min(1.7, d * 2 + .3); p.x += dx / d * min(p.pace * dt, d); p.z += dz / d * min(p.pace * dt, d); turnTo(p, atan2(dx, dz), dt, 7); play(p, 'walk'); p.phase += p.pace * dt / (1.2 * p.size); }
    else { p.pace = 0; if (p.clip.stride) { play(p, p.sclip); } turnTo(p, p.st, dt, 4); p.phase += dt * p.rate; if (p.site.sea === 2) p.y = p.floor + (still ? 0 : .05 * sin(now * 1.3 + p.sx * .4)); }
  }
  const turnTo = (p, a, dt, k) => { const e = atan2(sin(a - p.turn), cos(a - p.turn)); p.turn += e * (1 - exp(-dt * k)); };
  function shuttle(s) {                                  // flies from player to player, in time with their strokes
    if (s.ball < 0 || s.men.length < 2) return; const n = s.play === 'badminton' ? 2 : s.slots.length, t = ((now / 1.9 - .5) % 1 + 1) % 1 * n, k = floor(t), f = t - k, a = s.slots[(n - k) % n], b = s.slots[(n - k - 1 + n) % n], c = cos(s.h), q = sin(s.h);
    const h0 = n === 2 ? 1.9 : .55, up = n === 2 ? 2.6 : 1.5, x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f; props.move(s.ball, s.x + x * c + z * q, s.y + h0 + up * 4 * f * (1 - f), s.z - x * q + z * c, PI * f);
  }

  // ------------------------------------------------------------ twice a second: who is near enough to exist
  function survey() {
    const C = places.CELL, r = Math.ceil(R / C), ci = floor(mid.x / C), cj = floor(mid.z / C), end = performance.now() + (first ? 300 : 1.2); cand.length = 0; candSum = 0;
    const near = 95 * max(1, scale);
    for (let k = sites.length - 1; k >= 0; k--) { const s = sites[k]; if (hypot(s.x - mid.x, s.z - mid.z) > R + 25 || hash(s.seed, 90) > shown(s) + .02) { if (hypot(s.x - eye.x, s.z - eye.z) > near || R > 1e8) { close(s); sites.splice(k, 1); } } }
    let late = false, missing = false;
    for (let q = 0; q <= r && !late; q++) for (let a = -q; a <= q && !late; a++) for (let b = -q; b <= q; b++) {
      if (max(abs(a), abs(b)) !== q) continue; const cell = places.cellAt(ci + a, cj + b);
      if (!cell.sites) { if (performance.now() > end) { late = true; break; } if (!places.fill(cell, ci + a, cj + b)) { missing = true; continue; } }
      for (let e = 0; e < cell.entries.length; e += 2) { const L = places.lines[cell.entries[e]], i = cell.entries[e + 1], d = hypot(L.x[i] - mid.x, L.z[i] - mid.z); if (d < R && (L.kind !== 'wade' || bathing > .2)) { const w = L.busy * .12 * (L.kind === 'sand' ? bathing * .8 + .2 * crowd : L.kind === 'front' && hour > 9.5 && hour < 15 ? .6 : 1); cand.push(L.id, i, w); candSum += w; } }
      for (const s of cell.sites) if (!s.live && hypot(s.x - mid.x, s.z - mid.z) < R && hash(s.seed, 90) < shown(s) && count + s.slots.length < Math.min(Q.people, MAX) - (small ? 40 : 110) && props.count + s.props.length < (small ? 210 : 580)) start(s);
    }
    scan = late ? 0 : .5; return !late && !missing;
  }

  // ------------------------------------------------------------ neighbours, on a small hashed grid
  const HEAD = new Int16Array(1024), NEXT = new Int16Array(MAX), slot = (x, z) => (floor(x / 1.5) * 73 + floor(z / 1.5) * 179) & 1023;
  function crowding() {
    HEAD.fill(-1); for (let i = 0; i < MAX; i++) { const p = people[i]; if (p.on && p.d < 70) { const h = slot(p.x, p.z); NEXT[i] = HEAD[h]; HEAD[h] = i; } }
    for (let i = tick & 1; i < MAX; i += 2) { const p = people[i]; if (!p.on || p.d > 70 || !p.line) continue; const fx = sin(p.turn), fz = cos(p.turn);
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let j = HEAD[slot(p.x + a * 1.5, p.z + b * 1.5)]; j >= 0; j = NEXT[j]) { const q = people[j]; if (q === p || q.mate === p || p.mate === q) continue; const dx = p.x - q.x, dz = p.z - q.z, d = hypot(dx, dz); if (d > 1.5 || d < .01 || (q.x - p.x) * fx + (q.z - p.z) * fz < -.2) continue;
        const w = (1.5 - d) * .55, s = dx * fz - dz * fx >= 0 ? 1 : -1, k = d < .6 ? .6 : 0; p.ex += fz * s * w + dx / d * k; p.ez += -fx * s * w + dz / d * k; p.ex = clamp(p.ex, -1.6, 1.6); p.ez = clamp(p.ez, -1.6, 1.6); } }
  }
  function makeWay(p, dt) {                              // the rider comes: step out of the line of travel
    const dx = p.x - ride.x, dz = p.z - ride.z, d2 = dx * dx + dz * dz; if (d2 > 900) return; const v = hypot(ride.vx, ride.vz), d = Math.sqrt(d2);
    if (v < .6) { if (d < .9 && d > .01) { p.ex += dx / d * dt * 6; p.ez += dz / d * dt * 6; } return; }
    const ux = ride.vx / v, uz = ride.vz / v, along = dx * ux + dz * uz, off = dx * uz - dz * ux; if (along < -.5 || along > max(5, v * 1.7) || abs(off) > 1.25) return;
    const s = off >= 0 ? 1 : -1, k = (p.site ? 2.4 : 9) * dt * (1.6 - abs(off)); p.ex = clamp(p.ex + uz * s * k, -1.9, 1.9); p.ez = clamp(p.ez - ux * s * k, -1.9, 1.9); if (p.line && along > 0) p.pace = max(p.pace, 1.1);
    if (d < .75) { p.x += dx / d * (.75 - d); p.z += dz / d * (.75 - d); }
  }
  people.forEach((p, i) => p.id = i);

  let spent = 0;
  function update(dt) {
    const t0 = performance.now(); now += dt; tick++; readHour();
    camera.updateMatrixWorld(); eye.setFromMatrixPosition(camera.matrixWorld); camera.getWorldDirection(look); frustum.setFromProjectionMatrix(mat.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const ground = max(ctx.land(eye.x, eye.z), 0), high = eye.y - ground; scale = Math.tan(camera.fov * PI / 360) / .637;
    ride.on = high < 4; if (ride.on && dt > 0) { const k = 1 - exp(-dt * 6); ride.vx += ((eye.x - last.x) / dt - ride.vx) * k; ride.vz += ((eye.z - last.z) / dt - ride.vz) * k; ride.x = eye.x; ride.z = eye.z; }
    const jump = hypot(eye.x - last.x, eye.z - last.z) > 60; if (jump) { ride.vx = ride.vz = 0; } last.copy(eye);
    // the middle of the crowd lies ahead of the camera; from high up it reaches further
    const flat = hypot(look.x, look.z) || 1, ahead = high < 6 ? 45 : clamp(look.y < -.02 ? high / -look.y * flat : 400, 0, 420); mid.set(eye.x + look.x / flat * ahead, 0, eye.z + look.z / flat * ahead); R = Q.crowd + clamp(high - 6, 0, 260) * Q.crowdAir;
    const away = high > 700; if (away) { for (const b of all) b.mesh.visible = false; props.mesh.visible = false; return; } props.mesh.visible = true;
    if (jump) { first = true; scan = 0; }
    if ((scan -= dt) <= 0) { const whole = survey(), want = min(WALK, candSum * crowd); if (first) { for (let k = 0; k < WALK * 3 && walkers < want; k++) spawn(true); first = !whole; } }
    else { const want = min(WALK, candSum * crowd); for (let k = 0; k < 3 && walkers < want; k++) spawn(false); if (walkers > want + 6) { const p = people[tick % MAX]; if (p.on && p.line && p.d > 60) p.leave = true; } }
    crowding();
    for (const b of all) b.start();
    for (let i = 0; i < MAX; i++) {
      const p = people[i]; if (!p.on) continue; const dx = p.x - eye.x, dz = p.z - eye.z, d = p.d = hypot(dx, dz, p.y + .8 - eye.y);
      if (p.line && hypot(p.x - mid.x, p.z - mid.z) > R + 40) p.leave = true;
      p.seen += clamp((p.leave ? 0 : 1) - p.seen, -dt * 1.6, dt * 1.6); if (p.leave && p.seen <= 0) { gone(p); continue; }
      const seen = (ball.center.set(p.x, p.y + .9, p.z), frustum.intersectsSphere(ball)), step = seen && d < 90 ? 1 : 3;   // far and unseen people move every third frame
      if (step === 1 || (tick + i) % 3 === 0) { if (ride.on) makeWay(p, dt * step); p.line ? walk(p, dt * step) : stay(p, dt * step); if (p.mix > 0) p.mix = max(0, p.mix - dt * step * 3.6); }
      p.phase -= floor(p.phase); p.row = p.clip.row + p.phase * p.clip.frames; if (p.mix > 0) { p.phase0 += p.was.stride ? dt * .5 : 0; p.phase0 -= floor(p.phase0); p.row0 = p.was.row + p.phase0 * p.was.frames; }
      const e = d * scale; if (!seen && e > 18) continue;
      const level = e < NEAR && seen ? 0 : e < MID ? 1 : 2, set = sets[level], body = level === 2 ? FAR[p.body] : p.body, b = level === 0 && set[body].count >= 18 ? sets[1][body] : set[body];
      const edge = level === 2 ? clamp((R + 45 - hypot(p.x - mid.x, p.z - mid.z)) / 30) : 1; b.add(p, min(p.seen, edge), p.opt);
      if (p.tool && e < 110) (level ? sets[1] : sets[0]).tools.add(p, min(p.seen, edge), p.tool);
    }
    for (const s of sites) if (s.play) shuttle(s);
    for (const b of all) b.end();
    spent += (performance.now() - t0 - spent) * .05;
  }
  // `near(x, z, r)`: is anybody within r metres (for traffic that wants to give way)
  const near = (x, z, r) => { for (const p of people) if (p.on && abs(p.x - x) < r && abs(p.z - z) < r) return true; return false; };
  return { group, update, near, add: places.add, drop: places.drop, stats: () => ({ count, walkers, sites: sites.length, props: props.count, ms: +spent.toFixed(3), R, want: candSum * crowd | 0 }), debug: { people, sites, places, props } };
}
