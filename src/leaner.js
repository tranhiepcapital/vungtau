// Still things that stand along the whole coast or are made of many pieces, put in order once so that less of them has to be drawn. The picture stays the same:
// `herd` splits a crowd of instances into squares that can be left out. On the lower levels stretches further than Q.coast are left out too,
// and landmarks have a second, coarser set of triangles for the distance.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Q, small } from './quality.js';

const STEP = 60, SQUARE = 260, fr = new THREE.Frustum(), pm = new THREE.Matrix4(), v = new THREE.Vector3(), ball = new THREE.Sphere();
const plain = o => o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !o.isBatchedMesh && !Array.isArray(o.material) && o.visible && !o.children.length && !o.customDepthMaterial && !o.geometry.groups.length && !o.geometry.morphAttributes.position && Object.values(o.geometry.attributes).every(a => a.isBufferAttribute && !a.isInstancedBufferAttribute) && o.onBeforeRender === THREE.Object3D.prototype.onBeforeRender;
const seen = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
const reach = c => !Q.coast ? 1e9 : Q.coast[+(c.fov < 50)];

export function merge(group, skip) {                      // skip: pieces that move by themselves
  const sets = new Map(), back = new THREE.Matrix4(); group.updateWorldMatrix(true, true);
  const walk = o => { if (o === skip || !o.visible) return; if (o !== group && plain(o) && o.matrixWorld.determinant() > 0) { const g = o.geometry, k = [o.material.uuid, o.castShadow, o.receiveShadow, o.renderOrder, o.frustumCulled, ...Object.entries(g.attributes).map(([n, a]) => `${n}${a.itemSize}${a.normalized}${a.array.constructor.name}`).sort()].join(); sets.has(k) ? sets.get(k).push(o) : sets.set(k, [o]); } for (const c of o.children) walk(c); };
  walk(group); back.copy(group.matrixWorld).invert();
  for (const l of sets.values()) {
    if (l.length < 2) continue;
    const g = mergeGeometries(l.map(o => { const c = o.geometry.clone().applyMatrix4(pm.multiplyMatrices(back, o.matrixWorld)); if (!c.index) c.setIndex([...Array(c.attributes.position.count).keys()]); return c; })); if (!g) continue;
    const m = new THREE.Mesh(g, l[0].material); for (const k of ['castShadow', 'receiveShadow', 'renderOrder', 'frustumCulled', 'name']) m[k] = l[0][k]; for (const o of l) { o.removeFromParent(); o.geometry.dispose(); } group.add(m); m.updateMatrixWorld();
  }
}

// The same surface with every vertex drawn to one neighbour within `cell` metres: small parts vanish, large ones stay. Uses the vertices that are there.
function coarse(g, cell) {
  const p = g.attributes.position, n = g.attributes.normal, ix = g.index, at = new Map(), to = new Uint32Array(p.count), out = [];
  for (let i = 0; i < p.count; i++) { const k = `${Math.round(p.getX(i) / cell)},${Math.round(p.getY(i) / cell)},${Math.round(p.getZ(i) / cell)},${n ? Math.round(n.getX(i)) * 9 + Math.round(n.getY(i)) * 3 + Math.round(n.getZ(i)) : 0}`; if (!at.has(k)) at.set(k, i); to[i] = at.get(k); }
  const same = (a, b) => p.getX(a) === p.getX(b) && p.getY(a) === p.getY(b) && p.getZ(a) === p.getZ(b), near = (a, b) => Math.hypot(p.getX(a) - p.getX(b), p.getY(a) - p.getY(b), p.getZ(a) - p.getZ(b)) < cell * .5;
  for (let i = 0; i < ix.count; i += 3) { const a = to[ix.getX(i)], b = to[ix.getX(i + 1)], c = to[ix.getX(i + 2)]; if (a === b || b === c || a === c || same(a, b) || same(b, c) || same(a, c) || near(a, b) && near(b, c)) continue; out.push(a, b, c); }
  return out;
}
export function distant(group, cell = .5) {
  if (!small) return; const r = [];
  group.traverse(o => { if (plain(o) && (o.geometry.index ?? o.geometry.attributes.position).count > 4500) r.push(o); });
  for (const o of r) {
    if (!o.geometry.index) o.geometry.setIndex([...Array(o.geometry.attributes.position.count).keys()]);
    const g = o.geometry, n = g.index.count, far = coarse(g, cell); if (far.length > n * .75) continue;
    const a = new (g.attributes.position.count > 65535 ? Uint32Array : Uint16Array)(n + far.length); a.set(g.index.array); a.set(far, n); g.setIndex(new THREE.BufferAttribute(a, 1)); g.setDrawRange(0, n); g.computeBoundingSphere();
    o.onBeforeRender = (_, s, c) => { ball.copy(g.boundingSphere).applyMatrix4(o.matrixWorld); const d = ball.center.distanceTo(c.position) - ball.radius; d > (Q.n > 1 ? 170 : 420) && Q.n ? g.setDrawRange(n, far.length) : g.setDrawRange(0, n); };
    o.onBeforeShadow = () => { Q.n ? g.setDrawRange(n, far.length) : g.setDrawRange(0, n); };
  }
}

function strip(o) {
  const g = o.geometry, p = g.attributes.position, ix = g.index, n = (ix ? ix.count : p.count) / 3 | 0, get = i => ix ? ix.getX(i) : i; o.updateWorldMatrix(true, false);
  const P = new Float32Array(n * 3); let mx = 0, mz = 0, xx = 0, xz = 0, zz = 0;
  for (let t = 0; t < n; t++) { v.set(0, 0, 0); for (let k = 0; k < 3; k++) { const i = get(t * 3 + k); v.x += p.getX(i) / 3; v.y += p.getY(i) / 3; v.z += p.getZ(i) / 3; } v.applyMatrix4(o.matrixWorld).toArray(P, t * 3); mx += v.x / n; mz += v.z / n; }
  for (let t = 0; t < n; t++) { const a = P[t * 3] - mx, b = P[t * 3 + 2] - mz; xx += a * a; xz += a * b; zz += b * b; }
  const turn = Math.atan2(2 * xz, xx - zz) / 2, c = Math.cos(turn), s = Math.sin(turn), key = Int32Array.from({ length: n }, (_, t) => Math.floor(((P[t * 3] - mx) * c + (P[t * 3 + 2] - mz) * s) / STEP)), order = Uint32Array.from({ length: n }, (_, t) => t).sort((a, b) => key[a] - key[b] || a - b);
  if (key[order[n - 1]] - key[order[0]] < 4) return;
  const cells = []; let last = null;
  if (ix) { const a = new ix.array.constructor(n * 3); order.forEach((t, k) => { for (let q = 0; q < 3; q++) a[k * 3 + q] = ix.array[t * 3 + q]; }); g.setIndex(new THREE.BufferAttribute(a, 1)); }
  else for (const [k, b] of Object.entries(g.attributes)) { const w = b.itemSize * 3, a = new b.array.constructor(n * w); order.forEach((t, q) => a.set(b.array.subarray(t * w, t * w + w), q * w)); g.setAttribute(k, new THREE.BufferAttribute(a, b.itemSize, b.normalized)); }
  const q = g.attributes.position, jx = g.index;
  order.forEach((t, k) => { if (!last || last.key !== key[t]) cells.push(last = { key: key[t], from: k * 3, to: 0, box: new THREE.Box3() }); last.to = k * 3 + 3; for (let e = 0; e < 3; e++) last.box.expandByPoint(v.fromBufferAttribute(q, jx ? jx.getX(k * 3 + e) : k * 3 + e).applyMatrix4(o.matrixWorld)); });
  const range = (camera, far, eye) => { fr.setFromProjectionMatrix(pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); let a = -1, b = 0; for (const l of cells) if (fr.intersectsBox(l.box) && (far > 1e8 || l.box.distanceToPoint(eye) < far)) { if (a < 0) a = l.from; b = l.to; } a < 0 ? g.setDrawRange(0, 0) : g.setDrawRange(a, b - a); };
  o.onBeforeRender = (_, s, camera) => range(camera, reach(camera), camera.position); o.onBeforeShadow = (_, _o, camera, light) => range(light, reach(camera), camera.position);
}

function herd(o, flock) {
  const n = o.count, m = new THREE.Matrix4(), cells = new Map(); if (Object.values(o.geometry.attributes).some(a => a.isInstancedBufferAttribute) || o.morphTexture) return;
  for (let i = 0; i < n; i++) { o.getMatrixAt(i, m); const k = `${Math.floor(m.elements[12] / SQUARE)},${Math.floor(m.elements[14] / SQUARE)}`; cells.has(k) ? cells.get(k).push(i) : cells.set(k, [i]); }
  if (cells.size < 2 && !small) return;
  for (const l of cells.values()) {
    const c = new THREE.InstancedMesh(o.geometry, o.material, l.length); l.forEach((i, k) => { o.getMatrixAt(i, m); c.setMatrixAt(k, m); }); if (o.instanceColor) { const w = o.instanceColor.itemSize, a = new Float32Array(l.length * w); l.forEach((i, k) => { for (let q = 0; q < w; q++) a[k * w + q] = o.instanceColor.array[i * w + q]; }); c.instanceColor = new THREE.InstancedBufferAttribute(a, w); }
    for (const k of ['castShadow', 'receiveShadow', 'renderOrder', 'name', 'customDepthMaterial', 'visible']) c[k] = o[k]; c.position.copy(o.position); c.quaternion.copy(o.quaternion); c.scale.copy(o.scale); c.computeBoundingSphere(); o.parent.add(c); c.updateMatrixWorld(); if (c.visible) flock.push(c);
  }
  o.removeFromParent(); o.dispose();
}

// What stands low in the square around the Tam Thắng tower: from streets a kilometre away only the tower can be seen.
const TINY = new Set(['paving', 'railing', 'cafe', 'lamps', 'pools', 'fountain', 'jets', 'sparks']);

// The seafront: long meshes and crowds of instances. Returns what has to run every frame.
export function sortCoast(group) {
  const long = [], crowds = [], flock = []; group.updateWorldMatrix(true, true);
  group.traverse(o => { if (!seen(o)) return; if (o.isInstancedMesh) { if (o.count > 40 && o.count * (o.geometry.index?.count ?? o.geometry.attributes.position.count) > 6000 && !o.children.length) crowds.push(o); } else if (plain(o) && (o.geometry.index?.count ?? o.geometry.attributes.position.count) > 6000) long.push(o); });
  long.forEach(strip); for (const o of crowds) herd(o, flock); for (const o of flock) o.home = o.boundingSphere.clone().applyMatrix4(o.matrixWorld);
  const tiny = [], home = new THREE.Vector3(); group.getObjectByName('Tam Thang')?.traverse(o => { if (o.visible && TINY.has(o.name)) tiny.push(o); if (o.name === 'Tam Thang') o.getWorldPosition(home); });
  return camera => { const R = reach(camera), near = R > 1e8 || home.distanceTo(camera.position) < 900; for (const o of tiny) o.visible = near; for (const o of flock) o.visible = R > 1e8 || o.home.center.distanceTo(camera.position) - o.home.radius < R; };
}

// Landmarks on the seafront and the hills, seen from the saddle: past `limit` metres they are a few pixels behind the houses, so they are left out. From the air they stay.
export function farOff(groups) {
  const l = groups.map(([o, limit]) => { const home = new THREE.Box3().setFromObject(o).getBoundingSphere(new THREE.Sphere()); return { o, home, limit: limit + home.radius }; }).filter(e => e.home.radius > 0 && e.home.radius < 400);
  return camera => { const high = camera.fov < 50; for (const { o, home, limit } of l) o.visible = high || home.center.distanceTo(camera.position) < limit; };
}
