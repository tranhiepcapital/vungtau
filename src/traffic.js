import * as THREE from 'three';
import { CYCLE, GO, shopHours } from './props-clock.js';
import { makeLanes } from './vehicles-lanes.js';
import { makeParked } from './vehicles-parked.js';
import { Q, changed } from './quality.js';
import { makeMaterial, buildFleet, Batch, EXTRA } from './vehicles.js';
import { SIZE, dressBike, dressCar, farOf, pose, rnd } from './vehicles-wear.js';
import { makeRoutes } from './vehicles-far.js';
import { makeGlow } from './vehicles-glow.js';

const G = 10, HASH = 4096, hash = (i, j) => (i * 73856093 ^ j * 19349663) & HASH - 1;       // 10 m cells for finding neighbours
const BUSY = [[0, .22], [3, .06], [5, .25], [6.5, .75], [7.5, 1.1], [9, .95], [11.5, .95], [13, .7], [15, .85], [17, 1.25], [18.5, 1.3], [20, 1.15], [22, .7], [24, .22]];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

// Living streets. Near the viewer every vehicle is simulated: it follows its lane, keeps its distance, filters and gives way.
// Beyond that, and for all of the city from the air, vehicles run along fixed routes on the GPU.
// A generator: the lane graph of the whole area takes a while, so main.js runs it bit by bit beside the pictures.
export function* makeTraffic(ctx, { skip, signals }) {
  const { scene, camera, city, height, small, still, uniforms } = ctx, group = new THREE.Group(); group.name = 'traffic';
  const net = yield* makeLanes({ city, height, skip, signals }), { lanes, at } = net, parked = makeParked({ city, height, roads: ctx.roads, cleared: ctx.cleared, indoors: ctx.indoors, lanes: net }); yield;
  ctx.parked = parked.blocked;                           // (x, z, r) => is a parked vehicle there
  yield; const material = makeMaterial(ctx), fleet = buildFleet(ctx, material, group), all = Object.values(fleet).flat().filter(Boolean);
  const MAX = small ? 140 : 250, sim = { value: new THREE.Vector3(1e6, 0, 0) };
  const share = { value: 1 }, clock = { value: 0 }, routes = yield* makeRoutes({ net, material, sim, share, clock, small }); group.add(routes.group);
  yield; const glow = makeGlow({ ctx, routes, sim, share, clock }); group.add(glow.group);
  const eye = material.eye.value;

  // ---- simulated vehicles
  const list = [], head = new Int32Array(HASH), next = new Int32Array(MAX + 1), B = [], out = [0, 0, 0, 0, 0, 0], end = [0, 0, 0, 0, 0, 0], mid = [0, 0, 0, 0, 0, 0];
  let serial = 1, frame = 0, R = 0, cx = 0, cz = 0, full = 0, busy = 1;
  const you = { v: 0, x: 0, y: 0, z: 0, hx: 0, hz: -1, L: .95, W: .42, on: false, you: true, lane: null, rank: 9, id: 0, link: false };
  const active = [], weight = []; let want = 0, sum = 0;

  function survey() {                                    // lanes within reach and how many vehicles they should hold
    active.length = weight.length = 0; want = sum = 0;
    for (const l of lanes) {
      const e = l.e, m = e.n >> 1; if (Math.hypot(e.X[m] - cx, e.Z[m] - cz) > R + e.len * .6 || e.len < 8) continue;
      let k = 0, n = 0; for (let i = 0; i <= e.n; i += 4, n++) if (Math.hypot(e.X[i] - cx, e.Z[i] - cz) < R) k++;
      if (!k) continue;
      const w = (l.bikes + l.cars) * e.len * k / n; sum += w; active.push(l); weight.push(sum);
    }
    want = Math.min(sum * busy, Math.min(Q.cars, MAX) - 2);
  }
  const frustum = new THREE.Frustum(), pv = new THREE.Matrix4(), ball = new THREE.Sphere(new THREE.Vector3(), 4);
  const laneOK = (l, car) => l.e.rank > 1 || !car;
  function choose(v) {                                   // next street at the junction ahead: mostly straight on, mostly the larger road
    const o = v.lane.to.out; let best = null, top = -1;
    at(v.lane, v.lane.e.len, 0, end);
    for (const l of o) {
      if (l.e === v.lane.e) { if (o.length > 1) continue; } else if (!laneOK(l, v.car) || v.wide && l.e.rank < 3) continue;
      if (v.shore && !l.e.beach && o.some(q => q.e.beach && q.e !== v.lane.e)) continue;
      at(l, 0, 0, mid); const straight = end[3] * mid[3] + end[4] * mid[4];
      const s = (1 + l.e.rank * .5) * (straight > .6 ? 3 : straight < -.7 ? .15 : 1) * Math.random() ** .8; if (s > top) { top = s; best = l; }
    }
    v.next = best ?? o[0] ?? null; v.turn = 0;
    if (v.next) { at(v.next, 0, 0, mid); v.turn = clamp((1 - (end[3] * mid[3] + end[4] * mid[4])) / .8, 0, 1); }
  }
  const prefer = v => { const l = v.lane, w = l.hi - l.lo; v.pref = v.car ? clamp(l.lo + (w > 6.5 ? v.taste < .5 ? w * .22 : w * .55 : w * .42), l.lo + v.W, Math.max(l.hi - v.W, l.lo + v.W * .7)) : clamp(l.lo + w * (.35 + .62 * v.taste), l.lo, l.hi); v.lat = clamp(v.lat, l.lo, l.hi); };

  function spawn(first) {
    const q = Math.random() * sum; let a = 0, b = active.length - 1; while (a < b) { const m = a + b >> 1; weight[m] < q ? a = m + 1 : b = m; }
    const l = active[a]; if (!l) return;
    const e = l.e, s = 2 + Math.random() * (e.len - 4); at(l, s, 0, out);
    const d = Math.hypot(out[0] - cx, out[2] - cz); if (d > R - 6) return;
    ball.center.set(out[0], out[1] + 1, out[2]); const seen = frustum.intersectsSphere(ball), de = Math.hypot(out[0] - eye.x, out[2] - eye.z);
    if (!first && seen && d < R * .82) return; if (!first && !seen && de < 45) return;
    const car = Math.random() * (l.bikes + l.cars) < l.cars, n = car ? 1 : 1 + (Math.random() ** 2 * 5 | 0);
    for (let i = 0; i < n && list.length < MAX; i++) {   // scooters come in loose groups
      const r = Math.random(), seed = serial * 7.77;
      let v;
      if (car) { const k = e.beach && r < .07 ? 'cart' : e.beach && e.rank > 3 && r < .085 ? 'cyclo' : r < .19 ? 'taxi' : r < .24 ? 'taxi7' : r < .4 ? 'sedan' : r < .62 ? 'suv' : r < .74 ? 'mpv' : r < .82 ? 'hatch' : r < .93 ? 'van' : r < .97 ? 'truck' : e.rank > 3 ? 'bus' : 'truck'; v = dressCar(k, seed, false); }
      else v = dressBike(seed, false, .02);
      const [L, W] = SIZE[v.kind], slow = v.kind === 'cyclo' ? 2.4 : v.kind === 'cart' ? 6 : 0;
      Object.assign(v, { id: serial++, L: L / 2, W: W / 2, lane: l, next: null, turn: 0, s: s - i * (2.2 + Math.random() * 2), lat: 0, want: 0, pref: 0, taste: Math.random(), side: 0, vlat: 0, a: 0, stuck: 0, brake: 0, wheel: Math.random() * 6, age: first ? 1 : 0, lean: 0, yaw: 0, by: null, skip: null, gone: 0, pass: 0, hold: 0, steer: 0, link: false, len: 0, u: 0,
        x: 0, y: 0, z: 0, hx: 0, hz: -1, slope: 0, rank: e.rank, wide: v.kind === 'bus', shore: slow > 0, radius: v.car ? v.kind === 'bus' ? .46 : .32 : .255, p: new Float32Array(9),
        v0: slow || (v.car ? 8.5 + Math.random() * 3.5 : 7 + Math.random() * 4.5) * (e.rank > 2 ? 1 : .68) });
      if (v.s < 1) break;
      v.fast = v.v0 / (e.rank > 2 ? 1 : .68); prefer(v); v.lat = v.want = v.pref; v.v = v.v0 * .8; at(l, v.s, v.lat, out);
      let hit = false; for (const o of list) if (Math.hypot(o.x - out[0], o.z - out[2]) < o.L + v.L + 1.2 && Math.abs((o.x - out[0]) * out[4] - (o.z - out[2]) * out[3]) < o.W + v.W + .3) { hit = true; break; }
      if (hit || you.on && Math.hypot(you.x - out[0], you.z - out[2]) < 9) continue;
      v.x = out[0]; v.y = out[1]; v.z = out[2]; v.hx = out[3]; v.hz = out[4]; choose(v); list.push(v);
    }
  }

  // Look ahead: brake for what is in the way, and for scooters pick the freest gap.
  const behind = v => (v.x - eye.x) * fwd.x + (v.z - eye.z) * fwd.z < -6;
  const gaps = new Float32Array(5), nearV = new Float32Array(5);
  // same clock as the lamps on the posts; yellow means stop
  const red = l => { const s = l.to.light, g = l.fwd ? l.e.phaseB : l.e.phaseA; if (!s || g < 0 || l.e.len < 26) return false; return (uniforms.uTime.value + s.offset - g * CYCLE / 2 + CYCLE) % CYCLE > GO; };
  function think(v) {
    const l = v.lane, look = 7 + v.v * 1.9, rx = -v.hz, rz = v.hx, step = (v.car ? 2.2 : 1.05) * (v.stuck > 1 ? 1 + (v.stuck % 4 | 0) * .2 : 1), ex = v.x + v.hx * look, ez = v.z + v.hz * look;
    gaps.fill(99); nearV.fill(99); let yieldTo = 99, push = 0, wait = null, block = null; const give = (o, g) => { if (g < yieldTo) { yieldTo = g; wait = o; } };
    for (let i = Math.floor((Math.min(v.x, ex) - 5) / G); i <= Math.floor((Math.max(v.x, ex) + 5) / G); i++) for (let j = Math.floor((Math.min(v.z, ez) - 5) / G); j <= Math.floor((Math.max(v.z, ez) + 5) / G); j++)
      for (let k = head[hash(i, j)]; k >= 0; k = next[k]) {
        const o = B[k]; if (o === v || v.skip && (o === v.skip || o.link && o.v < .6) || Math.floor(o.x / G) !== i || Math.floor(o.z / G) !== j) continue;
        const dx = o.x - v.x, dz = o.z - v.z, f = dx * v.hx + dz * v.hz; if (f <= 0 || f > look + o.L || o.by === v && (o.rank < v.rank || o.rank === v.rank && o.id > v.id)) continue;   // it already waits for me
        const r = dx * rx + dz * rz, dot = o.hx * v.hx + o.hz * v.hz, sin = Math.abs(o.hx * rx + o.hz * rz), w = v.W + Math.abs(dot) * o.W + sin * o.L * .9 + (o.you ? .35 : v.car ? .25 : .16), gap = f - v.L - Math.abs(dot) * o.L - sin * o.W, ov = o.v * dot;
        if (Math.abs(r) > w + 2.3 && Math.abs(dot) > .6) continue;
        if (dot < -.4 && !o.you) { if (Math.abs(r) < w + .25) push += r <= .1 ? .9 : -.4; if (Math.abs(r) < w * .75 && gap < 5 && (v.id > o.id || gap < 1)) give(o, gap); if (v.stuck > 1) for (let b = 0; b < 5; b++) if (b !== 2 && Math.abs(r - (b - 2) * step) < w) gaps[b] = Math.min(gaps[b], gap * .3); continue; }
        if (sin > .62 && o.v > .5 && !o.you) {           // crossing: the larger road, then the earlier vehicle, goes first
          const t = Math.max(gap, 0) / Math.max(v.v, 1.5), at2 = r + (o.hx * rx + o.hz * rz) * o.v * t;
          if (Math.abs(at2) < w + .5 && (o.rank > v.rank || o.rank === v.rank && o.id < v.id || gap < .8) && gap < 14) give(o, gap); continue;
        }
        if (v.link && o.link && sin > .3 && gap > .25 && (v.rank > o.rank || v.rank === o.rank && v.id < o.id)) continue;   // inside a junction the later one waits
        for (let b = 0; b < 5; b++) if (Math.abs(r - (b - 2) * step) < w && gap < gaps[b]) { gaps[b] = gap; nearV[b] = ov; if (b === 2) block = o; }
      }
    let gap = gaps[2], lv = nearV[2];
    const free = v.link ? 0 : v.car ? (l.hi - l.lo > 5 || lv < 1.2 && l.e.rank > 1 ? 1 : 0) : 1;
    if (free && gap < 5 + v.v * 1.6 && lv < v.v0 * .85) {
      let pick = 2, best = gap + 3; const room = v.car ? v.W : .1;
      for (let b = 0; b < 5; b++) { const t = v.lat + (b - 2) * step, over = b < 2 && !l.e.one && lv < 1 ? v.stuck > 1 ? -3.6 : -1.6 : 0; if (b === 2 || t < l.lo + room + over || t > l.hi - room + .3) continue; const g = Math.min(gaps[b], 24) - Math.abs(b - 2) * 1.2 + (b < 2 ? .6 : 0) - (Math.min(gaps[b < 2 ? b + 1 : b - 1], 9) < .4 ? 6 : 0); if (g > best) { best = g; pick = b; } }
      if (pick !== 2) { v.want = v.lat + (pick - 2) * step; v.hold = 1.1; }
    } else if (v.hold > 0) v.hold -= .05; else if (gaps[v.pref < v.lat ? 1 : 3] > 7) v.want += (v.pref - v.want) * .04;
    if (push) v.want = clamp(v.lat + clamp(push, -.6, 1), l.lo, l.hi);
    // speed: free road, bends and turns ahead, the one in front
    let v0 = v.v0; const left = l.e.len - l.trim1 - v.s, corner = v.fast * (1 - .62 * v.turn) * (v.wide ? .7 : 1);
    if (v.link) v0 = Math.min(v0, corner); else if (left < 40 && left > -.2 && left > v.v * v.v / 9 - 1 && red(l)) v0 = Math.min(v0, Math.sqrt(4 * Math.max(left - .5, 0)));
    else if (left < 12 && l.to.jam > 2) v0 = Math.min(v0, Math.sqrt(3 * Math.max(left - .4, 0)));   // keep a blocked junction clear
    else if (left < 30) v0 = Math.min(v0, Math.sqrt(corner * corner + 3.2 * Math.max(left, 0)));
    const amax = v.car ? 1.7 : 2.4, s0 = v.car ? 1.4 : .7, T = v.car ? .85 : .5;
    let a = amax * (1 - (v.v / Math.max(v0, .2)) ** 4);
    if (gap < 90) { const need = s0 + Math.max(v.v * T + v.v * (v.v - lv) / (2 * Math.sqrt(amax * 3)), 0); a -= amax * (need / Math.max(gap, .15)) ** 2; }
    if (yieldTo < 90) { const need = 1.2 + v.v * .4 + v.v * v.v / 6; a = Math.min(a, amax * (1 - (need / Math.max(yieldTo, .2)) ** 2)); }
    if (v.skip && (v.pass -= .034) < 0) v.skip = null;
    if (v.stuck > 1.5 && v.by && !v.skip) {              // a ring of vehicles each waiting for the next: one of them goes
      let o = v.by, n = 0, low = v.id; while (o && o !== v && !o.you && n++ < 12) { low = Math.min(low, o.id); o = o.by; } if (o === v && low === v.id) { if (Math.hypot(v.x - eye.x, v.z - eye.z) > 55 || behind(v)) v.gone ||= 1; else { v.skip = v.by; v.pass = 3; } }
    }
    if (v.stuck > (v.link ? 4 : 32) && !v.gone && !block?.you) {     // nobody stands in a junction for long: out of sight it leaves, in sight it squeezes through
      if (Math.hypot(v.x - eye.x, v.z - eye.z) > 55 || behind(v)) v.gone = 1; else if (v.link && !v.skip && v.by) { v.skip = v.by; v.pass = 2; }
    }
    if (v.v < .4) v.stuck += .034; else if (v.v > 1.5) v.stuck = 0;
    if (v.stuck > 2.5 + v.id % 5 * .5 && gap > .5 && !block?.you) a = Math.max(a, Math.min(.8, v0 - v.v));      // somebody has to go first
    v.by = yieldTo < gap ? wait : gap < 6 ? block : null;
    v.a = clamp(a, -7.5, amax);
  }

  // Bend through a junction: a curve from the end of one lane to the start of the next.
  function enterLink(v) {
    const n = v.next, p = v.p; if (!n) return false;
    at(v.lane, v.lane.e.len - v.lane.trim1, v.lat, end); const wasLat = v.lat, old = v.lane, frac = (v.lat - old.lo) / Math.max(old.hi - old.lo, .1);
    v.nlat = clamp(n.lo + (n.hi - n.lo) * clamp(frac, .1, .95), n.lo, n.hi); at(n, n.trim0, v.nlat, mid);
    const cross = end[3] * mid[4] - end[4] * mid[3], dx = mid[0] - end[0], dz = mid[2] - end[2], D = Math.hypot(dx, dz); let mx = (end[0] + mid[0]) / 2, mz = (end[2] + mid[2]) / 2;
    if (Math.abs(cross) > .15) { const t = (dx * mid[4] - dz * mid[3]) / cross; if (t > 0 && t < D * 2.5) { mx = end[0] + end[3] * t; mz = end[2] + end[4] * t; } else { mx = end[0] + end[3] * D * .4; mz = end[2] + end[4] * D * .4; } }
    else if (end[3] * mid[3] + end[4] * mid[4] < 0) { mx += end[3] * 5; mz += end[4] * 5; }
    p[0] = end[0]; p[1] = end[1]; p[2] = end[2]; p[3] = mx; p[5] = mz; p[6] = mid[0]; p[7] = mid[1]; p[8] = mid[2];
    v.len = Math.max((D + Math.hypot(mx - end[0], mz - end[2]) + Math.hypot(mid[0] - mx, mid[2] - mz)) / 2, .3); v.link = true; v.u = 0; return true;
  }

  function move(v, dt) {
    v.v = Math.max(v.v + v.a * dt, 0); v.brake += ((v.a < -1 || v.v < .3 ? 1 : 0) - v.brake) * Math.min(dt * 10, 1); v.age += dt;
    const go = v.v * dt, px = v.x, pz = v.z, ohx = v.hx, ohz = v.hz; let hx, hz;
    if (!v.link) {
      v.s += go;
      const max = Math.min((v.stuck > 1 ? .5 : .12) + v.v * .32, v.car ? 1.1 : 1.9), w = clamp((v.want - v.lat) * 1.5, -max, max); v.vlat += (w - v.vlat) * Math.min(dt * 4, 1); v.lat += v.vlat * dt;
      const over = v.s - (v.lane.e.len - v.lane.trim1); if (over >= 0) { if (!enterLink(v)) return false; v.u = Math.max(over, 0); }
    } else {
      v.u += go;
      if (v.u >= v.len) { v.link = false; v.lane = v.next; v.s = v.lane.trim0 + v.u - v.len; v.lat = v.nlat; v.want = v.nlat; v.vlat = 0; v.rank = v.lane.e.rank; v.v0 = v.shore ? v.v0 : v.fast * (v.rank > 2 ? 1 : .68); prefer(v); choose(v); }
    }
    if (v.link) {
      const u = clamp(v.u / v.len, 0, 1), w = 1 - u, p = v.p; v.x = w * w * p[0] + 2 * w * u * p[3] + u * u * p[6]; v.z = w * w * p[2] + 2 * w * u * p[5] + u * u * p[8]; v.y = p[1] + (p[7] - p[1]) * u;
      hx = w * (p[3] - p[0]) + u * (p[6] - p[3]); hz = w * (p[5] - p[2]) + u * (p[8] - p[5]); out[5] = (p[7] - p[1]) / v.len;
    } else { at(v.lane, v.s, v.lat, out); v.x = out[0]; v.y = out[1]; v.z = out[2]; const k = v.vlat / Math.max(v.v, 2.5); hx = out[3] - out[4] * k; hz = out[4] + out[3] * k; }
    const l = Math.hypot(hx, hz) || 1, turn = Math.min(dt * (v.car ? 5 : 8), 1); hx = v.hx + (hx / l - v.hx) * turn; hz = v.hz + (hz / l - v.hz) * turn; const m = Math.hypot(hx, hz); if (m > .05) { v.hx = hx / m; v.hz = hz / m; }
    const rate = dt > 0 ? (ohx * v.hz - ohz * v.hx) / dt : 0; v.yaw += (rate - v.yaw) * Math.min(dt * 6, 1);   // + is a turn to the right
    v.lean += ((v.car ? clamp(-v.yaw * v.v * .006, -.03, .03) : clamp(Math.atan(v.yaw * v.v / 9.8) * 1.1, -.5, .5)) - v.lean) * Math.min(dt * 7, 1);
    v.steer = clamp(-v.yaw * (v.car ? 2.7 : 1.25) / Math.max(v.v, 1.5), -.5, .5); v.slope += (out[5] - v.slope) * Math.min(dt * 5, 1);
    v.wheel = (v.wheel + go / v.radius) % 6.28318;
    return true;
  }

  // ---- parked vehicles: rewritten only when the viewer has moved a few metres
  let fx = 1e9, fz = 1e9, fy = 0, fixed = new Map(), dirty = true; changed.push(() => { fx = 1e9; tick = 0; });
  const store = (v, d, fade, unseen, slack = 0) => {
    const [NEAR, MID] = Q.carGrade;
    const parts = v.parts, low = fleet[v.car ? farOf(v.kind) : v.still ? 'farParked' : 'far'][2];
    if (d < MID + slack) for (let i = 0; i < parts.length; i++) { const f = fleet[parts[i][0]], x = parts[i][1]; x[9] = v.wheel ?? 0; x[10] = v.steer ?? 0; if (!v.still) x[11] = v.brake; x[12] = Math.floor(x[12]) + fade; if (NEAR && d < NEAR + slack && !unseen) f[0]?.add(v.m, x); f[1]?.add(v.m, x); }
    if (d > MID * .87 - slack) { const x = v.far; if (!v.still) x[11] = v.brake; x[12] = Math.floor(x[12]) + fade; low?.add(v.m, x); }
  };
  const parkedView = new THREE.Frustum(), projection = new THREE.Matrix4(), bounds = new THREE.Sphere(), direction = new THREE.Vector3();
  let period = -1, lens = 0;
  function park() {
    const nextPeriod = shopHours(ctx.hour());
    if (period !== nextPeriod) { period = nextPeriod; fx = 1e9; }
    const slack = you.on ? 4 : 9;
    if (Math.hypot(eye.x - fx, eye.z - fz, eye.y - fy) < slack && direction.dot(fwd) > .998 && lens === camera.projectionMatrix.elements[0]) return false;
    direction.copy(fwd); lens = camera.projectionMatrix.elements[0];
    parkedView.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    fx = eye.x; fz = eye.z; fy = eye.y; for (const b of all) b.n = 0; glow.shade.n = 0; const alt = eye.y - Math.max(height(fx, fz), 0);
    const [, MID] = Q.carGrade, PR = Q.carsParked, PA = Q.carsAir;
    if (alt < 320) parked.near(fx, fz, PR, (v, d) => {
      if (v.from > period) return;
      const r = Math.hypot(d, v.y - fy);
      // Keep both grades across a refresh, plus room for turns and cast shadows.
      bounds.center.set(v.x, v.y + 1, v.z); bounds.radius = slack + 7 + .09 * r;
      if (!parkedView.intersectsSphere(bounds)) return;
      store(v, r, clamp((PR - d) / 30, 0, .999), false, slack);
      if (r < 110) glow.under(v, v.car ? SIZE[v.kind] : SIZE.bike);
    });
    if (PA && alt > 45 && alt < 900 && !you.on) parked.near(fx, fz, PA, (v, d) => { if (v.car && (d >= PR || alt >= 320)) store(v, Math.hypot(d, alt) + MID, clamp((750 - d) / 60, 0, .999)); });   // cars at the kerb, as seen from the air
    for (const b of all) fixed.set(b, b.n); fixed.set(glow.shade, glow.shade.n); return true;
  }

  const dial = document.getElementById('time'), fwd = new THREE.Vector3(); let rider = null, tick = 0;
  const stats = { ms: 0, moving: 0, list };
  function hour() { const t = +(dial?.value ?? 9); let i = 1; while (i < BUSY.length - 1 && t > BUSY[i][0]) i++; const [a, b] = [BUSY[i - 1], BUSY[i]]; busy = a[1] + (b[1] - a[1]) * clamp((t - a[0]) / (b[0] - a[0]), 0, 1); share.value = clamp(busy / 1.3, .05, 1); }

  function update(dt) {
    const t0 = performance.now(); frame++; dt = Math.min(dt, .1); const run = still ? 0 : dt; clock.value += run;
    eye.copy(camera.position); material.update(); camera.getWorldDirection(fwd);
    if (!rider || !rider.parent) rider = scene.getObjectByName('player');
    const on = you.on = !!rider?.userData.on;
    if (on) { const p = rider.position, h = rider.rotation.y, d = Math.hypot(p.x - you.x, p.z - you.z); you.v = d > 8 ? 0 : you.v + ((dt > 0 ? d / dt : 0) - you.v) * .2; you.x = p.x; you.y = p.y; you.z = p.z; you.hx = -Math.sin(h); you.hz = -Math.cos(h); }
    // the simulated circle: round the rider, or ahead of a low camera; none from high up
    const alt = eye.y - Math.max(height(eye.x, eye.z), 0), fl = Math.hypot(fwd.x, fwd.z) || 1, ahead = on ? 40 : Math.min(alt * 1.1 + 40, 190), nx = eye.x + fwd.x / fl * ahead, nz = eye.z + fwd.z / fl * ahead;
    if (tick-- <= 0 || Math.hypot(nx - cx, nz - cz) > 60) { tick = 30; hour(); const jump = Math.hypot(nx - cx, nz - cz) > 120 || !R; cx = nx; cz = nz; R = alt < (R ? 300 : 260) ? Q.carsNear : 0; if (R) survey(); else want = 0; if (jump) full = 1; }
    sim.value.set(cx, cz, R); routes.thin(on);
    pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); frustum.setFromProjectionMatrix(pv);
    if (full) { full = 0; list.length = 0; for (let i = 0; i < 900 && list.length < want; i++) spawn(true); }
    else if (list.length < want) for (let i = 0; i < 6; i++) spawn(false);

    // neighbours
    B.length = 0; head.fill(-1); if (on) B.push(you); for (const v of list) B.push(v);
    for (let k = 0; k < B.length; k++) { const c = hash(Math.floor(B[k].x / G), Math.floor(B[k].z / G)); next[k] = head[c]; head[c] = k; }
    for (const v of list) v.lane.to.jam = 0; for (const v of list) if (v.link && v.v < .5) v.lane.to.jam++;
    if (run > 0) { for (let i = frame & 1; i < list.length; i += 2) think(list[i]);
      for (let i = list.length - 1; i >= 0; i--) { const v = list[i]; if (v.gone) v.gone -= run * 1.6; if (!move(v, run) || v.gone < 0 || Math.hypot(v.x - cx, v.z - cz) > R + 8 || list.length > want * 1.25 + 4 && Math.hypot(v.x - eye.x, v.z - eye.z) > Q.carsNear * .7) { v.by = v.skip = null; list[i] = list.at(-1); list.pop(); } } }

    const moved = park(); if (!moved) { for (const b of all) b.n = fixed.get(b); glow.shade.n = fixed.get(glow.shade); }
    glow.begin();
    for (const v of list) {
      const d = Math.hypot(v.x - eye.x, v.y - eye.y, v.z - eye.z), fade = Math.min(clamp((R - Math.hypot(v.x - cx, v.z - cz)) / 14, 0, .999), clamp(v.age * 1.2, 0, .999), v.gone ? Math.max(v.gone, 0) * .999 : 1);
      out[0] = v.x; out[1] = v.y; out[2] = v.z; out[3] = v.hx; out[4] = v.hz; out[5] = v.slope; pose(v.m, out, v.lean); store(v, d, fade, d > 9 && behind(v));
      if (d < 130) glow.under(v, SIZE[v.kind]); glow.lamps(v, d, fade);
    }
    for (const b of all) b.flush(moved ? 0 : fixed.get(b)); glow.end(moved ? 0 : fixed.get(glow.shade));
    stats.ms += (performance.now() - t0 - stats.ms) * .05; stats.moving = list.length;
  }
  return { group, update, stats, add: parked.add, drop(t) { parked.drop(t); fx = 1e9; }, stale() { fx = 1e9; } };
}
