// The landmarks of src/sites on the page: asks the worker for one when the viewer comes near, shows it, hands it back far away.
import * as THREE from 'three';
import script from './sites-worker.js?worker&url';
import { makeWorker } from '../fetch.js';
import { SITES, slotOfSite, pavedAt } from './index.js';
import { freed } from '../facadeMesh.js';
import { makeGlow } from '../props-wires.js';
import { Q, keyed } from '../quality.js';

export function makeSites({ streetLife, renderer, height, scene, camera, city, uniforms, small }, { world, h, collider, air }) {
  const group = new THREE.Group(), { data: px, width } = world.state.image, SIZE = small ? 1024 : 2048; group.name = 'sites';
  const list = SITES.map((s, n) => { const slot = slotOfSite(city, n); return { s, state: 0, parking: null, queue: [], meshes: [], shown: 0, retry: 0, mats: null, at: ((slot >> 6) * width + (slot & 63)) * 4, of: [s] }; }).filter((e, n, all) => { const host = e.s.by && all.find(q => q.s.id === e.s.by); if (host) { host.of.push(e.s); (host.more ??= []).push(e.at); } return !host; });      // state: 0 nothing, 1 in the making, 2 there. of: plans built together (`by`)
  const uPix = { value: 1 }, glow = makeGlow({ uNight: uniforms.uNight, uPix }, small);
  function lights(lamps) {
    const rows = new Float32Array(lamps.length / 5 * 12);
    for (let i = 0, j = 0; i < lamps.length; i += 5, j += 12) {
      const x = lamps[i], y = lamps[i+1], z = lamps[i+2], radius = lamps[i+3];
      const r = radius * .5;
      const sx = (height(x+r, z) - height(x-r, z)) / radius;
      const sz = (height(x, z+r) - height(x, z-r)) / radius;
      rows.set([x, height(x,z) + .04, z, radius, sx, sz, 0, 1, x, y, z, lamps[i+4]], j);
    }
    return glow.make(rows);
  }
  const material = (map, k) => {
    const m = new THREE.MeshStandardMaterial({ map, roughness: k === 1 ? .34 : .9, metalness: k === 1 ? .35 : 0, side: k === 2 ? THREE.DoubleSide : THREE.FrontSide, alphaTest: k === 2 ? .45 : 0 });
    m.onBeforeCompile = s => {
      s.uniforms.uNight = uniforms.uNight; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aCol; varying vec4 vTint;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTint=vec4(pow(aCol.rgb,vec3(2.2)),aCol.a);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vTint; uniform float uNight;').replace('#include <map_fragment>', `vec4 tx=texture2D(map,vMapUv); ${k === 2 ? 'diffuseColor.a=tx.a; tx.rgb/=max(tx.a,.05);' : ''} diffuseColor.rgb*=tx.rgb*vTint.rgb;`)
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*vTint.a*uNight*1.4;');
    }; m.customProgramCacheKey = keyed(`site${k}`); return m;
  };
  // `paved` rings of a plan (convex): cut out of the lawns of the map so that no grass grows through. The part of the lawn inside the ring is added to its outline (even-odd rule), with
  // the way there and back, in steps too short for the hedges that line a lawn.
  const steps = l => l.flatMap((v, i) => { if (i & 1) return []; if (i + 3 >= l.length) return [v, l[i + 1]]; const a = l[i + 2] - v, b = l[i + 3] - l[i + 1], n = Math.ceil(Math.hypot(a, b) / 5.5) || 1; return Array.from({ length: n * 2 }, (_, k) => (k & 1 ? l[i + 1] + b * (k >> 1) / n : v + a * (k >> 1) / n)); });
  const within = (p, r) => { let A = 0; const n = r.length; for (let i = 0; i < n; i += 2) A += r[i] * r[(i + 3) % n] - r[(i + 2) % n] * r[i + 1]; for (let i = 0; i < n && p.length; i += 2) { const a = r[i], b = r[i + 1], u = (r[(i + 2) % n] - a) * Math.sign(A), v = (r[(i + 3) % n] - b) * Math.sign(A), side = k => u * (p[k + 1] - b) - v * (p[k] - a), q = []; for (let k = 0; k < p.length; k += 2) { const m = (k + 2) % p.length, f = side(k), g = side(m); if (f >= 0) q.push(p[k], p[k + 1]); if (f * g < 0) q.push(p[k] + (p[m] - p[k]) * f / (f - g), p[k + 1] + (p[m + 1] - p[k + 1]) * f / (f - g)); } p = q; } return p; };
  for (const { paved = [] } of SITES) for (const r of paved) for (const p of city.cover.grass) { const q = within(p, r); if (q.length < 6) continue; if (p[0] !== p.at(-2) || p[1] !== p.at(-1)) p.push(p[0], p[1]); p.push(...steps([p[0], p[1], ...q, q[0], q[1], p[0], p[1]]).slice(2)); }
  let worker = null, busy = null, hiring = false, again = 0;
  function start(e) {
    if (!worker) {
      if (hiring || performance.now() < again) return; hiring = true;
      makeWorker(script).then(hired, x => { console.error('sites', x.message); again = performance.now() + 8000; }).finally(() => { hiring = false; }); return;      // the next frame asks again
    }
    ask(e);
  }
  function hired(w) { worker = w; worker.onmessage = ({ data: m }) => { const q = list.find(l => l.s.id === m.id); if (m.end || m.error) busy = null; if (m.error) { console.error('site', m.error); q.state = 0; q.retry = Infinity; } else if (q.state) q.queue.push(m); else m.map?.close(); }; worker.onerror = x => { console.error('sites', x.message); if (busy) { busy.state = 0; busy.retry = Infinity; } busy = null; worker = null; }; worker.postMessage({ grid: city.grid, h, base: new URL(import.meta.env.BASE_URL, location.href).href }); }
  function ask(e) {
    busy = e; e.state = 1; const [X, Z] = e.s.at, R = e.s.r + 60; worker.postMessage({ id: e.s.id, traffic: streetLife.enabled, size: SIZE, roads: city.roads.filter(([, , p]) => p.some((v, i) => !(i & 1) && Math.hypot(v - X, p[i + 1] - Z) < R)).map(([c, w, p]) => [c, w, p.map((v, i) => v - (i & 1 ? Z : X))]) });
  }
  const tell = (e, v) => { v = Math.round(v * 255); for (const at of [e.at, ...e.more ?? []]) if (px[at] !== v) { px[at] = v; world.state.needsUpdate = true; } };
  function clear(e) {
    for (const m of e.lights ?? []) { group.remove(m); m.geometry.dispose(); }
    e.lights = null;
    for (const m of e.meshes) { group.remove(m); m.geometry.dispose(); } e.mats?.forEach(m => m.dispose()); if (e.map) { e.map.dispose(); e.map.image?.close?.(); } for (const m of e.queue) m.map?.close(); Object.assign(e, { state: 0, parking: null, queue: [], meshes: [], shown: 0, mats: null, map: null }); collider.drop(`site ${e.s.id}`); tell(e, 0); }
  function take(e, m) {
    if (m.map) { const map = e.map = new THREE.Texture(m.map); Object.assign(map, { colorSpace: THREE.SRGBColorSpace, flipY: false, premultiplyAlpha: false, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: small ? 2 : 8, needsUpdate: true }); e.mats = [0, 1, 2].map(k => material(map, k)); return; }
    if (m.end) {
      if (m.lamps.length) {
        e.lights = lights(m.lamps);
        for (const light of e.lights) { light.visible = false; group.add(light); }
      }
      e.parking = m.parking; collider.add(`site ${e.s.id}`, [], [], m.posts, m.boxes); const done = e.done = () => { if (e.state === 1 && e.done === done) e.state = 2; }; Promise.race([air.warm(group), new Promise(r => setTimeout(r, 2500))]).then(e.done); return; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(m.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(m.N, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(m.T, 2, true)); g.setAttribute('aCol', new THREE.BufferAttribute(m.C, 4, true)); g.setIndex(new THREE.BufferAttribute(m.I, 1));
    g.computeBoundingBox(); g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere()); for (const a of [...Object.values(g.attributes), g.index]) a.onUpload(freed);
    const o = new THREE.Mesh(g, e.mats[m.kind]); o.receiveShadow = true; o.castShadow = !m.fine && m.kind < (e.more ? 1 : 2) && (!small || e.s.shade !== false); o.matrixAutoUpdate = false; o.visible = false; o.userData.fine = m.fine; group.add(o); e.meshes.push(o);
  }
  // Grass, flowers and hedges of plants-ground.js know nothing of floors laid by a site: whatever they set there is shrunk to nothing, once per change.
  let beds = null; const seen = new Map();
  function weed() {
    beds ??= scene.getObjectByName('plants-co')?.parent; if (!beds?.visible) return;
    for (const m of beds.children) { const a = m.instanceMatrix, A = a.array; if (seen.get(m) === a.version) continue; let n = 0; for (let i = 0; i < m.count * 16; i += 16) if (A[i + 5] && pavedAt(A[i + 12], A[i + 14])) { A[i] = A[i + 2] = A[i + 5] = A[i + 8] = A[i + 10] = 0; n++; } if (n) { a.addUpdateRange(0, m.count * 16); a.needsUpdate = true; } seen.set(m, a.version); }
  }
  function update(dt) {
    uPix.value = camera.projectionMatrix.elements[5] * renderer.domElement.height * .5;
    const p = camera.position, high = camera.fov < 50; let next = null, best = 1e9, spent = false;
    for (const e of list) {
      const d = Math.hypot(Math.max(e.of.reduce((m, { at, r }) => Math.min(m, Math.hypot(p.x - at[0], p.z - at[1]) - r), 1e9), 0), high ? p.y * .7 : 0), R = Math.min(Q.n ? Math.min(e.s.reach ?? 1e9, Q.site[+high]) : e.s.reach ?? Q.site[+high], small ? e.s.lightReach ?? 1e9 : 1e9); e.d = d;
      // Only landmarks with baked-in parking need a fresh mesh and collision data.
      if (e.parking != null && e.parking !== streetLife.enabled) clear(e);
      if (!e.state) { if (d < R && d < best && performance.now() > e.retry) { best = d; next = e; } continue; }
      if (d > R * 1.25 + 60) { if (busy !== e) clear(e); continue; }
      if (e.queue.length && !spent) { spent = true; take(e, e.queue.shift()); }                   // one piece per frame
      if (e.state < 2) continue; if (e.shown < 1) { e.shown = Math.min(e.shown + dt * 2, 1); tell(e, e.shown); }
      if (e.lights) for (const m of e.lights) m.visible = uniforms.uNight.value > .01;
      const near = Q.site[2]; for (const m of e.meshes) m.visible = !m.userData.fine || m.geometry.boundingBox.distanceToPoint(p) < near * (m.visible ? 1.12 : 1);
    }
    if (next && !busy) start(next); if (list.some(e => e.s.paved && e.d < 60)) weed();
  }
  return { group, update, list, stats: () => list.filter(e => e.state).map(e => ({ id: e.s.id, state: e.state, meshes: e.meshes.length, tris: e.meshes.reduce((s, m) => s + m.geometry.index.count / 3, 0) })) };
}
