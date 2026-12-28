import * as THREE from 'three';
import { makeBike } from './bike.js';
import { Q } from './quality.js';
import { makeSolids } from './solids.js';
import { makeFloors } from './sites/floors.js';
import { SITES } from './sites/index.js';
import { ONEWAY } from './vehicles-oneway.js';
import { realOf } from './streets-real.js';

const WADE = -1.1;                                       // deepest water, metres
const CRUISE = 14, FAST = 23, SEAT = 1.5;                // scooter: 50 km/h, 83 km/h with Shift
const NOSE = .85, TYRE = .35;                             // the front wheel runs this far ahead of the rider, and is this wide to walls: eyes stay 1.2 m away from them
const KEY = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', ShiftLeft: 'run', ShiftRight: 'run', KeyQ: 'back' };

// Scooter riding, seen through the rider's eyes or from behind. `solids` are hand-built landmarks: solids.js finds their floors and walls.
// `ready(x, z, r)`: are the houses round here loaded. Until they are, the scooter stands still.
export function makeRide({ city, height, land, collider: { move, indoors }, ready, scene, camera, dom, solids, uniforms, still, onExit }) {
  const { x0, z0, nx, nz, step } = city.grid;
  const p = { x: 0, y: 0, z: 0 }, held = new Set(), vel = new THREE.Vector2();
  let on = false, paused = false, waiting = null, yaw = 0, pitch = 0, fall = 0, orbit;
  let heading = 0, speed = 0, lean = 0, bar = 0, behind = false;
  const bike = makeBike(); scene.add(bike.group);

  const built = makeSolids(solids);
  const laid = makeFloors(SITES, land);
  // The highest floor that can be stepped onto from height y.
  // `height` is the general paving level; built floors may lie below it, but never below the bare `land`.
  const floor = (x, y, z) => { const f = Math.max(built.floor(x, y + .6, z), laid(x, y + .6, z)); return f > -Infinity ? Math.max(land(x, z), f) : height(x, z); };
  const dry = (x, z) => x > x0 + 3 && z > z0 + 3 && x < x0 + (nx - 1) * step - 3 && z < z0 + (nz - 1) * step - 3 && height(x, z) > WADE;

  // Nearest open spot on a road, looking at the landmark, or along the road for wider places.
  // `main`: only streets people know, no lanes; falls back to any road when none is within 500 m.
  const MAIN = new Set(['primary', 'secondary', 'tertiary', 'trunk']);
  function findSpot([tx, tz], placement = false, reverse = false, main = false) {
    const want = !placement && solids.some(g => Math.hypot(g.position.x - tx, g.position.z - tz) < 1) ? 30 : 0;   // stand back from a landmark
    let best = placement ? 120 : main ? 500 : Infinity, at = null;
    for (const [cls, w, r, real] of city.roads) if (main ? MAIN.has(cls) : want || w >= 5) for (let i = 2; i < r.length; i += 2) {
      const ax = r[i - 2], az = r[i - 1], ex = r[i] - ax, ez = r[i + 1] - az, l = ex * ex + ez * ez;
      if (!l) continue;
      const t0 = Math.min(Math.max(((tx - ax) * ex + (tz - az) * ez) / l, 0), 1);
      for (const t of [t0, 0, .5, 1]) {
        const x = ax + ex * t, z = az + ez * t, q = Math.abs(Math.hypot(x - tx, z - tz) - want);
        if (q >= best || !dry(x, z) || indoors(x, z)) continue;
        if (built.floor(x, height(x, z) + 60, z) > height(x, z) + 1) continue;      // not underneath or inside a landmark
        best = q; at = [x, z, ex, ez, w, r, real];
      }
    }
    if (!at) return main ? findSpot([tx, tz]) : undefined;
    const [x, z, ex, ez, w, r, real] = at;
    const one = !!realOf(real)?.half || ONEWAY.has([r[0], r[1], r[2]].map(v => Math.round(v * 10)).join());
    const canFlip = !want && !one;
    const backwards = -Math.sin(heading) * ex - Math.cos(heading) * ez < 0;
    let flip = canFlip && backwards !== reverse ? -1 : 1;
    const l = Math.hypot(ex, ez), open = q => { for (let d = 3; d < 40; d += 2) { const a = x + ex / l * d * q, b = z + ez / l * d * q; if (!dry(a, b) || indoors(a, b)) return d; } return 40; };      // never start with the nose to a wall
    if (canFlip && !placement && open(flip) < 24 && open(-flip) > open(flip)) flip = -flip;
    const angle = want ? Math.atan2(x - tx, z - tz) : Math.atan2(-ex * flip, -ez * flip);
    const spot = { x, z };
    move(spot, 0, 0);
    if (canFlip) move(spot, Math.cos(angle) * w / 4, -Math.sin(angle) * w / 4);
    const y = height(spot.x, spot.z);
    if (placement && (!dry(spot.x, spot.z) || indoors(spot.x, spot.z) || built.floor(spot.x, y + 60, spot.z) > y + 1)) return;
    return { ...spot, target: placement ? [spot.x, spot.z] : [tx,tz], placement, main, y: floor(spot.x, y, spot.z), angle, canFlip, want };
  }

  // On one of these stops (search.js), in the right-hand lane, facing along the street with open road ahead. `look`: [x, z, height above the road] of what to see from there.
  function stand(stops, look) {
    const open = (x, z, dx, dz) => { for (let d = 2; d < 30; d += 2) if (!dry(x + dx * d, z + dz * d) || indoors(x + dx * d, z + dz * d)) return d; return 30; };
    // A house or wall close by, well before the place itself, would be all one sees, and a parked car hides what is nearer than 8 m: then look along the street.
    const seen = (x, z) => { if (!look) return false; const u = look[0] - x, v = look[1] - z, l = Math.hypot(u, v), far = Math.min(9, l - 12); if (l < 8 || far > 0 && built.wall(x, height(x, z) + SEAT, z, u / l, v / l, far)) return false; for (let d = 1; d < far; d++) if (indoors(x + u / l * d, z + v / l * d)) return false; return true; };
    let best = null, most = -1;
    for (const stop of stops) {
      const [, w, r, real] = city.roads[stop.id], one = !!realOf(real)?.half || ONEWAY.has([r[0], r[1], r[2]].map(v => Math.round(v * 10)).join());
      for (const way of one ? [1] : stop.side ? [stop.side, -stop.side] : [1, -1]) {
        const s = stop.before?.(way) ?? stop, dx = s.ex * way, dz = s.ez * way, y = height(s.x, s.z); if (!dry(s.x, s.z) || indoors(s.x, s.z) || built.floor(s.x, y + 60, s.z) > y + 1) continue;
        const spot = { x: s.x, z: s.z }; move(spot, 0, 0); if (!one || w >= 7) move(spot, -dz * w / 4, dx * w / 4); if (!dry(spot.x, spot.z)) continue;
        const free = open(spot.x, spot.z, dx, dz); if (free <= most) continue;
        const h = floor(spot.x, height(spot.x, spot.z), spot.z), u = look && look[0] - spot.x, v = look && look[1] - spot.z;
        most = free; best = { ...spot, y: h, angle: Math.atan2(-dx, -dz), target: [spot.x, spot.z], again: () => stand(stops, look), ...seen(spot.x, spot.z) && { yaw: Math.atan2(-u, -v), pitch: THREE.MathUtils.clamp(Math.atan2(look[2] - SEAT, Math.hypot(u, v)), -.1, .35) } };
        if (free >= 24) return best;
      }
    }
    return best;
  }
  // Exactly where someone else stood (readView in search.js); null if nobody can stand there.
  function stay(v) {
    const ground = () => { const f = floor(v.x, v.y, v.z); return Math.abs(f - v.y) < 1.5 ? f : floor(v.x, height(v.x, v.z), v.z); };
    if (!dry(v.x, v.z)) return null;
    return { x: v.x, y: ground(), z: v.z, angle: v.heading, yaw: v.yaw, pitch: v.pitch, target: [v.x, v.z], again: () => indoors(v.x, v.z) ? findSpot([v.x, v.z]) : stay(v) };
  }

  // The houses round the place itself, unless it lies so far from the road that they are not loaded from here (the airport on the light level).
  const there = s => Math.hypot(s.target[0] - s.x, s.target[1] - s.z) > Q.street[0] - 90 || ready(...s.target, 60);
  function spawn(spot) {
    if (!spot) return;
    waiting = there(spot) && ready(spot.x, spot.z, 25) ? null : spot;
    p.x = spot.x; p.y = spot.y; p.z = spot.z;
    heading = spot.angle; yaw = spot.yaw ?? heading;
    pitch = spot.pitch ?? (spot.want ? -.12 : behind ? -.08 : -.2);
    fall = speed = lean = bar = 0;
    vel.set(0, 0);
  }

  function pause(value) {
    paused = value;
    held.clear(); fingers.clear();
  }

  // The scene follows the finger, as on a map: drag right to see what is on the left.
  function look(dx, dy, k) { yaw += dx * k; pitch = THREE.MathUtils.clamp(pitch + dy * k, -1.45, 1.45); }

  function enter(at, spot, main = false) {
    spot ??= findSpot(at, false, false, main);
    if (!on) {
      on = true; orbit ??= { fov: camera.fov, near: camera.near };
      camera.near = .2; camera.fov = 65; camera.updateProjectionMatrix();
    }
    spawn(spot); bike.show(true, behind); held.clear(); update(0);
  }
  function flipView() { if (on) { behind = !behind; bike.show(true, behind); yaw = heading; pitch = behind ? -.08 : -.2; } }
  function exit() {
    if (!on) return;
    bike.show(false); bike.lamp.intensity = 0; on = false; held.clear(); fingers.clear();
    Object.assign(camera, orbit); camera.updateProjectionMatrix();
    onExit(p, yaw);
  }

  addEventListener('keydown', e => {
    if (!on || paused || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'Escape') return exit();
    if (e.code === 'KeyV' && !e.repeat) return flipView();
    if (e.code === 'KeyR' && !e.repeat) return spawn(findSpot([p.x, p.z]));
    if (!KEY[e.code] || e.target.matches?.('input') && e.code.startsWith('Arrow')) return;
    held.add(e.code); e.preventDefault();
  });
  addEventListener('keyup', e => held.delete(e.code));
  addEventListener('blur', () => held.clear());

  // Drag to look round, with the mouse or a finger; the buttons of #pad drive on a touch screen.
  const fingers = new Map();
  dom.addEventListener('pointerdown', e => {
    if (!on || paused) return;
    document.activeElement?.blur();
    dom.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  });
  dom.addEventListener('pointermove', e => {
    if (!on) return;
    const f = fingers.get(e.pointerId);
    if (!f) return;
    look(e.clientX - f.x, e.clientY - f.y, .005);
    f.x = e.clientX; f.y = e.clientY;
  });
  const lift = e => { fingers.delete(e.pointerId); }, hold = (code, down) => { if (down && on && !paused) held.add(code); else held.delete(code); };
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) dom.addEventListener(t, lift);

  // One move of (dx, dz), stopped by landmark walls, deep water and the edge of the map.
  function stepBy(dx, dz) {
    for (let i = 0; i < 2; i++) {
      const l = Math.hypot(dx, dz);
      if (l < 1e-5) return;
      const wall = built.wall(p.x, p.y + .9, p.z, dx / l, dz / l, l + (speed > 0 ? NOSE + TYRE : .4));
      if (!wall) break;
      const into = dx * wall.nx + dz * wall.nz;
      if (i || into >= 0) return;
      dx -= wall.nx * into; dz -= wall.nz * into;
    }
    if (!ready(p.x + dx, p.z + dz, 4)) { speed *= .9; return; }
    const q = { x: p.x, z: p.z };
    move(q, dx, dz);
    if (dry(q.x, q.z) || !dry(p.x, p.z)) { p.x = q.x; p.z = q.z; }
    else if (dry(q.x, p.z) && !indoors(q.x, p.z)) p.x = q.x;
    else if (dry(p.x, q.z) && !indoors(p.x, q.z)) p.z = q.z;
  }

  // The front wheel stops at walls and poles as well: where it cannot go, the whole scooter is pushed back.
  function nose() {
    const fx = -Math.sin(heading) * NOSE, fz = -Math.cos(heading) * NOSE, q = { x: p.x, z: p.z }; move(q, fx, fz, TYRE);
    const bx = q.x - p.x - fx, bz = q.z - p.z - fz; if (Math.hypot(bx, bz) < .002) return;
    const o = { x: p.x, z: p.z }; move(o, bx, bz); if (dry(o.x, o.z)) { p.x = o.x; p.z = o.z; }
  }

  // Throttle, brake and steering. The view turns with the scooter and drifts back to straight ahead.
  function drive(f, s, dt, fast) {
    const wet = height(p.x, p.z) < -.2 && p.y < 0, top = wet ? 2 : fast ? FAST : CRUISE;
    if (f > 0) speed += (speed < 0 ? 14 : speed < top ? (fast ? 6 : 4.5) * f : -5) * dt;
    else if (f < 0) speed = speed > 0 ? Math.max(speed - 14 * dt, 0) : Math.max(speed - 4 * dt, -2);
    else speed *= Math.exp(-dt * .7);
    if (speed > top) speed = Math.max(top, speed - 12 * dt);
    if (f >= 0 && Math.abs(speed) < .1 && !f) speed = 0;
    const turn = -s * THREE.MathUtils.clamp(speed / 3, -1, 1) * 1.7 / (1 + Math.abs(speed) / 9) * dt;
    heading += turn; if (!behind) yaw += turn;                             // from behind, the view swings round a moment later
    const looking = [...fingers.values()].some(f => !f.drives);
    if (!looking) yaw += Math.atan2(Math.sin(heading - yaw), Math.cos(heading - yaw)) * (1 - Math.exp(-dt * Math.min(Math.abs(speed) / 4, 1) * (behind ? 3 : 1.5)));
    lean += (-s * Math.min(Math.abs(speed) / 14, 1) * .38 - lean) * (1 - Math.exp(-dt * 6));
    bar += (-s * .5 / (1 + Math.abs(speed) / 7) - bar) * (1 - Math.exp(-dt * 9));
    vel.set(-Math.sin(heading) * speed, -Math.cos(heading) * speed);
    // at the end of the map the scooter rolls to a stop over the last 40 m
    const slow = (v, left) => Math.sign(v) * Math.min(Math.abs(v), .3 + Math.sqrt(4 * Math.max(left - 4, 0))), v0 = vel.length();
    vel.set(slow(vel.x, vel.x > 0 ? x0 + (nx - 1) * step - p.x : p.x - x0), slow(vel.y, vel.y > 0 ? z0 + (nz - 1) * step - p.z : p.z - z0)); if (v0 > .001 && vel.length() < v0) speed *= vel.length() / v0;
  }

  function update(dt) {
    if (waiting && there(waiting) && ready(p.x, p.z, 25)) { const y = yaw, a = pitch; const pending = waiting; waiting = null; spawn(pending.again ? pending.again() : findSpot(pending.target, pending.placement, false, pending.main)); if (Math.abs(yaw - y) < .01) pitch = a; }     // now with the houses known
    const has = a => [...held].some(k => KEY[k] === a);
    let f = has('f') - has('b'), s = has('r') - has('l');
    const l = Math.max(Math.hypot(f, s), 1); f /= l; s /= l;
    if (waiting) f = s = speed = 0;
    drive(f, s, dt, has('run'));
    const bx = p.x, bz = p.z, parts = Math.max(1, Math.ceil(vel.length() * dt / .3));
    for (let i = 0; i < parts; i++) {
      stepBy(vel.x * dt / parts, vel.y * dt / parts); nose();
      const g = floor(p.x, p.y, p.z);
      if (g >= p.y - .5) { p.y += (g - p.y) * (1 - Math.exp(-dt / parts * 18)); fall = 0; }
      else { fall += 9.8 * dt / parts; p.y = Math.max(g, p.y - fall * dt / parts); }
    }
    const gone = Math.hypot(p.x - bx, p.z - bz), meant = vel.length() * dt;
    if (meant > .001 && gone < meant * .9) speed *= gone / meant;         // ran into something
    bike.group.position.set(p.x, p.y, p.z); bike.group.rotation.set(0, heading, lean, 'YXZ'); bike.steer(bar); bike.setSpeed(Math.abs(speed) * 3.6);
    bike.lamp.intensity = 150 * uniforms.uNight.value;
    const face = yaw + (has('back') ? Math.PI : 0);
    if (!behind) {                                       // the head leans out with the scooter
      camera.position.set(p.x - Math.cos(heading) * lean * SEAT, p.y + SEAT, p.z + Math.sin(heading) * lean * SEAT);
      camera.rotation.set(pitch, face, still ? 0 : lean * .5, 'YXZ');
      return;
    }
    const sin = Math.sin(face), cos = Math.cos(face);
    let away = built.wall(p.x, p.y + 1.5, p.z, sin, cos, 4.6)?.distance ?? 4.6;
    for (let a = .5; a < away; a += .25) if (indoors(p.x + sin * (a + .3), p.z + cos * (a + .3))) away = a;
    away = Math.max(away - .4, .8);
    const x = p.x + sin * away, z = p.z + cos * away;
    camera.position.set(x, Math.max(p.y + 1.75 - Math.sin(pitch) * away, height(x, z) + .3), z);
    camera.rotation.set(pitch - .04, face, 0, 'YXZ');
  }

  return { hold, stand, stay, get view() { return { kind: behind ? 'sau' : 'xe', x: p.x, y: p.y, z: p.z, heading, yaw, pitch }; }, see(back) { behind = back; }, enter, exit, update, flipView, pause, findSpot, get heading() { return heading; }, get speed() { return speed; }, get on() { return on; }, get waiting() { return !!waiting; }, get pos() { return { hold,  ...p, yaw }; }, face(a, b = 0) { yaw = heading = a; pitch = b; }, warp(x, z) { waiting = null; p.x = x; p.z = z; p.y = floor(x, height(x, z), z); } };
}
