// The far city: every house a box with a believable roof and drawn windows, one call per block of tiles.
// Where the real house of a tile has faded in (uTiles.r), the box gives up exactly those pixels.
import * as THREE from 'three';
import { freed } from './facadeMesh.js';
import { Q } from './quality.js';

// Unit box, open below; aPart: 0 wall, 1 roof, 2 gable. The ridge runs along the longer side (turned in the shader). Of two opposite walls only one can
// be seen: there is one of each pair, and the shader puts it on the side of the eye (in a shadow map on the side away from the light, which is what is drawn there).
const shape = () => {
  const p = [], n = [], part = [], ix = [], q = (v, nx, ny, nz, k) => { const f = part.length; for (const c of v) { p.push(...c); n.push(nx, ny, nz); part.push(k); } ix.push(f, f + 1, f + 2); if (v.length === 4) ix.push(f, f + 2, f + 3); };
  q([[-1, 0, 1], [1, 0, 1], [1, 1, 1], [-1, 1, 1]], 0, 0, 1, 0); q([[1, 0, 1], [1, 0, -1], [1, 1, -1], [1, 1, 1]], 1, 0, 0, 0);
  q([[-1, 1, 1], [1, 1, 1], [1, 2, 0], [-1, 2, 0]], 0, 1, 1, 1); q([[1, 1, -1], [-1, 1, -1], [-1, 2, 0], [1, 2, 0]], 0, 1, -1, 1);
  q([[1, 1, 1], [1, 1, -1], [1, 2, 0]], 1, 0, 0, 2);
  return { ix, position: [p, 3], normal: [n, 3], aPart: [part, 1] };
};
const PLACE = `attribute float aPart, aSlot; attribute vec4 aAt, aBig; attribute vec2 aCol; uniform sampler2D uTiles;
  flat varying float vOut, vPart; flat varying vec3 vCol; flat varying vec2 vSeed; varying vec3 vPos; varying vec2 vWall; flat varying vec3 vNo;
  vec3 unpack(float c){ return pow(vec3(floor(c/65536.),mod(floor(c/256.),256.),mod(c,256.))/255.,vec3(2.2)); }`;
const MOVE = to => `
  vOut=texelFetch(uTiles,ivec2(int(aSlot)&63,int(aSlot)>>6),0).r; bool bay=aAt.w<0., hip=aAt.w< -15., turn=!bay&&aBig.y>aBig.x; vec3 b=position, m=normal; if(turn){ b.xz=vec2(-b.z,b.x); m.xz=vec2(-m.z,m.x); }
  float c0=cos(aAt.w), s0=sin(aAt.w), flat_=step(aBig.w,.01); vec3 to=${to}; if(aPart!=1.&&!(hip&&aPart==2.)&&dot(m.xz,vec2(c0*to.x+s0*to.z,c0*to.z-s0*to.x))<0.){ b.xz=-b.xz; m.xz=-m.xz; }
  // Keep the ridge at the street, taper to the deck at the rear.
  if(bay && b.x<0. && b.y>1.) b.y=1.;
  if(hip && b.y>1.) b.x-=min(.75,aBig.w*.92/aBig.x);
  vec3 o=vec3(b.x*aBig.x,min(b.y,1.)*aBig.z+max(b.y-1.,0.)*aBig.w,b.z*aBig.y);
  if(aPart==1.) m=normalize(flat_>.5?vec3(0.,1.,0.):turn?vec3(sign(m.x)*aBig.w/aBig.x,1.,0.):vec3(0.,1.,sign(m.z)*aBig.w/aBig.y));
  if(hip && aPart==2.) m=normalize(vec3(1.,.92,0.));
  vec3 no=vec3(c0*m.x-s0*m.z,m.y,s0*m.x+c0*m.z); transformed=vec3(c0*o.x-s0*o.z,o.y,s0*o.x+c0*o.z)+aAt.xyz; vNo=no;
  vPart=hip&&aPart==2.?1.:aPart; vCol=unpack(vPart==1.?aCol.y:aCol.x); vPos=transformed; vSeed=vec2(aAt.x*.37+aAt.z*.11,aBig.z-1.); vWall=vec2(abs(m.x)>.5?o.z:o.x,o.y-1.);
  if(vPart==1.) vWall.x=bay?aBig.x-o.x:0.;
  #if LEVEL > 1
  if(vOut>.5) transformed=vec3(0.,-9e4,0.);           // no dithering between two houses: a shader that may discard is slow on small cards
  #endif
  if(vOut>.999) transformed=vec3(0.,-9e4,0.);`;

// A single distant block can span 1.5 km. Compact its rows before three uploads
// the instance buffer, preserving the size order and the original draw call.
// Allow for motion between surveys, and off-screen casters near the view.
function streetView(tiles, batches) {
  const fr = new THREE.Frustum(), matrix = new THREE.Matrix4(), ball = new THREE.Sphere();
  const eye = new THREE.Vector3(), turn = new THREE.Quaternion();
  const projection = new THREE.Matrix4(), shells = new Uint8Array(tiles.image.width * tiles.image.height);
  let version = -1;
  return camera => {
    if (Q.n !== 2 || camera.fov < 50) {
      if (version < 0) return;
      for (const { rows, D, mesh } of batches) {
        rows.array = D; rows.clearUpdateRanges(); rows.needsUpdate = true; mesh.visible = true;
      }
      version = -1; return;
    }
    // Other channels fade every frame. Only a shell crossing the shader's
    // halfway threshold changes the list of far houses.
    let dirty = version < 0;
    if (version !== tiles.version) {
      const { data } = tiles.image;
      for (let i = 0; i < shells.length; i++) {
        const shown = data[4 * i] >> 7;
        if (shells[i] !== shown) { shells[i] = shown; dirty = true; }
      }
    }
    if (!dirty && eye.distanceToSquared(camera.position) < 64 &&
        turn.angleTo(camera.quaternion) < .045 && projection.equals(camera.projectionMatrix)) { version = tiles.version; return; }
    eye.copy(camera.position); turn.copy(camera.quaternion); projection.copy(camera.projectionMatrix);
    camera.updateMatrixWorld();
    fr.setFromProjectionMatrix(matrix.multiplyMatrices(projection, camera.matrixWorldInverse));
    const { width } = tiles.image;
    for (const b of batches) {
      const { mesh, rows, D, most } = b, end = most(camera) * 11;
      if (version < 0) rows.array = new Float32Array(D.length);
      let count = 0;
      for (let i = 0; i < end; i += 11) {
        const slot = D[i + 10];
        if (shells[(slot >> 6) * width + (slot & 63)]) continue; // already replaced by a shell
        const h = (D[i + 6] + D[i + 7]) * .5;
        ball.center.set(D[i], D[i + 1] + h, D[i + 2]);
        // Keep the skyline. Low buildings fall below ground over the last
        // quarter of their range instead of appearing at a block boundary.
        const d = eye.distanceTo(ball.center), reach = Q.boxes[0] + h * 42 + (D[i + 4] + D[i + 5]) * 5;
        if (d >= reach) continue;
        ball.radius = D[i + 4] + D[i + 5] + h + 32 + .05 * d;
        if (!fr.intersectsSphere(ball)) continue;
        for (let k = 0; k < 11; k++) rows.array[count + k] = D[i + k];
        rows.array[count + 1] -= (2 * h + 2) * THREE.MathUtils.smoothstep(d, reach * .75, reach);
        count += 11;
      }
      mesh.visible = count > 0; mesh.geometry.instanceCount = count / 11;
      if (count) { rows.clearUpdateRanges(); rows.addUpdateRange(0, count); rows.needsUpdate = true; }
    }
    version = tiles.version;
  };
}

export function makeFarCity(blocks, tiles, uniforms) {
  const batches = [];
  const group = new THREE.Group(), base = shape(), mat = new THREE.MeshStandardMaterial({ roughness: .85 }); group.name = 'far city';
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uTiles: { value: tiles }, uNight: uniforms.uNight });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${PLACE}`).replace('#include <beginnormal_vertex>', `vec3 transformed;${MOVE('cameraPosition-aAt.xyz')} vec3 objectNormal=no;`).replace('#include <begin_vertex>', '');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      flat varying float vOut, vPart; flat varying vec3 vCol; flat varying vec2 vSeed; varying vec3 vPos; varying vec2 vWall; flat varying vec3 vNo; uniform float uNight; vec3 lit=vec3(0.); float glass=0.;
      float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } float h1(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }`)
      .replace('#include <color_fragment>', `
      #if LEVEL < 2
      if(vOut>0.&&ign(gl_FragCoord.xy)<vOut) discard;
      #endif
      diffuseColor.rgb=vCol;
      if(vPart<.5){                                      // windows: one per 3 m and storey, melting into their mean when they get smaller than a pixel
        float st=max(floor(vSeed.y/3.2+.5),1.), fh=vSeed.y/st; vec2 g=vec2(vWall.x/3.1+vSeed.x,vWall.y/fh), f=fract(g), w=max(fwidth(g),1e-4), id=floor(g);
        vec2 a=clamp((f-vec2(.24,.28))/w+.5,0.,1.)*clamp((vec2(.76,.78)-f)/w+.5,0.,1.); float k=mix(a.x*a.y,.26,smoothstep(.35,.9,max(w.x,w.y)))*step(0.,vWall.y);
        k*=mix(step(.22,h1(id+vSeed.x)),.78,smoothstep(.3,.8,max(w.x,w.y))); glass=k; diffuseColor.rgb=mix(vCol*(.82+.18*smoothstep(0.,3.,vWall.y)),vec3(.05,.065,.075),k*.85);
        float on=mix(step(.55,h1(id*1.7+vSeed.x)),.45,smoothstep(.3,.9,max(w.x,w.y))); lit=mix(vec3(1.,.62,.3),vec3(.8,.9,1.),step(.7,h1(id+3.)))*k*on*uNight*.8;
      } else if(vPart>.5&&vPart<1.5) diffuseColor.rgb=mix(vCol,vec3(.54,.52,.48),smoothstep(4.,6.,vWall.x))*(.86+.2*h1(floor(vPos.xz*.4)));`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.85,.2,glass);').replace('#include <normal_fragment_begin>', 'vec3 normal=normalize((viewMatrix*vec4(vNo,0.)).xyz), nonPerturbedNormal=normal; float faceDirection=1.;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=lit;');
  };
  const depth = new THREE.MeshDepthMaterial();
  depth.onBeforeCompile = s => { s.uniforms.uTiles = { value: tiles }; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${PLACE}`).replace('#include <begin_vertex>', `vec3 transformed;${MOVE('-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2])').replaceAll(/\bnormal\b/g, 'vec3(0.,1.,0.)')}`); };
  for (const { D, n, box, thin } of blocks) {
    const g = new THREE.InstancedBufferGeometry(); for (const k of ['position', 'normal', 'aPart']) g.setAttribute(k, new THREE.Float32BufferAttribute(...base[k])); g.setIndex(base.ix);
    const rows = new THREE.InstancedInterleavedBuffer(D, 11); if (!thin) rows.onUpload(freed); [['aAt', 4, 0], ['aBig', 4, 4], ['aCol', 2, 8], ['aSlot', 1, 10]].forEach(([k, s, o]) => g.setAttribute(k, new THREE.InterleavedBufferAttribute(rows, s, o)));
    g.instanceCount = n; g.boundingBox = new THREE.Box3(new THREE.Vector3(...box.slice(0, 3)), new THREE.Vector3(...box.slice(3))); g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
    // Lower levels: the rows are sorted by size, and distant blocks leave out the small houses at their end.
    const most = camera => { if (!Q.boxes || !thin) return n; const d = g.boundingBox.distanceToPoint(camera.position), R = Q.boxes[+(camera.fov < 50)]; return d < R * .5 ? n : Math.ceil(n * Math.max(Q.few, Math.min(1, (R * .5 / d) ** 1.5))); };
    const m = new THREE.Mesh(g, mat);
    if (thin) batches.push({ mesh: m, rows, D, most });
    m.onBeforeRender = m.onBeforeShadow = (r, s, camera) => {
      if (!thin || Q.n !== 2 || camera.fov < 50) g.instanceCount = most(camera);
    };
    m.customDepthMaterial = depth; m.castShadow = m.receiveShadow = true; m.renderOrder = .5; group.add(m);      // after the houses near by, before the ground
  }
  return { group, update: streetView(tiles, batches) };
}
