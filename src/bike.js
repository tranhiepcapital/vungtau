import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { BORN, keyed } from './quality.js';
import { Kit, S, detail, cone, blob, soft, net, streetEnv } from './vehicles-kit.js';
import { bike, wheel, fender, person } from './vehicles-bikes.js';

// Cụm xe máy và người lái: kết hợp vật liệu PBR phủ bóng ô tô (clearcoat) và chi tiết CNC dựng bằng Blender 5.3
const PIVOT = -.66, SHIFT = -.22, GRIP = [.335, 1.0, -.63], WRIST = [.004, .03, .088], UPPER = .3, FORE = .27;
const RED = '#7e1a15', JACKET = '#2b3b4c', LEATHER = '#3f281c', V = () => new THREE.Vector3();

// Vật liệu PBR vật lý có lớp sơn bóng trong suốt (clearcoat) cho thân xe và vân bề mặt cho da/vải
function skin(env, grain, scale = 8, depth = 1, glossy = false) {
  const m = glossy
    ? new THREE.MeshPhysicalMaterial({ vertexColors: true, envMapIntensity: 1.25, clearcoat: 0.85, clearcoatRoughness: 0.12 })
    : new THREE.MeshStandardMaterial({ vertexColors: true, envMapIntensity: 1.05 });
  const u = { uGrain: { value: null }, uDark: { value: 0 }, uBrake: { value: 0 } };
  if (grain) new THREE.TextureLoader().load(`${import.meta.env.BASE_URL}tex/traffic/${grain}`, t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; u.uGrain.value = t; });
  m.userData.u = u; m.customProgramCacheKey = keyed(`kit${grain ? 1 : 0}`);
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u, { uScale: { value: new THREE.Vector2(scale, depth) } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMat; varying vec4 vMat; varying vec3 vAt, vN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMat=aMat; vAt=position; vN=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vMat; varying vec3 vAt, vN; uniform mat3 normalMatrix; uniform sampler2D uGrain; uniform vec2 uScale; uniform float uDark, uBrake;')
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(vMat.w>2.5&&vMat.w<3.5) discard;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vMat.y;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vMat.z;')
      .replace('#include <normal_fragment_maps>', grain ? `#include <normal_fragment_maps>
        vec3 gw=pow(abs(normalize(vN)),vec3(4.)); gw/=gw.x+gw.y+gw.z; vec3 gp=vAt*uScale.x; vec2 gx=texture2D(uGrain,gp.zy).xy-.5, gy=texture2D(uGrain,gp.xz).xy-.5, gz=texture2D(uGrain,gp.xy).xy-.5;
        normal=normalize(normal+normalMatrix*(vec3(0.,gx.y,gx.x)*gw.x+vec3(gy.x,0.,gy.y)*gw.y+vec3(gz.x,gz.y,0.)*gw.z)*uScale.y);` : '#include <normal_fragment_maps>')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        if(vMat.w>.5&&vMat.w<1.5) totalEmissiveRadiance+=vec3(1.,.93,.8)*(.1+3.*uDark); else if(vMat.w>1.5&&vMat.w<2.5) totalEmissiveRadiance+=vec3(1.,.05,.02)*(.04+.7*uDark+1.8*uBrake);`);
  };
  return m;
}
// Copy what a kit holds from vertex a and index b on, mirrored in x.
function mirror(k, a = 0, b = 0) {
  const n = k.count, m = k.i.length;
  for (let v = a; v < n; v++) { k.p.push(-k.p[v * 3], k.p[v * 3 + 1], k.p[v * 3 + 2]); k.n.push(-k.n[v * 3], k.n[v * 3 + 1], k.n[v * 3 + 2]); k.t.push(k.t[v * 2], k.t[v * 2 + 1]); k.c.push(...k.c.slice(v * 3, v * 3 + 3)); k.a.push(...k.a.slice(v * 4, v * 4 + 4)); k.h.push(0, 0, 0); }
  for (let i = b; i < m; i += 3) k.i.push(k.i[i] - a + n, k.i[i + 2] - a + n, k.i[i + 1] - a + n);
  return k;
}
const tintAll = (g, paint) => { const c = new THREE.Color(), a = g.attributes; for (let i = 0; i < a.position.count; i++) if (a.aMat.getX(i) === 1) { c.set(paint); a.color.setXYZ(i, c.r, c.g, c.b); } return g; };

// Right hand in a riding glove, closed round the grip. Grip axis is x; index finger on the inner side.
function glove(k) {
  const [gx, gy, gz] = GRIP, at = (x, y, z) => [gx + x, gy + y, gz + z], W = at(...WRIST), parts = [], F = [[-.034, .0112, 0], [-.012, .0118, .003], [.0105, .0114, .001], [.031, .0102, -.005]];
  for (const [x, r, d] of F) {
    const mcp = at(x * .95, .037 + d * .5, .006 - d), pip = at(x, .021, -.034 - d), dip = at(x, -.012, -.037 - d * .6), tip = at(x * .98, -.031, -.012);
    parts.push(cone(mcp, pip, r * 1.2, r * 1.08), cone(pip, dip, r * 1.08, r), cone(dip, tip, r, r * .92), blob([mcp[0], mcp[1] + .004, mcp[2]], [r * 1.12, r * .95, r * 1.25]));
  }
  const hand = [...F.map(([x], i) => cone(at(x * .62, .03, .064), at(x * .92, .032, .012), .0185, .0165)), cone(at(-.004, .026, .058), W, .027, .0275, [.86, 1.12, 1])];
  const thumb = [cone(at(-.026, .018, .062), at(-.05, .006, .03), .0165, .0135), cone(at(-.05, .006, .03), at(-.054, -.012, -.002), .0135, .0118), cone(at(-.054, -.012, -.002), at(-.045, -.026, -.02), .0115, .0105)];
  const fingers = soft(parts, .0045), palm = soft(hand, .02), th = soft(thumb, .008), all = soft([{ d: fingers.f, lo: fingers.lo, hi: fingers.hi }, { d: palm.f, lo: palm.lo, hi: palm.hi }, { d: th.f, lo: th.lo, hi: th.hi }], .013);
  const crease = (x, y, z) => { const X = x - gx, Y = y - gy, Z = z - gz; let b = 0;
    if (Y > .02) { for (const c of [.03, .0385, .047]) b += .0007 * Math.exp(-(((Z - c - X * .12) / .0016) ** 2)) * (Math.abs(X) < .03 ? 1 : 0); for (const [f] of F) b += .0009 * Math.exp(-(((X - f * (Z > 0 ? .8 : 1)) / .0014) ** 2)) * (Z > .012 && Z < .056 ? 0 : 0); }   // stitched seams over the back
    b += .0012 * Math.exp(-(((Z + .016) / .0028) ** 2)) * (Y > 0 ? 1 : 0) + .0012 * Math.exp(-(((Y - .004) / .0026) ** 2)) * (Z < -.03 ? 1 : 0);      // folds at the finger joints
    return b + .00035 * Math.sin(X * 310 + Z * 170) * Math.sin(Z * 260 - Y * 200);
  };
  const c0 = { c: LEATHER, r: .56, m: 0 }, c1 = { c: '#33201a', r: .62, m: 0 }, c2 = { c: '#7a5a3c', r: .7, m: 0 };
  net(k, { ...all, f: (x, y, z) => all.f(x, y, z) + crease(x, y, z) }, .0034, (x, y, z) => {
    const X = x - gx, Y = y - gy, Z = z - gz; if (Y > .022 && Math.abs(X) < .034) for (const c of [.03, .0385, .047]) if (Math.abs(Z - c - X * .12) < .0017) return c2;
    return Y < -.004 || Z < -.044 ? c1 : c0;
  });
  // knitted cuff with ribs, strap and button
  const end = at(WRIST[0] + .012, WRIST[1] - .012, WRIST[2] + .05), rib = cone(W, end, .0315, .0335, [.88, 1.08, 1]);
  net(k, { f: (x, y, z) => Math.max(rib.d(x, y, z) + .0013 * Math.cos(Math.atan2(y - W[1] + (z - W[2]) * .24, x - W[0]) * 34), W[2] - .012 - z, z - end[2] - .006), lo: rib.lo, hi: rib.hi }, .0034, { c: '#2b211c', r: .95, m: 0 });
  k.sweep([[W[0] - .031, W[1] + .006, W[2] + .002, .008, .002], [W[0], W[1] + .0335, W[2] - .003, .008, .002], [W[0] + .034, W[1] + .004, W[2] + .002, .008, .002]], c1, { ring: 8, steps: 5, side: [0, 0, 1] }); k.ball(.0052, [W[0] + .01, W[1] + .034, W[2] - .002], { c: '#b08d4c', r: .3, m: .9 }, [1, .5, 1]);
}

function cockpit(k) {                                    // bars, switches, levers, mirrors: the right half, mirrored, then the middle
  const [gx, gy, gz] = GRIP, prof = [[-.066, .0165], [-.066, .024], [-.06, .024]];
  for (let i = 0; i < 24; i++) { const x = -.058 + i * .0047; prof.push([x, .0185], [x + .0008, .0197], [x + .003, .0197], [x + .0038, .0185]); }
  prof.push([.058, .0185], [.06, .0235], [.0655, .0235], [.066, .016]); k.rev(prof, S.rubber, GRIP, 28);
  k.rev([[.066, .014], [.067, .0185], [.09, .019], [.094, .015], [.0945, 0]], S.alloy, GRIP, 28);
  k.pipe([[.1, gy + .003, gz - .045], [.17, gy + .002, gz - .022], [.27, gy, gz]], .0125, S.steel, 14, 5);
  k.sweep([[gx - .108, gy + .004, gz - .006, .024, .027, 3], [gx - .09, gy + .004, gz - .003, .027, .029, 3], [gx - .068, gy + .003, gz, .024, .026, 3]], S.black, { ring: 20, steps: 3, cap: .5, side: [0, 0, 1] });
  k.box(.02, .008, .012, [gx - .088, gy + .034, gz + .006], S.grey, .003); k.box(.012, .012, .008, [gx - .094, gy + .012, gz + .031], S.grey, .003); k.box(.012, .01, .008, [gx - .076, gy - .006, gz + .029], { c: '#a8322a', r: .5, m: 0 }, .003);
  for (const d of [-.128, -.146]) k.rev([[-.0055, .0125], [-.0055, .0165], [.0055, .0165], [.0055, .0125]], S.black, [gx + d, gy + .002, gz - .012], 20);
  k.sweep([[gx - .1, gy + .004, gz - .04, .012, .008], [gx - .06, gy + .002, gz - .062, .0085, .0055], [gx + .01, gy - .004, gz - .066, .0075, .0048], [gx + .062, gy - .006, gz - .056, .008, .005], [gx + .072, gy - .006, gz - .053, .0095, .007]], { ...S.black, r: .38, m: .5 }, { ring: 12, steps: 5, side: [0, 0, 1] });
  k.box(.04, .03, .035, [gx - .1, gy + .002, gz - .035], S.black, .008);
  // mirror on a slim stalk: housing, then the glass set into it, turned a little to the rider
  const M = [.43, 1.195, -.7]; k.pipe([[gx - .094, gy + .02, gz - .02], [gx - .092, gy + .075, gz - .04], [.3, 1.13, -.7], [.375, 1.185, -.71]], .0055, S.black, 10, 6); k.ball(.012, [.378, 1.186, -.708], S.black);
  k.sweep([[-.07, .022, .006, 2.4], [-.045, .034, .011, 2.6], [.035, .036, .012, 2.6], [.071, .022, .006, 2.4]].map(([x, h, d, e]) => [M[0] + x, M[1] + .002 + x * .02, M[2] + x * .3 - d - .009, h, d, e]), S.black, { ring: 24, steps: 6, side: [0, 1, 0] });   // follows the tilt of the glass
  // hoses drop from the levers into the front panel
  k.pipe([[gx - .1, gy + .003, gz - .055], [.19, gy + .035, -.755], [.1, gy + .02, -.8], [.05, gy - .08, -.76]], .0042, S.rubber, 8, 8); k.pipe([[gx - .112, gy - .008, gz - .028], [.17, gy - .008, -.72], [.08, gy - .03, -.76], [.03, gy - .1, -.73]], .0048, S.rubber, 8, 8);
  k.ball(.018, [.2, .92, -.8], S.amber, [1.6, .55, .8]);
  mirror(k);
  const paint = { ...S.paint, c: RED };
  k.sweep([[-.135, .985, -.675, .034, .028, 2.6], [-.075, .985, -.705, .06, .036, 2.6], [0, .984, -.722, .076, .04, 2.6], [.075, .985, -.705, .06, .036, 2.6], [.135, .985, -.675, .034, .028, 2.6]], paint, { ring: 28, steps: 6, side: [0, 0, 1] });
  k.sweep([[0, .985, -.76, .1, .04, 2.6], [0, .93, -.815, .12, .045, 2.6], [0, .84, -.82, .1, .035, 2.6]], paint, { ring: 24, steps: 5 });
  k.sweep([[-.075, .945, -.85, .018, .014], [0, .935, -.866, .03, .018], [.075, .945, -.85, .018, .014]], S.lens, { ring: 14, steps: 6, side: [0, 1, 0] });
  k.sweep([[0, .955, -.665, .04, .04, 3], [0, .86, -.64, .036, .036, 3], [0, .7, -.62, .034, .034, 3]], S.black, { ring: 16, steps: 3 });
  k.box(.136, .022, .088, DASH, S.black, .011, TILT); k.box(.122, .004, .074, [0, DASH[1] + .0105 * Math.cos(TILT), DASH[2] + .0105 * Math.sin(TILT)], S.gloss, .002, TILT);
  for (const x of [-1, 1]) k.rev([[-.003, 0], [-.003, .005], [.003, .005], [.003, 0]], S.steel, [x * .066, 1.0, -.66], 10);
  wheel(k, -.64 + SHIFT, .25, 0, true); const o = k.count; fender(k, -.64 + SHIFT, .25, paint, -1.25, 1.05);
  for (const e of [-1, 1]) k.sweep([[e * .062, .25, -.86, .014, .017], [e * .062, .45, -.8, .014, .017], [e * .05, .66, -.7, .02, .022]], S.black, { ring: 12, steps: 2 });
}
const TILT = .52, DASH = [0, 1.034, -.7];

const sleeveFolds = (L, w) => (x, y, z) => .0032 * Math.sin(y * 88 + Math.sin(Math.atan2(z, x) * 2 + y * 9) * 1.6) * (.35 + .65 * Math.exp(-(((y - w) / .07) ** 2))) + .0012 * Math.sin(x * 120 + y * 40);

export function makeBike() {
  detail.k = [1, 1.3, 1.9][BORN.n];
  const g = new THREE.Group(), front = new THREE.Group(), body = new THREE.Group(); g.name = 'player'; g.userData.on = false;
  const env = streetEnv(), hard = skin(env, null, 8, 1, true), leather = skin(env, 'leather_n.webp', 11, 1.5), cloth = skin(env, 'fabric_n.webp', 16, .9), mats = [hard, leather, cloth];
  const mesh = (k, m, to) => { const o = new THREE.Mesh(k.isBufferGeometry ? k : k.build(), m); o.castShadow = o.receiveShadow = true; to.add(o); return o; };
  const kit = f => { const k = new Kit(1); f(k); return k; }, held = new THREE.Group(); front.position.z = PIVOT; held.position.z = -PIVOT; front.add(held);
  mesh(kit(cockpit), hard, held); mesh(kit(k => { glove(k); mirror(k); }), leather, held);
  // Nạp bản đồ phản chiếu bầu trời ven biển dựng bằng Blender 5.3 và cụm chi tiết buồng lái PBR (cockpit-pro.glb)
  let coastalEnv = null;
  new THREE.TextureLoader().load(`${import.meta.env.BASE_URL}tex/pbr/coastal_sky_ibl.jpg`, t => {
    t.mapping = THREE.EquirectangularReflectionMapping;
    t.colorSpace = THREE.SRGBColorSpace;
    coastalEnv = t;
    hard.envMap = t; hard.needsUpdate = true;
  });
  new GLTFLoader().load(`${import.meta.env.BASE_URL}models/cockpit-pro.glb`, gltf => {
    const pro = gltf.scene;
    pro.traverse(o => {
      if (!o.isMesh) return;
      o.castShadow = o.name !== 'WindscreenVisor';
      o.receiveShadow = true;
      if (o.material) {
        if (coastalEnv) o.material.envMap = coastalEnv;
        o.material.envMapIntensity = o.name === 'WindscreenVisor' ? 1.5 : 1.15;
        if (o.name === 'WindscreenVisor') {
          o.material.transparent = true;
          o.material.opacity = 0.42;
          o.material.depthWrite = false;
        }
      }
    });
    held.add(pro);
  }, undefined, () => { /* giữ nguyên buồng lái cơ bản nếu thiếu mô hình */ });
  const frame = mesh(tintAll(bike('city', 1, 'frame'), RED), hard, g); frame.position.z = SHIFT;

  const J = { hip: [0, .87, .14], neck: [0, 1.37, .02], head: [0, 1.52, -.02], elbow: [.27, 1.12, -.1], wrist: [.3, 1, -.3], knee: [.17, .8, -.3], ankle: [.15, .46, -.22] };
  const dress = k => { const q = k.build(), a = q.attributes, c = new THREE.Color(); for (let i = 0; i < a.position.count; i++) { const s = a.aMat.getX(i); if (s) { c.set(s === 1 ? JACKET : s === 2 ? '#2a3648' : '#e9e6df'); a.color.setXYZ(i, c.r, c.g, c.b); } } return q; };
  const legs = mesh(dress(kit(k => person(k, J, { top: false, arms: false, fine: .7, shoe: { c: '#e4e1da', r: .7, m: 0 } }))), cloth, g); legs.position.z = SHIFT;
  // an instanced mesh whose count is 0 for the eye and 1 for the shadow maps
  const chest = new THREE.InstancedMesh(dress(kit(k => person(k, J, { legs: false, arms: false, jacket: 1, helmet: 1, fine: .7 }))), cloth, 1); chest.setMatrixAt(0, new THREE.Matrix4()); chest.castShadow = chest.receiveShadow = true; chest.frustumCulled = false; chest.position.z = SHIFT; body.add(chest);
  let seen = 0; chest.count = 0; chest.onBeforeShadow = () => { chest.count = 1; }; chest.onAfterShadow = () => { chest.count = seen; };

  // sleeves: y runs from shoulder to elbow and from elbow to wrist
  const jacket = { c: JACKET, r: .86, m: 0 }, upper = kit(k => net(k, soft([cone([0, 0, 0], [0, UPPER, 0], .066, .053)], .01, { bump: sleeveFolds(UPPER, .27) }), .009, jacket)).build();
  const fore = kit(k => {
    net(k, soft([cone([0, 0, 0], [0, FORE - .045, 0], .053, .039)], .01, { bump: sleeveFolds(FORE, .03), cut: (x, y) => y - FORE + .035 }), .0062, jacket);
    net(k, { f: (x, y, z) => Math.max(Math.hypot(x, z) - .0405 + .0012 * Math.cos(Math.atan2(z, x) * 30), Math.abs(y - FORE + .024) - .019), lo: [-.05, FORE - .06, -.05], hi: [.05, FORE + .01, .05] }, .0042, { c: '#26323f', r: .95, m: 0 });
    net(k, soft([cone([0, FORE - .05, 0], [0, FORE + .012, 0], .029, .0265)], .01), .007, { c: '#c4906a', r: .6, m: 0 });
  }).build();
  const arms = [-1, 1].map(() => [mesh(upper, cloth, g), mesh(fore, cloth, g)]);

  detail.k = 1;
  // mirror glass shows a street of its own; screen; number plate
  const glass = new THREE.MeshStandardMaterial({ color: '#dfe6ea', roughness: .03, metalness: 1, envMap: env, envMapIntensity: .8 });
  const oval = new THREE.Shape(); for (let i = 0; i < 48; i++) { const a = i / 48 * 6.2832, e = v => Math.sign(v) * Math.abs(v) ** .8; oval[i ? 'lineTo' : 'moveTo'](e(Math.cos(a)) * .068, e(Math.sin(a)) * .0325); }
  for (const s of [-1, 1]) {
    const q = new THREE.ShapeGeometry(oval), P = q.attributes.position, N = q.attributes.normal; for (let i = 0; i < P.count; i++) { const v = V().set(P.getX(i) * 3.2, P.getY(i) * 3.2, 1).normalize(); N.setXYZ(i, v.x, v.y, v.z); }   // slightly domed
    const m = new THREE.Mesh(q, glass); m.position.set(s * .43, 1.2, -.6985); m.rotation.set(-.16, -s * .3, s * .02, 'YXZ'); held.add(m);
  }
  const dial = makeScreen(), screen = new THREE.Mesh(new THREE.PlaneGeometry(.112, .066), dial.material); screen.position.set(0, DASH[1] + .0145 * Math.cos(TILT), DASH[2] + .0145 * Math.sin(TILT)); screen.rotation.x = TILT - Math.PI / 2; held.add(screen);
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(.19, .14), new THREE.MeshStandardMaterial({ map: plateMap('72-D1', '305.17'), roughness: .5 })); plate.position.set(0, .501, .9125 + SHIFT); plate.rotation.x = -.22; g.add(plate);

  const lamp = new THREE.SpotLight('#fff0cc', 0, 70, .5, .6, 1.4);                        // stays in the scene so shaders never recompile
  lamp.position.set(0, .95, -.95); lamp.target.position.set(0, -.6, -14);
  g.add(front, body, lamp, lamp.target);

  function show(on, whole) {
    g.userData.on = on; for (const o of [front, frame, legs, plate, body, ...arms.flat()]) o.visible = on; seen = chest.count = on && whole ? 1 : 0;
  }
  const Y = V().set(0, 1, 0), wrist = V(), shoulder = V(), elbow = V(), axis = V(), pole = V(), d = V();
  const lay = (o, a, b, L) => { d.subVectors(b, a); o.scale.set(1, d.length() / L, 1); o.position.copy(a); o.quaternion.setFromUnitVectors(Y, d.normalize()); };
  function steer(angle) {
    front.rotation.y = angle; front.updateMatrix();
    arms.forEach(([u, f], i) => {
      const s = i * 2 - 1; wrist.set(s * (GRIP[0] + WRIST[0] + .013), GRIP[1] + WRIST[1] - .014, GRIP[2] + WRIST[2] + .058 - PIVOT).applyMatrix4(front.matrix); seen ? shoulder.set(s * .17, 1.292, .039 + SHIFT) : shoulder.set(s * .3, 1.13, .06);   // through the rider's eyes the arms come in from below
      axis.subVectors(wrist, shoulder); const D = Math.min(axis.length(), UPPER + FORE - .004), along = (D * D + UPPER * UPPER - FORE * FORE) / (2 * D), out = Math.sqrt(Math.max(UPPER * UPPER - along * along, 0)); axis.normalize();
      pole.set(s * .75, -1, .15).addScaledVector(axis, -pole.dot(axis)).normalize(); elbow.copy(shoulder).addScaledVector(axis, along).addScaledVector(pole, out);
      lay(u, shoulder, elbow, UPPER); lay(f, elbow, wrist, FORE);
    });
  }
  let before = 0;
  function setSpeed(kmh) {
    const dark = Math.min(lamp.intensity / 150, 1), slowing = kmh < before - .12 ? 1 : 0; before = kmh;                            // ride.js dims the lamp by the hour
    for (const m of mats) { m.userData.u.uDark.value = dark; m.userData.u.uBrake.value += (slowing - m.userData.u.uBrake.value) * .25; }
    glass.envMapIntensity = .75 - .7 * dark; dial.material.color.setScalar(1 - .45 * dark); dial.set(kmh);
  }
  steer(0); show(false);
  return { group: g, lamp, show, steer, setSpeed };
}

function plateMap(a, b) {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 256; c.height = 188; g.fillStyle = '#25272a'; g.fillRect(0, 0, 256, 188); g.fillStyle = '#f0f1ed'; g.fillRect(6, 6, 244, 176);
  g.fillStyle = '#15171a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 70px "Arial Narrow", Arial, sans-serif'; g.fillText(a, 128, 54); g.font = '700 86px "Arial Narrow", Arial, sans-serif'; g.fillText(b, 128, 134, 226);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// Instrument panel: speed, charge and a row of bars, redrawn only when the reading changes.
function makeScreen() {
  const c = document.createElement('canvas'), g = c.getContext('2d'), W = c.width = 512, H = c.height = 302;
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  const pill = (x, y, w, h, r, f) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); };
  let shown = -1;
  function set(kmh) {
    kmh = Math.round(kmh); if (kmh === shown) return; shown = kmh;
    const q = g.createLinearGradient(0, 0, W, H); q.addColorStop(0, '#1a2229'); q.addColorStop(.5, '#0b0f13'); q.addColorStop(1, '#05070a'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    g.fillStyle = '#f7fafb'; g.textBaseline = 'alphabetic'; g.textAlign = 'right'; g.font = '600 198px "Helvetica Neue", Arial, sans-serif'; g.fillText(kmh, 318, 212);
    g.textAlign = 'left'; g.font = '600 50px "Helvetica Neue", Arial, sans-serif'; g.fillText('km/h', 346, 208);
    pill(352, 62, 88, 44, 9, '#f7fafb'); pill(442, 75, 9, 18, 3, '#f7fafb'); pill(358, 68, 76, 32, 5, '#0b0f13'); pill(362, 72, 54, 24, 3, '#8fe0a0');
    for (let i = 0; i < 12; i++) pill(40 + i * 36.5, 246, 29, 13, 4, i < kmh / 7.5 ? i > 8 ? '#ff8a5c' : '#f7fafb' : '#36414a');
    map.needsUpdate = true;
  }
  set(0);
  return { material: new THREE.MeshBasicMaterial({ map, toneMapped: false }), set };
}
