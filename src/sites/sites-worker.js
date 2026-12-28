// Makes the geometry of one landmark at a time: runs its build.js, melts everything into a few meshes per 80 m square, paints its one picture.
import * as THREE from 'three';
import { makeHeight } from '../height.js';
import { SITES } from './index.js';
import { together, kinOf } from './together.js';
import { load as bring } from '../fetch.js';

const found = import.meta.glob('./*/build.js', { eager: true }), CHUNK = 80, WHITE = [.5, 0, .5, 0], KINDS = ['matt', 'gloss', 'cut'];
let land = null, base = '';
const art = new Map();                                                                             // logo files, kept for the next landmark
const load = f => art.get(f) ?? art.set(f, bring(`${base}logo/${f}.webp`, 'blob', { tries: 2 }).then(b => b && createImageBitmap(b)).catch(() => null)).get(f);
onmessage = async ({ data: m }) => {
  if (m.grid) { land = makeHeight(m.grid, m.h); base = m.base; return; }
  try { await make(m); } catch (e) { postMessage({ id: m.id, error: `${m.id}: ${e.stack ?? e}` }); }
};
async function make({ id, roads, size, traffic }) {
  let hasParking = false;
  const site = SITES.find(s => s.id === id), [X, Z] = site.at, Y = Math.max(land(X, Z), 0), cv = new OffscreenCanvas(size, size), g = cv.getContext('2d'), posts = [], boxes = [], k = size / 2048;
  let px = 0, py = 8, row = 0, seed = 1; for (const c of id) seed = Math.imul(seed ^ c.charCodeAt(0), 16777619); g.fillStyle = '#fff'; g.fillRect(0, 0, size, 8 * k);
  const lamps = [], logos = new Map(await Promise.all(kinOf(site, SITES).flatMap(q => found[`./${q.id}/build.js`].logos ?? []).map(async f => [f, await load(f)])));
  const kit = {
    logos,                                                                                         // see logo.js
    // Local bulb positions. The main thread samples the finished road at each foot.
    lamp(x, y, z, radius = 6, warm = true) {
      lamps.push(X + x, Y + y, Z + z, radius, Number(warm));
    },
    get traffic() { hasParking = true; return traffic; },
    THREE, site, small: size < 2048, roads,                                                       // roads: [class, width, flat x z ...] in local metres
    land: (x, z) => land(X + x, Z + z) - Y,                                                       // ground, seen from the foot of the site
    random: () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; },
    // o: kind 'matt' | 'gloss' (metal, gold, glazed) | 'cut' (see-through, seen from both sides); cell: picture; glow 0..1: shines at night; fine: only drawn close by
    mesh(geometry, color = '#ffffff', o = {}) { const n = new THREE.Mesh(geometry); n.userData = { color, kind: 'matt', ...o }; return n; },
    // a picture of w x h dots (the whole sheet is 2048 x 2048), drawn by draw(g, w, h); returns the cell
    paint(w, h, draw) {
      if (px + w + 8 > 2048) { px = 0; py += row + 8; row = 0; } if (py + h > 2048) throw new Error('picture sheet is full'); const x = px + 4, y = py; px += w + 8; row = Math.max(row, h);
      g.save(); g.scale(k, k); g.beginPath(); g.rect(x - 2, y - 2, w + 4, h + 4); g.clip(); g.translate(x, y); draw(g, w, h); g.restore(); return [x / 2048, (y + h) / 2048, (x + w) / 2048, y / 2048];
    },
    sign(text, { w = 512, h = 96, bg = '#b3202a', fg = '#ffffff', font = 'bold', fit = .86 } = {}) {
      return kit.paint(w, h, c => { c.fillStyle = bg; c.fillRect(-4, -4, w + 8, h + 8); c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; const l = [text].flat(); l.forEach((t, i) => { const H = h / l.length; let s = H * .74; c.font = `${font} ${s}px "Helvetica Neue", Arial, sans-serif`; s *= Math.min(1, w * fit / c.measureText(t).width); c.font = `${font} ${s}px "Helvetica Neue", Arial, sans-serif`; c.fillText(t, w / 2, H * (i + .54)); }); });
    },
    post(x, z, r = .3) { posts.push(X + x, Z + z, r); },                                         // stops riders: trunks, pillars
    wall(ring) { boxes.push(ring.map((v, i) => v + (i & 1 ? Z : X))); },                         // stops riders: fences, plinths; flat ring in local metres
  };
  const group = kinOf(site, SITES).length > 1, builds = group && Object.fromEntries(kinOf(site, SITES).map(q => [q.id, found[`./${q.id}/build.js`].default]));
  let root;
  for (const fit of group ? [1, .8, .64, .5, .4] : [1]) try { root = group ? await together(kit, site, SITES, builds, fit) : await found[`./${id}/build.js`].default(kit); break; } catch (e) {
    if (e.message !== 'picture sheet is full' || !group || fit === .4) throw e;                    // once more with smaller pictures
    px = 0; py = 8; row = 0; posts.length = boxes.length = lamps.length = 0; g.clearRect(0, 0, size, size); g.fillStyle = '#fff'; g.fillRect(0, 0, size, 8 * k);
  }
  const bags = new Map(), v = new THREE.Vector3(), n3 = new THREE.Matrix3(), M = new THREE.Matrix4(), col = new THREE.Color(), cc = new THREE.Color(); root.updateMatrixWorld(true);
  const bagOf = (x, z, u) => { const c = site.chunk ?? CHUNK, o = site.chunk ? .5 : 0, q = `${Math.floor(x / c + o)}_${Math.floor(z / c + o)}_${u.kind}_${u.fine ? 1 : 0}`; let b = bags.get(q); if (!b) bags.set(q, b = { kind: KINDS.indexOf(u.kind), fine: !!u.fine, P: [], N: [], T: [], C: [], I: [] }); return b; };
  const bake = (o, matrix) => {
    const { geometry: G, userData: u } = o, p = G.attributes.position, nn = G.attributes.normal ?? (G.computeVertexNormals(), G.attributes.normal), t = G.attributes.uv, vc = G.attributes.color, [u0, v0, u1, v1] = u.cell ?? WHITE;
    if (!KINDS.includes(u.kind)) throw new Error(`make meshes with kit.mesh (${o.name || G.type})`);
    G.computeBoundingSphere(); v.copy(G.boundingSphere.center).applyMatrix4(matrix); const b = bagOf(v.x, v.z, u), from = b.P.length / 3, flip = matrix.determinant() < 0; n3.getNormalMatrix(matrix); col.set(u.color);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(matrix); b.P.push(X + v.x, Y + v.y, Z + v.z); v.fromBufferAttribute(nn, i).applyMatrix3(n3).normalize(); b.N.push(v.x * 127, v.y * 127, v.z * 127, 0);
      const a = t ? t.getX(i) : 0, e = t ? t.getY(i) : 0; b.T.push((u0 + (u1 - u0) * a) * 65535, (v0 + (v1 - v0) * e) * 65535);
      cc.copy(col); if (vc) { cc.r *= vc.getX(i); cc.g *= vc.getY(i); cc.b *= vc.getZ(i); } cc.convertLinearToSRGB(); b.C.push(cc.r * 255, cc.g * 255, cc.b * 255, (u.glow ?? 0) * 255);
    }
    const ix = G.index, c = ix ? ix.count : p.count; for (let i = 0; i + 2 < c; i += 3) { const q = [0, 1, 2].map(j => from + (ix ? ix.getX(i + j) : i + j)); b.I.push(q[0], flip ? q[2] : q[1], flip ? q[1] : q[2]); }
  };
  root.traverse(o => { if (!o.isMesh) return; if (o.isInstancedMesh) for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, M); bake(o, M.premultiply(o.matrixWorld)); } else bake(o, o.matrixWorld); });
  const map = await createImageBitmap(cv); postMessage({ id, map }, [map]);
  for (const b of bags.values()) { const d = { P: new Float32Array(b.P), N: Int8Array.from(b.N), T: Uint16Array.from(b.T, q => Math.min(Math.max(q, 0), 65535)), C: Uint8Array.from(b.C, q => Math.min(Math.max(q + .5, 0), 255)), I: new Uint32Array(b.I) }; postMessage({ id, kind: b.kind, fine: b.fine, ...d }, Object.values(d).map(a => a.buffer)); }
  postMessage({ id, end: true, lamps, parking: hasParking ? traffic : null, posts, boxes });
}
