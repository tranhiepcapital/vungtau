// Moving about above the town, like a map in the hand: the ground under the pointer stays under it while dragging, scrolling and pinching.
// Left button or one finger moves, right button (or Ctrl, Shift) turns and tilts, two fingers pinch, twist, or tilt when both slide up or down together. A press without a move is a tap.
import * as THREE from 'three';

const FAR = 12;                                           // the ground is followed out to this many times the height of the eye; nearer the horizon a pixel would be a kilometre
const { min, max, hypot, exp, log, abs, PI } = Math, clamp = THREE.MathUtils.clamp, UP = new THREE.Vector3(0, 1, 0);
// How far the eye looks down (radians) at a place this many metres away: along the coast from afar, into the streets from nearby. Only the change is used, so a tilt chosen by hand stays, and zooming in and out again ends where it began.
export const slant = l => .4 + .3 * (1 - clamp(log(max(l, 1) / 400) / log(5000 / 400), 0, 1));

// The least it may look down: free nearby, but from far off the town has to fill the picture, not the sea and the sky.
export const least = l => .05 + .65 * THREE.MathUtils.smoothstep(l, 1500, 6000);

// land(x, z): height of the ground. bounds: [x0, z0, x1, z1] that the middle of the picture stays in; heart: [x, z] it is drawn to from far off. tap(point, x, y): a click; point is null in the sky.
export function makeAloft({ camera, dom, land, bounds, heart = [(bounds[0] + bounds[2]) / 2, (bounds[1] + bounds[3]) / 2], still, tap }) {
  const self = Object.assign(new THREE.EventDispatcher(), { target: new THREE.Vector3(), enabled: true, minDistance: 40, maxDistance: 6800 });
  const ground = (x, z) => max(land(x, z), 0), at = new THREE.Vector3(), dir = new THREE.Vector3(), side = new THREE.Vector3(), d = new THREE.Vector3(), q = new THREE.Quaternion();
  const fingers = new Map(), held = new Set(), glide = new THREE.Vector3();
  let grab = null, pair = null, press = null, zoom = 0, anchor = null, anchorAt = null, lastWheel = 0, lastMove = 0, moved = false;

  function aim(x, y) { const r = dom.getBoundingClientRect(); camera.updateMatrixWorld(); return dir.set((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2, .5).unproject(camera).sub(camera.position).normalize(); }
  // The ground seen at a point of the page, null in the sky
  function hit(x, y) {
    aim(x, y); const c = camera.position; let t = 0, before = 0;
    for (let i = 0; i < 400 && t < 40000; i++) {
      at.copy(c).addScaledVector(dir, t); const over = at.y - ground(at.x, at.z);
      if (over <= 0) { for (let k = 0; k < 14; k++) { const m = (before + t) / 2; at.copy(c).addScaledVector(dir, m); if (at.y > ground(at.x, at.z)) before = m; else t = m; } return at.copy(c).addScaledVector(dir, t).clone(); }
      if (dir.y >= 0 && at.y > 700) return null;
      before = t; t += max(1.5, over * .5);
    }
    return null;
  }
  // The point of the level plane y = h there
  function plane(x, y, h, out = new THREE.Vector3()) { aim(x, y); const flat = hypot(dir.x, dir.z), down = max(-dir.y, flat / FAR); return out.copy(camera.position).addScaledVector(dir.set(dir.x, -down, dir.z), (camera.position.y - h) / down); }
  // What a drag or a zoom holds on to
  function hold(x, y) { const p = hit(x, y), c = camera.position, h = p && p.y < c.y - 5 ? p.y : min(ground(c.x, c.z), c.y - 5); return plane(x, y, h); }

  function shift(v) {
    const t = self.target, [x0, z0, x1, z1] = within(camera.position.distanceTo(t));
    v.x = clamp(t.x + v.x, min(x0, t.x), max(x1, t.x)) - t.x; v.z = clamp(t.z + v.z, min(z0, t.z), max(z1, t.z)) - t.z;
    const c = camera.position; c.add(v); t.add(v); moved = true;
    const low = ground(c.x, c.z) + 8 - c.y; if (low > 0 && self.minDistance >= 40) { c.y += low; t.y += low; }      // over a hill, not into it
  }
  function scale(p, k) {                                   // everything k times as far from p, which keeps its place in the picture
    const c = camera.position, near = c.distanceTo(p), far = c.distanceTo(self.target);
    if (k < 1) k = min(1, max(k, self.minDistance / near)); else k = max(1, min(k, self.maxDistance / far));
    if (k < 1 && self.minDistance >= 40) { at.copy(c).sub(p).multiplyScalar(k).add(p); const room = at.y - ground(at.x, at.z); if (room < 25 && room < c.y - ground(c.x, c.z)) { zoom = 0; return; } }
    c.sub(p).multiplyScalar(k).add(p); self.target.sub(p).multiplyScalar(k).add(p); moved = true;
    if (self.minDistance >= 40) tilt(p, slant(near * k) - slant(near));
    if (k > 1) { const l = c.distanceTo(self.target), low = least(l) - pitch(); if (low > 0) tilt(self.target, low); middle(l); }
  }
  // Where the middle of the picture may be, seen from l metres: the further off, the nearer the heart of the town
  function within(l) { const s = THREE.MathUtils.smoothstep(l, 2500, 6800) * .85; return bounds.map((b, i) => b + (heart[i % 2] - b) * s); }
  function middle(l) { const t = self.target, [x0, z0, x1, z1] = within(l); d.set(clamp(t.x, x0, x1) - t.x, 0, clamp(t.z, z0, z1) - t.z); camera.position.add(d); t.add(d); }
  const pitch = () => Math.asin(clamp(d.copy(camera.position).sub(self.target).normalize().y, -1, 1));      // 0 level, PI / 2 straight down
  function turn(p, axis, a) { p = p.clone(); q.setFromAxisAngle(axis, a); for (const o of [camera.position, self.target]) o.sub(p).applyQuaternion(q).add(p); camera.quaternion.premultiply(q); }
  function tilt(p, a) { const now = pitch(); a = clamp(now + a, min(now, least(camera.position.distanceTo(self.target))), max(now, 1.5)) - now; if (abs(a) < 1e-6) return;
    const c = camera.position, room = c.y - ground(c.x, c.z); side.set(1, 0, 0).applyQuaternion(camera.quaternion).setY(0).normalize(); turn(p, side, -a);
    if (a < 0 && self.minDistance >= 40) { const now = c.y - ground(c.x, c.z); if (now < 10 && now < room) turn(p, side, a); }
  }
  // The middle of the picture on the ground again, for the shadows, the light and the next turn; nothing is seen of it
  function settle() {
    moved = false; if (self.minDistance < 40) return; const c = camera.position, r = dom.getBoundingClientRect(), p = hit(r.left + r.width / 2, r.top + r.height / 2);
    if (p) { const l = c.distanceTo(p); if (l > self.minDistance && l < self.maxDistance) self.target.copy(p); }
  }

  const begin = () => { glide.set(0, 0, 0); self.dispatchEvent({ type: 'start' }); };
  const two = () => { const [a, b] = [...fingers.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, l: max(hypot(b.x - a.x, b.y - a.y), 20), a: Math.atan2(b.y - a.y, b.x - a.x) }; };
  const turnKey = e => e.button === 2 || e.button === 0 && (e.ctrlKey || e.metaKey || e.shiftKey);
  dom.addEventListener('contextmenu', e => e.preventDefault());
  dom.addEventListener('pointerdown', e => {
    if (!self.enabled || e.button === 1 || fingers.size > 1) return;
    document.activeElement?.blur(); dom.setPointerCapture(e.pointerId); begin(); zoom = 0;
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
    if (fingers.size === 1) { press = { x: e.clientX, y: e.clientY, t: performance.now(), far: e.pointerType === 'touch' ? 10 : 5, turn: turnKey(e), tap: !turnKey(e) }; grab = null; }
    else { press = null; pair = { ...two(), mode: null, spun: 0 }; grab = null; }
  });
  dom.addEventListener('pointermove', e => {
    const f = fingers.get(e.pointerId); if (!f || !self.enabled) return;
    const dx = e.clientX - f.x, dy = e.clientY - f.y; f.x = e.clientX; f.y = e.clientY;
    if (pair) { pair.stale = true; return; }                // both fingers together, once a picture
    if (!press) return;
    if (press.tap || press.turn && !press.on) {             // not yet a drag; then it starts from where the button went down
      if (hypot(f.x - press.x, f.y - press.y) < press.far) return;
      press.tap = false; press.on = true; if (!press.turn) grab = hold(press.x, press.y);
    }
    if (press.turn) { const k = 2 * PI / dom.clientHeight; turn(self.target, UP, -dx * k); tilt(self.target, dy * k * .6); return; }
    grab ??= hold(f.x, f.y); const now = performance.now(), v = grab.clone().sub(plane(f.x, f.y, grab.y)).setY(0), s = max((now - lastMove) / 1000, .004);
    shift(v); glide.lerp(v.divideScalar(s), .5); lastMove = now;
  });
  function pinch() {
    pair.stale = false; if (fingers.size < 2) return; const n = two(), a = Math.atan2(Math.sin(n.a - pair.a), Math.cos(n.a - pair.a));
    if (!pair.mode) {
      const [f, g] = [...fingers.values()], u = f.y - f.y0, w = g.y - g.y0;
      if (abs(u) > 8 && abs(w) > 8 && u * w > 0 && abs(n.l - pair.l) < .5 * abs(n.y - pair.y) && abs(n.x - pair.x) < .6 * abs(n.y - pair.y) && abs(Math.sin(pair.a)) < .6) pair.mode = 'tilt';
      else if (abs(n.l - pair.l) > 12 || abs(n.x - pair.x) > 12 || abs(a) > .1 || abs(u) + abs(w) > 60) { pair.mode = 'map'; pair.p = hold(pair.x, pair.y); }
      else return;
    }
    if (pair.mode === 'tilt') tilt(self.target, (n.y - pair.y) * PI / dom.clientHeight);
    else {
      const p = pair.p; scale(p, pair.l / n.l);
      pair.spun += a;                                      // a pinch is never quite straight: the first 8 degrees do not turn the town
      if (pair.free) turn(p, UP, a); else if (abs(pair.spun) > .14) { turn(p, UP, pair.spun - Math.sign(pair.spun) * .14); pair.free = true; }
      shift(p.clone().sub(plane(n.x, n.y, p.y)).setY(0));
    }
    Object.assign(pair, n);
  }
  function lift(e) {
    if (!fingers.delete(e.pointerId)) return;
    if (pair) { pair = null; const f = [...fingers.values()][0]; press = f ? { x: f.x, y: f.y, far: 0, tap: false, turn: false } : null; grab = null; glide.set(0, 0, 0); return; }
    const p = press; press = null; grab = null; if (still || performance.now() - lastMove > 60 || p?.turn) glide.set(0, 0, 0);
    if (p?.tap && e.type === 'pointerup' && self.enabled && performance.now() - p.t < 600) tap(hit(e.clientX, e.clientY), e.clientX, e.clientY);
  }
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) dom.addEventListener(t, lift);
  dom.addEventListener('wheel', e => {
    if (!self.enabled) return; e.preventDefault(); if (fingers.size) return;
    const now = performance.now(), by = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 300 : 1) * (e.ctrlKey ? 5 : 1);      // Ctrl: a pinch on a touchpad, in small steps
    if (now - lastWheel > 250) begin(); lastWheel = now;
    if (!anchor || !anchorAt || hypot(anchorAt[0] - e.clientX, anchorAt[1] - e.clientY) > 2) { anchor = hold(e.clientX, e.clientY); anchorAt = [e.clientX, e.clientY]; }
    zoom = clamp(zoom + clamp(by, -240, 240) * .0022, -2.5, 2.5);
  }, { passive: false });

  const KEYS = { ArrowUp: [0, 1], KeyW: [0, 1], ArrowDown: [0, -1], KeyS: [0, -1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], Equal: 1, NumpadAdd: 1, Minus: -1, NumpadSubtract: -1 };
  addEventListener('keydown', e => {
    if (!self.enabled || !KEYS[e.code] || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || e.target.matches?.('input, select, textarea') || document.querySelector('dialog[open]')) return;
    e.preventDefault(); if (!e.repeat) { begin(); held.add(e.code); }
  });
  addEventListener('keyup', e => held.delete(e.code)); addEventListener('blur', () => held.clear());

  self.hit = hit;
  self.stop = () => { fingers.clear(); held.clear(); pair = press = grab = anchor = null; zoom = 0; glide.set(0, 0, 0); };
  self.update = (dt = 1 / 60) => {
    camera.lookAt(self.target);
    if (!self.enabled) return;
    if (pair?.stale) pinch();
    for (const code of held) {
      const k = KEYS[code], c = camera.position, h = max(c.y - ground(c.x, c.z), 40);
      if (typeof k === 'number') { const r = dom.getBoundingClientRect(); scale(hold(r.left + r.width / 2, r.top + r.height / 2), exp(-k * dt * 1.4)); }
      else { camera.getWorldDirection(d).setY(0).normalize(); shift(new THREE.Vector3(d.x * k[1] - d.z * k[0], 0, d.z * k[1] + d.x * k[0]).multiplyScalar(min(h * 1.1, 2500) * dt)); }
    }
    if (zoom && anchor) { const part = abs(zoom) < .002 || still ? zoom : zoom * (1 - exp(-dt * 12)); zoom -= part; scale(anchor, exp(part)); } else if (!zoom && performance.now() - lastWheel > 250) anchor = null;
    if (!fingers.size && glide.lengthSq() > 1) { shift(d.copy(glide).multiplyScalar(dt)); glide.multiplyScalar(exp(-dt * 7)); if (glide.length() < camera.position.y * .02) glide.set(0, 0, 0); }
    if (moved && !zoom && !fingers.size && !held.size && !glide.lengthSq()) settle();
  };
  return self;
}
