// Things on the roofs, seen from the air: stainless water tanks, solar water heaters, solar panels, cooling units, planter boxes, aerials.
// One instanced mesh per kind; only those near the camera are filled in, and they grow in from nothing so that none pops.
import * as THREE from 'three';
import { Q, changed } from './quality.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { shadowOnlyWithin } from './facadeMesh.js';

const paint = (g, c) => { const k = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv'); return g.index ? g.toNonIndexed() : g; };
const box = (w, h, d, x, y, z, c) => paint(new THREE.BoxGeometry(w, h, d).translate(x, y, z), c);
const tube = (r, l, x, y, z, c, turn, n = 10) => { const g = new THREE.CylinderGeometry(r, r, l, n); if (turn) g.rotateZ(Math.PI / 2); return paint(g.translate(x, y, z), c); };
function lyingTank() {
  const cap = s => { const g = new THREE.ConeGeometry(.5, .16, 12, 1, true).rotateZ(-s * Math.PI / 2).translate(s * .83, .95, 0); return paint(g, '#d5d9db'); };
  const g = new THREE.CylinderGeometry(.5, .5, 1.5, 12, 1, true).rotateZ(Math.PI / 2).translate(0, .95, 0);
  return [paint(g, '#dfe3e5'), cap(1), cap(-1), box(.05, .5, .9, -.55, .25, 0, '#8d9296'), box(.05, .5, .9, .55, .25, 0, '#8d9296'), tube(.12, .12, 0, 1.47, 0, '#c9cdcf', false, 6)];
}
const standingTank = () => [paint(new THREE.CylinderGeometry(.52, .52, 1.3, 12, 1, true).translate(0, 1.15, 0), '#dce0e2'), paint(new THREE.ConeGeometry(.52, .2, 12, 1, true).translate(0, 1.9, 0), '#cfd4d6'), box(.9, .06, .9, 0, .47, 0, '#8d9296'), box(.8, .46, .04, 0, .23, .36, '#8d9296'), box(.8, .46, .04, 0, .23, -.36, '#8d9296')];
const heater = () => [tube(.24, 1.9, 0, 1.15, -.6, '#e4e7e8', true), paint(new THREE.BoxGeometry(1.8, .05, 1.6).rotateX(.62).translate(0, .62, .18), '#1d2536'), box(.05, 1, .05, -.8, .5, -.6, '#a5a9ab'), box(.05, 1, .05, .8, .5, -.6, '#a5a9ab')];
const panels = () => [0, 1, 2].flatMap(i => [0, 1].map(j => paint(new THREE.BoxGeometry(1.02, .04, 1.7).translate((i - 1) * 1.08, 0, (j - .5) * 1.74).rotateX(.2).translate(0, .42, 0), '#18233c'))).concat(box(3.2, .03, 3.5, 0, .12, 0, '#a9adb0'));
const cooler = () => [box(.95, .8, .4, 0, .5, 0, '#dcdcd6'), box(.6, .6, .02, -.1, .5, .21, '#55595b'), box(.95, .8, .4, 1.15, .5, 0, '#e2e2dc'), box(.6, .6, .02, 1.05, .5, .21, '#55595b')];
const planter = () => [box(1.7, .35, .5, 0, .18, 0, '#a9a49a'), ...[-.6, -.2, .22, .6].map((x, i) => paint(new THREE.OctahedronGeometry(.36 + i % 2 * .12, 0).scale(1, 1.3, 1).rotateY(i).translate(x, .62 + i % 3 * .1, 0), ['#4b7a35', '#5f8f3f', '#3d6b32', '#7a9c4a'][i]))];
const aerial = () => [box(.05, 3.4, .05, 0, 1.7, 0, '#9ba0a2'), ...[2.6, 2.9, 3.2].map(y => box(1.1 - (y - 2.6) * .9, .03, .03, 0, y, 0, '#b5b9bb'))];
const KINDS = [lyingTank, standingTank, heater, panels, cooler, planter, aerial];

// Rows come per tile from roofRows in facadeShell.js.
export function makeRoofThings(U, small) {
  const tiles = new Map(), far = { value: Q.tops }, group = new THREE.Group(); let stale = false;
  const sets = KINDS.map((make, i) => {
    const g = mergeGeometries(make()), max = [2600, 2600, 900, 300, 700, 1600, 1500][i] >> (small ? 2 : 0), ig = new THREE.InstancedBufferGeometry(); ig.setAttribute('position', g.attributes.position); ig.setAttribute('normal', g.attributes.normal); ig.setAttribute('color', g.attributes.color);
    const rows = new THREE.InstancedInterleavedBuffer(new Float32Array(max * 6), 6); rows.setUsage(THREE.DynamicDrawUsage);
    ig.setAttribute('iPos', new THREE.InterleavedBufferAttribute(rows, 3, 0)); ig.setAttribute('iTurn', new THREE.InterleavedBufferAttribute(rows, 3, 3)); ig.instanceCount = 0;
    const metal = i < 2, m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: metal ? .22 : i === 3 ? .15 : .7, metalness: metal ? .75 : 0, side: metal ? THREE.DoubleSide : THREE.FrontSide });
    const place = s => { Object.assign(s.uniforms, { uEye: U.uEye, uFar: far });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 iPos, iTurn; uniform vec3 uEye; uniform float uFar;')
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal.xz=vec2(iTurn.x*normal.x+iTurn.y*normal.z,iTurn.x*normal.z-iTurn.y*normal.x);')
        .replace('#include <begin_vertex>', 'float grow=iTurn.z*(1.-smoothstep(uFar*.8,uFar*.97,distance(iPos,uEye))); vec3 q=position*grow; vec3 transformed=vec3(iTurn.x*q.x+iTurn.y*q.z,q.y,iTurn.x*q.z-iTurn.y*q.x)+iPos;'); };
    m.onBeforeCompile = place;
    const mesh = new THREE.Mesh(ig, m); mesh.frustumCulled = false; mesh.castShadow = i < 4; mesh.receiveShadow = true; mesh.customDepthMaterial = new THREE.MeshDepthMaterial(); mesh.customDepthMaterial.onBeforeCompile = place;
    shadowOnlyWithin(mesh, 900); group.add(mesh); return { ig, rows, max, mesh };
  });
  changed.push(() => { stale = true; });
  let lx = 1e9, lz = 1e9, ly = 0;
  function update(e, up) {
    // The shader shrinks each fitting to zero before reach. Keep just enough
    // slack to cover motion until the next update, including changes in height.
    const light = Q.n === 2;
    if (!stale && (light ? Math.hypot(e.x - lx, e.y - ly, e.z - lz) < 10 : Math.hypot(e.x - lx, e.z - lz) < 60 && Math.abs(e.y - ly) < 80)) return; stale = false;
    lx = e.x; lz = e.z; ly = e.y; const most = Q.tops, reach = Math.min(most, 170 + up * 5), R = up > most + 150 ? 0 : reach + (light ? 10 : 60);       // from the street only the nearest roofs show
    far.value = reach;
    sets.forEach((s, i) => {
      let n = 0;
      if (R) for (const { t, rows } of tiles.values()) {
        const v = rows[i], A = s.rows.array; if (Math.max(Math.abs(t.cx - lx), Math.abs(t.cz - lz)) > R + t.size / 2) continue;
        for (let q = 0; q < v.length && n < s.max; q += 6) if (Math.abs(v[q] - lx) < R && Math.abs(v[q + 2] - lz) < R) {
          if (light && (v[q] - lx) ** 2 + (v[q + 1] - ly) ** 2 + (v[q + 2] - lz) ** 2 > R * R) continue;
          const o = n++ * 6; for (let k = 0; k < 6; k++) A[o + k] = v[q + k]; }
      }
      s.ig.instanceCount = n; s.rows.clearUpdateRanges(); s.rows.addUpdateRange(0, n * 6); s.rows.needsUpdate = true;
    });
  }
  return { group, update, add(t, rows) { tiles.set(t.n, { t, rows }); stale = true; }, drop(t) { if (tiles.delete(t.n)) stale = true; } };
}
