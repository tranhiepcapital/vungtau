import { plantVerges } from './ba-thang-hai.js';
// Streams the city around the viewer. Workers make the tiles (world-worker.js); this side decides which are wanted, hands finished ones to
// the parts that draw them a few milliseconds per frame, fades them in and takes them away again.
import * as THREE from 'three';
import script from './world-worker.js?worker&url';
import { load as bring, makeWorker } from './fetch.js';
import { BORN, Q, changed } from './quality.js';

const BUDGET = 3;                                        // milliseconds per frame for new tiles
export function makeWorld({ renderer, camera, small }) {
  const base = import.meta.env.BASE_URL, get = (f, how) => bring(`${base}data/${f}`, how);
  const many = Math.min(BORN.workers, (navigator.hardwareConcurrency || 4) > 2 ? 2 : 1), hired = Promise.all(Array.from({ length: many }, () => makeWorker(script))), workers = [], load = Array(many).fill(0), late = {}, wait = {}; hired.catch(() => {});
  for (const k of ['field', 'far', 'plan', 'sea', 'cover']) wait[k] = new Promise((yes, no) => { late[k] = [yes, no]; });
  for (const k in wait) wait[k].catch(() => {});         // told once, by whoever waits
  const asked = new Map(); let serial = 1;
  const DEEP = small ? 2 : 3;                            // jobs a worker may have in hand
  const broken = e => { console.error('world', e.message); Object.values(late).forEach(l => l[1](e)); };
  const listen = (w, n) => { w.onerror = e => broken(new Error(e.message || 'worker')); w.onmessage = ({ data: m }) => {
    if (m.type === 'tile') { load[n]--; const q = asked.get(m.id); asked.delete(m.id); if (!q) return; if (m.error) { console.error('tile', q.layer.kind, q.t.i, q.t.j, m.error); q.layer.state[q.t.n] = 0; q.layer.retry = performance.now() + 4000; return; } if (q.layer.state[q.t.n] === 1) { q.data = m.data; done.push(q); } }
    else if (m.type === 'error') broken(new Error(m.error)); else late[m.type][0](m);
  }; };

  async function open() {
    const [hands, text, heights, farBuf] = await Promise.all([hired, get('world.json', 'text'), get('height.binz', 'arrayBuffer'), get('far.binz', 'arrayBuffer')]);
    workers.push(...hands); workers.forEach(listen); const link = workers.length > 1 ? new MessageChannel() : null;
    workers.forEach((w, n) => { const port = link && (n ? link.port2 : link.port1); w.postMessage({ type: 'start', text, heights: n ? heights.slice(0) : heights, farBuf: farBuf.slice(0), role: link ? n ? 'second' : 'first' : 'only', port, base: new URL(base, location.href).href, small }, port ? [port] : []); });
    const city = JSON.parse(text), { size, x0, z0, nx, nz } = city.tile; plantVerges(city.cover); W.city = city;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = x0 + i * size, z = z0 + j * size, k = `${i}_${j}`; tiles.push({ i, j, n: j * nx + i, key: k, slot: i + j * 64, x, z, size, cx: x + size / 2, cz: z + size / 2, y: 0, houses: city.tiles[k]?.[0] ?? 0, trees: city.tiles[k]?.[1] ?? 0, d: 1e9 }); }
    return city;
  }

  // One texel per tile, read by the shaders: r houses, g fine ground cover, b marks on the ground, a trees; 0 to 1.
  const px = new Uint8Array(29 * 24 * 4), state = new THREE.DataTexture(px, 29, 24); state.needsUpdate = true;
  const tiles = [], layers = [], done = [], fades = new Map(), eye = new THREE.Vector3(1e9, 0, 0), look = new THREE.Vector3(); let job = null, speed = 0, clock = 0;

  // kind: job of the worker; reach(high): metres; add(t, data): may be a generator that yields between pieces; drop(t). channel: fades through uTiles
  function layer(o) { const l = { weight: 1, channel: -1, extra: null, wants: () => true, hold: 1.18, retry: 0, ...o, state: new Uint8Array(29 * 24) }; layers.push(l); return l; }   // state: 0 none, 1 asked, 2 there, 3 leaving
  const fade = (t, c, to, after) => fades.set(t.n * 4 + c, { to: to * 255, v: px[t.n * 4 + c], after });
  function remove(l, t) {
    const s = l.state[t.n]; if (!s || s === 3) return;
    if (s === 1) { l.state[t.n] = 0; if (job?.q.layer === l && job.q.t === t) { job = null; l.drop(t); } return; }
    if (l.channel < 0) { l.drop(t); l.state[t.n] = 0; return; }
    l.state[t.n] = 3; fade(t, l.channel, 0, () => { l.drop(t); l.state[t.n] = 0; });
  }
  function put(q) {                                      // a finished tile joins the picture
    const { layer: l, t } = q; l.state[t.n] = 2; if (l.channel >= 0) fade(t, l.channel, 1);
  }
  let high = 0;
  const reachOf = l => l.reach(high); changed.push(() => { clock = 1; });
  function survey() {
    for (const t of tiles) { const dx = Math.max(Math.abs(t.cx - eye.x) - t.size / 2, 0), dz = Math.max(Math.abs(t.cz - eye.z) - t.size / 2, 0); t.d = Math.hypot(dx, dz, Math.max(eye.y - 60, 0)); t.e = t.d - ((t.cx - eye.x) * look.x + (t.cz - eye.z) * look.z) / (Math.hypot(t.cx - eye.x, t.cz - eye.z) || 1) * Math.min(120 + speed * 8, 320); }
    for (const l of layers) { const R = reachOf(l); for (const t of tiles) if (l.state[t.n] && t.d > R * l.hold + 40) remove(l, t); }
  }
  function ask() {
    for (;;) {
      let w = 0; for (let i = 1; i < workers.length; i++) if (load[i] < load[w]) w = i; if (load[w] >= DEEP || done.length > 6) return;
      let best = null, top = 1e9; const now = performance.now();
      for (const l of layers) { const R = reachOf(l); if (now < l.retry) continue; for (const t of tiles) { if (l.state[t.n] || t.d > R || !l.wants(t)) continue; const v = (t.e + 150) * l.weight; if (v < top) { top = v; best = [l, t]; } } }
      if (!best) return; const [l, t] = best, id = serial++; l.state[t.n] = 1; load[w]++; asked.set(id, { layer: l, t }); workers[w].postMessage({ type: 'tile', id, kind: l.kind, i: t.i, j: t.j, names: l.extra });
    }
  }
  function work(budget) {
    const end = performance.now() + budget;
    do {
      if (!job) {
        if (!done.length) return; let b = 0; for (let i = 1; i < done.length; i++) if (done[i].t.e * done[i].layer.weight < done[b].t.e * done[b].layer.weight) b = i;
        const q = done.splice(b, 1)[0]; if (q.layer.state[q.t.n] !== 1) continue; const r = q.layer.add(q.t, q.data); q.data = null; if (!r?.next) { put(q); continue; } job = { q, r };
      }
      const s = job.r.next(); if (s.done) { const q = job.q; job = null; put(q); }
    } while (performance.now() < end);
  }
  const was = new THREE.Vector3(1e9, 0, 0);
  let quick = 0;                                         // more time per frame just after a jump: the picture is changing anyway
  function update(dt) {
    const p = camera.position, far = eye.distanceTo(p); clock += dt;
    if (dt > 0 && was.x < 1e8) speed += (Math.min(p.distanceTo(was) / dt, 60) - speed) * Math.min(dt * 2, 1); if (p.distanceTo(was) > 250) quick = 2.5; was.copy(p); quick -= dt;
    if (far > 20 || clock > .5) { clock = 0; eye.copy(p); camera.getWorldDirection(look).setY(0); if (look.lengthSq() > 1e-6) look.normalize(); high = camera.fov < 50 ? 1 : 0; survey(); }
    ask(); work(quick > 0 ? BUDGET * 2 : BUDGET);
    if (fades.size) { for (const [k, f] of fades) { const step = Math.max(dt, .001) * 255 / (quick > 0 ? .35 : .7); f.v = f.to > f.v ? Math.min(f.v + step, f.to) : Math.max(f.v - step, f.to); px[k] = f.v; if (f.v === f.to) { fades.delete(k); f.after?.(); W.onShown?.(); } } state.needsUpdate = true; }
  }
  const tileAt = (x, z) => { const { x0, z0, size, nx, nz } = W.city.tile, i = Math.floor((x - x0) / size), j = Math.floor((z - z0) / size); return i < 0 || j < 0 || i >= nx || j >= nz ? null : tiles[j * nx + i]; };
  const W = { open, layer, plant: trees => workers.forEach(w => w.postMessage({ type: 'planted', trees })), update, state, wait, tiles, tileAt, city: null, idle: () => !done.length && !job && !asked.size, stats: () => ({ asked: asked.size, done: done.length, layers: layers.map(l => [l.kind, l.state.reduce((s, v) => s + (v === 2), 0)]) }),
    has: (l, x, z) => { const t = tileAt(x, z); return !!t && l.state[t.n] === 2; } };
  return W;
}
