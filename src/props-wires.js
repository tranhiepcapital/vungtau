import * as THREE from 'three';
import { Q, changed, keyed } from './quality.js';

// Overhead cables, and far-away poles and lamp masts, are ribbons that turn to the camera. A ribbon is never drawn
// thinner than about a pixel; below that it gets more transparent instead, so nothing shimmers.
// One instance: a = start xyz + radius, b = end xyz + sag, c = rgb + end radius share.
const CABLE_VERT = `attribute vec2 rib; attribute vec4 a, b, c; varying vec4 vRib; varying vec3 vSide, vTo; varying vec3 vTint; uniform vec4 uSpan; uniform float uPix, uWave; uniform vec3 uEye;`;
const CURVE = `
  float t=rib.x, k=1.3, sway=sin(uWave*1.1+a.x*.7+a.z*.3)*.035*b.w;
  float hang=b.w*(cosh(k)-cosh(k*(2.*t-1.)))/(cosh(k)-1.);                     // catenary, zero at both ends
  vec3 at=mix(a.xyz,b.xyz,t); at.y-=hang; vec2 run=b.xz-a.xz; float len=length(b.xyz-a.xyz); at.xz+=vec2(-run.y,run.x)/max(length(run),.1)*sway*sin(3.1416*t);
  vec3 dir=b.xyz-a.xyz; dir.y+=b.w*2.*k*sinh(k*(2.*t-1.))/(cosh(k)-1.); dir=normalize(dir);`;

function material(ctx, shared, post) {
  const m = new THREE.MeshStandardMaterial({ color: '#fff', roughness: post ? .8 : .5, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${CABLE_VERT}`).replace('#include <begin_vertex>', `${CURVE}
      vec3 toCam=cameraPosition-at; float d=length(toCam); toCam/=d; vec3 across=normalize(cross(dir,toCam));
      float px=uPix/max(d,.5), half_=a.w*mix(1.,c.w,t), hp=half_*px, wide=max(hp,.5)+.75;                  // half widths in pixels; .75 is the soft edge
      vRib=vec4(rib.y*wide,max(hp,.5),clamp(hp/.5,0.,1.),0.); vSide=across; vTo=normalize(cross(across,dir)); vTint=c.rgb;
      float far=distance(uEye,mix(a.xyz,b.xyz,.5));
      vRib.w=smoothstep(uSpan.x,uSpan.y,far)*(1.-smoothstep(uSpan.z,uSpan.w,far));
      vec3 transformed=at+across*rib.y*wide/px;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vRib; varying vec3 vSide, vTo; varying vec3 vTint;')
      .replace('#include <color_fragment>', `float off=abs(vRib.x), solid=vRib.z*(1.-smoothstep(vRib.y-.75,vRib.y+.75,off))*vRib.w; if(solid<.004) discard;
        diffuseColor=vec4(vTint,solid);`)
      .replace('#include <normal_fragment_begin>', `float q=clamp(vRib.x/(vRib.y+.4),-1.,1.); vec3 normal=normalize((viewMatrix*vec4(vSide*q+vTo*sqrt(max(1.-q*q,.02)),0.)).xyz); vec3 nonPerturbedNormal=normal;`);
  };
  m.customProgramCacheKey = keyed('ribbon');
  return m;
}
const ribbon = n => {
  const g = new THREE.InstancedBufferGeometry(), v = [], ix = [];
  for (let i = 0; i <= n; i++) { v.push(i / n, -1, i / n, 1); if (i) ix.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1); }
  g.setAttribute('rib', new THREE.Float32BufferAttribute(v, 2)); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array((n + 1) * 6), 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array((n + 1) * 6), 3)); g.setIndex(ix); return g;
};

// span = [appears from, fully there at, starts to go, gone] in metres from the camera
const postMat = new WeakMap();                          // the poles of all tiles share one material
export function makeRibbons(ctx, shared, { segments, span, post = false, capacity, cast = false }) {
  const uniforms = { ...shared, uSpan: { value: new THREE.Vector4(...span) } }, g = ribbon(segments), data = new Float32Array(capacity * 12), buf = new THREE.InstancedInterleavedBuffer(data, 12).setUsage(THREE.DynamicDrawUsage);
  ['a', 'b', 'c'].forEach((k, i) => g.setAttribute(k, new THREE.InterleavedBufferAttribute(buf, 4, i * 4)));
  g.instanceCount = 0;
  if (post && !postMat.has(shared)) postMat.set(shared, material(ctx, uniforms, post)); const mesh = new THREE.Mesh(g, post ? postMat.get(shared) : material(ctx, uniforms, post)); mesh.frustumCulled = false; mesh.renderOrder = 2;
  if (cast) {                                            // only thick bundles throw a shadow: thin wires would fall between shadow texels
    mesh.castShadow = true;
    const dep = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
    dep.onBeforeCompile = s => { Object.assign(s.uniforms, uniforms); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${CABLE_VERT}`).replace('#include <begin_vertex>', `${CURVE}
      vec3 look=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]), across=normalize(cross(dir,look)); float texel=2./(projectionMatrix[0][0]*2048.);
      vec3 transformed=at+across*rib.y*(a.w<.013||distance(uEye,at)>uSpan.w?0.:max(a.w*1.2,texel*.55));`).replace(/varying vec4 vRib; varying vec3 vSide, vTo; varying vec3 vTint;/, ''); };
    mesh.customDepthMaterial = dep;
  }
  return { mesh, data, buf, uniforms, post, set(n) { g.instanceCount = n; mesh.visible = n > 0; buf.clearUpdateRanges(); buf.addUpdateRange(0, n * 12); buf.needsUpdate = true; } };
}

// Night: pools of light on the road and a soft halo at every lamp, added on top of the picture.
// lamps: rows of 12: pool x, y, z, radius | slope x, z, direction x, z | bulb x, y, z, warmth. One pair of meshes per tile, the materials are shared.
export function makeGlow(shared, small) {
  const make = (vert, frag, stride) => {
    return new THREE.ShaderMaterial({ uniforms: shared, vertexShader: vert, fragmentShader: `varying vec3 vC; varying vec2 vP; uniform float uNight, uPool; void main(){ float r=dot(vP,vP); if(r>1.) discard; ${frag}
      #include <colorspace_fragment>
      }`, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
  };
  const pool = make(`attribute vec4 spot, slope; varying vec3 vC; varying vec2 vP; uniform vec3 uEye; void main(){ vP=position.xy; vec2 f=slope.zw, o=(vec2(f.y,-f.x)*vP.x*1.35+f*vP.y)*spot.w;
      vec4 w=vec4(spot.x+o.x,spot.y+.05+dot(o,slope.xy),spot.z+o.y,1.); vec4 v=viewMatrix*w; float d=length(v.xyz); v.xyz*=1.-min(.02,.5/d); vC=vec3(1.,.66,.32)*(1.-smoothstep(2500.,4500.,d)); gl_Position=projectionMatrix*v; }`,
    'float k=1.-r; gl_FragColor=vec4(vC*uNight*k*k*k*uPool,1.);');
  // On the HDR picture a pool multiplies what is there, so asphalt stays asphalt; phones draw in 8 bits and just add.
  shared.uPool = { value: 9 }; const blend = () => { shared.uPool.value = Q.post ? 9 : .2; pool.blending = Q.post ? THREE.CustomBlending : THREE.AdditiveBlending; }; blend(); changed.push(blend);
  Object.assign(pool, { blendSrc: THREE.DstColorFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
  const bulb = far => make(`attribute vec4 bulb; varying vec3 vC; varying vec2 vP; uniform float uPix; ${far ? 'attribute float slot; uniform sampler2D uTiles;' : ''} void main(){ vP=position.xy; vec4 v=viewMatrix*vec4(bulb.xyz,1.); float d=length(v.xyz), size=max(.75,2.2*d/uPix);
      vC=mix(vec3(1.,.8,.54),vec3(1.,.66,.33),bulb.w)*(1.-smoothstep(6000.,16000.,d))*mix(1.,3.5,smoothstep(250.,1600.,d)); ${far ? 'vC*=1.-texelFetch(uTiles,ivec2(int(slot)&63,int(slot)>>6),0).b;' : ''} v.xyz*=1.-min(.02,.3/d); v.xy+=vP*size; gl_Position=projectionMatrix*v; }`,
    'float k=1.-sqrt(r); gl_FragColor=vec4(vC*uNight*(pow(k,4.)*.8+k*k*.07),1.);'), halo = bulb(false);
  const all = new Set(), square = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
  // The lamps of the whole area as mere lights, rows of 5: x, y, z, warmth, tile. A tile that has its own puts them out.
  function far(rows, tiles) {
    shared.uTiles = { value: tiles }; const g = square(), buf = new THREE.InstancedInterleavedBuffer(rows, 5); g.setAttribute('bulb', new THREE.InterleavedBufferAttribute(buf, 4, 0)); g.setAttribute('slot', new THREE.InterleavedBufferAttribute(buf, 1, 4)); g.instanceCount = rows.length / 5;
    const mesh = new THREE.Mesh(g, bulb(true)); mesh.renderOrder = 3; mesh.frustumCulled = false; all.add(mesh); return mesh;
  }
  return { all, far, make(rows) {
    const buf = new THREE.InstancedInterleavedBuffer(rows, 12), box = new THREE.Box3(), p = new THREE.Vector3(); for (let i = 0; i < rows.length; i += 12) box.expandByPoint(p.fromArray(rows, i + 8)); const ball = box.getBoundingSphere(new THREE.Sphere()); ball.radius += 40;
    return [[pool, ['spot', 'slope'], 0], [halo, ['bulb'], 8]].map(([mat, names, from]) => {
      const g = square();
      names.forEach((k, i) => g.setAttribute(k, new THREE.InterleavedBufferAttribute(buf, 4, from + i * 4))); g.instanceCount = rows.length / 12; g.boundingSphere = ball;
      const mesh = new THREE.Mesh(g, mat); mesh.renderOrder = 3; all.add(mesh); g.addEventListener('dispose', () => all.delete(mesh)); return mesh;
    });
  } };
}
