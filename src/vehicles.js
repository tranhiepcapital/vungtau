import * as THREE from 'three';
import { Q, changed, halved, keyed } from './quality.js';
import { streetEnv } from './vehicles-kit.js';
import { BIKES, RIDER_NAMES, bike, rider, farBike } from './vehicles-bikes.js';
import { BODIES, atlas, car, cart, cyclo } from './vehicles-cars.js';

// Shared material and instanced batches for every vehicle. A record is a matrix (16 floats) and 13 more:
// three colours, then [wheel turn, steering, brake 0..1 or -1 parked and dark, plate number + opacity].
export const EXTRA = 13;
export const CARS = [...BODIES, 'taxi', 'taxi7', 'cart', 'cyclo'];
const SPIN = `
  attribute vec4 aMat; attribute vec3 aHub, aC1, aC2, aC3; attribute vec4 aState; uniform vec4 uBand; uniform vec3 uEye;
  varying vec3 vPaint; varying vec4 vLook; varying vec4 vFade; varying vec3 vWhere; flat varying float vKind; flat varying float vPlate;
  void turn(inout vec3 v, bool point){
    if(aHub.z<.5) return; vec3 c=vec3(0.,aHub.xy); if(point) v-=c;
    float a=-aState.x, s=sin(a), k=cos(a); v.yz=mat2(k,s,-s,k)*v.yz;
    if(aHub.z>1.5 && point==false || aHub.z>1.5){ float q=aState.y; s=sin(q); k=cos(q); v.xz=mat2(k,-s,s,k)*v.xz; }
    if(point) v+=c; }`;

// aRun: first texel of the route, its length, starting point, speed. aState here: place across the lane, share of the day it drives, -, plate.
export const ROUTE = `
  attribute vec4 aRun; uniform sampler2D uPath; uniform float uClock, uShare; uniform vec3 uSim;
  vec4 stop(float i){ return texelFetch(uPath,ivec2(int(mod(i,256.)),int(i/256.)),0); }
  mat4 route(out float open, out float grow){
    float s=mod(aRun.z+aRun.w*uClock,aRun.y), f=s/8., i=aRun.x+floor(f); f=fract(f);
    vec4 a=stop(i), b=stop(i+1.), c=stop(i+2.); vec3 d=normalize(mix(b.xyz-a.xyz,c.xyz-b.xyz,f)), p=mix(a.xyz,b.xyz,f);
    float hi=floor(abs(b.w)*.1)*.1, lo=mod(abs(b.w),10.)*(b.w<0.?-1.:1.); vec3 r=normalize(vec3(-d.z,0.,d.x)); p+=r*mix(lo,hi,aState.x);
    float q=distance(p.xz,uSim.xy); open=smoothstep(0.,14.,min(s,aRun.y-20.-s))*step(aState.y,uShare)*(uSim.z<1.?1.:smoothstep(uSim.z-10.,uSim.z,q));
    grow=clamp(distance(p,cameraPosition)/700.,1.,1.7); return mat4(vec4(r,0.),vec4(cross(r,d),0.),vec4(-d,0.),vec4(p,1.)); }`;

export function makeMaterial(ctx) {
  const [map, mask] = atlas().map(halved), env = streetEnv(), eye = { value: new THREE.Vector3() }, mats = [];
  // `path` makes vehicles run along routes stored in a texture, moved by the GPU alone.
  const make = (band, path) => {
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, envMap: env, envMapIntensity: .6, shadowSide: THREE.DoubleSide }); mats.push(mat);
    mat.customProgramCacheKey = keyed(path ? 'vehicle-path' : 'vehicle'); if (path) mat.defines = { ...mat.defines, PATH: 1 };
    mat.onBeforeCompile = s => {
      Object.assign(s.uniforms, { uMap: { value: map }, uMask: { value: mask }, uNight: ctx.uniforms.uNight, uEye: eye, uBand: { value: band } }, path);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${SPIN}${path ? ROUTE : ''}`)
        .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${path ? 'float open; float grow; mat4 run=route(open,grow); objectNormal=mat3(run)*objectNormal;' : 'turn(objectNormal,false);'}`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>\n${path ? 'transformed=(run*vec4(transformed*grow,1.)).xyz;' : 'turn(transformed,true);'}
          vPaint=color*(aMat.x<.5?vec3(1.):aMat.x<1.5?aC1:aMat.x<2.5?aC2:aC3); vLook=vec4(uv,aMat.y,aMat.z); vKind=aMat.w; if(vKind>2.5&&vKind<3.5) vPaint=vec3(aMat.x);
          vWhere=position; float far=distance(${path ? 'run' : 'instanceMatrix'}[3].xyz,uEye); vPlate=floor(aState.w);
          vFade=vec4(smoothstep(uBand.x,uBand.y,far),smoothstep(uBand.z,uBand.w,far),fract(aState.w)*1.002${path ? '*open' : ''},${path ? '0.' : 'aState.z'});`)
        .replace('#include <project_vertex>', '#include <project_vertex>\nif(vFade.x<=0.||vFade.y>=1.||vFade.z<=0.) gl_Position=vec4(2.,2.,2.,1.);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
          uniform sampler2D uMap,uMask; uniform float uNight; varying vec3 vPaint; varying vec4 vLook; varying vec4 vFade; varying vec3 vWhere; flat varying float vKind; flat varying float vPlate;`)
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
          float grain=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
          if(grain>=vFade.x||grain<vFade.y||grain>=vFade.z) discard;`)
        .replace('#include <map_fragment>', `vec3 shine=vec3(0.); float gloss=vLook.z, metal=vLook.w, lit=vFade.w<0.?0.:1.;
          vec3 head=vec3(1.,.93,.8)*(.06+4.*uNight)*lit, rear=vec3(1.,.05,.02)*(.03+.9*uNight+1.6*max(vFade.w,0.))*lit;
          if(vKind>2.5&&vKind<3.5){ bool tall=vPaint.r>1.; float n=vPlate; vec2 q=vLook.xy*.96+.02;
            vec2 o=tall?vec2(1856.+q.x*192.,1000.+(n+1.-q.y)*42.):vec2(1856.+(mod(n,2.)+q.x)*96.,(floor(n*.5)+1.-q.y)*72.);
            diffuseColor.rgb=vFade.w<0.?vec3(.78,.78,.72):textureGrad(uMap,vec2(o.x,2048.-o.y)/2048.,dFdx(vLook.xy)*.06,dFdy(vLook.xy)*.02).rgb; shine=diffuseColor.rgb*.25*uNight*lit; }
          else if(vKind>3.5&&vKind<4.5){ vec3 k=texture2D(uMask,vLook.xy).rgb, t=texture2D(uMap,vLook.xy).rgb; diffuseColor.rgb=t+vPaint*k.r; gloss=1.-k.g; shine=k.b*(vLook.y<.125?t*1.2*(.25+uNight):vWhere.z<0.?head*min(t*1.4,vec3(1.)):rear*1.4); }
          else { diffuseColor.rgb=vPaint; if(vKind>.5&&vKind<1.5) shine=head; else if(vKind>1.5&&vKind<2.5) shine=rear; else if(vKind>4.5) shine=vPaint*.25*uNight*lit; }
          diffuseColor.rgb*=.5+.5*smoothstep(.0,.55,vWhere.y);`)
        .replace('#include <color_fragment>', '')
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(gloss,.04,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=metal;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=shine;');
    };
    return mat;
  };
  let day = -1;
  return { make, eye, update() {                          // follow the scene's own surroundings once there are some
    const own = !ctx.scene.environment, d = .1 + .5 * (1 - ctx.uniforms.uNight.value);
    if (d === day && mats.own === own) return; day = d;
    for (const m of mats) { if (!!m.envMap !== own) { m.envMap = own ? env : null; m.needsUpdate = true; } m.envMapIntensity = d; } mats.own = own;
  } };
}

export class Batch {
  constructor(geo, mat, cap, shadow = false) {
    const m = this.mesh = new THREE.InstancedMesh(geo, mat, cap), b = this.buf = new THREE.InstancedInterleavedBuffer(new Float32Array(cap * EXTRA), EXTRA);
    ['aC1', 'aC2', 'aC3'].forEach((n, i) => geo.setAttribute(n, new THREE.InterleavedBufferAttribute(b, 3, i * 3))); geo.setAttribute('aState', new THREE.InterleavedBufferAttribute(b, 4, 9));
    for (const a of [m.instanceMatrix, b]) { a.setUsage(THREE.DynamicDrawUsage); a.span = { start: 0, count: 0 }; }
    m.onBeforeShadow = (r, o, c, s) => { m.count = s.right > 700 ? 0 : this.n; }; m.onAfterShadow = () => { m.count = this.n; };   // too small for the widest shadow map
    m.frustumCulled = false; m.castShadow = shadow && Q.n < 2; if (shadow) changed.push(() => { m.castShadow = Q.n < 2; }); m.receiveShadow = true; m.count = 0; m.visible = false; this.cap = cap; this.n = 0; this.tris = geo.index.count / 3;
  }
  add(m, d) {
    if (this.n >= this.cap) return;
    this.mesh.instanceMatrix.array.set(m, this.n * 16); this.buf.array.set(d, this.n++ * EXTRA);
  }
  // Upload what lies after `from`; records before it have not changed.
  flush(from = 0) {
    const n = this.n, m = this.mesh; m.count = n; m.visible = n > 0; if (n <= from) return;
    for (const [a, k] of [[m.instanceMatrix, 16], [this.buf, EXTRA]]) { a.span.start = from * k; a.span.count = (n - from) * k; a.updateRanges.length = 0; a.updateRanges.push(a.span); a.needsUpdate = true; }
  }
}

// All models. Three grades: detailed, plain, and a few boxes; they dissolve into each other by distance.
export function buildFleet(ctx, material, group) {
  const z = ctx.small ? .45 : 1, fleet = {}, bands = () => { const [a, b] = Q.carGrade, c = Math.max(a, .5); return [[-2, -1, c * .86, c], a ? [a * .86, a, b * .87, b] : [-2, -1, b * .87, b], [b * .87, b, 1e5, 1e6]]; };
  const spans = bands().map(v => new THREE.Vector4(...v)), mats = spans.map(v => material.make(v)); changed.push(() => bands().forEach((v, i) => spans[i].set(...v)));
  const put = (name, make, caps) => {
    fleet[name] = [.55, .2, .1].map((q, i) => { if (!caps[i]) return null; const t = new Batch(make(q), mats[i], Math.ceil(caps[i] * z), i === 1); t.mesh.name = `${name} ${i}`; group.add(t.mesh); return t; });
  };
  put('far', () => farBike(), [0, 0, 260]); put('farParked', () => farBike(true), [0, 0, 700]);
  for (const n of BIKES) put(n, q => bike(n, q), [70, 220, 0]);
  for (const n of RIDER_NAMES) put(n, q => rider(n, q), [30, 90, 0]);
  for (const n of CARS) put(n, n === 'cart' ? cart : n === 'cyclo' ? cyclo : q => car(n, q), n === 'cart' || n === 'cyclo' ? [4, 10, 0] : [16, 50, n.startsWith('taxi') ? 0 : 420]);
  return fleet;
}
