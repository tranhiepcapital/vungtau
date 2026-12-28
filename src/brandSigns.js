// The boards of the big chains, each with the real logo at the size and place that street photos show (data/raw/logos.json, put on the houses by scripts/logos.mjs).
// a board: { k kind, b [x0, x1, y0, y1] metres, o how far out, bg, lit, l logo file, a [x0, x1, y0, y1] of the logo, t other words, fg }.
import * as THREE from 'three';
import FRONTS from './brand-fronts.json';
import { fitBox, shelves, wordBox } from './brand-fit.js';

const BLADE = new Set(['blade', 'pole']);
export async function makeBrandSigns({ height, uniforms, renderer, small }) {
  const group = new THREE.Group(); group.name = 'brands'; if (!FRONTS.length) return { group };
  const files = [...new Set(FRONTS.flatMap(f => f[5].map(b => b.l)).filter(Boolean))];
  const art = new Map((await Promise.all(files.map(async f => { const im = new Image(); im.src = `${import.meta.env.BASE_URL}logo/${f}.webp`; try { await im.decode(); return [f, im]; } catch { return null; } }))).filter(Boolean));
  // ---- one sheet with every logo once, and the words of each board
  const W = small ? 2048 : 4096, H = W / 2, words = [], g = Object.assign(document.createElement('canvas'), { width: W, height: H }).getContext('2d');
  for (const f of FRONTS) for (const b of f[5]) { const im = art.get(b.l); b.at = im ? fitBox(b.a, im.width / im.height) : null; if (b.t && (b.w = b.a && !b.l ? b.a : wordBox(b.b, b.at))) words.push(b); }
  let k = small ? .5 : 1, spots = null; const sizes = () => [...[...art.values()].map(im => [im.width * k + 4, im.height * k + 4]), ...words.map(b => [Math.min(W, (b.w[1] - b.w[0]) * 64 * k + 4), Math.min(160, (b.w[3] - b.w[2]) * 64) * k + 4])].map(s => s.map(Math.ceil));
  while (!(spots = shelves(sizes(), W, H))) k *= .9;
  const S = sizes(), uv = i => [(spots[i][0] + 2) / W, (spots[i][0] + S[i][0] - 2) / W, 1 - (spots[i][1] + S[i][1] - 2) / H, 1 - (spots[i][1] + 2) / H], place = new Map(); g.textAlign = 'center'; g.textBaseline = 'middle';
  [...art].forEach(([f, im], i) => { g.drawImage(im, spots[i][0] + 2, spots[i][1] + 2, S[i][0] - 4, S[i][1] - 4); place.set(f, uv(i)); });
  words.forEach((b, j) => { const i = j + art.size, [x, y] = spots[i], [w, h] = S[i], lines = b.t.split('\n'), q = (h - 4) / lines.length; g.fillStyle = b.fg ?? '#ffffff';
    lines.forEach((t, n) => { g.font = `700 ${q * .74}px "Helvetica Neue", Arial, Roboto, sans-serif`; g.fillText(t, x + w / 2, y + 2 + q * (n + .52), w - 6); }); place.set(b, uv(i)); });
  // ---- geometry
  const P = [], N = [], T = [], C = [], solid = [], flat = [], tint = new THREE.Color();
  function quad(p, n, [u0, u1, v0, v1], c, lit, idx) { const i = P.length / 3; for (const q of p) { P.push(...q); N.push(...n); C.push(c.r, c.g, c.b, lit); } T.push(u0, v0, u1, v0, u1, v1, u0, v1); idx.push(i, i + 1, i + 2, i, i + 2, i + 3); }
  const NONE = [0, 0, 0, 0], WHITE = new THREE.Color(1, 1, 1);
  for (const [X, Z, nx, nz, , boards] of FRONTS) for (const b of boards) {
    // along = towards the right as seen from the street; a blade or pole sign turns its faces up and down the street
    const side = BLADE.has(b.k), at = (s, y, d) => [X + nz * s + nx * d, y, Z - nx * s + nz * d], [x0, x1, y0, y1] = b.b, mid = (x0 + x1) / 2, w = x1 - x0;
    const base = b.k === 'pole' ? height(...(([x, , z]) => [x, z])(at(mid, 0, b.o))) : height(X + nz * mid + nx * .6, Z - nx * mid + nz * .6);
    // face: board metres -> world, d in front of the face
    const faces = side ? [1, -1].map(s => ({ n: [nz * s, 0, -nx * s], f: (x, y, d) => at(mid + s * (.09 + d), base + y, b.o + (s > 0 ? x1 - x : x - x0)) })) : [{ n: [nx, 0, nz], f: (x, y, d) => at(x, base + y, b.o + d) }];
    const put = (F, [l, r, lo, hi], d, uvs, c, lit, idx) => quad([F.f(l, lo, d), F.f(r, lo, d), F.f(r, hi, d), F.f(l, hi, d)], F.n, uvs, c, lit, idx), lit = b.lit === false ? .25 : .9;
    if (b.bg) {
      tint.set(b.bg); for (const F of faces) put(F, b.b, 0, NONE, tint, lit * .8, solid);
      const c = tint.clone().multiplyScalar(.7), t = side ? .18 : Math.max(.1, Math.min(.5, b.o)), F = faces[0], box = (p, n) => quad(p, n, NONE, c, 0, solid);
      box([F.f(x0, y1, 0), F.f(x1, y1, 0), F.f(x1, y1, -t), F.f(x0, y1, -t)], [0, 1, 0]); box([F.f(x0, y0, -t), F.f(x1, y0, -t), F.f(x1, y0, 0), F.f(x0, y0, 0)], [0, -1, 0]);
      const along = side ? [-nx, 0, -nz] : [nz, 0, -nx]; box([F.f(x1, y0, 0), F.f(x1, y0, -t), F.f(x1, y1, -t), F.f(x1, y1, 0)], along); box([F.f(x0, y0, -t), F.f(x0, y0, 0), F.f(x0, y1, 0), F.f(x0, y1, -t)], along.map(v => -v));
    }
    if (b.k === 'pole') { const c = new THREE.Color('#8f9698'), p = (s, d) => at(mid + s * .09, base, b.o + w / 2 + d * .09), up = q => [q[0], base + y0, q[2]];
      for (const [s, d, e, h, n] of [[-1, 1, 1, 1, [nx, 0, nz]], [1, 1, 1, -1, [nz, 0, -nx]], [1, -1, -1, -1, [-nx, 0, -nz]], [-1, -1, -1, 1, [-nz, 0, nx]]]) quad([p(s, d), p(e, h), up(p(e, h)), up(p(s, d))], n, NONE, c, 0, solid); }
    for (const F of faces) { if (b.at) put(F, b.at, .035, place.get(b.l), WHITE, lit, flat); if (b.w) put(F, b.w, .03, place.get(b), WHITE, lit * .8, flat); }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); geo.setAttribute('aTint', new THREE.Float32BufferAttribute(C, 4));
  geo.setIndex([...solid, ...flat]); geo.addGroup(0, solid.length, 0); geo.addGroup(solid.length, flat.length, 1); geo.computeBoundingSphere();
  const map = new THREE.CanvasTexture(g.canvas); Object.assign(map, { colorSpace: THREE.SRGBColorSpace, anisotropy: small ? 4 : 8 }); renderer.initTexture(map); g.canvas.width = 0;
  const material = art => { const m = new THREE.MeshStandardMaterial({ roughness: .5, map: art ? map : null, transparent: art, depthWrite: !art, polygonOffset: art, polygonOffsetFactor: -2, polygonOffsetUnits: -6 });
    m.onBeforeCompile = s => { s.uniforms.uNight = uniforms.uNight; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aTint; varying vec4 vTint;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTint=aTint;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vTint; uniform float uNight;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb*=vTint.rgb;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*vTint.a*uNight;'); };
    m.customProgramCacheKey = () => `brand${+art}`; return m; };
  const mesh = new THREE.Mesh(geo, [material(false), material(true)]); mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; group.add(mesh);
  return { group };
}
