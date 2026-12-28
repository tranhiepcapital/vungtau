import * as THREE from 'three';
import { ATLAS } from './plants-models.js';
import { BORN, Q, S, changed, keyed, small } from './quality.js';

export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
export { small };
// Q.leaf, metres: up to where the full model, then the light model; pictures beyond
// uCam is the eye of the main view, also while the shadow map is drawn. uSun points to the light.
export const shared = { uPTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uWind: { value: still ? 0 : 1 } };

const DITHER = 'float dither(){ vec3 p=fract(gl_FragCoord.xyx*vec3(.1031,.103,.0973)); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }\n';
// Soft leaf edges by coverage. Layers behind each other get different masks, else the sky shines through all of them at one spot.
const EDGE = `{ float w=clamp(fwidth(diffuseColor.a),.02,.3), e=smoothstep(alphaTest-w*.5,alphaTest+w*.5,diffuseColor.a);
  if(e>.02&&e<.98) e+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23))+vViewPosition.z*37.)*4375.85)-.2)*.8;
  if(e<=.02) discard; diffuseColor.a=min(e,1.); }`;
// Crown leaves: light wraps round and shines through towards the eye; hardly any gloss.
const LEAF_LIGHT = `
void RE_Leaf(const in IncidentLight l,const in vec3 p,const in vec3 n,const in vec3 v,const in vec3 cc,const in PhysicalMaterial m,inout ReflectedLight r){
  if(gLeaf<.5){ RE_Direct_Physical(l,p,n,v,cc,m,r); return; }
  float d=dot(n,l.direction), wrap=saturate((d+.35)/1.35), glow=pow(saturate(-dot(v,l.direction)),3.)*.9+.16*saturate(.4-d);
  r.directDiffuse+=l.color*RECIPROCAL_PI*diffuseLeaf*(wrap*wrap+glow*vec3(1.25,1.3,.45));
  vec3 h=normalize(l.direction+v); r.directSpecular+=l.color*pow(saturate(dot(n,h)),18.)*.012*wrap;
}
#undef RE_Direct
#define RE_Direct RE_Leaf
`;
const put = (s, a, b) => { if (!s.includes(a)) throw new Error('plants: shader part missing ' + a); return s.replace(a, b); };

const MOVE = `attribute vec4 aMove; uniform float uPTime,uWind; uniform vec3 uCam,uSun; uniform vec4 uRange; varying vec2 vKeep;
vec3 sway(vec3 p,vec3 at){                                // gusts travel over the land; leaves flutter on top
  float g=.55+.45*sin(uPTime*.45+at.x*.021+at.z*.017), a=uPTime*1.15+at.x*.13+at.z*.11;
  p.xz+=uWind*aMove.x*uRange.w*g*vec2(sin(a)*.55+.45,cos(a*.83)*.5);
  float f=uPTime*(3.1+aMove.w*2.)+aMove.w*40.+dot(p,vec3(.7)); 
  return p+uWind*aMove.y*(.35+.65*g)*.045*vec3(sin(f),sin(f*1.31)*.8,cos(f*.87));
}`;
const FADE = `{ float d=distance(instanceMatrix[3].xyz,uCam), w=uRange.z; vKeep=vec2(uRange.x>0.?1.-smoothstep(uRange.x-w,uRange.x+w,d):0.,1.-smoothstep(uRange.y-w,uRange.y+w,d)); }`;

// Materials for real geometry between two distances. Both share one picture.
// from, to: metres, or functions that tell them for the level in use.
export function makeLeafMaterial(map, from, to, soft, bend = .28) {
  const num = v => typeof v === 'function' ? v() : v, own = { uRange: { value: new THREE.Vector4(num(from), num(to), soft, bend) } }, inner = from !== 0;
  changed.push(() => { own.uRange.value.x = num(from); own.uRange.value.y = num(to); });
  const mat = new THREE.MeshStandardMaterial({ map, roughness: .9, side: THREE.DoubleSide, alphaTest: .36, alphaToCoverage: true });
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared, own);
    s.vertexShader = put(s.vertexShader, '#include <common>', `#include <common>\nattribute vec4 aTint; varying vec4 vTint; varying float vLeaf;\n${MOVE}`);
    s.vertexShader = put(s.vertexShader, '#include <begin_vertex>', `vec3 transformed=sway(position,instanceMatrix[3].xyz); vTint=vec4(aTint.rgb*2.,aTint.a); vLeaf=aMove.z;\n${FADE}\nif(vKeep.x>=1.||vKeep.y<=0.) transformed=vec3(0.);`);
    s.vertexShader = put(s.vertexShader, '#include <shadowmap_vertex>', `#ifdef USE_SHADOWMAP\nworldPosition.xyz+=uSun*aMove.z*${(inner ? 1.3 : soft > 4.5 ? .1 : .45).toFixed(2)};\n#endif\n#include <shadowmap_vertex>`);   // sun filters into the crown
    s.fragmentShader = put(s.fragmentShader, '#include <common>', `#include <common>\nvarying vec4 vTint; varying float vLeaf; varying vec2 vKeep; float gLeaf; vec3 diffuseLeaf;\n${DITHER}`);
    s.fragmentShader = put(s.fragmentShader, '#include <map_fragment>', `{ float k=dither(); if(k<vKeep.x||k>=vKeep.y) discard; } gLeaf=vLeaf;
      diffuseColor=texture2D(map,vMapUv); if(vLeaf<.5) diffuseColor.a=1.;
      else { vec2 q=vMapUv*vec2(textureSize(map,0)); diffuseColor.a*=1.+.09*max(0.,.5*log2(max(dot(dFdx(q),dFdx(q)),dot(dFdy(q),dFdy(q))))); }   // small mip levels would thin out
      diffuseColor.rgb*=vTint.rgb; diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,mix(1.,.76,vLeaf));`);
    s.fragmentShader = put(s.fragmentShader, '#include <alphatest_fragment>', EDGE);
    s.fragmentShader = put(s.fragmentShader, '#include <color_fragment>', '#ifdef USE_COLOR\n diffuseColor.rgb*=mix(vec3(1.),vColor.rgb,vLeaf);\n#endif');
    s.fragmentShader = put(s.fragmentShader, '#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal), nonPerturbedNormal=normal; float faceDirection=1.;');
    s.fragmentShader = put(s.fragmentShader, '#include <lights_physical_fragment>', '#include <lights_physical_fragment>\ndiffuseLeaf=diffuseColor.rgb*mix(.55,1.,vTint.a);');
    s.fragmentShader = put(s.fragmentShader, '#include <lights_physical_pars_fragment>', `#include <lights_physical_pars_fragment>\n${LEAF_LIGHT}`);
    s.fragmentShader = put(s.fragmentShader, '#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=mix(vTint.a,1.,.3)*(1.+.7*vLeaf); reflectedLight.indirectSpecular*=vTint.a*.4;');
  };
  const depth = new THREE.MeshDepthMaterial({ map, side: THREE.DoubleSide, alphaTest: .4 });
  depth.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared, own);
    s.vertexShader = put(s.vertexShader, '#include <common>', `#include <common>\nvarying float vLeaf;\n${MOVE}`);
    s.vertexShader = put(s.vertexShader, '#include <begin_vertex>', `vec3 transformed=sway(position,instanceMatrix[3].xyz); vLeaf=aMove.z;\n${FADE}\nif(vKeep.x>=1.||vKeep.y<=0.) transformed=vec3(0.);`);
    s.fragmentShader = put(s.fragmentShader, '#include <common>', `#include <common>\nvarying float vLeaf; varying vec2 vKeep;\n${DITHER}`);
    s.fragmentShader = put(s.fragmentShader, '#include <map_fragment>', 'float k=dither(); if(k<vKeep.x||k>=vKeep.y) discard; diffuseColor.a=vLeaf<.5?1.:texture2D(map,vMapUv).a*1.15;');
  };
  return { mat, depth };
}

// Distant trees: one picture per model from N x N directions over the upper half of the sky (hemi-octahedral),
// taken once at start from the near models. Two layers: colour, and normal with the leaf mask in alpha.
const N = 6, COLS = 5;    // 20 models, same texture budget
const OCT = `const float N=${N}.; const float COLS=${COLS}.;
vec3 octDir(vec2 g){ vec2 e=g/(N-1.)*2.-1.; vec2 p=vec2(e.x+e.y,e.x-e.y)*.5; return normalize(vec3(p.x,1.-abs(p.x)-abs(p.y),p.y)); }
void frame(vec3 d,out vec3 r,out vec3 u){ r=abs(d.y)>.9995?vec3(1.,0.,0.):normalize(cross(vec3(0.,1.,0.),d)); u=cross(d,r); }\n`;

export function bake(renderer, map, geos) {
  const size = small ? COLS * N * 64 : 2496, rt = new THREE.WebGLRenderTarget(size, size, { count: 2, samples: small ? 0 : 4, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, depthBuffer: true });
  for (const t of rt.textures) t.anisotropy = 4;
  const scene = new THREE.Scene(), cam = new THREE.Camera(), used = [];
  geos.forEach((g, i) => {
    const q = new THREE.InstancedBufferGeometry(); q.index = g.index; for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.instanceCount = N * N;
    const m = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { map: { value: map }, uM: { value: new THREE.Vector3(i, g.userData.mid, g.userData.R) } },
      vertexShader: `${OCT} uniform vec3 uM; in vec4 aTint,aMove; out vec2 vUv; out vec4 vT; out vec3 vN; out float vL;
        void main(){ vec2 c=vec2(float(gl_InstanceID%${N}),float(gl_InstanceID/${N})); vec3 r,u,d=octDir(c); frame(d,r,u); vec3 p=(position-vec3(0.,uM.y,0.))/uM.z;
          vec2 at=(c+.5+.5*vec2(dot(p,r),dot(p,u)))/N; at=(at+vec2(mod(uM.x,COLS),floor(uM.x/COLS)))/COLS;
          vUv=uv; vT=aTint; vN=normal; vL=aMove.z; gl_Position=vec4(at*2.-1.,-dot(p,d)*.9,1.); }`,
      fragmentShader: `uniform sampler2D map; in vec2 vUv; in vec4 vT; in vec3 vN; in float vL; layout(location=0) out vec4 a; layout(location=1) out vec4 b;
        void main(){ vec4 t=texture(map,vUv); if(vL>.5&&t.a<.32) discard; a=vec4(sqrt(clamp(t.rgb*vT.rgb*2.*mix(.42,1.,vT.a),0.,1.)),1.); b=vec4(normalize(vN)*.5+.5,vL); }`,
    });
    const mesh = new THREE.Mesh(q, m); mesh.frustumCulled = false; scene.add(mesh); used.push(q, m);
  });
  const old = renderer.getRenderTarget(), col = renderer.getClearColor(new THREE.Color()), alpha = renderer.getClearAlpha(), auto = renderer.shadowMap.autoUpdate;
  renderer.shadowMap.autoUpdate = false; renderer.setClearColor(0, 0); renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, cam);
  renderer.setRenderTarget(old); renderer.setClearColor(col, alpha); renderer.shadowMap.autoUpdate = auto;
  used.filter(u => u.isMaterial).forEach(u => u.dispose());
  // Only the pictures are kept: what they were smoothed and depth-tested in weighs ten times as much (300 MB) and is never needed again.
  const p = renderer.properties.get(rt), gl = renderer.getContext(); for (const b of [...p.__webglColorRenderbuffer ?? [], p.__webglDepthRenderbuffer, p.__webglDepthbuffer].flat()) if (b) gl.deleteRenderbuffer(b);
  for (const k of ['__webglColorRenderbuffer', '__webglDepthRenderbuffer', '__webglDepthbuffer']) p[k] = undefined;
  return rt.textures;
}

// `tiles`: the state texture of world.js; trees of a tile grow in from nothing when it arrives.
// `woods`: the variant for hills.js. One square is a whole group of crowns, wide and low, and stands only where the tile has no trees of its own.
export function makeFarMaterial([a, b], geos, from, soft, tiles, { x0, z0, size }, woods = null) {
  const own = { uA: { value: a }, uB: { value: b }, uShape: { value: geos.map(g => new THREE.Vector2(g.userData.mid, g.userData.R)) }, uFrom: { value: new THREE.Vector2(from(), soft) }, uTiles: { value: tiles }, uTileGrid: { value: new THREE.Vector3(x0, z0, size) } };
  changed.push(() => { own.uFrom.value.x = from(); });
  const HEAD = `attribute vec4 aSpot${woods ? '; vec4 aLook' : ',aLook'}; uniform sampler2D uTiles; uniform vec3 uTileGrid; uniform vec3 uCam,uSun; uniform vec2 uShape[${geos.length}],uFrom; flat varying vec4 vCell[2]; varying vec2 vP0,vP1,vP2; flat varying vec3 vW; flat varying vec3 vTurn; varying float vFar; varying vec3 vRound;\n${OCT}`;
  // aSpot: foot and size, aLook: turn, model, two tints. One square faces the eye, or the light in the shadow pass.
  const LIGHT = 'vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2])', EYE = `(isOrthographic?${LIGHT}:normalize(cameraPosition-mid))`;
  const BODY = `${woods ? woods.look : ''}int im=int(aLook.y+.5); vec2 shape=uShape[im]*aSpot.w*texelFetch(uTiles,ivec2(floor((aSpot.xz-uTileGrid.xy)/uTileGrid.z)),0).a; vec3 mid=aSpot.xyz+vec3(0.,${woods ? '0.' : 'shape.x'},0.); float cs=cos(aLook.x), sn=sin(aLook.x);
    vec3 toEye=TO_EYE;
    vec3 V=vec3(cs*toEye.x-sn*toEye.z,max(toEye.y,.02),sn*toEye.x+cs*toEye.z); V=normalize(V);
    vec3 br,bu; frame(V,br,bu); vec3 P=(position.x*br+position.y*bu);
    vec3 o=V/(abs(V.x)+abs(V.y)+abs(V.z)); vec2 g=(vec2(o.x+o.z,o.x-o.z)*.5+.5)*(N-1.); vec2 c0=min(floor(g),N-2.), f=g-c0, c1=c0+(f.x>f.y?vec2(1.,0.):vec2(0.,1.)), c2=c0+1.;
    vW=vec3(1.-max(f.x,f.y),abs(f.x-f.y),min(f.x,f.y));
    vec3 r,u,d,q; d=octDir(c0); frame(d,r,u); q=P-V*dot(P,d)/max(dot(V,d),.2); vP0=vec2(dot(q,r),dot(q,u));
    d=octDir(c1); frame(d,r,u); q=P-V*dot(P,d)/max(dot(V,d),.2); vP1=vec2(dot(q,r),dot(q,u));
    d=octDir(c2); frame(d,r,u); q=P-V*dot(P,d)/max(dot(V,d),.2); vP2=vec2(dot(q,r),dot(q,u));
    vec2 base=vec2(mod(float(im),COLS),floor(float(im)/COLS))*N; vCell[0]=vec4(base+c0,base+c1); vCell[1]=vec4(base+c2,aLook.zw); vTurn=vec3(cs,sn,0.);
    ${woods ? woods.size : ''}vFar=smoothstep(uFrom.x-uFrom.y,uFrom.x+uFrom.y,distance(aSpot.xyz,uCam));
    vec3 R0=P+V*.55+vec3(0.,.35,0.); vRound=vec3(cs*R0.x+sn*R0.z,R0.y,-sn*R0.x+cs*R0.z);
    vec3 W=vec3(cs*P.x+sn*P.z,P.y,-sn*P.x+cs*P.z)*shape.y; W.xz*=1.+4.*(aLook.y-float(im)); if(aLook.x>=6.2831853) W.xz+=.2*vec2(cs,-sn)*(shape.x+W.y);
    vec3 transformed=vFar<=0.?vec3(0.,-9e3,0.):mid+W${woods ? woods.shift : ''};\n`;
  const PARS = `uniform sampler2D uA,uB; flat varying vec4 vCell[2]; varying vec2 vP0,vP1,vP2; flat varying vec3 vW; flat varying vec3 vTurn; varying float vFar; varying vec3 vRound;\n${DITHER}
    vec2 spot(vec2 c,vec2 p){ return (c+.5+.5*clamp(p,-.985,.985))/${N * COLS}.; }
    vec2 four(vec2 p){ return vec2(abs(p.x)*2.-1.,p.y*2.+(p.y<0.?1.:-1.)); }\n`;      // four crowns on one square
  const P = k => woods ? `four(vP${k})` : `vP${k}`, READ = f => `${f}(uA,spot(vCell[0].xy,${P(0)}))*vW.x+${f}(uA,spot(vCell[0].zw,${P(1)}))*vW.y+${f}(uA,spot(vCell[1].xy,${P(2)}))*vW.z`, FLAT_ = woods ? '#if 1' : '#if LEVEL > 1';
  const mat = new THREE.MeshStandardMaterial({ roughness: .95, alphaTest: .5, alphaToCoverage: true });
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared, own);
    s.vertexShader = put(s.vertexShader, '#include <common>', `#include <common>\n${HEAD}`);
    s.vertexShader = put(s.vertexShader, '#include <beginnormal_vertex>', 'vec3 objectNormal=vec3(0.,1.,0.);');
    s.vertexShader = put(s.vertexShader, '#include <begin_vertex>', BODY.replace('TO_EYE', EYE));
    s.vertexShader = put(s.vertexShader, '#include <shadowmap_vertex>', '#ifdef USE_SHADOWMAP\nworldPosition.xyz+=uSun*shape.y*.8;\n#endif\n#include <shadowmap_vertex>');   // or the flat square would shade itself
    s.fragmentShader = put(s.fragmentShader, '#include <common>', `#include <common>\n${PARS} float gLeaf; vec3 diffuseLeaf;`);
    s.fragmentShader = put(s.fragmentShader, '#include <map_fragment>', `if(dither()<1.-vFar) discard;
      vec4 A=${READ('texture2D')}; if(A.a<.12) discard;
      ${FLAT_}
      vec4 B=vec4(0.,0.,0.,A.a);
      #else
      vec4 B=${READ('texture2D').replaceAll('uA', 'uB')};
      #endif
      vec3 look=A.rgb/A.a; gLeaf=B.a/A.a; vec2 px=max(fwidth(vP0),fwidth(vP1))*${small ? 40 : 52}.; float lod=max(0.,log2(max(px.x,px.y)));
      float brightness=vCell[1].z;
      vec3 hue=mix(vec3(1.),abs(brightness)*vec3(1.+vCell[1].w,brightness<0.?.93:1.,1.-vCell[1].w),gLeaf);
      diffuseColor=vec4(look*look*hue,A.a*(1.+.07*lod)); ${woods ? 'diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,.78); ' : 'diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,mix(1.,.76,gLeaf)); '}diffuseLeaf=diffuseColor.rgb; float shade=clamp(sqrt(dot(look,vec3(.333)))*1.5,.35,1.);`);
    s.fragmentShader = put(s.fragmentShader, '#include <alphatest_fragment>', EDGE);
    s.fragmentShader = put(s.fragmentShader, '#include <normal_fragment_begin>', `\n${FLAT_}\nvec3 nl=normalize(vRound);\n#else\nvec3 nl=normalize(B.rgb/A.a*2.-1.); nl=vec3(vTurn.x*nl.x+vTurn.y*nl.z,nl.y,-vTurn.y*nl.x+vTurn.x*nl.z);\n#endif\nvec3 normal=normalize((viewMatrix*vec4(nl,0.)).xyz${woods ? '+vec3(four(vP0),0.)*.35' : ''}), nonPerturbedNormal=normal;`);
    s.fragmentShader = put(s.fragmentShader, '#include <lights_physical_pars_fragment>', `#include <lights_physical_pars_fragment>\n${woods ? LEAF_LIGHT.replace('*.9+.16*', '*.4+.1*') : LEAF_LIGHT}`);
    s.fragmentShader = put(s.fragmentShader, '#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=shade*(1.+.7*gLeaf); reflectedLight.indirectSpecular*=.3;');
  };
  if (woods) { mat.customProgramCacheKey = keyed('woods'); return { mat }; }
  const depth = new THREE.MeshDepthMaterial({ alphaTest: .5 });
  depth.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared, own);
    s.vertexShader = put(s.vertexShader, '#include <common>', `#include <common>\n${HEAD}`);
    s.vertexShader = put(s.vertexShader, '#include <begin_vertex>', BODY.replace('TO_EYE', LIGHT));
    s.fragmentShader = put(s.fragmentShader, '#include <common>', `#include <common>\n${PARS}`);
    s.fragmentShader = put(s.fragmentShader, '#include <map_fragment>', `if(dither()<1.-vFar) discard; diffuseColor.a=(${READ('texture2D')}).a*1.25;`);
  };
  return { mat, depth };
}

export const loadAtlas = () => new Promise((ok, no) => new THREE.TextureLoader().load(`${import.meta.env.BASE_URL}tex/trees/atlas.webp`, t => {
  t.colorSpace = THREE.SRGBColorSpace; t.wrapT = THREE.RepeatWrapping; t.anisotropy = small ? 2 : 8; if (BORN.n < 2) return ok(t);
  createImageBitmap(t.image, { resizeWidth: t.image.width >> 1, resizeHeight: t.image.height >> 1, resizeQuality: 'high', premultiplyAlpha: 'none', colorSpaceConversion: 'none', imageOrientation: 'flipY' }).then(i => { t.image = i; t.flipY = false; ok(t); }, () => ok(t));      // colour under clear parts must survive, a canvas would lose it
}, undefined, no));
