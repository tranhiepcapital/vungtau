// The woods on Núi Lớn and Núi Nhỏ beyond the trees that are drawn one by one: one square with a group of crowns for every 20 m, all in one call.
// Where leaves are and how high is measured (scripts/hill_canopy.py). A tile hands over to its own trees when they arrive, through the state texture of world.js.
import * as THREE from 'three';
import { makeFarMaterial } from './plants-shade.js';
import { hash } from './plants-place.js';
import { Q } from './quality.js';

const BRIGHT = '.42+lot.z*.48', CELL = 20, KINDS = ['keo', 'rungA', 'keo', 'rungA'], RADIUS = 15, FLAT = .62, CLOSE = 170;       // metres: half a square, and nothing nearer than this
export function makeHills({ quad, pictures, full, names, city, land, world }) {
  const group = new THREE.Group(), px = world.state.image.data; group.name = 'hills'; let cells = null, tiles = null, mesh = null, asked = false;
  async function open() {
    const r = await fetch(`${import.meta.env.BASE_URL}data/hills.binz`); if (!r.ok) throw new Error(`hills: ${r.status}`);
    const buf = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), [x0, z0, nx, nz] = new Int16Array(buf, 0, 4), high = new Uint8Array(buf, 8, nx * nz), at = new Uint8Array(buf, 8 + nx * nz), T = city.tile, by = new Map(); let n = 0;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i, v = high[k] & 63, many = high[k] >> 6; if (!v) continue; const x = x0 + (i + (at[k] >> 4) / 16) * CELL, z = z0 + (j + (at[k] & 15) / 16) * CELL, y = land(x, z), a = (land(x - 12, z) - land(x + 12, z)) / 24, b = (land(x, z - 12) - land(x, z + 12)) / 24, l = Math.hypot(a, 1, b);
      const t = Math.floor((z - T.z0) / T.size) * T.nx + Math.floor((x - T.x0) / T.size); if (!by.has(t)) by.set(t, []); n++;
      by.get(t).push([x, y + 3.5 + v * .4 - RADIUS * FLAT * (many ? .8 : .5), z, (.85 + hash(x, z, 31) * .35) * [.55, .72, .9, 1][many], a / l, 1 / l, b / l, i + j & 1]);     // even cells first: they alone still cover the hill
    }
    cells = new Float32Array(n * 7); tiles = []; let q = 0;
    for (const [t, list] of by) { const from = q; list.sort((a, b) => a[7] - b[7]); let half = 0; for (const c of list) { cells.set(c.slice(0, 7), q++ * 7); half += 1 - c[7]; } tiles.push({ t, from, half: from + half, to: q, x: T.x0 + (t % T.nx + .5) * T.size, z: T.z0 + ((t / T.nx | 0) + .5) * T.size, there: false }); }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', quad.attributes.position); g.setAttribute('normal', quad.attributes.normal); g.setIndex(quad.index);
    const spot = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); spot.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aSpot', spot); g.instanceCount = 0;
    const kinds = KINDS.map(k => `${names.indexOf(k)}.`).join(',');
    const { mat } = makeFarMaterial(pictures, full, () => CLOSE, 40, world.state, city.tile, {
      look: `vec4 lot=fract(sin(vec4(dot(aSpot.xz,vec2(.1271,.3117)),dot(aSpot.xz,vec2(.2695,.1833)),dot(aSpot.xz,vec2(.4193,.0719)),dot(aSpot.xz,vec2(.0531,.2291))))*4375.85); aLook=vec4(lot.x*6.283,float[4](${kinds})[int(lot.y*3.99)],${BRIGHT},-.39+lot.w*.18);\n`,
      size: `shape.y=${RADIUS.toFixed(1)}*aSpot.w*(1.-texelFetch(uTiles,ivec2(floor((aSpot.xz-uTileGrid.xy)/uTileGrid.z)),0).a); `,
      shift: `*vec3(1.,${FLAT},1.)+toEye*shape.y*.4` });
    mesh = new THREE.Mesh(g, mat); Object.assign(mesh, { name: 'hills', frustumCulled: false, visible: false }); group.add(mesh); last.x = 1e9;
  }
  const last = { x: 1e9, y: 0, z: 0, a: 0, air: false, n: -1 }, dir = new THREE.Vector3();
  function fill(e, air, view) {                          // the lumps that face the eye, in the tiles that lie ahead and have no trees yet
    const spot = mesh.geometry.attributes.aSpot, out = spot.array; let n = 0;
    for (const t of tiles) {
      const dx = t.x - e.x, dz = t.z - e.z, d = Math.hypot(dx, dz), thin = d > (air ? 4300 : 1700); if (t.there || !air && d > 700 && (dx * dir.x + dz * dir.z) / d < view - 350 / d) continue;
      for (let i = t.from, to = thin ? t.half : t.to; i < to; i++) {
        const o = i * 7, x = cells[o], y = cells[o + 1], z = cells[o + 2], a = e.x - x, b = e.y - y, c = e.z - z; if (a * cells[o + 4] + b * cells[o + 5] + c * cells[o + 6] < -.1 * Math.hypot(a, b, c)) continue;
        out[n * 4] = x; out[n * 4 + 1] = y; out[n * 4 + 2] = z; out[n++ * 4 + 3] = cells[o + 3] * (thin ? 1.3 : 1);
      }
    }
    mesh.geometry.instanceCount = n; mesh.visible = n > 0; if (n) { spot.clearUpdateRanges(); spot.addUpdateRange(0, n * 4); spot.needsUpdate = true; }
  }
  return { group, update(camera) {
    if (!Q.n) { if (mesh) mesh.visible = false; last.x = 1e9; return; }
    if (!mesh) { if (!asked) { asked = true; open().catch(e => console.warn('hills', e.message)); } return; }
    const e = camera.position, air = camera.fov < 50; camera.getWorldDirection(dir).setY(0).normalize(); let stale = air !== last.air || Math.hypot(e.x - last.x, e.y - last.y, e.z - last.z) > (air ? 60 : 25) || !air && dir.x * last.a + dir.z * last.b < .97;
    for (const t of tiles) { const there = px[t.t * 4 + 3] === 255; if (there !== t.there) { t.there = there; stale = true; } }
    if (!stale) return; Object.assign(last, { x: e.x, y: e.y, z: e.z, a: dir.x, b: dir.z, air });
    const half = Math.atan(Math.tan(camera.fov * Math.PI / 360) * camera.aspect); fill(e, air, Math.cos(Math.min(half + .27, 3)));
  } };
}
