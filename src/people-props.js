// Street stalls and small things around people, all in one BatchedMesh: every kind of object, one draw call.
// Vertex colour, a sign atlas, and `aTint`: 1 = takes the colour of the instance, 2 = lamp or sign that glows at night.
import * as THREE from 'three';
import { keyed } from './quality.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const { sin, cos, PI, sqrt } = Math, col = new THREE.Color();
const hash = n => Math.abs(sin(n * 91.7 + 2.1) * 43758.5453) % 1;
const SIGNS = [['BÁNH MÌ', 'Cô Thơm', '#f7e7b0', '#b3261e'], ['BÁNH KHỌT', 'Dì Bảy', '#fff3d6', '#1f5f3a'], ['CÀ PHÊ', 'Góc Biển', '#3a2418', '#f3d9a0'], ['DỪA TƯƠI', 'mát lạnh', '#e9f6d8', '#2f7d32'], ['NƯỚC MÍA', 'siêu sạch', '#f6f29a', '#1d6b34'], ['ỐC · HẢI SẢN', 'Sáu Biển', '#12385a', '#ffd46b']];

function signs() {                                       // invented names only
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512); g.textAlign = 'center'; g.textBaseline = 'middle';
  SIGNS.forEach(([a, b, back, ink], i) => {
    const x = i % 2 * 256, y = 128 + (i >> 1) * 128; g.fillStyle = back; g.fillRect(x, y, 256, 128); g.strokeStyle = ink; g.lineWidth = 5; g.strokeRect(x + 7, y + 7, 242, 114);
    g.fillStyle = ink; g.font = `800 ${a.length > 9 ? 33 : 43}px "Arial Narrow", Arial, sans-serif`; g.fillText(a, x + 128, y + 50, 226); g.font = 'italic 600 28px Georgia, serif'; g.fillText(b, x + 128, y + 95, 220);
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

class Kit {
  constructor() { this.g = []; }
  add(geo, color, tint = 0, uv) {
    const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count, k = col.set(color).toArray(), u = g.attributes.uv;
    if (!uv) for (let i = 0; i < n; i++) u.setXY(i, .02, .98); else for (let i = 0; i < n; i++) u.setXY(i, uv[0] + (uv[2] - uv[0]) * u.getX(i), uv[1] + (uv[3] - uv[1]) * u.getY(i));
    g.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: n * 3 }, (_, i) => k[i % 3]), 3)); g.setAttribute('aTint', new THREE.Float32BufferAttribute(new Float32Array(n).fill(tint), 1)); g.morphAttributes = {};
    this.g.push(g); return this;
  }
  box(c, w, h, d, x, y, z, tint) { return this.add(new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z), c, tint); }
  cyl(c, r1, r0, h, x, y, z, n = 10, tint, open = false) { return this.add(new THREE.CylinderGeometry(r1, r0, h, n, 1, open).translate(x, y + h / 2, z), c, tint); }
  rod(c, a, b, r = .012, tint) { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), l = d.length(); return this.add(new THREE.CylinderGeometry(r, r, l, 5).translate(0, l / 2, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate(...a), c, tint); }
  ball(c, r, x, y, z, sy = 1, n = 7, tint) { return this.add(new THREE.SphereGeometry(r, n, Math.max(4, n - 2)).scale(1, sy, 1).translate(x, y, z), c, tint); }
  sign(i, w, h, x, y, z, both = true, tint = 2) { const u = i % 2 / 2, v = 1 - (128 + (i >> 1) * 128) / 512, uv = [u + .004, v - .246, u + .496, v - .004]; this.add(new THREE.PlaneGeometry(w, h).translate(x, y, z), '#fff', tint, uv); return both ? this.add(new THREE.PlaneGeometry(w, h).rotateY(PI).translate(x, y, z - .012), '#fff', tint, uv) : this; }
  wheel(x, z, r = .24) { this.add(new THREE.TorusGeometry(r, .022, 5, 14).rotateY(PI / 2).translate(x, r + .02, z), '#1c1c1e'); for (let i = 0; i < 4; i++) { const a = i * PI / 4; this.rod('#a9adb0', [x, r + .02 + sin(a) * r, z + cos(a) * r], [x, r + .02 - sin(a) * r, z - cos(a) * r], .004); } return this; }
  done() { return mergeGeometries(this.g); }
}
const STEEL = '#c3c8ca', DARK = '#3a3d40';

function canopy(k, r, y, drop, n = 8, x = 0, z = 0) {    // sewn cloth: alternate sectors take the instance colour, with a small valance
  for (let i = 0; i < n; i++) {
    const p = [], a = i / n * 2 * PI, b = (i + 1) / n * 2 * PI, at = (t, s) => { const e = t === a || t === b ? 1 : .965; return [x + sin(t) * r * s * e, y + drop * (1 - s ** 1.6), z + cos(t) * r * s * e]; }, m = (a + b) / 2;
    const rows = [0, .5, 1], quad = (u, v, w, q) => p.push(...u, ...v, ...w, ...u, ...w, ...q);
    for (const [s, t] of [[a, m], [m, b]]) { for (let j = 0; j < 2; j++) quad(at(s, rows[j]), at(s, rows[j + 1]), at(t, rows[j + 1]), at(t, rows[j])); const u = at(s, 1), v = at(t, 1); quad(u, [u[0], u[1] - .12, u[2]], [v[0], v[1] - .12, v[2]], v); }
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)).setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); g.computeVertexNormals();
    k.add(g, i % 2 ? '#f0702a' : '#ffffff', i % 2 ? 0 : 1);
  }
  return k;
}

const MAKE = {
  stool: k => { k.box('#fff', .3, .025, .3, 0, .275, 0, 1); for (const x of [-1, 1]) for (const z of [-1, 1]) k.rod('#fff', [x * .125, .28, z * .125], [x * .155, 0, z * .155], .017, 1); for (const s of [-1, 1]) { k.box('#fff', .27, .03, .012, 0, .15, s * .14, 1); k.box('#fff', .012, .03, .27, s * .14, .15, 0, 1); } },
  table: k => { k.box('#fff', .62, .03, .62, 0, .48, 0, 1); for (const x of [-1, 1]) for (const z of [-1, 1]) k.rod('#fff', [x * .27, .48, z * .27], [x * .29, 0, z * .29], .02, 1); for (const s of [-1, 1]) { k.box('#fff', .54, .06, .015, 0, .42, s * .28, 1); k.box('#fff', .015, .06, .54, s * .28, .42, 0, 1); }
    k.cyl('#4a2a16', .034, .028, .1, .13, .512, .1, 8).cyl('#d9dee0', .036, .03, .125, -.14, .51, -.06, 8).cyl('#e9e4da', .1, .06, .035, -.02, .51, .16, 12).cyl('#c9772c', .075, .075, .012, -.02, .54, .16, 9).cyl('#b8322a', .03, .03, .13, .19, .51, -.18, 7); },
  tableLow: k => { MAKE.table(k); },
  parasol: k => { k.cyl('#9aa0a3', .022, .022, 2.45, 0, 0, 0, 7).cyl('#6b6f72', .2, .22, .12, 0, 0, 0, 10); canopy(k, 1.28, 2.05, .42); },
  banhmi: k => { cart(k); k.sign(0, 1.2, .36, 0, 1.62, .32); k.box(STEEL, 1.24, .02, .56, 0, 1.44, 0);
    for (const [x, z] of [[-.6, -.26], [.6, -.26], [-.6, .26], [.6, .26]]) k.rod(STEEL, [x, .9, z], [x, 1.8, z], .01);
    for (let i = 0; i < 17; i++) k.add(new THREE.CapsuleGeometry(.036, .15, 3, 7).rotateZ(PI / 2 + (hash(i) - .5) * .5).rotateY(hash(i + 5) * .6).translate(-.46 + i % 6 * .175, 1.5 + (i / 6 | 0) * .055, -.05 + hash(i + 3) * .16), ['#c98a3c', '#b8742c', '#d9a052'][i % 3]);
    k.box('#d8e2e2', .9, .3, .02, .1, .92, .26).cyl('#b8322a', .06, .06, .07, -.45, .92, .1, 10).cyl('#5a8a35', .09, .07, .06, -.2, .92, .12, 10).cyl('#e6cfa0', .09, .07, .06, .05, .92, .12, 10).cyl('#a33d2a', .09, .07, .06, .3, .92, .12, 10); lamp(k, 0, 1.76, .1); },
  banhkhot: k => {                                       // the wide round pan with its little moulds, on a charcoal stove
    k.cyl('#6f6a62', .34, .3, .58, 0, 0, 0, 14).cyl(DARK, .52, .5, .05, 0, .6, 0, 24).cyl('#8b8f90', .53, .53, .02, 0, .64, 0, 24);
    let n = 0; for (const [r, m] of [[0, 1], [.15, 6], [.29, 12], [.42, 17]]) for (let i = 0; i < m; i++, n++) { const a = i / m * 2 * PI; k.cyl(hash(n) < .7 ? '#efcf7a' : '#44423e', .05, .045, .014, sin(a) * r, .655, cos(a) * r, 8); if (hash(n) < .55) k.ball('#e2764a', .017, sin(a) * r, .674, cos(a) * r, .7, 5); if (hash(n + 9) < .4) k.ball('#4c8a35', .013, sin(a) * r + .02, .674, cos(a) * r, .5, 4); }
    k.box('#4d84b8', .7, .03, .5, .95, .68, -.05); for (const x of [.65, 1.25]) for (const z of [-.25, .15]) k.rod(STEEL, [x, .68, z], [x, 0, z], .014);
    k.cyl('#c8322c', .2, .14, .12, .8, .71, -.08, 12); for (let i = 0; i < 9; i++) k.ball(['#3f7d2c', '#5d9a3a', '#2f6a2a'][i % 3], .07, .8 + sin(i) * .1, .85 + hash(i) * .05, -.08 + cos(i * 2) * .1, .6, 5);
    k.cyl('#f0ede4', .1, .08, .04, 1.1, .71, .02, 12).cyl('#f0ede4', .1, .08, .04, 1.12, .75, .02, 12).cyl('#e7e2d2', .09, .07, .1, 1.1, .71, -.2, 10).cyl('#c0c6c8', .035, .035, .24, .72, .71, .13, 8); k.rod(STEEL, [-.75, 0, -.35], [-.75, 1.75, -.35], .014).rod(STEEL, [.15, 0, -.5], [.15, 1.75, -.5], .014); k.sign(1, 1.0, .5, -.3, 1.62, -.42); lamp(k, 0, 1.9, -.2); },
  coffee: k => { cart(k, '#7a4b2c'); k.sign(2, 1.2, .5, 0, .42, .335, false); k.box('#e9ddc4', 1.3, .04, .7, 0, .92, 0); for (let i = 0; i < 6; i++) k.cyl(['#3a2114', '#d9dee0'][i % 2], .035, .03, .12, -.5 + i * .1, .96, .18, 8); k.cyl('#b9bec0', .11, .11, .26, .35, .96, -.1, 12).cyl('#22252a', .05, .05, .22, .1, .96, -.12, 8).cyl('#c8322c', .05, .05, .2, -.05, .96, -.12, 8).cyl('#e7c23a', .05, .05, .22, -.2, .96, -.12, 8).box('#e8eef0', .3, .24, .3, .52, .96, .1); for (const x of [-.62, .62]) k.rod('#7a4b2c', [x, .9, -.28], [x, 2, -.28], .016); lamp(k, 0, 1.95, -.2); },
  coconut: k => { cart(k, '#5c8f4a'); k.sign(3, 1.1, .46, 0, .42, .335, false); for (let i = 0; i < 26; i++) { const l = i < 15 ? 0 : i < 23 ? 1 : 2, m = [15, 8, 3][l], j = i - [0, 15, 23][l], w = 5 - l; k.ball(['#7da645', '#8fb552', '#6a9438', '#a3b85a'][i % 4], .098, -.44 + l * .1 + j % w * .2, 1.0 + l * .15, -.2 + l * .06 + (j / w | 0) * .19, 1.08, 8); if (i % 3 === 0) k.cyl('#f2ead2', .03, .045, .03, -.44 + l * .1 + j % w * .2, 1.09 + l * .15, -.2 + l * .06 + (j / w | 0) * .19, 7); } lamp(k, .5, 1.6, -.2); k.rod(STEEL, [.5, .9, -.28], [.5, 1.65, -.2], .012); },
  seafood: k => { cart(k, '#2f5f86'); k.sign(5, 1.25, .5, 0, 1.75, .25); for (const x of [-.62, .62]) k.rod(STEEL, [x, .9, .24], [x, 2.0, .24], .012); for (let i = 0; i < 6; i++) { const x = -.5 + i % 3 * .48, z = -.14 + (i / 3 | 0) * .3; k.cyl(['#e8443a', '#3f7fc0', '#3fa35a'][i % 3], .2, .15, .08, x, .92, z, 12); for (let j = 0; j < 9; j++) k.ball(['#7a6650', '#c9b79c', '#e08a5a', '#4a4038'][i % 4], .032, x + sin(j * 2.4) * .12, 1.0, z + cos(j * 2.4) * .12, .8, 4); } lamp(k, 0, 1.45, .1); },
  baskets: k => { for (const s of [-1, 1]) { k.cyl('#b8935a', .27, .2, .16, s * .48, 0, 0, 16).cyl('#8a6a3c', .25, .25, .02, s * .48, .15, 0, 16); for (let i = 0; i < 24; i++) { const r = .2 * sqrt((i + .5) / 24), a = i * 2.4; k.ball((s > 0 ? ['#e0a22a', '#d6b23a', '#c9861e', '#93a83a'] : ['#c4364a', '#b02a50', '#7d1f3a', '#c94a3a'])[i % 4], .048, s * .48 + sin(a) * r, .2 + .06 * (1 - r / .2), cos(a) * r, .95, 6); } } k.rod('#a07a42', [-.75, .02, .34], [.75, .02, .36], .02).box('#d9d9d4', .22, .06, .16, 0, 0, .18); },
  mat: k => { k.box('#fff', 1.9, .012, 1.4, 0, 0, 0, 1); for (let i = 0; i < 5; i++) k.box('#f0e6d0', 1.9, .004, .05, 0, .012, -.55 + i * .27); k.box('#d8463a', .34, .26, .24, -.6, .012, -.4).box('#f2efe6', .35, .05, .25, -.6, .27, -.4).cyl('#4d9ad0', .035, .035, .2, .3, .012, -.3, 7).cyl('#e4e0d2', .1, .1, .02, .1, .012, .1, 10).box('#3b5f8a', .3, .2, .18, .7, .012, -.45); },
  castle: k => { k.cyl('#c9ac74', .2, .36, .2, 0, 0, 0, 10).cyl('#c9ac74', .1, .15, .2, 0, .2, 0, 9).cyl('#cfb37c', .015, .09, .12, 0, .4, 0, 8); for (let i = 0; i < 4; i++) k.cyl('#c4a66e', .05, .08, .18, sin(i * 1.57) * .3, 0, cos(i * 1.57) * .3, 7); k.cyl('#e0483c', .09, .07, .16, .6, 0, .2, 10, 1).rod('#f0c22c', [.45, .02, -.3], [.7, .05, -.2], .014); },
  floats: k => {                                         // a seller's rack of rings, balls and jackets for hire
    for (const x of [-1, 1]) k.rod('#8a8f92', [x, 0, .3], [x, 1.9, 0], .02).rod('#8a8f92', [x, 0, -.3], [x, 1.9, 0], .02); for (const y of [1.85, 1.05]) k.rod('#8a8f92', [-1, y, 0], [1, y, 0], .018);
    const c = ['#f0c828', '#e85a8a', '#3a9ad8', '#f07830', '#52b86a', '#f4f0e8']; for (let i = 0; i < 8; i++) k.add(new THREE.TorusGeometry(.26, .085, 7, 14).rotateY(.25).translate(-.84 + i % 4 * .56, 1.48 - (i / 4 | 0) * .82, .1), c[(i * 5) % 6]);
    for (let i = 0; i < 6; i++) k.box('#f2701e', .24, .36, .1, -.8 + i * .32, .88, -.14); for (let i = 0; i < 4; i++) k.ball(c[i], .19, -1.3 + (i % 2) * .22, .2 + (i / 2 | 0) * .32, .15 + i * .05, 1, 9); },
  bucket: k => { k.cyl('#3f7fc0', .13, .1, .24, 0, 0, 0, 12, 1).box('#4a5a3a', .4, .2, .24, .45, 0, .05).box('#dcd8cc', .41, .04, .25, .45, .2, .05); },
  shuttle: k => { k.ball('#f4efe4', .016, 0, -.03, 0, 1, 6).cyl('#ffffff', .034, .013, .06, 0, -.02, 0, 9, 0, true); },
  net: k => { for (const s of [-1, 1]) k.cyl('#3f4a55', .025, .03, 1.55, s * 2.6, 0, 0, 7); k.box('#f2f2ee', 5.2, .05, .01, 0, 1.5, 0); for (let i = 0; i < 6; i++) k.box('#4f5a55', 5.2, .008, .004, 0, .85 + i * .11, 0); for (let i = 0; i < 40; i++) k.box('#4f5a55', .008, .68, .004, -2.55 + i * .1308, .85, 0); },
};
function cart(k, side = STEEL) { k.box(side, 1.3, .5, .62, 0, .4, 0).box(STEEL, 1.36, .03, .68, 0, .9, 0).box(DARK, 1.2, .06, .5, 0, .34, 0); for (const z of [-.33, .33]) k.wheel(-.35, z * 1.06, .25); k.rod(STEEL, [.55, .4, .2], [.55, 0, .2], .015).rod(STEEL, [.55, .4, -.2], [.55, 0, -.2], .015).rod(STEEL, [.65, .8, -.24], [.92, .86, -.24], .014).rod(STEEL, [.65, .8, .24], [.92, .86, .24], .014).rod(STEEL, [.92, .86, -.24], [.92, .86, .24], .016); }
function lamp(k, x, y, z) { k.ball('#fff2cf', .045, x, y, z, 1.2, 7, 2); }

export function makeProps(uniforms, max) {
  const names = Object.keys(MAKE), geos = names.map(n => { const k = new Kit(); MAKE[n](k); return k.done(); });
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, map: signs(), roughness: .7, side: THREE.DoubleSide });
  mat.customProgramCacheKey = keyed('people props');
  mat.onBeforeCompile = s => {
    s.uniforms.uNight = uniforms.uNight;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aTint; varying float vGlow;').replace('#include <color_vertex>', `vColor=vec4(color,1.); vGlow=step(1.5,aTint);
      #ifdef USE_BATCHING_COLOR
        if(aTint==1.) vColor.rgb*=getBatchingColor(getIndirectIndex(gl_DrawID)).rgb;
      #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGlow; uniform float uNight;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*vGlow*uNight*1.6;');
  };
  const mesh = new THREE.BatchedMesh(max, geos.reduce((n, g) => n + g.attributes.position.count, 0), 0, mat), ids = {};
  geos.forEach((g, i) => { ids[names[i]] = mesh.addGeometry(g); g.dispose(); });
  mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.sortObjects = false; mesh.name = 'stalls';
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0);
  let n = 0;
  return {
    mesh, get count() { return n; },
    add(name, x, y, z, turn = 0, color = '#ffffff', size = 1) { if (n >= max) return -1; n++; const id = mesh.addInstance(ids[name]); mesh.setMatrixAt(id, m.compose(v.set(x, y, z), q.setFromAxisAngle(up, turn), one.setScalar(size))); mesh.setColorAt(id, col.set(color)); return id; },
    move(id, x, y, z, tilt) { mesh.setMatrixAt(id, m.compose(v.set(x, y, z), q.setFromAxisAngle(v2, tilt), one.setScalar(1))); },
    drop(id) { mesh.deleteInstance(id); n--; },
  };
}
const v2 = new THREE.Vector3(1, 0, 0);
