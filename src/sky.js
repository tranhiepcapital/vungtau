import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

// ---------- Air: Rayleigh, Mie and ozone, single scattering plus a simple term for light scattered many times ----------
const RG = 6360e3, RT = 6440e3, SUN = 5.2;               // SUN: light above the air, in the units of three's lights
const BR = [5.802e-6, 13.558e-6, 33.1e-6], BM = 5.5e-6, BMX = 6.1e-6, BO = [.65e-6, 1.881e-6, .085e-6], HR = 8000, HM = 1200;
const TN = 48, TM = 64, trans = new Float32Array(TN * TM * 3);
const exit = (r, mu) => -r * mu + Math.sqrt(Math.max(r * r * (mu * mu - 1) + RT * RT, 0));
for (let j = 0; j < TN; j++) for (let i = 0; i < TM; i++) { // how much sunlight is left at height j for sun height i
  const r = RG + (j / (TN - 1)) ** 2 * (RT - RG), s = i / (TM - 1) * 2 - 1, mu = Math.sign(s) * s * s, len = exit(r, mu), n = 48;
  let a = 0, b = 0, c = 0, hit = mu < 0 && r * r * (mu * mu - 1) + RG * RG > 0;
  for (let k = 0; k < n; k++) {
    const t = ((k + .5) / n) ** 2 * len, dt = len * ((k + 1) ** 2 - k * k) / n / n, h = Math.max(Math.sqrt(r * r + t * t + 2 * r * t * mu) - RG, 0);
    a += Math.exp(-h / HR) * dt; b += Math.exp(-h / HM) * dt; c += Math.max(0, 1 - Math.abs(h - 25e3) / 15e3) * dt;
  }
  for (let q = 0; q < 3; q++) trans[(j * TM + i) * 3 + q] = hit ? 0 : Math.exp(-BR[q] * a - BMX * b - BO[q] * c);
}
const T = [0, 0, 0];
function sunlight(h, mu, out = T) {
  const v = Math.sqrt(Math.min(Math.max(h / (RT - RG), 0), 1)) * (TN - 1.001), u = (Math.sign(mu) * Math.sqrt(Math.abs(mu)) + 1) / 2 * (TM - 1.001);
  const i = u | 0, j = v | 0, a = u - i, b = v - j, k = (j * TM + i) * 3, m = TM * 3;
  for (let q = 0; q < 3; q++) out[q] = (trans[k + q] * (1 - a) + trans[k + 3 + q] * a) * (1 - b) + (trans[k + m + q] * (1 - a) + trans[k + m + 3 + q] * a) * b;
  return out;
}
const many = [0, 0, 0];
function skyRay(dx, dy, dz, sx, sy, sz, out) {           // light coming down one line of sight
  const n = 18, r0 = RG + 60, len = exit(r0, dy), nu = dx * sx + dy * sy + dz * sz;
  const pr = 3 / (16 * Math.PI) * (1 + nu * nu), g = .76, pm = 3 / (8 * Math.PI) * (1 - g * g) * (1 + nu * nu) / ((2 + g * g) * (1 + g * g - 2 * g * nu) ** 1.5);
  let a = 0, b = 0, c = 0; out[0] = out[1] = out[2] = 0;
  for (let k = 0; k < n; k++) {
    const t = ((k + .5) / n) ** 2 * len, dt = len * (2 * k + 1) / n / n, r = Math.sqrt(r0 * r0 + t * t + 2 * r0 * t * dy), h = Math.max(r - RG, 0);
    const er = Math.exp(-h / HR) * dt, em = Math.exp(-h / HM) * dt, eo = Math.max(0, 1 - Math.abs(h - 25e3) / 15e3) * dt;
    a += er / 2; b += em / 2; c += eo / 2;
    const mu = (r0 * sy + t * nu) / r, S = sunlight(h, mu); sunlight(h, Math.max(mu, .06) * .8 + .2, many);
    const dusk = Math.min(Math.max((mu + .16) / .3, 0), 1) ** 2;
    for (let q = 0; q < 3; q++) {
      const t0 = Math.exp(-BR[q] * a - BMX * b - BO[q] * c);
      out[q] += t0 * (S[q] * (er * BR[q] * pr + em * BM * pm) + many[q] * dusk * (er * BR[q] + em * BM) * .085);
    }
    a += er / 2; b += em / 2; c += eo / 2;
  }
}

const NU = 33, NV = 40;                                  // table: angle from the sun round the horizon, height above it
const half = THREE.DataUtils.toHalfFloat;

// ---------- Haze, shared by every material and the sky, so the land fades into the same air ----------
// Plain Float32Arrays are passed by reference when three copies uniforms: one write here reaches every material.
export const air = { a: new Float32Array(4 * 6) };       // [sun dir, density] [towards the sun, layer height] [across] [away] [town glow] [town dir, -]
export const HAZE = `
  uniform vec4 uAir[6];
  vec3 airColor(vec3 d){
    vec2 h=normalize(d.xz+1e-5); float m=dot(h,normalize(uAir[0].xz+1e-5));
    vec3 c=mix(uAir[2].rgb,m>0.?uAir[1].rgb:uAir[3].rgb,m>0.?m*m*m:-m);
    float t=max(dot(h,uAir[5].xy),0.); return c+uAir[4].rgb*(1.-uAir[5].z*(1.-t*t))*exp(-max(d.y,0.)*5.);
  }
  float airDepth(float dist,float y0,float dy){          // optical depth of a layer that thins with height
    float k=dy*dist/uAir[1].w; return uAir[0].w*dist*exp(-max(y0,0.)/uAir[1].w)*(abs(k)<1e-3?1.:(1.-exp(-min(max(k,-20.),60.)))/k);
  }`;

// Bake two seamless fields once. RG store the slope of the low cloud for lighting as the sun moves.
function makeClouds(renderer, small) {
  const size = small ? 768 : 1536;
  const target = new THREE.WebGLRenderTarget(size, size, { depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping,
    generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const material = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `varying vec2 vUv;
      float hash(vec2 i,vec2 n){
        vec3 p=fract(mod(i,n).xyx*vec3(.1031,.1030,.0973));
        p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z);
      }
      float noise2d(vec2 p,vec2 n){
        vec2 i=floor(p*n), f=fract(p*n); f=f*f*(3.-2.*f);
        return mix(mix(hash(i,n),hash(i+vec2(1,0),n),f.x),mix(hash(i+vec2(0,1),n),hash(i+1.,n),f.x),f.y)-.5;
      }
      float field(vec2 p,vec2 n){
        float f=0., w=.5;
        for(int i=0;i<6;i++){ f+=noise2d(p,n)*w; n*=2.; w*=.63; p=p.yx+.37; n=n.yx; }
        return f;
      }
      void main(){
        vec2 p=vUv;
        float bend=field(p+.3,vec2(5.)), bank=field(p,vec2(9.));
        float low=bank*.55+field(p+.023*vec2(bend,bank),vec2(32.));
        vec2 slope=vec2(dFdx(low),dFdy(low))*${size}.;
        float veil=field(p+vec2(0.,.027*bend),vec2(13.,21.))+.55*bend;
        gl_FragColor=vec4(.5-slope*.005,low+.5,veil+.5);
      }` });
  const quad = new FullScreenQuad(material), keep = renderer.getRenderTarget();
  renderer.setRenderTarget(target); quad.render(renderer); renderer.setRenderTarget(keep);
  material.dispose(); quad.dispose();
  return target.texture;
}

const skyFS = `
  varying vec3 d; uniform sampler2D uSky,uCloud; uniform float wind; uniform vec3 sunDir,moonDir,sunCol,cloudSun,cloudAmb,ground; uniform float night,uEnv; ${HAZE}
  float h13(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
  void main(){
    vec3 v=normalize(d), e=vec3(v.x,max(v.y,0.),v.z); vec2 h=normalize(e.xz+1e-5);
    float az=acos(clamp(dot(h,normalize(sunDir.xz)),-1.,1.))/3.14159265;
    vec3 c=texture2D(uSky,vec2((az*${NU - 1}.+.5)/${NU}.,(sqrt(e.y)*${NV - 1}.+.5)/${NV}.)).rgb;
    float s=dot(v,sunDir), m=dot(v,moonDir), up=smoothstep(-.004,.004,v.y);
    if(uEnv<.5){
      if(night>0.){
        vec3 q=v*230., i=floor(q); float r=h13(i);
        c+=(step(.993,r)*(1.-smoothstep(.05,.42,length(fract(q)-.5)))*(.15+1.2*fract(r*731.))*smoothstep(.02,.35,v.y)*vec3(.8,.9,1.))*night*night*.5;
        c+=vec3(.85,.88,.8)*smoothstep(.99993,.99996,m)*night*1.1+vec3(.05,.07,.1)*pow(max(m,0.),400.)*night;
      }
      c+=sunCol*(smoothstep(.99994,.99998,s)*60.)*up;
    }
    c+=sunCol*(pow(max(s,0.),700.)*.5+pow(max(s,0.),60.)*.05)*(1.-uEnv*.6);
    if(uEnv<.5) c*=1.+smoothstep(.0,.2,sunDir.y)*smoothstep(.02,.6,v.y)*vec3(.75,.85,.9);      // moist air above a warm sea: the height of the sky is paler than clean air alone makes it
    if(v.y>.012){
      vec2 p=v.xz/(v.y+.16);
      vec4 k=texture2D(uCloud,v.xz*(.19/(v.y+.39))+vec2(wind,.31));
      float veil=texture2D(uCloud,mat2(.12,.07,-.07,.12)*p+vec2(wind*.4,.71)).a;
      float high=smoothstep(.45,.95,veil)*.30;
      float low=smoothstep(.57,.92,k.b)*(1.-smoothstep(.16,.72,v.y));
      float sunlit=clamp(.88-.54*low+dot(k.rg-.5,mix(sunDir.xz,moonDir.xz,night)),.08,1.);
      float fade=smoothstep(.012,.115,v.y);
      vec3 white=cloudAmb+cloudSun*(.88+.6*max(mix(s,m,night),0.));
      c=mix(c,white,high*fade);
      c=mix(c,cloudAmb+cloudSun*sunlit,low*fade);
    }
    c=mix(c,airColor(e),1.-exp(-airDepth(60000.,uEnv>.5?20.:cameraPosition.y,e.y)));
    if(uEnv>.5){ c=mix(c,ground,1.-smoothstep(-.3,-.02,v.y)); c=mix(c,vec3(dot(c,vec3(.25,.6,.15))),mix(.58,.32,night)); c*=mix(.86,1.,night); }   // light has also bounced off walls and leaves
    gl_FragColor=vec4(min(c,vec3(60.)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

export function makeSky({ renderer, small, still, town }) {
  const data = new Uint16Array(NU * NV * 4), table = new THREE.DataTexture(data, NU, NV, THREE.RGBAFormat, THREE.HalfFloatType);
  table.minFilter = table.magFilter = THREE.LinearFilter;
  const V = () => ({ value: new THREE.Vector3() });
  const u = { uSky: { value: table }, uAir: { value: air.a }, sunDir: V(), moonDir: V(), sunCol: V(), cloudSun: V(), cloudAmb: V(), ground: V(), night: { value: 0 }, uEnv: { value: 0 }, uCloud: { value: makeClouds(renderer, small) }, wind: { value: 0 } };
  const mat = extra => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { ...u, ...extra }, fragmentShader: skyFS,
    vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z=gl_Position.w*.9999999; }' });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(20000, 32, 16), mat());
  dome.frustumCulled = false; dome.renderOrder = 5;      // behind everything, and drawn after all that is solid: hidden sky costs nothing
  const room = new THREE.Scene(), inner = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), mat({ uEnv: { value: 1 } })); room.add(inner);

  const cube = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: false }), eye = new THREE.CubeCamera(1, 100, cube), pmrem = new THREE.PMREMGenerator(renderer);
  let filtered = null, dirty = true, since = 9;
  const o = [0, 0, 0], sky = [0, 0, 0], at = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  const light = { sun: new THREE.Color(), sky: new THREE.Color() };
  function set(dir, moon, night) {
    const flat = Math.hypot(dir.x, dir.z), dusk = [.0034, .006, .014];                      // a moonlit sky is never black
    const near = Math.round(THREE.MathUtils.lerp(5, 14, THREE.MathUtils.smoothstep(dir.y, .05, .5))); // height of the haze's own colour
    let k = 0; sky.fill(0);
    for (let j = 0; j < NV; j++) { const y = (j / (NV - 1)) ** 2, c = Math.sqrt(1 - y * y), row = [0, 0, 0];
      for (let i = 0; i < NU; i++) {
        const a = i / (NU - 1) * Math.PI; skyRay(Math.cos(a) * c, Math.max(y, .002), Math.sin(a) * c, flat, dir.y, 0, o);
        for (let q = 0; q < 3; q++) { const v = o[q] * SUN + dusk[q] * night * (1.6 - y); data[k++] = half(v); row[q] += v / NU; if (j === near && !i) at[0][q] = v; if (j === 15) { if (i === NU >> 1) at[1][q] = v; else if (i === NU - 1) at[2][q] = v; } }
        data[k++] = half(1);
      }
      if (j) for (let q = 0; q < 3; q++) sky[q] += row[q] * y * (2 * j - 1) / (NV - 1) ** 2 * 2 * Math.PI;
    }
    table.needsUpdate = true;
    const s = sunlight(20, dir.y, [0, 0, 0]), high = sunlight(1800, dir.y, [0, 0, 0]), rise = THREE.MathUtils.smoothstep(dir.y, -.01, .05);
    // Keep the warm low sun, temper midday exposure and neutralise some blue in open shade.
    const noon = THREE.MathUtils.smoothstep(dir.y, .12, .85);
    light.sun.setRGB(s[0] * (1 - .07 * noon), s[1], s[2] * (1 + .10 * noon)).multiplyScalar(SUN * rise * (.95 - .17 * noon));
    light.sky.setRGB(...sky);
    light.sky.lerp(new THREE.Color(sky[1], sky[1], sky[1]), .55 * (1 - night));
    // haze: horizon light with a little white in it, thicker and warmer when the sun is low
    const low = 1 - THREE.MathUtils.smoothstep(dir.y, .02, .5), grey = c => (c[0] + c[1] + c[2]) / 3;
    air.a.set([dir.x, dir.y, dir.z, 4.1e-5 + low * 2.5e-5]);
    at.forEach((c, i) => { const g = grey(c) * (1.55 - low * .52), w = .16 - low * .08; air.a.set([(c[0] * (1 - w) + g * w * 1.04) * (1.08 + low * .14), (c[1] * (1 - w) + g * w) * 1.1, (c[2] * (1 - w) + g * w * .97) * 1.24], 4 + i * 4); });
    air.a[7] = 750;
    air.a.set([.026 * night, .0165 * night, .009 * night], 16);
    u.sunDir.value.copy(dir); u.moonDir.value.copy(moon); u.night.value = night;
    u.sunCol.value.set(s[0], s[1], s[2]).multiplyScalar(SUN * THREE.MathUtils.smoothstep(dir.y, -.02, .01));
    const m = night * .02;
    u.cloudSun.value.set(high[0] + m, high[1] + m * 1.2, high[2] + m * 1.6).multiplyScalar(SUN * .36);
    u.cloudAmb.value.set(sky[0], sky[1], sky[2]).multiplyScalar(.36).add(new THREE.Vector3(.02, .013, .009).multiplyScalar(night));
    const e = Math.max(dir.y, 0), G = [.27, .235, .18];
    u.ground.value.set(...G.map((g, q) => g / Math.PI * (s[q] * SUN * rise * e * .8 + sky[q]) + [.02, .014, .009][q] * night));
    dirty = true;
  }
  function update(dt, scene, eyeAt) {                    // once a frame, before the picture
    const tx = town[0] - eyeAt.x, tz = town[1] - eyeAt.z, l = Math.hypot(tx, tz) || 1;
    air.a.set([tx / l, tz / l, THREE.MathUtils.smoothstep(l, 900, 2600) * .85, 0], 20);          // the town glows all round when you are in it
    if (!still) u.wind.value = (u.wind.value + dt * .00065) % 5;
    since += dt;
    if (dirty && since > .2) {                           // reflections follow the hour, a few times a second at most
      dirty = false; since = 0; eye.update(renderer, room);
      filtered = pmrem.fromCubemap(cube.texture, filtered); scene.environment = filtered.texture;
    }
  }
  return { dome, light, set, update };
}
