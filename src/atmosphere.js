import * as THREE from 'three';
import { makeSky, air, HAZE } from './sky.js';
import { sunAt } from './sun.js';
import { makePost, makePlain, PHOTO, GRADE_UNIFORM } from './post.js';
import { Q, S, changed, shadersFor, small } from './quality.js';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches, MOST = 3;      // shadow maps, each covering a wider ring; how many are used: quality.js

// Every material in the city is built from three's shader chunks, so haze, shadows and tone are changed there, once, for all.
const C = THREE.ShaderChunk;
const swap = (chunk, from, to) => { if (!C[chunk].includes(from)) throw new Error(`three changed: ${chunk}`); C[chunk] = C[chunk].replace(from, to); };
THREE.UniformsLib.fog.uAir = { value: air.a };
THREE.UniformsLib.fog.uGrade = GRADE_UNIFORM;
for (const s of Object.values(THREE.ShaderLib)) {
  if (s.uniforms.fogColor) s.uniforms.uAir = { value: air.a };
  if (s.uniforms) s.uniforms.uGrade = GRADE_UNIFORM;
}
// On the lightest level the haze is worked out at the corners of the triangles.
C.fog_pars_vertex = `#ifdef USE_FOG
 varying vec3 vAir;
 #if LEVEL > 1
 varying vec4 vHaze; ${HAZE}
 #endif
#endif`;
C.fog_vertex = `#ifdef USE_FOG
 vAir=mvPosition.xyz*mat3(viewMatrix);
 #if LEVEL > 1
 { float l=length(vAir); vec3 d=vAir/max(l,1e-4); vHaze=vec4(airColor(d),exp(-airDepth(l,cameraPosition.y,d.y))); }
 #endif
#endif`;
C.fog_pars_fragment = `#ifdef USE_FOG\n varying vec3 vAir; ${HAZE}\n #if LEVEL > 1\n varying vec4 vHaze;\n #endif\n#endif`;
// Haze is light, so it comes before the tone curve; three has it after, which without post made it far too dark.
C.tonemapping_fragment = `#ifdef USE_FOG
  #if LEVEL > 1
  gl_FragColor.rgb=mix(vHaze.rgb,gl_FragColor.rgb,vHaze.a);
  #else
  float airLen=length(vAir); vec3 airDir=vAir/max(airLen,1e-4); float airT=exp(-airDepth(airLen,cameraPosition.y,airDir.y));
  gl_FragColor.rgb=mix(airColor(airDir),gl_FragColor.rgb,airT);
  #endif
#endif
${C.tonemapping_fragment}`; C.fog_fragment = '';
swap('tonemapping_pars_fragment', 'vec3 CustomToneMapping( vec3 color ) { return color; }', `${PHOTO} vec3 CustomToneMapping( vec3 color ) { return photo( color*toneMappingExposure ); }`);
// All directional lights are one sun: each point takes the finest map that covers it, blended at the rim.
const pick = Array.from({ length: MOST }, (_, i) => `
  #if NUM_DIR_LIGHT_SHADOWS > ${i}
  if(left>0.){ vec3 c=vDirectionalShadowCoord[${i}].xyz; vec2 e=abs(c.xy-.5); float w=left*(1.-smoothstep(.44,.49,max(e.x,e.y)));
    if(w>0.){ c.z+=directionalLightShadows[${i}].shadowBias;
      #if TAPS > 1
      float s=0.; vec2 r=directionalLightShadows[${i}].shadowRadius/directionalLightShadows[${i}].shadowMapSize;
      for(int k=0;k<TAPS;k++) s+=texture(directionalShadowMap[${i}],vec3(c.xy+vogelDiskSample(k,TAPS,spin)*r,c.z)); sum+=w*s/float(TAPS);
      #else
      sum+=w*texture(directionalShadowMap[${i}],c);      // the card itself blends four texels
      #endif
      left-=w; } }
  #endif`).join('');
C.shadowmap_pars_fragment += `
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
  float cityShadow(){ float left=1., sum=0.;
  #if TAPS > 1
    float spin=interleavedGradientNoise(gl_FragCoord.xy)*PI2;
  #endif
  ${pick}
    return sum+left; }
#endif`;
swap('lights_fragment_begin', '#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )', `#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0 && defined( RE_Direct )
  DirectionalLight directionalLight=directionalLights[0]; getDirectionalLightInfo(directionalLight,directLight);
  if(receiveShadow) directLight.color*=cityShadow();
  RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#elif ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`);
// Lamps that are off (the flood on the statue and the head lamp by day) still are in the list: pass over them.
swap('lights_fragment_begin', 'spotLight = spotLights[ i ];', 'spotLight = spotLights[ i ]; if(spotLight.color.r>0.){');
C.lights_fragment_begin = C.lights_fragment_begin.replace(/(#if \( NUM_SPOT_LIGHTS > 0 \)[\s\S]*?RE_Direct\([^;]*;)/, '$1 }');

// The lightest level: one short highlight formula instead of the full one, no second bounce between facets.
swap('lights_physical_pars_fragment', 'vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );', `
  #if LEVEL > 1
  if(dotNL<=0.) return;
  vec3 hv=normalize(directLight.direction+geometryViewDir); float nh=saturate(dot(geometryNormal,hv)), lh=saturate(dot(directLight.direction,hv)), a2=pow4(material.roughness), dd=nh*nh*(a2-1.)+1.00001;
  reflectedLight.directSpecular+=irradiance*material.specularColorBlended*(RECIPROCAL_PI*a2/(dd*dd*max(.1,lh*lh)*(pow2(material.roughness)*4.+2.))); reflectedLight.directDiffuse+=irradiance*BRDF_Lambert(material.diffuseContribution)*.96; return;
  #endif
  vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );`);
swap('lights_physical_pars_fragment', 'vec3 singleScatteringDielectric = vec3( 0.0 );', `
  #if LEVEL > 1
  reflectedLight.indirectSpecular+=radiance*(material.specularColorBlended*material.dfg.x+material.specularF90*material.dfg.y); return;
  #endif
  vec3 singleScatteringDielectric = vec3( 0.0 );`);
swap('lights_physical_pars_fragment', 'vec3 singleScattering = vec3( 0.0 );', `
  #if LEVEL > 1
  reflectedLight.indirectDiffuse+=irradiance*BRDF_Lambert(material.diffuseContribution)*(1.-(material.specularColor*material.dfg.x+material.specularF90*material.dfg.y)); return;
  #endif
  vec3 singleScattering = vec3( 0.0 );`);

const BOUNCE = new THREE.Color(1.1, 1, .98), smooth = THREE.MathUtils.smoothstep, lerp = THREE.MathUtils.lerp;

// Sun, sky, shadows, haze and the final picture.
export function makeAtmosphere({ scene, camera, renderer, uniforms }) {
  renderer.toneMapping = THREE.CustomToneMapping; renderer.info.autoReset = false;
  const hemi = new THREE.HemisphereLight('#cfe6f5', '#a48f6c', 0), suns = Array.from({ length: MOST }, () => {
    const l = new THREE.DirectionalLight('#fff', 0); l.shadow.autoUpdate = false; l.mid = new THREE.Vector3(1e9, 0, 0); scene.add(l, l.target); return l;
  }), sun = suns[0];
  scene.add(hemi);
  const sky = makeSky({ renderer, small, still, town: [-200, -300] }); let post = null, flat_ = null;
  const edged = renderer.getContext().getContextAttributes().antialias;                  // without it a picture without after-effects needs its own smooth target
  // three would give every map a colour picture that nobody reads: one byte a dot instead of four.
  function room(s, n) {
    s.mapSize.set(n, n); if (s.map?.width === n) return; s.map?.dispose(); const d = new THREE.DepthTexture(n, n, THREE.UnsignedIntType); d.format = THREE.DepthFormat; d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter;
    s.map = new THREE.WebGLRenderTarget(n, n, { format: THREE.RedFormat, depthTexture: d });
  }
  function fitted() {
    if (Q.post) { flat_?.dispose(); flat_ = null; post ??= makePost(renderer, scene, camera); } else { post?.dispose(); post = null; if (!edged) flat_ ??= makePlain(renderer, scene, camera); }
    (post ?? flat_)?.fit();
    suns.forEach((l, i) => { const on = l.visible = l.castShadow = i < Q.shadows; if (!on) { l.shadow.map?.dispose(); l.shadow.map = null; } else room(l.shadow, Q.map[i]); l.shadow.radius = Q.soft[i] ?? 1; l.half = 0; });
  }
  scene.add(sky.dome);

  const dir = new THREE.Vector3(), moon = new THREE.Vector3(.31, .9, .42).normalize(), beam = new THREE.Vector3(0, 1, 0), night = new THREE.Color('#b4c6ec'), lamps = new THREE.Color('#ffbe85');
  let expo = 1, gain = 1, open = -1, wide = 1, bloom = .05, turned = true;
  function setTime(t) {
    dir.set(...sunAt(t));
    const dark = uniforms.uNight.value = THREE.MathUtils.clamp((.1 - dir.y) / .13, 0, 1), deep = smooth(-dir.y, .02, .16);
    sky.set(dir, moon, smooth(-dir.y, -.04, .14));
    const L = sky.light.sun, top = Math.max(L.r, L.g, L.b), byMoon = top < .02;             // sun and moon change over when neither shines
    if (byMoon) { sun.color.copy(night); sun.intensity = .3 * deep; beam.copy(moon); }
    else { sun.color.copy(L).multiplyScalar(1 / top); sun.intensity = top; beam.copy(dir); beam.y = Math.max(beam.y, .05); beam.normalize(); }
    const day = smooth(dir.y, -.06, .2);                                                       // walls, awnings and bright clouds throw warm light back into the shade of a street: photographs show it nearly grey
    hemi.color.copy(sky.light.sky).multiplyScalar(1 / Math.max(sky.light.sky.g, 1e-4)).lerp(BOUNCE, day); hemi.intensity = lerp(.12, 1.0, day) * Math.min(sky.light.sky.g, 1) + .15 * deep;
    hemi.color.lerp(lamps, deep); hemi.groundColor.set('#a48f6c').multiplyScalar(1 - .6 * day).lerp(lamps, deep);     // at night the town lights itself a little
    scene.environmentIntensity = lerp(1.05, .6, day);
    gain = lerp(1, lerp(2.6, 1.9, smooth(dir.y, .2, .6)), day); expo = lerp(lerp(1.75, 2.0, 1 - smooth(dir.y, .0, .45)), 1.75, deep); bloom = lerp(.035, .1, dark);   // as a camera would open for a street, measured on photographs
    turned = true;
  }

  const X = new THREE.Vector3(), Y = new THREE.Vector3(), want = new THREE.Vector3(), look = new THREE.Vector3();
  let frame = 0, asked = 0, fresh = 0;
  // Rings follow the view. They move in whole texels and only when the view has left their middle, so edges do not crawl.
  function follow(target) {
    frame++; camera.getWorldDirection(look); let wide = false;
    const d = camera.position.distanceTo(target), flat = THREE.MathUtils.clamp(d, 34, 1500);
    X.set(-beam.z, 0, beam.x).normalize(); Y.crossVectors(beam, X);
    const N = Q.shadows; if (asked && !--fresh) { asked = 0; for (let i = 0; i < N; i++) suns[i].stale = true; }
    for (let i = 0; i < N; i++) {
      const l = suns[i], s = l.shadow, c = s.camera, MAP = Q.map[i], r = i === N - 1 ? THREE.MathUtils.clamp(d * 1.5, Q.n < 2 ? 3300 : d < 70 ? 900 : 1400, Q.n < 2 ? 9000 : 6000) : Math.min(flat * Q.rings[i], 3300), half = Math.max(2 ** (Math.round(Math.log2(r) * 2) / 2), 32), grew = half > l.half || half < l.half * .6;
      if (d < 70) want.copy(camera.position).addScaledVector(look, half * .62); else want.copy(target);
      const away = want.distanceTo(l.mid) > l.half * (i ? i < N - 1 ? .14 : .16 : Q.n < 2 ? .08 : .14), beat = Q.due[i === N - 1 ? Q.due.length - 1 : i], due = Q.n === 0 ? i === N - 1 ? frame % 90 === 40 : frame % (beat * (d > 300 ? 4 : 1)) === 0 : l.stale || beat && d < 300 && frame % beat === 0;   // from high up nothing moves fast
      if (grew) { l.half = half; c.left = c.bottom = -half; c.right = c.top = half; l.back = Math.max(4500, half * 1.3); c.near = 10; c.far = l.back * 2; c.updateProjectionMatrix(); s.normalBias = half * 2 / MAP * 1.6; s.bias = -half * 2 / MAP * .6 / c.far; }
      if (wide && !grew) continue;
      if (grew || away || turned && (i < 2 || frame % 4 === 0) || due) {
        wide = i > 0; l.stale = false;
        if (grew || away || turned) {
          const cell = l.half * 2 / MAP; l.mid.copy(want);
          l.target.position.copy(want).addScaledVector(X, Math.round(want.dot(X) / cell) * cell - want.dot(X)).addScaledVector(Y, Math.round(want.dot(Y) / cell) * cell - want.dot(Y));
          l.position.copy(l.target.position).addScaledVector(beam, l.back);
        }
        s.needsUpdate = true;
        if (i === N - 1) turned = false;
      }
    }
    sky.dome.position.copy(camera.position);
  }
  // Has the shaders of a group built beside the pictures, those for its shadows too; linked on first use they would stop everything for a moment.
  // The programs depend on the reflections, on where they draw to and, for shadows, on a scene without haze.
  const back = { [THREE.FrontSide]: THREE.BackSide, [THREE.BackSide]: THREE.FrontSide, [THREE.DoubleSide]: THREE.DoubleSide }, plain = new Map(), spot = new THREE.WebGLRenderTarget(1, 1), bare = Object.create(scene, { fog: { value: null }, environment: { value: null } });
  function depthOf(o, m) {
    let d = o.customDepthMaterial; if (!d) { const cut = m.map && m.alphaTest > 0, k = [m.side, cut && m.map.channel, o.isInstancedMesh, !!o.instanceColor].join(); d = plain.get(k); if (!d) { d = new THREE.MeshDepthMaterial(); if (cut) { d.map = m.map; d.alphaTest = m.alphaTest; } plain.set(k, d); } }
    d.side = m.shadowSide ?? back[m.side]; return d;
  }
  function warm(g) {
    if (!scene.environment) sky.update(.3, scene, camera.position);
    const old = renderer.getRenderTarget(), casts = []; g.traverse(o => { if (o.isMesh && o.castShadow) for (const m of [o.material].flat()) casts.push(Object.create(o, { material: { value: depthOf(o, m) } })); });
    renderer.setRenderTarget((post ?? flat_)?.main ?? null); const seen = renderer.compileAsync(g, camera, scene);
    renderer.setRenderTarget(spot); const dark = renderer.compileAsync({ traverse: f => casts.forEach(f), traverseVisible() {} }, camera, bare);
    renderer.setRenderTarget(old); return Promise.all([seen, dark]);
  }
  // Another level: its programs are linked beside the running pictures, on stand-ins for the materials; then everything changes over between two frames.
  const once = m => { const o = Object.create(m, { _listeners: { value: {}, writable: true } }); return o; };
  async function change(level) {
    const was = S.at, all = new Map(), casts = [], shows = [], twin = m => { let t = all.get(m); if (!t) all.set(m, t = once(m)); return t; };
    scene.traverse(o => { if (!o.material) return; const ms = [o.material].flat(); for (const m of ms) shows.push(Object.create(o, { material: { value: twin(m) } })); if (o.isMesh && o.castShadow) for (const m of ms) casts.push(Object.create(o, { material: { value: twin(depthOf(o, m)) } })); });
    const lamps = []; scene.traverse(o => { if (o.isLight && !suns.includes(o) && o.visible) lamps.push(o); }); suns.forEach((l, i) => { if (i < level.shadows) lamps.push(Object.create(l, { castShadow: { value: true } })); });
    const lit = Object.create(scene, { traverseVisible: { value: f => lamps.forEach(f) } }), list = a => ({ traverse: f => a.forEach(f), traverseVisible() {} }), old = renderer.getRenderTarget(), aim = level.post ? spotHdr : edged ? null : spotLdr;
    let ready; shadersFor(level);
    try { renderer.setRenderTarget(aim); const a = renderer.compileAsync(list(shows), camera, lit); renderer.setRenderTarget(spot); const b = renderer.compileAsync(list(casts), camera, Object.create(bare)); ready = Promise.all([a, b]); } finally { shadersFor(was); renderer.setRenderTarget(old); }
    await Promise.race([ready, new Promise(r => setTimeout(r, 20000))]);
    shadersFor(level); Object.assign(Q, level); renderer.setRenderTarget(null); fitted(); turned = true;
    const done = new Set(); scene.traverse(o => { for (const m of [o.material ?? [], o.customDepthMaterial ?? []].flat()) if (!done.has(m)) { done.add(m); m.needsUpdate = true; } }); for (const m of plain.values()) m.needsUpdate = true;
    for (const f of changed) f(); setTimeout(() => { for (const t of all.values()) t.dispose(); }, 8000);      // the real materials hold the programs by then
  }
  const spotHdr = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }), spotLdr = Object.assign(new THREE.WebGLRenderTarget(1, 1, { samples: 4, colorSpace: THREE.SRGBColorSpace }), { isXRRenderTarget: true }); spotLdr.texture.internalFormat = 'RGBA8';
  fitted();
  return { sun, hemi, sky: sky.dome, setTime, follow, warm, change, resize() { (post ?? flat_)?.fit(); },
  touched() { if (!asked) { asked = 1; fresh = 40; } },    // something that throws a shadow came or went: draw the resting maps once more, soon
  render(dt) {
    renderer.info.reset(); sky.update(dt, scene, camera.position);
    const above = camera.fov < 50 ? 1 : 0; open = open < 0 ? above : open + (above - open) * Math.min(dt * 1.5, 1);      // over the town and the sea everything lies in the sun: a smaller opening than down in a street
    wide = lerp(gain, 1 + (gain - 1) * .4, open); renderer.toneMappingExposure = expo * wide;
    if (post) post.render(expo * wide, bloom, wide); else if (flat_) flat_.render(); else renderer.render(scene, camera);
  } };
}
