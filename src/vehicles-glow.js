import * as THREE from 'three';
import { Batch, EXTRA, ROUTE } from './vehicles.js';

// Soft shade under every vehicle, and at night: glare of the lamps and their light on the road.
export function makeGlow({ ctx, routes, small }) {
  const group = new THREE.Group(), night = ctx.uniforms.uNight, none = new Float32Array(EXTRA), M = new Float32Array(16);
  const quad = () => new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const flat = (frag, blend, extra = {}) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: blend, uniforms: { uNight: night }, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, ...extra,
    vertexShader: 'varying vec2 q; void main(){ q=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }', fragmentShader: `varying vec2 q; uniform float uNight; void main(){ ${frag} }` });
  const shade = new Batch(quad(), flat('vec2 a=abs(q); float d=1.-smoothstep(.45,1.,max(a.x,a.y)*.55+length(q)*.45); gl_FragColor=vec4(0.,0.,0.,d*mix(.5,.3,uNight));', THREE.NormalBlending), 700);
  const pool = new Batch(quad(), flat('float y=clamp((1.+q.y)*.5,0.,1.), w=mix(.16,.95,y), e=q.x/w; float a=exp(-e*e*3.2)*smoothstep(0.,.1,y)*pow(1.-y,1.5)*2.; gl_FragColor=vec4(vec3(1.,.86,.62)*a*.2*uNight,1.);', THREE.AdditiveBlending), 260);
  shade.mesh.renderOrder = 1; pool.mesh.renderOrder = 2; for (const b of [shade, pool]) { b.mesh.receiveShadow = false; group.add(b.mesh); }
  const lay = (v, w, l, ahead, up) => {                  // a flat quad under or before the vehicle, on the slope it stands on
    const m = v.m, fx = -m[8], fy = -m[9], fz = -m[10], h = Math.hypot(fx, fz) || 1; M[0] = -fz / h * w; M[2] = fx / h * w; M[4] = 0; M[5] = 1; M[8] = -fx * l; M[9] = -fy * l; M[10] = -fz * l; M[12] = m[12] + fx * ahead; M[13] = m[13] + fy * ahead + up; M[14] = m[14] + fz * ahead; M[15] = 1; return M;
  };
  // lamps as points: near ones written each frame, far ones on the same routes as their vehicles
  const SPOT = `float px=uHigh*size/max(-mv.z,1.), low=uHigh*.0062*size; vK=a*(px<low?1.5:1.); gl_PointSize=clamp(px,low,uHigh*.09);`;
  const point = (attr, body, uniforms) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uNight: night, uHigh: { value: 900 }, ...uniforms },
    vertexShader: `${attr} uniform float uNight,uHigh; varying float vK; varying vec3 vC; void main(){ float a=uNight, size=1.; vec3 at; ${body} vec4 mv=viewMatrix*vec4(at,1.); mv.xyz*=1.-min(.35/max(-mv.z,1.),.1); ${SPOT} gl_Position=projectionMatrix*mv; if(a<.01) gl_Position=vec4(2.,2.,2.,1.); }`,
    fragmentShader: 'varying float vK; varying vec3 vC; void main(){ vec2 q=gl_PointCoord*2.-1.; float d=length(q); if(d>1.) discard; float g=pow(1.-d,3.)*.55+exp(-d*d*34.)*1.6+.12*exp(-abs(q.y)*26.)*(1.-d); gl_FragColor=vec4(vC*g*vK,1.); }' });
  const LIT = `vec3 to=normalize(cameraPosition-at); float f=dot(to,dir); if(f>0.){ vC=vec3(1.,.88,.68)*2.2; size=.9; a*=.3+.7*smoothstep(.02,.5,f); } else { vC=vec3(1.,.07,.03)*1.3; size=.55; a*=.3+.7*smoothstep(.02,.4,-f); }`;
  const CAP = 1100, pg = new THREE.BufferGeometry(), pos = new THREE.BufferAttribute(new Float32Array(CAP * 3), 3), dir = new THREE.BufferAttribute(new Float32Array(CAP * 4), 4); for (const a of [pos, dir]) { a.setUsage(THREE.DynamicDrawUsage); a.span = { start: 0, count: 0 }; } pg.setAttribute('position', pos); pg.setAttribute('aDir', dir);
  const near = new THREE.Points(pg, point('attribute vec4 aDir;', `at=position; vec3 dir=aDir.xyz; bool fr=aDir.w>0.; vec3 to=normalize(cameraPosition-at); float f=dot(to,dir)*(fr?1.:-1.); a*=(f>0.?.3+.7*smoothstep(.02,.5,f):0.)*min(abs(aDir.w),1.); vC=fr?vec3(1.,.88,.68)*2.2:vec3(1.,.07,.03)*(.8+max(abs(aDir.w)-1.,0.)*2.); size=fr?.9:.55;`)); near.frustumCulled = false; near.renderOrder = 3; group.add(near);
  const A = routes.all, fg = new THREE.BufferGeometry(), run = new Float32Array(A.length * 4), st = new Float32Array(A.length * 4);
  A.forEach((v, i) => { run.set(v.slice(0, 4), i * 4); st.set([v[4], v[5], v[6], 0], i * 4); }); fg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(A.length * 3), 3)); fg.setAttribute('aRun', new THREE.BufferAttribute(run, 4)); fg.setAttribute('aState', new THREE.BufferAttribute(st, 4));
  const far = new THREE.Points(fg, point(`attribute vec4 aState; ${ROUTE}`, `float open, grow; mat4 m=route(open,grow); vec3 dir=-m[2].xyz; at=m[3].xyz+vec3(0.,.8,0.); ${LIT} a*=open; at+=dir*(f>0.?1.:-1.)*(aState.z>.5?2.2:.8); size*=1.+aState.z*.5;`, routes.link)); far.frustumCulled = false; far.renderOrder = 3; group.add(far);
  let n = 0; const add = (v, x, y, z, k) => { if (n >= CAP) return; const m = v.m; pos.array[n * 3] = m[12] + m[0] * x + m[4] * y - m[8] * z; pos.array[n * 3 + 1] = m[13] + m[1] * x + m[5] * y - m[9] * z; pos.array[n * 3 + 2] = m[14] + m[2] * x + m[6] * y - m[10] * z; dir.array[n * 4] = -m[8]; dir.array[n * 4 + 1] = -m[9]; dir.array[n * 4 + 2] = -m[10]; dir.array[n * 4 + 3] = k; n++; };
  return { group, shade,
    under(v, s) { shade.add(lay(v, s[1] + (v.car ? .7 : .35), s[0] + (v.car ? .6 : .2), 0, .035), none); },
    begin() { n = 0; pool.n = 0; },
    lamps(v, d, fade) {
      if (night.value < .02) return;
      const L = v.L, W = v.W * .74, r = -(fade + v.brake * fade), low = v.kind === 'bus' || v.kind === 'van' ? .85 : .74;
      if (v.kind === 'cyclo') return;
      if (v.car) { add(v, W, low, L, fade); add(v, -W, low, L, fade); add(v, W, low + .15, -L, r); add(v, -W, low + .15, -L, r); } else { add(v, 0, .84, .58, fade); add(v, 0, .72, -.86, r); }
      if (d < 330) pool.add(lay(v, v.car ? 7 : 4, v.car ? 17 : 12, L + (v.car ? 8.4 : 5.8), .05), none);
    },
    end(from) {
      shade.flush(from); pool.flush(); const on = night.value > .02; near.visible = on && n > 0; far.visible = on; pg.setDrawRange(0, n);
      if (on) { near.material.uniforms.uHigh.value = far.material.uniforms.uHigh.value = ctx.renderer.domElement.height * 1.1; for (const a of [pos, dir]) { a.span.count = n * a.itemSize; a.updateRanges.length = 0; a.updateRanges.push(a.span); a.needsUpdate = true; } }
    } };
}
