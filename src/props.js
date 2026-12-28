import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makeAtlas, U } from './props-atlas.js';

// Every prop is one merged geometry drawn with one shared material. Per vertex:
//   color  average colour of the part;  pbr  roughness, metalness, share of the instance tint, light code
//   lay    surface (photo layer 0 to 5, -1 plain, STEEL, or a cell of the sheet) and the distance at which the prop is gone
// Per instance: aTint = tint rgb and one free value (sheet cell, or signal timing).
export const PHOTOS = ['concrete', 'rust', 'wood', 'brick', 'gravel', 'cloth'];
export const CONCRETE = 0, RUST = 1, WOOD = 2, BRICK = 3, GRAVEL = 4, CLOTH = 5, PLAIN = -1, STEEL = 6, SHEET = 10, SHEET_W = 11, SHEET_X = 12;
export const LAMP = 1, SHRINE = 2, BOX = 3, RED = 4, YELLOW = 5, GREEN = 6, COUNT = 7, WAVE = 8, LEAFY = 9;
import { CYCLE, GO, WARN } from './props-clock.js';
import { freeAfterUpload } from './textures.js';
import { BORN } from './quality.js';
export { CYCLE, GO, WARN };

export const rnd = n => { const v = Math.abs(Math.sin(n * 12.9898 + 78.233) * 43758.5453); return v - Math.floor(v); };

export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const soft = (w, h, d, r = .02, s = 1) => new RoundedBoxGeometry(w, h, d, s, r);
const metres = (g, u, v) => { const a = g.attributes.uv; for (let i = 0; i < a.count; i++) a.setXY(i, a.getX(i) * u, a.getY(i) * v); g.userData.metres = true; return g; };
export const cyl = (r0, r1, h, seg = 10, open = false) => metres(new THREE.CylinderGeometry(r1, r0, h, seg, 1, open).translate(0, h / 2, 0), Math.max(r0, r1) * 6.28, h);
export const lathe = (p, seg = 14) => metres(new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), seg), 1.2, 1);
export const ball = (r, a = 8, b = 6) => metres(new THREE.SphereGeometry(r, a, b), r * 6.28, r * 3.14);
export const tube = (pts, r, n = 12, rad = 5, closed = false) => metres(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), closed), n, r, rad, closed), 4, r * 6.28);
export const card = (w, h) => new THREE.PlaneGeometry(w, h);
export const taper = (g, f, H) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 - f * p.getY(i) / H; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } return g; };

const M = new THREE.Matrix4(), E = new THREE.Euler(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), T = new THREE.Vector3(), C = new THREE.Color();
export class Shape {
  constructor(reach) { this.reach = reach; this.list = []; }
  // style: c colour, m surface, r roughness, k metalness, t tint share, e light code, uv [x, y, w, h] in sheet units
  add(g, { c = '#ffffff', m = PLAIN, r = .75, k = 0, t = 0, e = 0, uv } = {}, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) {
    const n = g.attributes.position.count, a = g.attributes.uv, P = g.attributes.position, N = g.attributes.normal;
    if (uv) for (let i = 0; i < n; i++) a.setXY(i, uv[0] + a.getX(i) * uv[2], uv[1] + (1 - a.getY(i)) * uv[3]);
    else if (!g.userData.metres) for (let i = 0; i < n; i++) {   // photo follows the largest face direction
      const nx = Math.abs(N.getX(i)), ny = Math.abs(N.getY(i)), nz = Math.abs(N.getZ(i));
      if (ny > nx && ny > nz) a.setXY(i, P.getX(i), P.getZ(i)); else if (nx > nz) a.setXY(i, P.getZ(i), P.getY(i)); else a.setXY(i, P.getX(i), P.getY(i));
    }
    C.set(c);
    const col = new Float32Array(n * 3), pbr = new Float32Array(n * 4), lay = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { col[i * 3] = C.r; col[i * 3 + 1] = C.g; col[i * 3 + 2] = C.b; pbr[i * 4] = r; pbr[i * 4 + 1] = k; pbr[i * 4 + 2] = t; pbr[i * 4 + 3] = e; lay[i * 2] = m; lay[i * 2 + 1] = this.reach; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('pbr', new THREE.BufferAttribute(pbr, 4)); g.setAttribute('lay', new THREE.BufferAttribute(lay, 2));
    if (!g.index) g.setIndex(Array.from({ length: n }, (_, i) => i));
    this.list.push(g.applyMatrix4(M.compose(T.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S.setScalar(s))));
    return this;
  }
  bar(a, b, r, style, seg = 6, r1 = r) {                 // round bar from a to b
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), g = cyl(r, r1, d.length(), seg);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
    return this.add(g, style, ...a);
  }
  // leaf cards round a dark core; normals point outward so the clump is lit as one body
  bush(r, n, uv, x, y, z, seed = 0, tall = 1, tint = 0) {
    this.add(ball(r * .62, 7, 5).scale(1, tall, 1), { c: '#1d2a12', r: 1 }, x, y, z);
    for (let i = 0; i < n; i++) {
      const a = rnd(seed + i) * 6.28, b = Math.acos(1 - 1.7 * rnd(seed + i * 3.1)), q = r * .5;
      const d = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)], w = r * (1.15 + rnd(seed + i * 5.7) * .5);
      const g = card(w, w).rotateX((rnd(seed + i * 7.9) - .5) * 1.2).rotateY(rnd(seed + i * 2.3) * 3.14).translate(d[0] * q, d[1] * q * tall, d[2] * q);
      const P = g.attributes.position, N = g.attributes.normal;
      for (let j = 0; j < 4; j++) { T.fromBufferAttribute(P, j); T.y += r * .35; T.normalize(); N.setXYZ(j, T.x, T.y, T.z); }
      this.add(g, { m: SHEET, uv, r: .7, e: LEAFY, t: tint }, x, y, z);
    }
    return this;
  }
  done() { const g = mergeGeometries(this.list.map(q => { q.userData = {}; return q; })); g.userData.reach = this.reach; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6); return g; }
}

const VERT = `attribute vec4 pbr, aTint; attribute vec2 lay; varying vec4 vPbr, vTint; varying vec3 vDet; varying vec2 vSoil; varying float vFade; flat varying vec2 vSig;
uniform vec3 uEye; uniform float uReach, uWave; uniform float uTime;
vec2 sig(float t, float g){ t=mod(t-g*${CYCLE / 2}.,${CYCLE}.); return t<${GO}.?vec2(6.,${GO}.-t):t<${WARN}.?vec2(5.,${WARN}.-t):vec2(4.,${CYCLE}.-t); }`;
const MOVE = `
  vPbr=pbr; vTint=aTint; vSoil=vec2(position.y, instanceMatrix[3].x*.37+instanceMatrix[3].z*.71); vSig=vec2(0.);
  float code=pbr.w;
  if(code>3.5&&code<7.5) vSig=sig(uTime+aTint.x,aTint.y);
  float cell=lay.x>11.5?aTint.x:aTint.w; cell=floor(cell*255.+.5);
  vDet=vec3(lay.x>10.5?uv+vec2(mod(cell,${U}.),floor(cell/${U}.)):uv, lay.x);
  if(code>7.5&&code<8.5){ float s=color.r, q=vSoil.y+uWave*4.2; transformed+=normal*(sin(s*7.-q)*.13+sin(s*12.-q*1.7+uv.y*2.)*.04)*s; transformed.y-=s*s*.1*(1.+.4*sin(q*.6)); }
  float gone=lay.y*uReach; vFade=1.-smoothstep(gone*.8,gone,distance(uEye,instanceMatrix[3].xyz));`;
const FRAG = `varying vec4 vPbr, vTint; varying vec3 vDet; varying vec2 vSoil; varying float vFade; flat varying vec2 vSig;
uniform sampler2DArray uPhotos; uniform sampler2D uSheet; uniform vec3 uMean[6]; uniform float uNight; vec3 gGlow=vec3(0.); float gRust=0.; float gLum=1.;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
float seg7(vec2 p,int n){ // one digit in a 1 x 2 box
  int b=n==0?63:n==1?6:n==2?91:n==3?79:n==4?102:n==5?109:n==6?125:n==7?7:n==8?127:111; float o=0.; const float w=.13;
  #define H(K,Y) if((b>>K&1)==1) o=max(o,step(abs(p.y-Y),w*.8)*step(abs(p.x-.5),.27));
  #define V(K,X,Y) if((b>>K&1)==1) o=max(o,step(abs(p.x-X),w*.7)*step(abs(p.y-Y),.33));
  H(0,1.8) H(3,.2) H(6,1.) V(1,.84,1.42) V(2,.84,.58) V(4,.16,.58) V(5,.16,1.42)
  return o; }`;
const COLOR = `
  if(vFade<=ign(gl_FragCoord.xy)*.996+.002) discard;
  vec3 base=vColor.rgb*mix(vec3(1.),vTint.rgb,vPbr.z); int lay=int(floor(vDet.z+.5)), code=int(floor(vPbr.w+.5));
  if(lay>=10){ vec4 s=texture(uSheet,vDet.xy/${U}.); if(s.a<.45) discard; if(code==8||code==9) base=code==9?mix(vec3(1.),vTint.rgb,vPbr.z):vec3(1.); base*=s.rgb; if(code==3) gGlow=s.rgb*uNight*1.1; }
  else if(lay>=0){
    int L=min(lay,5); vec2 q=vDet.xy*(lay==3?1.:lay==4?1.6:.8)+vSoil.y*.13;
    vec3 a=texture(uPhotos,vec3(q,float(lay==6?0:L))).rgb/uMean[lay==6?0:L];
    #if LEVEL > 1
    if(lay==6) a=mix(vec3(1.),a,.45); base*=max(a,vec3(.12)); gLum=dot(a,vec3(.33));
    #else
    if(lay==6){                                     // galvanised or painted steel: faint clouding, rust low down and in spots
      vec3 u=texture(uPhotos,vec3(q*.6+.31,1.)).rgb/uMean[1]; float l=dot(u,vec3(.4,.4,.2));
      gRust=smoothstep(.72,.42,l+.16*smoothstep(0.,.8,vSoil.x)); a=mix(vec3(1.),a,.45); base*=a; base=mix(base,vec3(.17,.065,.025)*u,gRust*.85); gLum=dot(a,vec3(.33));
    } else { a=mix(vec3(1.),a,lay==0?1.35:1.); base*=max(a,vec3(.12)); gLum=dot(a,vec3(.33));
      if(lay==0){ float st=texture(uPhotos,vec3(vDet.x*1.1+vSoil.y,vDet.y*.07,1.)).r/uMean[1].r; base*=mix(.74,1.04,smoothstep(.6,1.1,st)); } }  // rain streaks
    #endif
  }
  base*=mix(vec3(.62,.57,.5),vec3(1.),smoothstep(-.02,.32,vSoil.x+.05*sin(vDet.x*9.+vSoil.y)));      // dust and splash near the ground
  if(code==1) gGlow=vec3(1.,.76,.44)*uNight*7.;
  if(code==2) gGlow=vec3(1.,.13,.05)*(.25+uNight*1.6);
  if(code>=4&&code<=6){ bool on=int(vSig.x+.5)==code; vec3 l=code==4?vec3(1.,.05,.03):code==5?vec3(1.,.55,.03):vec3(.05,1.,.42); vec2 dots=abs(fract(vDet.xy*9.)-.5); base=l*.07; if(on) gGlow=l*(2.6-.5*uNight)*mix(1.,.55,smoothstep(.2,.45,length(dots))); }
  if(code==7){ base=vec3(.012); int n=int(ceil(vSig.y)), d=vDet.x<.5?n/10:n%10; vec2 p=vec2(fract(vDet.x*2.)*1.3-.15,vDet.y*2.4-.2); vec3 l=vSig.x>5.5?vec3(.05,1.,.42):vSig.x>4.5?vec3(1.,.55,.03):vec3(1.,.05,.03); if(vDet.x>=.5||n>9) gGlow=l*seg7(p,d)*2.4; }
  diffuseColor.rgb=base;`;

export function makePropMaterial(ctx) {
  const { uniforms, renderer } = ctx, size = [512, 256, 128][BORN.n], n = PHOTOS.length, data = new Uint8Array(size * size * 4 * n).fill(150);
  const photos = new THREE.DataArrayTexture(data, size, size, n);
  Object.assign(photos, { colorSpace: THREE.SRGBColorSpace, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true });
  const mean = PHOTOS.map(() => new THREE.Vector3(.305, .305, .305));
  const shared = { ...uniforms, uPhotos: { value: photos }, uSheet: { value: makeAtlas() }, uMean: { value: mean }, uEye: { value: new THREE.Vector3() }, uReach: { value: 1 }, uWave: { value: 0 } };
  Promise.all(PHOTOS.map(async (name, k) => {
    const bmp = await createImageBitmap(await (await fetch(`${import.meta.env.BASE_URL}tex/furniture/${name}.webp`)).blob());
    const c = new OffscreenCanvas(size, size), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bmp, 0, 0, size, size);
    const px = g.getImageData(0, 0, size, size).data, s = [0, 0, 0];
    for (let i = 0; i < px.length; i += 64) for (let j = 0; j < 3; j++) s[j] += (px[i + j] / 255) ** 2.2;
    data.set(px, k * px.length); return s.map(v => v / (px.length / 64));
  })).then(all => { all.forEach((m, k) => mean[k].set(...m)); freeAfterUpload(photos).needsUpdate = true; }).catch(e => console.error('furniture photos', e));

  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide });
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${VERT}`).replace('#include <begin_vertex>', `#include <begin_vertex>\n${MOVE}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${FRAG}`).replace('#include <color_fragment>', COLOR)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(mix(vPbr.x*mix(1.,1.6-.6*gLum,.6),.95,gRust),.05,1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vPbr.y*(1.-gRust);')
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif(vPbr.w>8.5) normal=normalize(vNormal);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gGlow;');
  };
  const depth = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });   // cut-out leaves and moving flags cast their own shape
  depth.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec3 color;\n${VERT}`).replace('#include <begin_vertex>', `#include <begin_vertex>\n${MOVE}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vDet; varying float vFade; uniform sampler2D uSheet;')
      .replace('#include <map_fragment>', `if(vFade<.5||vDet.z>9.5&&texture(uSheet,vDet.xy/${U}.).a<.45) discard;`);
  };
  return { mat, depth, shared };
}
