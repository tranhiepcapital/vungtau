import * as THREE from 'three';
import { BORN, Q, changed } from './quality.js';

const TILE = 256;
// One tileable patch of wind ripples: slope x, slope z, squared slope (what blurs away with distance), and foam lace.
function ripples() {
  const px = new Uint8Array(TILE * TILE * 4), sx = new Float32Array(TILE * TILE), sz = new Float32Array(TILE * TILE), rnd = n => Math.abs(Math.sin(n * 12.9898 + 4.1) * 43758.5453) % 1;
  const table = Float32Array.from({ length: TILE }, (_, i) => Math.cos(i / TILE * 2 * Math.PI));
  for (let n = 0; n < 72; n++) {                         // whole numbers of waves per tile, mostly down the wind
    const k = 2 + rnd(n) ** 1.6 * 34, a = (rnd(n + .3) + rnd(n + .6) + rnd(n + .8) - 1.5) * 1.9, ix = Math.round(Math.cos(a) * k), iz = Math.round(Math.sin(a) * k), l = Math.hypot(ix, iz) || 1;
    const amp = .5 * l ** -.42, ph = rnd(n + .9) * TILE | 0;
    for (let j = 0; j < TILE; j++) for (let i = 0; i < TILE; i++) { const c = table[(ix * i + iz * j + ph) & 255] * amp, k = j * TILE + i; sx[k] += c * ix / l; sz[k] += c * iz / l; }
  }
  const pts = Array.from({ length: 70 }, (_, n) => [rnd(n + .11) * TILE, rnd(n + .57) * TILE]), byte = v => Math.min(Math.max(Math.round(v * 255), 0), 255);
  for (let j = 0; j < TILE; j++) for (let i = 0; i < TILE; i++) {
    const k = j * TILE + i; let a = 1e9, b = 1e9;
    for (const [x, z] of pts) { let dx = Math.abs(i - x + sx[k] * 1.2), dz = Math.abs(j - z + sz[k] * 1.2); if (dx > TILE / 2) dx = TILE - dx; if (dz > TILE / 2) dz = TILE - dz; const q = dx * dx + dz * dz; if (q < a) { b = a; a = q; } else if (q < b) b = q; }
    const lace = 1 - Math.min((Math.sqrt(b) - Math.sqrt(a)) / 9, 1);
    px.set([byte(sx[k] / 8 + .5), byte(sz[k] / 8 + .5), byte((sx[k] ** 2 + sz[k] ** 2) / 16), byte(lace)], k * 4);
  }
  const t = new THREE.DataTexture(px, TILE, TILE); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}

const WAVES = `
  uniform sampler2D uBed,uRip; uniform vec4 uGrid; uniform vec2 uCell; uniform float uTime;
  vec4 bedAt(vec2 p){ float sunk=max(smoothstep(1500.,2375.,p.x-uGrid.x-uGrid.z),smoothstep(3500.,4750.,uGrid.y-p.y)); p.x=min(p.x,2.*(uGrid.x+uGrid.z)-p.x); p.y=max(p.y,2.*uGrid.y-p.y);      // beyond the north and east edge the land is mirrored, see terrain.js
    vec2 g=(p-uGrid.xy)/uGrid.zw; vec2 o=max(max(-g,g-1.),0.)*uGrid.zw; float out_=length(o); vec4 b=texture2D(uBed,(g*(uCell-1.)+.5)/uCell);
    return vec4(mix(mix(b.r,-14.,smoothstep(0.,300.,out_)),-9.,sunk),mix(b.g+out_,400.,sunk),b.b*(1.-smoothstep(0.,200.,out_)),max(b.a,smoothstep(0.,200.,out_))); }     // a: how open the water is; no surf in ponds and rivers
  float n1(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5453);
    return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
  float swell(vec2 p){ float s=0.; s+=sin(dot(p,vec2(-.8,-.6))*.105+uTime*1.02)*.16; s+=sin(dot(p,vec2(-.55,-.83))*.17+uTime*1.29+1.3)*.10; s+=sin(dot(p,vec2(-.96,-.27))*.27+uTime*1.63+4.)*.06; s+=sin(dot(p,vec2(-.3,-.95))*.42+uTime*2.03+2.)*.035; return s; }
  // Breakers run in at the speed shallow water allows. Gives height, foam, and the level the last wave reaches up the sand.
  vec3 surf(vec2 p,vec4 b){
    float dist=b.g, size=mix(.28,1.,b.b); 
    float late=(n1(p*.0065)-.5)*5.+(n1(p*.023+9.)-.5)*1.3+(n1(p*.09)-.5)*.35, tau=2.9*sqrt(max(dist,0.))+uTime+late, w=tau/7.6, id=floor(w), f=w-id;
    float set=.45+.55*n1(vec2(id*7.3,0.)+p*.011), H=b.a*size*set*.95*smoothstep(150.,42.,dist)*mix(.28,1.,smoothstep(2.,46.,dist))*step(-1.,dist);
    float crest=smoothstep(.36,.5,f)*(1.-smoothstep(.5,.92,f)); crest=mix(crest,crest*crest,.5);
    float broke=1.-smoothstep(38.*size+10.*set-8.,38.*size+10.*set,dist);
    float foam=broke*(smoothstep(.44,.5,f)*(1.-smoothstep(.5,.80,f)*.80))*(.40+.6*set)+broke*.07*b.a; foam*=b.a;
    foam+=smoothstep(.44,.5,f)*smoothstep(.56,.5,f)*smoothstep(75.,48.,dist)*set*.6*(1.-broke);
    float g=fract((uTime+late)/7.6), run=(g<.3?smoothstep(0.,.3,g):1.-smoothstep(.3,1.,g)); 
    return vec3(H*crest-.12*H,foam*smoothstep(-2.,2.,dist)*mix(.45,1.,b.b),.02+(.05+.19*set)*size*run*b.a);
  }
  float level(vec2 p,vec4 b,float near){             // surface height; on the sand a film that follows the ground
    float y=swell(p)*smoothstep(4.,70.,b.g)*near; vec3 s=surf(p,b); y+=s.x*near; if(b.g<14.) y=mix(max(y,min(s.z,.5)*near),y,smoothstep(2.,14.,b.g));
    if(b.r>-.12) y=mix(y,max(y,b.r+.018),near*step(b.r,.75)*step(-60.,b.g)); return y; }`;

// The sea is one ring grid that travels with the camera: fine close by, coarse at the horizon.
export function makeSea(city, uniforms, bedPixels) {
  const { x0, z0, nx, nz, step } = city.grid, R = [190, 110, 80][BORN.n], S = [224, 120, 84][BORN.n];
  const RIM = .053 / (Math.exp(9.95 / 190) - 1);          // the horizon is as far away with fewer rings
  const pos = new Float32Array((R + 1) * S * 3), idx = [];
  for (let j = 0; j <= R; j++) { const r = j ? 1.2 * (Math.exp(j / R * 9.95) - 1) * RIM * (j > R - 14 ? 1 + (j - R + 14) * .06 : 1) : 0; for (let i = 0; i < S; i++) pos.set([Math.cos(i / S * 2 * Math.PI) * r, 0, Math.sin(i / S * 2 * Math.PI) * r], (j * S + i) * 3); }
  for (let j = 0; j < R; j++) for (let i = 0; i < S; i++) { const a = j * S + i, b = j * S + (i + 1) % S; idx.push(a, b, a + S, b, b + S, a + S); }
  const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3)).setIndex(idx);
  geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(pos.length).map((_, i) => i % 3 === 1 ? 1 : 0), 3));
  const bedMap = new THREE.DataTexture(bedPixels, nx, nz, THREE.RGBAFormat, THREE.HalfFloatType); bedMap.minFilter = bedMap.magFilter = THREE.LinearFilter; bedMap.onUpdate = () => { bedMap.image.data = null; }; bedMap.needsUpdate = true;
  const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .1, metalness: 0, transparent: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4 });
  const eye = { value: new THREE.Vector2() }, bed = { value: bedMap }, rip = { value: ripples() };
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, uniforms, { uBed: bed, uRip: rip, uEye: eye, uGrid: { value: new THREE.Vector4(x0, z0, (nx - 1) * step, (nz - 1) * step) }, uCell: { value: new THREE.Vector2(nx, nz) } });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; uniform vec2 uEye; ${WAVES}`)
      .replace('#include <begin_vertex>', `vec3 transformed=position; transformed.xz+=uEye; vec4 b0=bedAt(transformed.xz); float near0=1.-smoothstep(260.,700.,length(position.xz));
      transformed.y=level(transformed.xz,b0,near0); vW=transformed;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vW; ${WAVES} float gRough; vec2 gSlope; float gFoam; float gThin;
      vec4 rip(vec2 p,float size,float a,vec2 v){ float c=cos(a),s=sin(a); mat2 m=mat2(c,s,-s,c); vec4 t=texture2D(uRip,(m*p+v*uTime)/size); return vec4(((t.xy-.5)*8.)*m,t.z*16.,t.w); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec2 P=vW.xz; vec4 bd=bedAt(P); float far=length(vViewPosition), depth=max(vW.y-bd.r,0.);
      float calm=.55+.75*n1(P*.0031+uTime*.004)*(LEVEL>1?.5:n1(P*.011-3.));                     // gusts: smooth and ruffled patches
      vec4 a=rip(P,5.3,.4,vec2(-.9,.12)),b=rip(P,17.,1.02,vec2(-1.7,-.3)),c=rip(P,61.,.72,vec2(-3.1,.4));
      #if LEVEL > 1
      vec4 d=vec4(0.);
      #else
      vec4 d=rip(P,233.,.55,vec2(-5.2,0.));
      #endif
     
      float wa=.034*calm,wb=.036*calm,wc=.026,wd=.016;
      gSlope=a.xy*wa+b.xy*wb+c.xy*wc+d.xy*wd;
      float lost=max(a.z-dot(a.xy,a.xy),0.)*wa*wa+max(b.z-dot(b.xy,b.xy),0.)*wb*wb+max(c.z-dot(c.xy,c.xy),0.)*wc*wc+max(d.z-dot(d.xy,d.xy),0.)*wd*wd;
      vec3 sf=vec3(0.);
      #if LEVEL > 1
      if(bd.g<190.) sf=surf(P,bd);
      #else
      if(bd.g<190.){ sf=surf(P,bd); float e=max(.35,far*.004); vec2 q=P+vec2(e,0.),r=P+vec2(0.,e); float k=1.-smoothstep(900.,2200.,far);
        float y0=sf.x+swell(P), yx=surf(q,bedAt(q)).x+swell(q), yz=surf(r,bedAt(r)).x+swell(r); gSlope+=clamp(vec2(yx-y0,yz-y0)/e,-.9,.9)*k*smoothstep(-2.,6.,bd.g); }
      else if(far<1500.){ float e=max(.5,far*.004),y0=swell(P); gSlope+=vec2(swell(P+vec2(e,0.))-y0,swell(P+vec2(0.,e))-y0)/e*(1.-smoothstep(500.,1500.,far)); }
      #endif
      depth=mix(depth,max(max(sf.z,sf.x)-bd.r,0.),smoothstep(-.35,-.12,bd.r));           // on the sand the mesh only follows the ground: ask the wave how far it came
      float lace=mix(b.w,a.w,.5)*.6+.4*(LEVEL>1?a.w:rip(P,2.3,2.,vec2(.1)).w); lace=mix(lace,.42,smoothstep(60.,500.,far));
      float fo=sf.y; vec2 bs=bd.g<-60.||bd.g>25.?vec2(0.):vec2(bedAt(P+vec2(5.,0.)).r-bedAt(P-vec2(5.,0.)).r,bedAt(P+vec2(0.,5.)).r-bedAt(P-vec2(0.,5.)).r)*.1; float lip=max(length(bs),.004)*(.7+lace*1.6+far*.004);
      float edge=(1.-smoothstep(.0,lip,depth))*smoothstep(.0,.002,depth)*step(-60.,bd.g)*step(bd.g,25.);  // the lip of each sheet of water
      fo+=edge*.6*bd.a; float caps=bd.g<120.?0.:smoothstep(.80,.93,n1(P*.02+vec2(uTime*.10,0.))*.5+n1(P*.09+vec2(uTime*.5,0.))*.5)*smoothstep(120.,400.,bd.g)*.35; fo+=caps;
      gFoam=smoothstep(.62-fo*.75,1.05-fo*.6,lace+fo*.42)*smoothstep(.02,.2,fo);
      float murk=1.-exp(-depth*1.25), deep=smoothstep(.4,13.,-bd.r+3.*(n1(P*.006)-.5));
      vec3 body=mix(vec3(.115,.185,.155),vec3(.022,.078,.102),deep); body=mix(body,vec3(.20,.165,.115),(1.-smoothstep(0.,1.5,-bd.r))*.48);
      // West-facing rocky coast. The sandy shallows and transparent bottom
      // belong on the beaches. Leave the drying film and Hòn Bà untouched.
      float west=(1.-smoothstep(-380.,320.,P.x))*smoothstep(-4400.,-3700.,P.y)
        *(1.-smoothstep(140.,560.,bd.g))*smoothstep(.035,.55,depth)*bd.a;
      body=mix(body,mix(vec3(.053,.143,.147),vec3(.032,.094,.122),deep),west);
      murk=mix(murk,1.-exp(-depth*2.7),west);
      body+=vec3(.03,.10,.085)*smoothstep(.15,.7,sf.x)*(1.-gFoam);                                        // light through the crests
      float film=smoothstep(.0,.004,depth); body=mix(vec3(.085,.062,.040),body,film);
      diffuseColor.rgb=mix(body,vec3(.80,.82,.80),gFoam);                                         // only where the water has reached
      float wet=step(-60.,bd.g)*(1.-smoothstep(.20,.30,bd.r))*step(-.3,bd.r);       // sand it has just left stays dark and shiny
      gThin=max(film,wet*.8); diffuseColor.a=max(max(murk*film,gFoam*.96*film),max(film*.22,wet*.42));
      gRough=sqrt(sqrt(.0016+lost*.9+gFoam*.25+(1.-film)*.02));`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=min(gRough,1.);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      vec2 sl=gSlope*smoothstep(-.01,.35,depth); vec3 nw=normalize(vec3(-sl.x,1.,-sl.y)), vw=normalize(cameraPosition-vW), rw=reflect(-vw,nw);
      rw.y=abs(rw.y)+.012; nw=normalize(vw+normalize(rw)); normal=normalize((viewMatrix*vec4(nw,0.)).xyz);`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
      material.roughness=min(roughnessFactor,1.); material.specularColor=material.specularColorBlended=vec3(.032)*(1.-gFoam*.65);`)
      // a mirror stays a mirror however clear the water is: reflections add to what shows through
      .replace('#include <opaque_fragment>', `vec3 shine=(reflectedLight.directSpecular+reflectedLight.indirectSpecular)*gThin; float al=diffuseColor.a;
      float fr=min(max(shine.r,max(shine.g,shine.b))/(max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b))+.2),.9);
      gl_FragColor=vec4((reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*al+min(shine,vec3(LEVEL>1?1.6:9.)),max(al,fr*gThin));`)
      .replace('#include <premultiplied_alpha_fragment>', '')
      .replace('#include <tonemapping_fragment>', `float airLen=length(vAir); vec3 airDir=vAir/max(airLen,1e-4); float airT=exp(-airDepth(airLen,cameraPosition.y,airDir.y));
      gl_FragColor.rgb=mix(airColor(airDir)*gl_FragColor.a,gl_FragColor.rgb,airT);
      #ifdef TONE_MAPPING
      float veil=max(gl_FragColor.a,.05); gl_FragColor.rgb=toneMapping(gl_FragColor.rgb/veil);
      #endif`)
      .replace('#include <colorspace_fragment>', `#include <colorspace_fragment>
      #ifdef TONE_MAPPING
      gl_FragColor.rgb*=veil;                                                   // a thin film goes through the curve as if it were thick, then it is thinned
      #endif`);
  };
  mat.premultipliedAlpha = true;
  const sea = new THREE.Mesh(geo, mat);
  sea.frustumCulled = false; const dry = () => { sea.receiveShadow = Q.n < 2; }; dry(); changed.push(dry);      // shadows on open water are few and dear
  sea.onBeforeRender = (r, s, camera) => eye.value.set(Math.round(camera.position.x), Math.round(camera.position.z));
  return sea;
}
