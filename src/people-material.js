// How people look and how the graphics card moves them. One material serves everybody: colours, prints, face, hair and pose come per person.
import * as THREE from 'three';
import { keyed } from './quality.js';
import { MAT, clamp } from './people-body.js';

const { sin, cos, PI, hypot, abs, floor, max, min } = Math;
const hash = n => abs(sin(n * 91.17 + 3.3) * 43758.5453) % 1;

// Eight faces painted from the front (0.17 m wide, 0.23 m tall). The shader divides by the base tone, so any skin colour works.
const BASE = [200, 154, 122];
function faces() {
  const S = 256, c = document.createElement('canvas'); c.width = S * 4; c.height = S * 2;
  const g = c.getContext('2d'); g.fillStyle = `rgb(${BASE})`; g.fillRect(0, 0, c.width, c.height);
  //        woman, brow weight, eye size, lips, age, smile
  const F = [[1, .8, 1, '#b5534e', 0, .5], [1, .7, 1.04, '#c0504f', 0, 1], [1, .75, .96, '#a95c50', .9, .6], [0, 1.35, .95, '#a5644f', 0, .3], [0, 1.5, .92, '#a0604c', 0, .8], [0, 1.2, .9, '#955b4a', 1, .5], [1, .6, 1.2, '#c4655c', 0, 1], [0, .8, 1.18, '#b9665a', 0, .7]];
  F.forEach(([fem, brow, eye, lip, age, smile], k) => {
    g.save(); g.beginPath(); g.rect(k % 4 * S, (k >> 2) * S, S, S); g.clip();
    g.translate((k % 4 + .5) * S, (k >> 2) * S + S); g.scale(S / .17, -S / .23);   // metres, y up from the chin
    const blob = (x, y, rx, ry, col, a) => { g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, col); q.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); g.globalAlpha = a; g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
    for (const s of [-1, 1]) {
      blob(s * .043, .078, .024, .02, 'rgba(214,96,80,1)', k > 5 ? .42 : fem ? .3 : .16);
      blob(s * .031, .118, .024, .016, 'rgba(120,66,48,1)', .42);
      blob(s * .031, .1, .02, .008, 'rgba(130,74,60,1)', .25 + age * .3);
      blob(s * .0165, .098, .008, .022, 'rgba(120,70,50,1)', .25);
    }
    blob(0, .074, .02, .008, 'rgba(110,58,42,1)', .55); blob(0, .09, .006, .03, 'rgba(255,226,196,1)', .35); blob(0, .036, .02, .006, 'rgba(120,66,50,1)', .35);
    blob(0, .155, .05, .03, 'rgba(236,190,154,1)', .3);
    if (!fem && k < 6) blob(0, .035, .055, .035, 'rgba(110,90,84,1)', .28);
    for (const s of [-1, 1]) {
      g.save(); g.translate(s * .031, .1115); g.scale(s, 1);
      const w = .0148 * eye, h = .0052 * eye * (1 - age * .22), lid = () => { g.beginPath(); g.moveTo(-w, -.001); g.bezierCurveTo(-w * .5, h * 1.15, w * .45, h * 1.35, w, .0016); g.bezierCurveTo(w * .5, -h * .75, -w * .5, -h * .8, -w, -.001); };
      lid(); g.fillStyle = '#f1e9e2'; g.fill(); g.save(); lid(); g.clip();
      g.beginPath(); g.arc(0, .0008, .0058 * eye, 0, 7); g.fillStyle = '#2b1710'; g.fill(); g.beginPath(); g.arc(-.0018 * s, .0028, .0013, 0, 7); g.fillStyle = '#fff'; g.fill();
      g.fillStyle = 'rgba(40,20,15,.35)'; g.fillRect(-w, h * .35, w * 2, h); g.restore();
      g.lineCap = 'round'; g.strokeStyle = '#231411'; g.lineWidth = fem ? .0021 : .0014; g.beginPath(); g.moveTo(-w, -.001); g.bezierCurveTo(-w * .5, h * 1.15, w * .45, h * 1.35, w * (fem ? 1.12 : 1), fem ? .003 : .0016); g.stroke();
      g.strokeStyle = 'rgba(90,48,36,.55)'; g.lineWidth = .001; g.beginPath(); g.moveTo(-w * .8, .0042); g.bezierCurveTo(-w * .3, h * 1.7, w * .5, h * 1.8, w * 1.02, .0045); g.stroke();
      if (age) for (let i = 0; i < 3; i++) { g.strokeStyle = 'rgba(110,64,48,.45)'; g.lineWidth = .0008; g.beginPath(); g.moveTo(w * 1.15, .001 - i * .003); g.lineTo(w * 1.65, .004 - i * .005); g.stroke(); }
      g.strokeStyle = age ? '#6d6460' : '#2a1b16'; for (let i = 0; i < 16; i++) { const u = i / 15, x = -.013 + u * .031, y = .0125 + .0052 * sin(u * 2.5) - .001; g.globalAlpha = .75 - .3 * u; g.lineWidth = .0011 * brow; g.beginPath(); g.moveTo(x, y - .0013 * brow); g.lineTo(x + .0026, y + .0016 * brow); g.stroke(); }
      g.restore();
      blob(s * .0068, .0725, .0034, .002, 'rgba(60,26,18,1)', .9);
    }
    const w = .0205 + smile * .004, y = .0515, up = .0012 + smile * .0032;  // mouth
    g.fillStyle = lip; g.globalAlpha = fem ? .92 : .62;
    g.beginPath(); g.moveTo(-w, y + up); g.quadraticCurveTo(-w * .4, y + .0075, -.003, y + .0072); g.lineTo(0, y + .0062); g.lineTo(.003, y + .0072); g.quadraticCurveTo(w * .4, y + .0075, w, y + up); g.quadraticCurveTo(0, y - .019 + .004 * (fem ? 0 : 1), -w, y + up); g.fill(); g.globalAlpha = 1;
    if (smile > .75) { g.fillStyle = '#f4ede4'; g.beginPath(); g.moveTo(-w * .75, y + up * .7); g.quadraticCurveTo(0, y - .001, w * .75, y + up * .7); g.quadraticCurveTo(0, y - .0065, -w * .75, y + up * .7); g.fill(); }
    g.strokeStyle = '#5b2620'; g.lineWidth = .0013; g.beginPath(); g.moveTo(-w, y + up); g.quadraticCurveTo(0, y - up * .8, w, y + up); g.stroke();
    if (age) { g.strokeStyle = 'rgba(110,64,48,.4)'; g.lineWidth = .001; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * .017, .075); g.quadraticCurveTo(s * .03, .062, s * .03, .045); g.stroke(); } for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-.03, .148 + i * .008); g.quadraticCurveTo(0, .151 + i * .008, .03, .148 + i * .008); g.stroke(); } }
    g.restore();
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function folds() {                                       // a tiling height map of soft creases
  const N = 256, d = new Uint8Array(N * N), lat = (i, j, p, s) => hash((((i % p) + p) % p) * 3.1 + (((j % p) + p) % p) * 71.7 + s);
  const n = (x, y, p, s) => { const i = floor(x), j = floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (lat(i, j, p, s) * (1 - u) + lat(i + 1, j, p, s) * u) * (1 - v) + (lat(i, j + 1, p, s) * (1 - u) + lat(i + 1, j + 1, p, s) * u) * v; };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i / N, y = j / N, wx = n(x * 4, y * 4, 4, 1) * .7, wy = n(x * 4, y * 4, 4, 2) * .7;
    let v = 0, a = .6; for (const p of [4, 8, 16]) { v += a * (1 - abs(n(x * p + wx * p / 4, y * p + wy * p / 4, p, p) * 2 - 1)) ** 2.2; a *= .5; }
    d[j * N + i] = clamp(v * .8) * 255;
  }
  const t = new THREE.DataTexture(d, N, N, THREE.RedFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}

const VERT = `
uniform sampler2D uMoves;
attribute vec4 aBone; attribute vec2 aInfo; attribute vec3 aFem;
attribute vec4 iMove; // row of the pose, row of the pose before, how much of the second, seen 0..1
attribute vec4 iBody; // head size, girth, woman 0..1, seed
attribute vec4 iTint; // four packed colours: top, print, bottom, shoes and bag
attribute vec4 iLook; // skin, hair, options, prints and face
mat4 bonesAt(float b, float row){
  int x=int(b+.5)*3;
  #ifdef FINE
    float r=floor(row), f=row-r; int y=int(r);
    vec4 a=mix(texelFetch(uMoves,ivec2(x,y),0),texelFetch(uMoves,ivec2(x,y+1),0),f), c=mix(texelFetch(uMoves,ivec2(x+1,y),0),texelFetch(uMoves,ivec2(x+1,y+1),0),f), d=mix(texelFetch(uMoves,ivec2(x+2,y),0),texelFetch(uMoves,ivec2(x+2,y+1),0),f);
  #else
    int y=int(row+.5); vec4 a=texelFetch(uMoves,ivec2(x,y),0), c=texelFetch(uMoves,ivec2(x+1,y),0), d=texelFetch(uMoves,ivec2(x+2,y),0);
  #endif
  return transpose(mat4(a,c,d,vec4(0.,0.,0.,1.)));
}
mat4 poseAt(float row){ return bonesAt(aBone.x,row)*aBone.z+(aBone.z<.999?bonesAt(aBone.y,row)*(1.-aBone.z):mat4(0.)); }
vec3 unpack(float v){ vec3 c=vec3(floor(v/65536.),floor(mod(v,65536.)/256.),mod(v,256.))/255.; return pow(c,vec3(2.2)); }
bool shown(){ return aInfo.x<.5||mod(floor(iLook.z/exp2(aInfo.x)),2.)>.5; }
void person(inout vec3 p, inout vec3 n){
  if(!shown()){ p=vec3(0.); return; }
  p+=aFem*iBody.z;
  float head=(aBone.x==3.?aBone.z:0.)+(aBone.y==3.?1.-aBone.z:0.);
  p=mix(p,vec3(0.,1.44,-.005)+(p-vec3(0.,1.44,-.005))*iBody.x,head);
  if(aBone.w<2.5) p.xz+=n.xz*iBody.y*(1.-head)*step(.1,p.y);
  mat4 m=poseAt(iMove.x);
  if(iMove.z>.004) m=m*(1.-iMove.z)+poseAt(iMove.y)*iMove.z;
  p=(m*vec4(p,1.)).xyz; n=mat3(m)*n;
}`;

export function makeLooks(moves) {
  const uMoves = { value: moves }, uFace = { value: faces() }, uFolds = { value: folds() };
  const material = fine => {
    const m = new THREE.MeshStandardMaterial({ roughness: .85, side: THREE.DoubleSide });
    if (fine) m.defines = { ...m.defines, FINE: 1 };
    m.customProgramCacheKey = keyed('people' + fine);
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, { uMoves, uFace, uFolds });
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>${VERT}
        varying vec2 vCloth; varying float vAo, vSeen; varying vec3 vRest; flat varying vec3 vA, vB; flat varying vec4 vKind;`)
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=normal, placed=position; person(placed,objectNormal);')
        .replace('#include <begin_vertex>', `vec3 transformed=placed; vCloth=uv; vAo=aInfo.y; vSeen=iMove.w; vRest=position;
        float k=aBone.w, prints=iLook.w; vec3 skin=unpack(iLook.x); vA=skin; vB=vec3(1.); vKind=vec4(k,0.,mod(floor(prints/256.),16.),iBody.w);
        if(k==1.){ vA=unpack(iTint.x); vB=unpack(iTint.y); vKind.y=mod(prints,16.); }
        else if(k==2.){ vA=unpack(iTint.z); vB=unpack(iTint.y); vKind.y=mod(floor(prints/16.),16.); }
        else if(k==3.) vA=unpack(iLook.y); else if(k==4.) vA=mod(iTint.w,2.)<1.?vec3(.03):unpack(iTint.y)*.5+.05;
        else if(k==5.) vA=vec3(.66,.5,.28); else if(k==6.) vA=vec3(.8,.8,.78); else if(k==7.) vA=unpack(iTint.w);
        else if(k==8.) vA=vec3(.022,.022,.028); else if(k==10.) vA=vec3(.55); else if(k==11.) vA=vec3(.42,.27,.13); else if(k==12.) vA=vec3(1.); else if(k==13.) vA=vec3(.45);`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform sampler2D uFace, uFolds; varying vec2 vCloth; varying float vAo, vSeen; varying vec3 vRest; flat varying vec3 vA, vB; flat varying vec4 vKind;
        float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
        vec3 cloth(vec2 p,float kind,vec3 a,vec3 b){   // prints, p in metres on the cloth
          float w=fwidth(p.x)+fwidth(p.y), soft=clamp(w*18.,0.,1.);
          if(kind<.5) return a;
          if(kind<1.5) return mix(a,b,mix(smoothstep(.48,.52,abs(fract(p.y/.055)-.5)*2.),.5,soft));
          if(kind<2.5){ vec2 q=abs(fract(p/.05)-.5)*2.; float t=(smoothstep(.45,.5,q.x)+smoothstep(.45,.5,q.y))*.5; t+=.25*(smoothstep(.9,.95,q.x)+smoothstep(.9,.95,q.y)); return mix(a,b,mix(t,.5,soft)); }
          if(kind<3.5||(kind>5.5&&kind<6.5)){             // flowers, small or large
            float size=kind<3.5?.036:.075; vec2 q=p/size; q.x+=.5*mod(floor(q.y),2.); vec2 c=floor(q); q=fract(q)-.5; float r1=h2(c),r2=h2(c+7.); q+=(vec2(r1,r2)-.5)*.35;
            float an=atan(q.y,q.x)+r1*6., l=length(q), pet=.2+.1*cos(an*5.); float e=.02+w*10.; vec3 leaf=mix(a,vec3(.08,.25,.1),.6);
            vec3 col=mix(a,leaf,(1.-smoothstep(.0,e,abs(q.x*.6+q.y-.28)-.05))*step(l,.5)); col=mix(col,b,1.-smoothstep(pet-e,pet+e,l)); col=mix(col,vec3(.9,.65,.1),1.-smoothstep(.05,.05+e,l));
            return mix(col,mix(a,b,.3),clamp(w*9.,0.,1.)); }
          if(kind<4.5){ vec2 q=p/.032; q.x+=.5*mod(floor(q.y),2.); return mix(a,b,mix(1.-smoothstep(.2,.26,length(fract(q)-.5)),.2,soft)); }
          if(kind<5.5) return mix(a,b,mix(smoothstep(.62,.72,abs(fract(p.x/.026)-.5)*2.),.3,clamp(w*40.,0.,1.)));
          if(kind<7.5){                                   // a picture on the chest
            vec2 q=(vRest.xy-vec2(0.,1.2))/vec2(.085,.07); float r=step(.03,vRest.z)*step(max(abs(q.x),abs(q.y)),1.); vec2 g=floor((q+1.)*vec2(3.5,2.5)); float t=step(length(q-vec2(0.,.2)),.62)+step(abs(q.y+.75),.13)*step(abs(q.x),.8);
            return mix(a,b,r*clamp(t,0.,1.)); }
          if(kind<8.5){ float n=texture2D(uFolds,p*2.).r; return a*(.8+.35*n)*(.93+.14*h2(floor(p*600.))); } // denim
          float n=texture2D(uFolds,p*1.1).r+texture2D(uFolds,p*2.3+.4).r*.5;   // cloud print of the rented beach sets
          return mix(a,b,smoothstep(.5,.56+w*4.,n)); }
        vec3 bump(vec3 n,float hx,float hy){ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,n), r2=cross(n,sx); float d=dot(sx,r1); d*=float(gl_FrontFacing)*2.-1.; vec3 g=sign(d)*(hx*r1+hy*r2); return normalize(abs(d)*n-g); }`)
        .replace('#include <color_fragment>', `
        if(vSeen<.99){ float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); if(n>vSeen) discard; }
        float K=vKind.x; vec3 col=vA; vec2 cp=vCloth+vKind.w*3.7;
        if(K>.5&&K<2.5) col=cloth(cp,vKind.y,vA,vB);
        else if(K==3.){ float s=h2(floor(vec2(vCloth.x*260.,3.))); col*=.75+.5*s; }
        else if(K==5.){ float r=abs(fract(vCloth.y/.0145)-.5)*2.; col*=mix(.72+.35*smoothstep(.0,.5,r),.95,clamp(fwidth(vCloth.y)*90.,0.,1.))*(.92+.12*h2(vec2(floor(vCloth.x*120.),1.))); }
        else if(K==9.){ vec2 q=clamp(vCloth,.012,.988); vec3 t=texture2D(uFace,(vec2(mod(vKind.z,4.),1.-floor(vKind.z/4.))+q)*vec2(.25,.5)).rgb; col*=min(t/vec3(.578,.323,.195),vec3(2.6)); }
        else if(K==12.){ float r=vCloth.y; vec3 c=r<.4?vec3(.75,.3,.03):r<.7?vec3(.55,.03,.08):vec3(.28,.42,.05); vec3 e=r<.5?vec3(.75,.5,.05):vec3(.6,.05,.02); col=vCloth.x<.5?c:e; }
        diffuseColor.rgb=col*vAo*(gl_FrontFacing?1.:.55);`)
        .replace('#include <roughnessmap_fragment>', `float roughnessFactor=K==3.?.6:K==9.||K==0.?.56:K==8.||K==4.?.4:K==13.?.3:K==5.?.7:.88;`)
        .replace('#include <normal_fragment_maps>', fine ? `
        if(K>.5&&K<2.5){ vec2 q=vCloth*vec2(1.5,1.05)+vKind.w*5.1, dx=dFdx(q), dy=dFdy(q); float h=texture2D(uFolds,q).r, a=.0075; normal=bump(normal,(texture2D(uFolds,q+dx).r-h)*a,(texture2D(uFolds,q+dy).r-h)*a); }` : '')
        // a little light comes through skin and thin cloth, and hair shines
        .replace('#include <emissivemap_fragment>', '');
    };
    return m;
  };
  const depth = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
  depth.customProgramCacheKey = keyed('people depth');
  depth.onBeforeCompile = s => {
    s.uniforms.uMoves = uMoves;
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>${VERT}`).replace('#include <begin_vertex>', 'vec3 transformed=position, turned=normal; person(transformed,turned);');
  };
  return { near: material(true), far: material(false), depth };
}

const HOLD = ['iMove', 'iBody', 'iTint', 'iLook'];
// A batch: everybody who shares a wardrobe and a level of detail, drawn in one call.
export function makeBatch(geometry, material, depth, max, cast) {
  const mesh = new THREE.InstancedMesh(geometry, material, max);
  mesh.customDepthMaterial = depth; mesh.castShadow = cast; mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.count = 0; mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const M = mesh.instanceMatrix, A = HOLD.map(n => { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(THREE.DynamicDrawUsage); geometry.setAttribute(n, a); return a; }), all = [M, ...A];
  const m = M.array, [a0, a1, a2, a3] = A.map(a => a.array);
  let n = 0;
  return {
    mesh, get count() { return n; }, start() { n = 0; },
    add(p, seen, options) {
      if (n >= max) return; const o = n * 16, q = n * 4, s = p.size, c = cos(p.turn) * s, d = sin(p.turn) * s; n++;
      m[o] = c; m[o + 1] = 0; m[o + 2] = -d; m[o + 3] = 0; m[o + 4] = 0; m[o + 5] = s; m[o + 6] = 0; m[o + 7] = 0; m[o + 8] = d; m[o + 9] = 0; m[o + 10] = c; m[o + 11] = 0; m[o + 12] = p.x; m[o + 13] = p.y; m[o + 14] = p.z; m[o + 15] = 1;
      a0[q] = p.row; a0[q + 1] = p.row0; a0[q + 2] = p.mix; a0[q + 3] = seen; a1[q] = p.head; a1[q + 1] = p.girth; a1[q + 2] = p.fem; a1[q + 3] = p.seed;
      a2[q] = p.c0; a2[q + 1] = p.c1; a2[q + 2] = p.c2; a2[q + 3] = p.c3; a3[q] = p.skin; a3[q + 1] = p.hair; a3[q + 2] = options; a3[q + 3] = p.print;
    },
    end() { mesh.count = n; mesh.visible = n > 0; if (n) for (const a of all) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; } },
  };
}
