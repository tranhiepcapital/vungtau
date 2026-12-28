// Tháp Tam Thắng and its square (Vũng Tàu, 2025). Column plan, heights and widths were measured on
// aerial photographs. Metres, y up, y = 0 is the paving; +z towards the sea, -z towards Thùy Vân.
import * as THREE from 'three';
import { keyed } from './quality.js';

const { sin, cos, abs, min, max, floor, hypot, PI } = Math;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const rnd = (i) => abs(sin(i * 12.9898 + 4.1) * 43758.5453) % 1;
const at = (x, y, z, ry = 0) => new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);
const mirror = (pts) => pts.map(([x, z]) => [-x, z]);

const GX = 3.42, GZ = 1.7;  // column lattice
const TOP = 2.1;            // level of the tower terrace and sea deck
const RING = -1.2;          // promenade around the café
const FOOT = -5;
const STEP = 0.4;

// Triangle of 18 rows (171 places) less an inverted triangle of 28 in the middle: 143 columns, three prows.
// One row per line from the sea to the road, left half only (the plan is symmetric).
const HEIGHTS = [
  [33.8], [29.4], [26.1, 26.9], [23.2, 24.3], [21.1, 22, 22.9], [18.8, 20, 19.8], [17.4, 18.3, 17.8, 18.6],
  [16.1, 16.7, 16.4, 16.2], [15.1, 15.1, 14.8, 14.6, 15.3], [15.9, 13.7, 13.5, 13.1, 12.9],
  [13.4, 14.1], [11.4, 12, 12.6], [9.8, 10.2, 10.7, 11.1], [8.3, 8.5, 9, 9.5, 10.1], [7.2, 7.2, 7.6, 7.7, 8.3, 9.1],
  [6.3, 6, 5.9, 6.2, 6.8, 7.5, 8.4], [5.5, 5, 4.8, 4.9, 5.3, 5.8, 6.6, 7.8], [5.1, 4.2, 3.8, 3.8, 3.8, 4.3, 5, 6.1, 7.5]];
const WIDTHS = [2.36, 2.14, 1.97, 1.84, 1.7, 1.54, 1.38, 1.26, 1.17, 1.12, 1.75, 1.56, 1.43, 1.31, 1.2, 1.1, 1.02, 0.96];

function columns() {
  const list = [];
  HEIGHTS.forEach((half, r) => {
    const n = r + 1, hole = r > 9 ? 17 - r : 0, side = (n - hole) / 2;
    for (let c = 0; c < n; c++) {
      if (hole && c >= side && c < side + hole) continue;
      const e = min(c, n - 1 - c), h = half[e], wing = r > 9 || (r === 9 && e === 0);
      const x = (c - r / 2) * GX;
      const hue = wing ? 0.47 + 0.33 * max(0, abs(x) - 10) / 19 + 0.015 * (r - 9) : 0.3 * (1 - h / 33.8) + 0.17 * (abs(x) / 14) ** 1.4;
      const cover = HEIGHTS[r + 1]?.[min(c, n - c)] ?? 0; // height of the neighbour in front, 0 along the open space
      list.push({ x, z: (17 - r) * GZ, h, w: r === 9 && e === 0 ? 1.91 : WIDTHS[r], hue, cover });
    }
  });
  return list;
}

// ---------------------------------------------------------------- geometry

// Triangle soup with flat normals, vertex colours and uv = (x, z) in metres.
class Soup {
  constructor() { this.p = []; this.n = []; this.c = []; this.extra = []; }

  tri(a, b, c, n, col, extra) {
    this.p.push(...a.toArray(), ...b.toArray(), ...c.toArray());
    for (const v of [a, b, c]) { this.n.push(n.x, n.y, n.z); this.c.push(col.r, col.g, col.b); if (extra) this.extra.push(...extra(v)); }
  }

  // convex polygon, turned to face `hint`
  face(pts, hint, col = WHITE, extra) {
    const n = pts[1].clone().sub(pts[0]).cross(pts[2].clone().sub(pts[0])).normalize();
    if (n.dot(hint) < 0) { pts = [...pts].reverse(); n.negate(); }
    for (let i = 2; i < pts.length; i++) this.tri(pts[0], pts[i - 1], pts[i], n, col, extra);
  }

  add(geo, col, m) {
    const g = (geo.index ? geo.toNonIndexed() : geo).applyMatrix4(m ?? new THREE.Matrix4()), k = g.attributes.position.count;
    this.p.push(...g.attributes.position.array); this.n.push(...g.attributes.normal.array);
    for (let i = 0; i < k; i++) this.c.push(col.r, col.g, col.b);
  }

  // y is the bottom of the box
  box(col, w, h, d, x, y, z, ry = 0) { this.add(new THREE.BoxGeometry(w, h, d), col, at(x, y + h / 2, z, ry)); }

  // box along a line in plan, y0 to y1
  bar(col, [x0, z0], [x1, z1], y0, y1, t) {
    this.box(col, hypot(x1 - x0, z1 - z0), y1 - y0, t, (x0 + x1) / 2, y0, (z0 + z1) / 2, -Math.atan2(z1 - z0, x1 - x0));
  }

  cyl(col, r1, r0, h, seg, x, y, z) { this.add(new THREE.CylinderGeometry(r1, r0, h, seg), col, at(x, y + h / 2, z)); }

  // horizontal polygon; pts are [x, z], may be concave
  flat(pts, y, col = WHITE, down = false) {
    const v = pts.map(([x, z]) => new THREE.Vector2(x, z));
    for (const t of THREE.ShapeUtils.triangulateShape(v, [])) this.face(t.map((i) => V(pts[i][0], y, pts[i][1])), down ? V(0, -1, 0) : UP, col);
  }

  walls(pts, y0, y1, col) {
    const s = THREE.ShapeUtils.area(pts.map(([x, z]) => new THREE.Vector2(x, z))) > 0 ? 1 : -1;
    pts.forEach(([x0, z0], i) => {
      const [x1, z1] = pts[(i + 1) % pts.length];
      this.face([V(x0, y0, z0), V(x1, y0, z1), V(x1, y1, z1), V(x0, y1, z0)], V((z1 - z0) * s, 0, (x0 - x1) * s), col);
    });
  }

  prism(pts, y0, y1, col) { this.walls(pts, y0, y1, col); this.flat(pts, y1, col); }

  mesh(mat, { cast = false, uv, extra, name } = {}) {
    const g = new THREE.BufferGeometry(), p = this.p;
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    if (mat.vertexColors) g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    if (extra) g.setAttribute(extra, new THREE.Float32BufferAttribute(this.extra, 2));
    if (uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(Array.from({ length: p.length / 3 }, (_, i) => uv(p[i * 3], p[i * 3 + 2])).flat(), 2));
    const m = new THREE.Mesh(g, mat);
    m.castShadow = cast; m.receiveShadow = true; m.name = name ?? '';
    return m;
  }
}

const C = (hex) => new THREE.Color(hex);
const WHITE = C('#ffffff'), PAINT = C('#f3f2ee'), GRANITE = C('#b9bcbd'), RISER = C('#a3a7a9'), WALL = C('#b4b3ae'), BEIGE = C('#d8cdb8');
const METAL = C('#4b5054'), WOOD = C('#a8683c'), GRASS = C('#5e7f3a'), BRONZE = C('#94743c');

// ---------------------------------------------------------------- plan ([x, z], right half where noted)

const DECK_EDGE = 46.5;     // x + z along the sea sides of the deck
const SHORE = [[109, -50], [109, 31], [96, 32], [87, 22], [67, 22], [58, 32], [25, 32]];
const SQUARE = [...SHORE, [16, 23], [-16, 23], ...mirror(SHORE).reverse()];
const STRIPES = [[107, -50], ...SHORE];                                      // right half, the rest has triangles
const MIDDLE = [[107, -50], [25, 32], [16, 23], [-16, 23], [-25, 32], [-107, -50]];
const PROMENADE = [[25, 32], [8, 47.5], [-8, 47.5], [-25, 32], [-16, 23], [16, 23]];
const TERRACE = [[23.5, 23], [30, 16.5], [33, 10], [33, -6], [-33, -6], [-33, 10], [-30, 16.5], [-23.5, 23]];
const DECK = [[2, 44.5], [23.5, 23], [-23.5, 23], [-2, 44.5]];
const MASTS = [[60, -34], [101, 24], [50, 24], [98, -40]];
const LAMPS = [[44, -43], [62, -43], [80, -43], [25, -43], [103, -20], [103, 2], [76, 18], [36, 28], [68, -4], [46, -18], [84, -22]];
const PAVILION = [93.5, 13];

function palmSpots() {
  const out = [];
  for (let line = 0; line < 4; line++) for (let i = 0; i < 11; i++) {
    const z = 21 - i * 6.4 - (line % 2) * 3.2, x = 54 + line * 11 - z;
    if (z < -41 || x < 38 || x > 102 || (x > 78 && z > 1)) continue;
    if ([...MASTS, ...LAMPS].some(([a, b]) => hypot(a - x, b - z) < 3.6)) continue;
    out.push([x, z]);
  }
  return out;
}

// ---------------------------------------------------------------- materials

// Granite: light and dark triangles pointing to the sea, or long bands.
function granite(kind) {
  const N = 1024, c = document.createElement('canvas');
  c.width = c.height = N;
  const g = c.getContext('2d'), DARK = '#8d969b', LIGHT = '#c9cbca';
  g.fillStyle = LIGHT; g.fillRect(0, 0, N, N);
  g.fillStyle = DARK;
  if (kind === 'triangles') {
    for (const [x, y] of [[0, N], [-N / 2, N / 2], [N / 2, N / 2]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + N, y); g.lineTo(x + N / 2, y - N / 2); g.fill(); }
  } else {
    g.fillRect(0, 0, N * 0.17, N);
    g.fillStyle = '#b3b7b8'; g.fillRect(N * 0.5, 0, N * 0.17, N);
  }
  for (let i = 0; i < 36; i++) { // slabs differ slightly
    g.fillStyle = `rgba(${rnd(i) > 0.5 ? '255,255,255' : '40,50,60'},${0.02 + rnd(i + 50) * 0.07})`;
    g.fillRect((i % 6) * N / 6, floor(i / 6) * N / 6, N / 6, N / 6);
  }
  for (let i = 0; i < 9000; i++) {
    g.fillStyle = i % 2 ? 'rgba(255,255,255,.12)' : 'rgba(30,40,50,.12)';
    g.fillRect(rnd(i) * N, rnd(i + 0.37) * N, 3, 3);
  }
  g.strokeStyle = 'rgba(70,78,84,.55)'; g.lineWidth = 3;
  for (let i = 0; i <= 6; i++) { g.beginPath(); g.moveTo(i * N / 6, 0); g.lineTo(i * N / 6, N); g.moveTo(0, i * N / 6); g.lineTo(N, i * N / 6); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return t;
}

// Shifting colours of the light show; k is a place on the wheel (apex 0, wing tips 1).
const SHOW = `
uniform float uTime, uNight;
vec3 wheel(float t){
  t = fract(t) * 6.;
  vec3 a = vec3(.0,.62,.95), b = vec3(.03,.7,.42), c = vec3(.98,.52,.02), d = vec3(.98,.07,.42), e = vec3(.6,.05,.95), f = vec3(.1,.17,1.);
  vec3 r = mix(a, b, smoothstep(0.,1.,t)); r = mix(r, c, smoothstep(1.,2.,t)); r = mix(r, d, smoothstep(2.,3.,t));
  r = mix(r, e, smoothstep(3.,4.,t)); r = mix(r, f, smoothstep(4.,5.,t)); return mix(r, a, smoothstep(5.,6.,t));
}
vec3 show(float k){ return wheel(k * (.62 + .38 * cos(uTime * .045)) + uTime * .01 - .03); }
`;

function patched(params, uniforms, { vertex = '', vertexMain = '', head = '', color = '', emissive = '' }) {
  const m = new THREE.MeshStandardMaterial(params);
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = `varying vec3 vAt;\n${vertex}\n${s.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>\nvAt = position;\n${vertexMain}`);
    s.fragmentShader = `varying vec3 vAt;\n${SHOW}\n${head}\n${s.fragmentShader}`
      .replace('#include <color_fragment>', `#include <color_fragment>\n${color}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${emissive}`);
  };
  m.customProgramCacheKey = keyed(vertexMain + color + emissive);
  return m;
}

// ---------------------------------------------------------------- parts

function tower(group, uniforms, halos) {
  const body = new Soup(), gold = new Soup(), y0 = TOP - 0.05;
  for (const { x, z, h, w, hue, cover } of columns()) {
    const y = TOP + h, a = w / 2, d = w * 0.58, low = y - w * 0.36;
    const P = (px, py, pz) => V(x + px, py, z + pz);
    const back = (s, py) => P(s * w * 0.09, py, d);
    // front: height of the neighbour ahead; sea faces: 0 at the outer edge, 1 where the next column hides it
    const data = () => [hue, cover], flank = (v) => [hue, 1 - (v.z - z) / d];
    // flat face to the road with the notch cut out of it
    body.face([P(-a, y0, 0), P(a, y0, 0), P(w * 0.12, low, 0), P(-w * 0.12, low, 0)], V(0, 0, -1), WHITE, data);
    for (const s of [-1, 1]) {
      body.face([P(s * a, y0, 0), P(s * a, y, 0), P(s * w * 0.12, low, 0)], V(0, 0, -1), WHITE, data);
      body.face([P(s * a, y, 0), P(s * a * 0.9, y, 0), P(s * w * 0.12, low, 0)], V(0, 0, -1), WHITE, data);
      body.face([P(s * a, y, 0), P(s * a * 0.9, y, 0), back(s, y)], UP, WHITE, data);
      body.face([P(s * a, y0, 0), P(s * a, y, 0), back(s, y), back(s, y0)], V(s, 0, 1), WHITE, flank);
      gold.face([P(s * a * 0.9, y, 0), P(s * w * 0.12, low, 0), back(s, y)], V(-s, 1, 0));
    }
    body.face([back(-1, y0), back(1, y0), back(1, y), back(-1, y)], V(0, 0, 1), WHITE, flank);
    gold.face([P(-w * 0.12, low, 0), P(w * 0.12, low, 0), back(1, y), back(-1, y)], V(0, 1, -1), C('#d9b264'));
    halos.push([x, y + 0.2, z + d * 0.5, 1.25, 1, 0.55, 0.2]);
  }
  const mat = patched({ color: 0xf6f5f1, roughness: 0.55 }, uniforms, {
    vertex: 'attribute vec2 place; varying vec2 vPlace; varying vec3 vN;', vertexMain: 'vPlace = place; vN = normal;', head: 'varying vec2 vPlace; varying vec3 vN;',
    // white mosaic, faded out before it could shimmer
    color: `vec2 q = vec2(abs(vN.z) > .9 ? vAt.x : vAt.x * 1.15 + vAt.z * .3, vAt.y) * 11.;
      float fine = 1. - smoothstep(.25, .7, max(fwidth(q.x), fwidth(q.y)));
      vec2 g = abs(fract(q) - .5); float chip = fract(sin(dot(floor(q), vec2(12.99, 78.23))) * 43758.5);
      diffuseColor.rgb *= 1. - fine * (.13 * step(.44, max(g.x, g.y)) + .1 * step(.6, chip)) - (1. - fine) * .05;
      float open = vN.z < -.5 ? mix(.62, 1., smoothstep(-3.5, 1.2, vAt.y - ${TOP.toFixed(1)} - vPlace.y)) : 1. - .3 * smoothstep(.35, .9, vPlace.y) * abs(vN.x); // less sky between columns
      diffuseColor.rgb *= open;`,
    emissive: `float up = max(vAt.y - ${TOP.toFixed(1)}, 0.);
      totalEmissiveRadiance += show(vPlace.x + up * .003) * uNight * (.36 + .5 * exp(-up / 4.)) * (vN.z < -.5 ? 1. : vN.x > 0. ? .6 : .78)
        + vec3(.93, .97, 1.) * (1. - uNight) * open * open * .3;`,
  });
  const goldMat = patched({ color: 0xf5c04a, roughness: 0.3, metalness: 0.2, vertexColors: true, emissive: 0xff7a1e, emissiveIntensity: 0 }, uniforms, {
    emissive: 'totalEmissiveRadiance += diffuseColor.rgb * (1. - uNight) * .35;',
  });
  goldMat.userData.night = 1.3;
  group.add(body.mesh(mat, { cast: true, extra: 'place', name: 'columns' }), gold.mesh(goldMat, { name: 'gold' }));
}

function ground(group, solid, uniforms, lamp) {
  const tri = new Soup(), band = new Soup();
  tri.flat(MIDDLE, 0);
  band.flat(STRIPES, 0); band.flat(mirror(STRIPES), 0);
  tri.flat(PROMENADE, RING);
  tri.flat(TERRACE, TOP); tri.flat(DECK, TOP);
  solid.walls(SQUARE, FOOT, 0, WALL);
  solid.walls(PROMENADE, FOOT, RING, WALL);
  solid.walls(TERRACE, 0, TOP, GRANITE);
  solid.walls(DECK, TOP - 0.45, TOP, PAINT);
  solid.flat(DECK, TOP - 0.45, PAINT, true);

  // stairs up from the fountain, with rows of small lights
  for (let i = 0; i < 14; i++) {
    const z = -6 - (14 - i) * STEP, y = (i / 14) * TOP, y1 = ((i + 1) / 14) * TOP - (i === 13 ? 0.02 : 0);
    if (i < 13) solid.prism([[-22, z], [22, z], [22, -5.9], [-22, -5.9]], y, y1, i % 2 ? GRANITE : RISER);
    if (i % 2 === 0) for (let k = 0; k < 15; k++) lamp.box(WHITE, 0.3, 0.07, 0.12, -19.6 + k * 2.8, y + 0.05, z);
  }
  for (const s of [1, -1]) {
    const side = (pts) => (s > 0 ? pts : mirror(pts));
    // tiers of granite diamonds on both sides of the stairs
    for (let k = 0; k < 4; k++) for (let i = 0; i < 5 - k; i++) {
      const x = 23.7 + i * GX + (k % 2) * GX / 2, z = -6 - k * GX / 2, r = GX / 2, h = TOP * (1 - (k + 1) / 5);
      if (x + r > 35.8) continue;
      solid.prism(side([[x - r, z], [x, z - r], [x + r, z], [x, z + r]]), 0, h, k % 2 ? GRANITE : PAINT);
    }
    // seat steps along the flanks of the terrace
    for (let k = 1; k <= 2; k++) {
      const c = k * 1.3, e = (DECK_EDGE - 5.5 + c * 1.41) / 2;
      solid.prism(side([[e, e + 5.5], [30 + c * 0.9, 16.5 + c * 0.5], [33 + c, 10 + c * 0.2], [33 + c, -5.8], [30, -5.8], [22, 20]]), TOP * (1 - (k + 1) / 3) + 0.001, TOP * (1 - k / 3), GRANITE);
    }
    // down to the promenade
    for (let i = 1; i < 8; i++) {
      const u = i * 0.36, q = u * 0.71;
      solid.prism(side([[25, 32], [16, 23], [16 - q, 23 + q], [25 - u * 0.739, 32 + u * 0.674]]), RING, RING * (i / 8), i % 2 ? RISER : GRANITE);
    }
    // long steps down to the sand
    for (let i = 0; i < 14; i++) {
      const z = 32 + (i + 1) * 0.42, y1 = -0.34 * (i + 1);
      solid.prism(side([[25, 32], [58, 32], [58, z], [25 - (z - 32) * 1.0968, z]]), i === 13 ? FOOT : y1 - 0.34, y1, i % 2 ? RISER : GRANITE);
    }
    for (const [x0, x1] of [[31, 37], [43, 49]]) { // wooden benches above them
      solid.box(GRANITE, x1 - x0 - 0.5, 0.35, 0.7, s * (x0 + x1) / 2, 0, 29.4);
      solid.box(WOOD, x1 - x0, 0.12, 1, s * (x0 + x1) / 2, 0.35, 29.4);
    }
  }

  // balustrade along the sea wall
  const rail = (a, b, y) => {
    const n = Math.round(hypot(b[0] - a[0], b[1] - a[1]) / 1.1);
    solid.bar(BEIGE, a, b, y + 0.68, y + 0.86, 0.3);
    solid.bar(BEIGE, a, b, y, y + 0.14, 0.26);
    for (let i = 0; i <= n; i++) solid.box(BEIGE, 0.2, 0.56, 0.2, a[0] + (b[0] - a[0]) * i / n, y + 0.13, a[1] + (b[1] - a[1]) * i / n);
  };
  const edge = [[58.2, 31.4], [66.9, 21.7], [87.1, 21.7], [96.1, 31.65], [108.7, 30.7]];
  for (const line of [edge, mirror(edge)]) for (let i = 1; i < line.length; i++) rail(line[i - 1], line[i], 0);
  const cape = [[22, 34.3], [7.85, 47.2], [-7.85, 47.2], [-22, 34.3]];
  for (let i = 1; i < 4; i++) rail(cape[i - 1], cape[i], RING);

  const tex = (kind, extra) => ({ map: granite(kind), roughness: 0.8, ...extra });
  const triMap = tex('triangles');
  const uv = (x, z) => [x / GX, z / GX];
  group.add(tri.mesh(new THREE.MeshStandardMaterial(triMap), { uv, name: 'paving' }));
  group.add(band.mesh(new THREE.MeshStandardMaterial(tex('bands')), { uv: (x, z) => [(abs(x) + z) * 0.7071 / 4.2, (abs(x) - z) * 0.7071 / 4.2], name: 'bands' }));

  // dry fountain: wet granite, each nozzle lights the ground around it
  const wet = new Soup();
  wet.flat([[-22.5, -37.6], [22.5, -37.6], [22.5, -22.8], [-22.5, -22.8]], 0.06);
  group.add(wet.mesh(patched({ map: triMap.map, color: 0x9ea6ab, roughness: 0.3 }, uniforms, {
    emissive: `vec2 n = vec2(vAt.x / ${GX}, (vAt.z + 30.2) / ${GX / 2}); float row = floor(n.y + .5); n.x += mod(row, 2.) * .5;
      vec2 o = (n - vec2(floor(n.x + .5), row)) * vec2(2., 1.); float d2 = dot(o, o);
      totalEmissiveRadiance += show(abs(vAt.x) * .05 + .1) * uNight * (exp(-d2 * 16.) * 1.1 + .035);`,
  }), { uv, name: 'fountain' }));
}

function cafe(solid, group, uniforms) {
  // glazed front set back under the deck, white piers, glass railing on top
  const glass = new Soup(), rail = new Soup();
  const line = [[21.3, 22.8], [1.3, 41.7], [-1.3, 41.7], [-21.3, 22.8]], y1 = TOP - 0.44;
  for (let i = 1; i < 4; i++) {
    const [a, b] = [line[i - 1], line[i]], n = max(1, Math.round(hypot(b[0] - a[0], b[1] - a[1]) / 3.4));
    glass.face([V(a[0], RING, a[1]), V(b[0], RING, b[1]), V(b[0], y1, b[1]), V(a[0], y1, a[1])], V(a[0] + b[0], 0, 20));
    solid.bar(METAL, a, b, RING, RING + 0.25, 0.24);
    solid.bar(METAL, a, b, 0.85, 0.95, 0.2);
    for (let k = 0; k <= n; k++) solid.box(k % 3 ? METAL : PAINT, k % 3 ? 0.14 : 0.45, y1 - RING, k % 3 ? 0.24 : 0.5, a[0] + (b[0] - a[0]) * k / n, RING, a[1] + (b[1] - a[1]) * k / n, PI / 4);
  }
  const edge = [[32.8, 10], [29.8, 16.4], [1.9, 44.3], [-1.9, 44.3], [-29.8, 16.4], [-32.8, 10]];
  for (let i = 1; i < edge.length; i++) {
    const [a, b] = [edge[i - 1], edge[i]], n = max(1, Math.round(hypot(b[0] - a[0], b[1] - a[1]) / 2));
    for (const s of [1, -1]) rail.face([V(a[0], TOP, a[1]), V(b[0], TOP, b[1]), V(b[0], TOP + 1.05, b[1]), V(a[0], TOP + 1.05, a[1])], V((a[0] + b[0]) * s, 0, 20 * s));
    solid.bar(METAL, a, b, TOP + 1.05, TOP + 1.12, 0.08);
    for (let k = 0; k <= n; k++) solid.box(METAL, 0.07, 1.05, 0.07, a[0] + (b[0] - a[0]) * k / n, TOP, a[1] + (b[1] - a[1]) * k / n);
  }
  const window = new THREE.MeshStandardMaterial({ color: 0x4d6a72, roughness: 0.15, metalness: 0.2, emissive: 0xffb765, emissiveIntensity: 0 });
  window.userData.night = 1.4;
  const pane = new THREE.MeshStandardMaterial({ color: 0xa9d3cf, roughness: 0.1, transparent: true, opacity: 0.3, depthWrite: false });
  group.add(glass.mesh(window, { name: 'cafe' }), rail.mesh(pane, { name: 'railing' }));
}

function furniture(solid, lamp, halos, pools) {
  const spots = palmSpots();
  for (const s of [1, -1]) {
    spots.forEach(([x, z], i) => { // planter turned with the bands, white wedge seat beside it
      const c = cos(PI / 4), q = (u, v) => [s * (x + (u + v) * c), z + (v - u) * c], r = 1.9;
      const ring = [q(-r, -r), q(r, -r), q(r, r), q(-r, r)];
      for (let k = 0; k < 4; k++) solid.bar(GRANITE, ring[k], ring[(k + 1) % 4], 0, 0.4, 0.3);
      solid.flat(ring, 0.28, GRASS);
      if (i % 2) solid.prism([q(r + 0.3, -r), q(r + 1.7, -r), q(r + 0.3, r)], 0, 0.5, PAINT);
    });
    for (const [x, z] of MASTS) {
      solid.cyl(METAL, 0.12, 0.24, 14, 6, s * x, 0, z);
      solid.box(METAL, 2.6, 0.12, 0.12, s * x, 13.9, z);
      for (const k of [-1.1, -0.4, 0.4, 1.1]) lamp.box(WHITE, 0.5, 0.34, 0.4, s * x + k, 13.5, z);
      halos.push([s * x, 13.6, z, 3.4, 1, 0.9, 0.7]);
      pools.push([s * x, z, 17, 1, 0.8, 0.52, 0.26]);
    }
    for (const [x, z] of LAMPS) {
      solid.cyl(METAL, 0.06, 0.1, 4.6, 5, s * x, 0, z);
      lamp.box(WHITE, 0.55, 0.16, 0.55, s * x, 4.6, z);
      solid.box(METAL, 0.7, 0.06, 0.7, s * x, 4.76, z);
      halos.push([s * x, 4.6, z, 2.2, 1, 0.8, 0.5]);
      pools.push([s * x, z, 9, 1, 0.68, 0.36, 0.34]);
    }
    { // lamps on the promenade
      const x = s * 14, z = 41.1;
      solid.cyl(METAL, 0.06, 0.1, 4.4, 5, x, RING, z);
      lamp.box(WHITE, 0.5, 0.15, 0.5, x, RING + 4.4, z);
      halos.push([x, RING + 4.4, z, 2, 1, 0.8, 0.5]);
    }
    // folded white canopy, about 97 m2
    const [px, pz] = PAVILION, R = 8.6, corner = (k, y) => V(s * (px + R * sin(k * PI * 2 / 3)), y, pz + R * cos(k * PI * 2 / 3) * -1);
    const eave = [corner(0, 3.1), corner(1, 3.5), corner(2, 3.5)], drop = (v) => v.clone().setY(v.y - 0.3), peak = V(s * px, 4.9, pz + 1);
    for (let k = 0; k < 3; k++) {
      const a = eave[k], b = eave[(k + 1) % 3], out = a.clone().add(b).sub(peak).sub(peak).setY(0);
      solid.face([a, b, peak], UP, PAINT);
      solid.face([drop(a), drop(b), peak.clone().setY(4.55)], V(0, -1, 0), PAINT);
      solid.face([a, b, drop(b), drop(a)], out, PAINT);
      const foot = a.clone().lerp(peak, 0.2);
      solid.cyl(PAINT, 0.13, 0.13, foot.y - 0.35, 6, foot.x, 0, foot.z);
    }
    solid.box(PAINT, 3.4, 0.45, 0.9, s * px, 0, pz + 1.4);
    lamp.box(WHITE, 0.9, 0.1, 0.9, s * px, 4.1, pz + 1);
    pools.push([s * px, pz, 10, 1, 0.75, 0.45, 0.5]);
    for (const [x, z] of [[30, -26], [30, -34], [52, -44], [70, -40]]) { // low granite benches
      solid.box(GRANITE, 3.2, 0.32, 1.1, s * x, 0, z);
      solid.box(PAINT, 3.4, 0.14, 1.3, s * x, 0.32, z);
    }
  }
}

function palms() {
  const b = new Soup(), TRUNK = C('#8d7558');
  for (let i = 0; i < 3; i++) b.add(new THREE.CylinderGeometry(0.2, 0.27, 2, 6, 1, true), i % 2 ? C('#7c6549') : TRUNK, at(0, 1 + i * 1.95, 0));
  for (let i = 0; i < 18; i++) { // folded, drooping fronds in two tiers
    const a = i * 2.4, up = i < 10 ? 1.15 : 0.2, len = i < 10 ? 2.8 : 3.1, col = C(i % 3 ? '#5d7d38' : '#6f8d42');
    const spine = [0, 0.36, 0.72, 1].map((t) => [t * len, 5.85 + up * t * 2 - t * t * (up + 1.45)]);
    const wide = [0.08, 0.42, 0.36, 0.03];
    const P = (k, s) => V(cos(a) * spine[k][0] - sin(a) * wide[k] * s, spine[k][1] - abs(s) * wide[k] * 0.5, sin(a) * spine[k][0] + cos(a) * wide[k] * s);
    for (let k = 0; k < 3; k++) for (const s of [-1, 1]) b.face([P(k, 0), P(k + 1, 0), P(k + 1, s), P(k, s)], UP, col);
  }
  const spots = palmSpots(), all = [...spots, ...mirror(spots)];
  const g = b.mesh({ vertexColors: true }).geometry;
  const mesh = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide }), all.length);
  const o = new THREE.Object3D();
  all.forEach(([x, z], i) => {
    o.position.set(x, 0.1, z); o.rotation.set((rnd(i) - 0.5) * 0.07, rnd(i + 9) * 6.28, 0); o.scale.setScalar(0.92 + rnd(i + 5) * 0.28); o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix);
  });
  mesh.castShadow = mesh.receiveShadow = true; mesh.name = 'palms';
  mesh.computeBoundingSphere();
  return mesh;
}

// ---------------------------------------------------------------- shader-only parts

const OUT = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';

function quads(list) { // four corners per item
  const base = [], corner = [], index = [];
  list.forEach((v, i) => {
    for (const [cx, cy] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { base.push(...v); corner.push(cx, cy); }
    index.push(...[0, 1, 2, 0, 2, 3].map((k) => k + i * 4));
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('corner', new THREE.Float32BufferAttribute(corner, 2));
  g.setIndex(index);
  return { g, base };
}

function jets(uniforms) {
  const list = [];
  for (let row = -4; row <= 4; row++) for (let i = -7; i <= 7; i++) {
    const x = (i + abs(row % 2) / 2) * GX;
    if (abs(x) < 22) list.push([x, 0.12, -30.2 + row * GX / 2]);
  }
  const { g, base } = quads(list);
  g.setAttribute('position', new THREE.Float32BufferAttribute(base, 3));
  g.boundingSphere = new THREE.Sphere(V(0, 2, -30), 28);
  g.boundingBox = new THREE.Box3(V(-25, 0, -38), V(25, 5, -22));
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `attribute vec2 corner; varying vec2 vC; varying float vX, vTall, vSeed; uniform float uTime;
      void main(){
        vC = corner; vX = position.x; vSeed = fract(sin(dot(position.xz, vec2(12.99, 78.2))) * 437.5);
        float wave = .5 + .5 * sin(uTime * 1.3 - length(position.xz + vec2(0., 30.)) * .32), hop = .5 + .5 * sin(uTime * .37 + position.z * .5);
        vTall = .9 + 3.4 * wave * wave * (.45 + .55 * hop);
        vec4 w = modelMatrix * vec4(position, 1.); vec2 d = normalize(cameraPosition.xz - w.xz);
        w.xz += vec2(-d.y, d.x) * corner.x * (.3 + .1 * vTall); w.y += corner.y * vTall;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `varying vec2 vC; varying float vX, vTall, vSeed; ${SHOW}
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      void main(){
        float y = vC.y, x = abs(vC.x), core = smoothstep(.34, .05, x) * smoothstep(1., .55, y);
        vec2 q = vec2(vC.x * 4. + vSeed * 9., y * vTall * 6. - uTime * 8.), f = fract(q) - .5;
        float drops = smoothstep(.5, .9, h(floor(q) + vSeed)) * smoothstep(.5, .15, length(f)) * smoothstep(.1 + .85 * sqrt(y), .05, x) * smoothstep(1., .75, y);
        float a = clamp(core + drops * .55, 0., 1.) * smoothstep(0., .03, y);
        vec3 lit = show(abs(vX) * .05 + .1), c = mix(vec3(.86, .93, .97), lit * (1.7 - .8 * y) + .1, uNight);
        gl_FragColor = vec4(c, a * mix(.7, 1., uNight));${OUT}
      }`,
  }));
  m.name = 'jets'; m.renderOrder = 2;
  return m;
}

// Pools of lamp light on the paving and the coloured spill at the foot of the tower.
function lightPools(list, uniforms) {
  const pos = [], tint = [], corner = [], index = [];
  const room = (x, z) => min(...SQUARE.map(([x0, z0], i) => { // distance to the edge of the square
    const [x1, z1] = SQUARE[(i + 1) % SQUARE.length], dx = x1 - x0, dz = z1 - z0;
    const t = max(0, min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz)));
    return hypot(x - x0 - t * dx, z - z0 - t * dz);
  }));
  [...list, [0, 14, 34, 0, 0, 0, 0.3]].forEach(([x, z, size, cr, cg, cb, k], i) => {
    const r = i < list.length ? min(size, room(x, z)) : 0;
    const y = i === list.length ? TOP + 0.08 : 0.12, spill = i === list.length;
    for (const [cx, cz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      if (spill) pos.push(cx * (cz > 0 ? 2 : 32), y, cz > 0 ? 44 : -5.8); else pos.push(x + cx * r, y, z + cz * r);
      tint.push(cr * k, cg * k, cb * k); corner.push(spill ? cx * 0.8 : cx, spill ? cz * 0.75 : cz);
    }
    index.push(...[0, 2, 1, 0, 3, 2].map((q) => q + i * 4));
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('tint', new THREE.Float32BufferAttribute(tint, 3));
  g.setAttribute('corner', new THREE.Float32BufferAttribute(corner, 2));
  g.setIndex(index);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
    vertexShader: 'attribute vec3 tint; attribute vec2 corner; varying vec3 vT; varying vec2 vC; void main(){ vT = tint; vC = corner; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 vT; varying vec2 vC; ${SHOW}
      void main(){ float d = length(vC); if (d > 1. || uNight < .01) discard; vec3 c = vT.r > 0. ? vT : show(.75) * .28;
      gl_FragColor = vec4(c * pow(1. - d, 1.6) * uNight, 1.);${OUT}}`,
  }));
  m.name = 'pools'; m.renderOrder = 1;
  return m;
}

function sparks(list, uniforms) {
  const { g, base } = quads(list), pos = [], size = [], tint = [];
  for (let i = 0; i < base.length; i += 7) { pos.push(...base.slice(i, i + 3)); size.push(base[i + 3]); tint.push(...base.slice(i + 4, i + 7)); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('size', new THREE.Float32BufferAttribute(size, 1));
  g.setAttribute('tint', new THREE.Float32BufferAttribute(tint, 3));
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `attribute vec2 corner; attribute float size; attribute vec3 tint; varying vec2 vC; varying vec3 vT; uniform float uNight;
      void main(){ vC = vec2(corner.x, corner.y * 2. - 1.); vT = tint; vec4 v = modelViewMatrix * vec4(position, 1.);
      v.z += .8; v.xy += vC * size * .5 * step(.01, uNight) * (1. + min(-v.z, 1500.) * .002); gl_Position = projectionMatrix * v; }`,
    fragmentShader: `varying vec2 vC; varying vec3 vT; uniform float uNight;
      void main(){ float d = length(vC), ray = exp(-min(abs(vC.x), abs(vC.y)) * 26.) * .3;
      float k = (exp(-d * d * 16.) * 1.7 + ray) * smoothstep(1., .3, d);
      gl_FragColor = vec4(vT * k * uNight, 1.);${OUT}}`,
  }));
  m.name = 'sparks'; m.renderOrder = 3;
  return m;
}

export function makeTamThang({ uTime, uNight }) {
  const group = new THREE.Group(), uniforms = { uTime, uNight };
  group.name = 'Tam Thang';
  const solid = new Soup(), lamp = new Soup(), halos = [], pools = [];
  tower(group, uniforms, halos);
  group.userData.columns = halos.length;
  for (const { x, z, h, w } of columns()) solid.box(BRONZE, w * 0.12, 0.26, 0.16, x, TOP + h - 0.02, z + w * 0.5);
  ground(group, solid, uniforms, lamp);
  cafe(solid, group, uniforms);
  furniture(solid, lamp, halos, pools);
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xfff3dc, roughness: 0.5, emissive: 0xffd08a, emissiveIntensity: 0 });
  lampMat.userData.night = 3;
  group.add(solid.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82 }), { cast: true, name: 'solid' }));
  group.add(lamp.mesh(lampMat, { name: 'lamps' }), palms(), jets(uniforms), lightPools(pools, uniforms), sparks(halos, uniforms));
  return group;
}
