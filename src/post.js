import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

// Phản hồi màu phim kiến trúc (AgX Filmic) tách 3 chế độ: Chân thực (mặc định), Điện ảnh, Nguyên bản
export const PHOTO = `
  uniform float uGrade;
  vec3 photo(vec3 c){
    const mat3 I=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);
    const mat3 O=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);
    const mat3 A=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956), B=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
    const mat3 IA=I*A; c=IA*max(c,0.); c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);
    vec3 x=c*c, y=x*x; c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232;
    float pw = uGrade > 1.5 ? 1.42 : (uGrade > .5 ? 1.24 : 1.15);
    float sat = uGrade > 1.5 ? 1.42 : (uGrade > .5 ? 1.14 : 1.06);
    c=pow(max(c,0.),vec3(pw)); float l=dot(c,vec3(.2126,.7152,.0722)); c=max(l+(c-l)*sat,0.);
    c=clamp(B*pow(max(O*c,0.),vec3(2.2)),0.,1.);
    l=dot(c,vec3(.2126,.7152,.0722));
    vec3 coolTint = uGrade > .5 && uGrade < 1.5 ? vec3(.93,.985,1.065) : vec3(.965,.992,1.035);
    vec3 warmTint = uGrade > .5 && uGrade < 1.5 ? vec3(1.045,1.005,.945) : vec3(1.022,1.002,.974);
    float boost = uGrade > 1.5 ? 1.06 : 1.02;
    return clamp(c*mix(coolTint,warmTint,smoothstep(0.,.58,l))*boost,0.,1.);
  }`;
export const GRADE_UNIFORM = { value: 0 };

const VS = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
const LUM = 'float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }';

// HDR picture with MSAA, half-size contact shade, bloom, tone curve and edge smoothing.
export function makePost(renderer, scene, camera) {
  const quad = new FullScreenQuad(), size = new THREE.Vector2(), T = { value: null }, px = { value: new THREE.Vector2() }, lens = { value: new THREE.Vector4() };
  const mat = (fragmentShader, uniforms = {}, extra) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 vUv; ' + fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...extra });
  const rt = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...o });
  const main = rt({ depthBuffer: true, samples: 4 }), LV = 6;
  main.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
  const zt = rt({ type: THREE.FloatType, format: THREE.RedFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const small = { type: THREE.UnsignedByteType, format: THREE.RedFormat }, ao = [rt(small), rt(small)], glow = Array.from({ length: LV }, () => rt()), ldr = rt({ type: THREE.UnsignedByteType });

  const zm = mat(`uniform sampler2D t; uniform vec4 lens; void main(){ float d=texelFetch(t,ivec2(gl_FragCoord.xy)*2,0).r; gl_FragColor=vec4(d>=1.?1e6:lens.z*lens.w/(lens.w-d*(lens.w-lens.z))); }`, { t: { value: main.depthTexture }, lens });
  const am = mat(`uniform sampler2D z; uniform vec4 lens; uniform vec2 px; uniform float turn;
    float Z(vec2 u){ return textureLod(z,u,0.).r; }
    vec3 P(vec2 u){ u=(floor(u/px)+.5)*px; return vec3((u*2.-1.)*lens.xy,1.)*Z(u)*vec3(1.,1.,-1.); }
    void main(){
      vec3 p=P(vUv); float d=-p.z; if(d>2500.){ gl_FragColor=vec4(1.); return; }
      vec3 l=p-P(vUv-vec2(px.x,0.)),r=P(vUv+vec2(px.x,0.))-p,b=p-P(vUv-vec2(0.,px.y)),t=P(vUv+vec2(0.,px.y))-p;
      vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
      float R=clamp(.75+d*.011,.35,9.), k=R/(d*lens.y)*.5, s=0., a=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      k=min(k,.16); float asp=px.x/px.y, step0=max(px.y*1.5/k,.0);
      for(float i=0.;i<16.;i++){
        float f=(i+.5)/16.; f=max(f*f,step0*(.4+f)); float w=a+i*2.39996323; vec3 v=P(vUv+vec2(cos(w)*asp,sin(w))*f*k)-p;
        float q=dot(v,v); s+=max(dot(v,n)/sqrt(q+1e-6)-.03-d*.00009,0.)*max(1.-q/(R*R),0.);
      }
      gl_FragColor=vec4(pow(clamp(1.-s/16.*3.55,0.,1.),1.32));
    }`, { z: { value: zt.texture }, lens, px });
  const bm = mat(`uniform sampler2D t,z; uniform vec2 dir; void main(){ float c=textureLod(z,vUv,0.).r, s=texture2D(t,vUv).r, w=1.;
      for(int i=-3;i<4;i++){ if(i==0) continue; vec2 u=vUv+dir*float(i); float k=exp(-float(i*i)*.16)*max(0.,1.-abs(textureLod(z,u,0.).r-c)/(c*.012+.04)); s+=texture2D(t,u).r*k; w+=k; } gl_FragColor=vec4(s/w); }`, { t: { value: null }, z: { value: zt.texture }, dir: { value: new THREE.Vector2() } });
  const dm = mat(`uniform sampler2D t; uniform vec2 px; uniform float cut; ${LUM} vec3 g(vec2 o){ vec3 c=min(texture2D(t,vUv+o*px).rgb,vec3(24.)); if(cut>0.){ float l=lum(c); c*=smoothstep(cut*.6,cut*1.8,l)/(1.+l*.08); } return c; }
    void main(){ gl_FragColor=vec4(g(vec2(0.))*.25+(g(vec2(-1.))+g(vec2(1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.)))*.125+(g(vec2(-2.,0.))+g(vec2(2.,0.))+g(vec2(0.,2.))+g(vec2(0.,-2.)))*.0625,1.); }`, { t: { value: null }, px, cut: { value: 1 } });
  const um = mat(`uniform sampler2D t; uniform vec2 px; void main(){ vec3 s=texture2D(t,vUv).rgb*4.; for(int x=-1;x<2;x+=2)for(int y=-1;y<2;y+=2) s+=texture2D(t,vUv+vec2(x,y)*px).rgb*2.; s+=(texture2D(t,vUv+vec2(px.x*2.,0.)).rgb+texture2D(t,vUv-vec2(px.x*2.,0.)).rgb+texture2D(t,vUv+vec2(0.,px.y*2.)).rgb+texture2D(t,vUv-vec2(0.,px.y*2.)).rgb); gl_FragColor=vec4(s/16.*.8,1.); }`,
    { t: { value: null }, px }, { blending: THREE.AdditiveBlending, transparent: true });
  const fm = mat(`uniform sampler2D t,dt,a,z,g; uniform vec4 lens; uniform vec2 px; uniform float bloom,expo,gain; ${LUM} ${PHOTO}
    void main(){
      vec3 c=texture2D(t,vUv).rgb; float d=texture2D(dt,vUv).r;
      if(d<1.){ d=lens.z*lens.w/(lens.w-d*(lens.w-lens.z)); vec2 b=vUv/px-.5, f=fract(b); b=(floor(b)+.5)*px; float s=0., w=0.;
        for(int i=0;i<4;i++){ vec2 o=vec2(i&1,i>>1), u=b+o*px; float k=(o.x>0.?f.x:1.-f.x)*(o.y>0.?f.y:1.-f.y)/(.001+abs(textureLod(z,u,0.).r-d)/d)+1e-5; s+=texture2D(a,u).r*k; w+=k; }
        s/=w; float open=mix(1.,.45,smoothstep(.35,1.6,lum(c)*expo/gain));            // sunlight is not dimmed as much as skylight
        s=mix(1.,s,open*exp(-d*.0007)); c*=mix(vec3(s),vec3(1.),(1.-s)*vec3(.10,.05,.03)); }
      c+=texture2D(g,vUv).rgb*bloom; vec2 q=vUv-.5; c*=1.-dot(q,q)*.20; c=photo(c*expo);
      c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
      gl_FragColor=vec4(c+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.,lum(c));
    }`, { t: { value: main.texture }, dt: { value: main.depthTexture }, a: { value: ao[0].texture }, z: { value: zt.texture }, g: { value: glow[0].texture }, lens, px, bloom: { value: .05 }, expo: { value: 1 }, gain: { value: 1 }, uGrade: GRADE_UNIFORM });
  const xm = mat(`uniform sampler2D t; uniform vec2 px; void main(){
      vec4 m=texture2D(t,vUv); float a=texture2D(t,vUv+vec2(-.5,-.5)*px).a,b=texture2D(t,vUv+vec2(.5,-.5)*px).a,c=texture2D(t,vUv+vec2(-.5,.5)*px).a,d=texture2D(t,vUv+vec2(.5,.5)*px).a;
      float lo=min(m.a,min(min(a,b),min(c,d))),hi=max(m.a,max(max(a,b),max(c,d))); if(hi-lo<max(.045,hi*.13)){ gl_FragColor=vec4(m.rgb,1.); return; }
      vec2 v=vec2(-((a+b)-(c+d)),(a+c)-(b+d)); v=clamp(v/(min(abs(v.x),abs(v.y))+max((a+b+c+d)*.03125,.0078)),-6.,6.)*px;
      vec3 e=.5*(texture2D(t,vUv-v/6.).rgb+texture2D(t,vUv+v/6.).rgb); vec4 f=vec4(e*.5+.25*(texture2D(t,vUv-v*.5).rgb+texture2D(t,vUv+v*.5).rgb),0.);
      float l=dot(f.rgb,vec3(.2126,.7152,.0722)); gl_FragColor=vec4(l<lo||l>hi?e:f.rgb,1.); }`, { t: { value: ldr.texture }, px });

  function fit() {
    renderer.getDrawingBufferSize(size); const w = size.x, h = size.y, hw = w >> 1, hh = h >> 1;
    if (main.width === w && main.height === h) return;
    main.setSize(w, h); ldr.setSize(w, h); zt.setSize(hw, hh); ao.forEach(a => a.setSize(hw, hh)); glow.forEach((g, i) => g.setSize(Math.max(w >> i + 1, 2), Math.max(h >> i + 1, 2)));
  }
  const pass = (m, to) => { quad.material = m; renderer.setRenderTarget(to); quad.render(renderer); };
  const texel = t => px.value.set(1 / t.width, 1 / t.height);
  const every = [main, zt, ...ao, ...glow, ldr];
  return { fit, main, dispose() { main.depthTexture.dispose(); for (const t of every) t.dispose(); for (const m of [zm, am, bm, dm, um, fm, xm]) m.dispose(); quad.dispose(); }, render(expo, bloom, gain = 1) {       // gain: how much wider the lens is open than for the light itself; it must not make walls glow or lose their contact shade
    const auto = renderer.autoClear;
    renderer.setRenderTarget(main); renderer.render(scene, camera); renderer.autoClear = false;
    const y = Math.tan(camera.fov * Math.PI / 360) / camera.zoom; lens.value.set(y * camera.aspect, y, camera.near, camera.far);
    pass(zm, zt); texel(zt); pass(am, ao[0]);
    bm.uniforms.t.value = ao[0].texture; bm.uniforms.dir.value.set(px.value.x, 0); pass(bm, ao[1]);
    bm.uniforms.t.value = ao[1].texture; bm.uniforms.dir.value.set(0, px.value.y); pass(bm, ao[0]);
    dm.uniforms.cut.value = 1.15 * gain / expo;
    for (let i = 0; i < LV; i++) { const from = i ? glow[i - 1] : main; dm.uniforms.t.value = from.texture; texel(from); pass(dm, glow[i]); dm.uniforms.cut.value = 0; }
    for (let i = LV - 1; i; i--) { um.uniforms.t.value = glow[i].texture; texel(glow[i]); pass(um, glow[i - 1]); }
    fm.uniforms.expo.value = expo; fm.uniforms.bloom.value = bloom / gain; fm.uniforms.gain.value = gain; texel(zt); pass(fm, ldr);
    texel(ldr); pass(xm, null); renderer.autoClear = auto;
  } };
}

// Without after-effects, on a canvas that was opened without smooth edges: the finished picture is drawn to a smooth target and copied.
export function makePlain(renderer, scene, camera) {
  const size = new THREE.Vector2(), main = new THREE.WebGLRenderTarget(4, 4, { samples: 4, colorSpace: THREE.SRGBColorSpace }); main.isXRRenderTarget = true; main.texture.internalFormat = 'RGBA8';      // this is how three knows that tone and colour belong into it; without the format its smooth buffer and its texture differ and nothing is copied
  const quad = new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor=texture2D(t,vUv); }', uniforms: { t: { value: main.texture } }, depthTest: false, depthWrite: false, toneMapped: false }));
  return { main, fit() { renderer.getDrawingBufferSize(size); if (main.width !== size.x || main.height !== size.y) main.setSize(size.x, size.y); }, dispose() { main.dispose(); quad.material.dispose(); quad.dispose(); },
    render() { renderer.setRenderTarget(main); renderer.render(scene, camera); renderer.setRenderTarget(null); quad.render(renderer); } };
}
