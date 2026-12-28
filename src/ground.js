// The ground material, shared by the terrain and the raised pavements, so both look the same wherever they meet.
// Each pixel asks the road field (roads.js) where it is, then picks real materials from a texture array.
import * as THREE from 'three';
import { CELL, LAID, MAXG, KERB, STAMP, SGRID, BOX, ROUND, STRIPE, hash } from './roads.js';
import { empty, freeAfterUpload, write, writePicture } from './textures.js';
import { COVER } from './cover.js';
import { REAL_ROWS } from './streets-real.js';
import { BORN, Q, S, keyed } from './quality.js';

// layer sizes in metres; the last value is the mean colour, shown until the picture has loaded
const LAYERS = [[3, 120, 120, 120], [2.6, 99, 100, 96], [3.2, 148, 146, 142], [1.05, 117, 121, 117], [1.6, 150, 148, 142], [1.7, 96, 109, 48],
  [2.6, 123, 105, 81], [3.1, 181, 158, 113], [3.5, 156, 139, 110], [2.6, 118, 98, 72], [6.5, 82, 80, 69], [2.9, 130, 128, 78]];

// Until a layer's picture has arrived the shader uses its mean colour (uHave = number of layers that are there).
function arrays(small, renderer, have) {
  const N = [1024, 512, 256][BORN.n], n = LAYERS.length;
  const make = space => {
    const t = new THREE.DataArrayTexture(null, N, N, n);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = true; t.anisotropy = small ? 4 : 8; t.colorSpace = space; return empty(renderer, t);
  };
  const tCol = make(THREE.SRGBColorSpace), tNor = make(THREE.NoColorSpace);
  (async () => {                                         // one picture at a time, each uploaded alone, so no frame is held up
    for (let i = 0; i < n; i++) {
      for (const [k, t] of [['c', tCol], ['n', tNor]]) {
        const r = await fetch(`${import.meta.env.BASE_URL}tex/streets/${i}${k}.webp`); if (!r.ok) throw new Error(i + k);
        const img = await createImageBitmap(await r.blob(), { resizeWidth: N, resizeHeight: N, colorSpaceConversion: 'none' });
        await new Promise(requestAnimationFrame); writePicture(renderer, t, img, i); img.close();
      }
      have.value = i + 1;
    }
  })().catch(e => console.warn('ground texture', e.message));
  return { tCol, tNor };
}

// Four independent channels of smooth noise that repeat without a seam.
function noiseTexture() {
  const N = 256, d = new Uint8Array(N * N * 4), s = t => t * t * (3 - 2 * t);
  for (let c = 0; c < 4; c++) for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    let v = 0, a = .5;
    for (let o = 0, f = 8; o < 4; o++, f *= 2, a *= .5) {
      const x = i * f / N, y = j * f / N, u = x | 0, w = y | 0, p = s(x - u), q = s(y - w), h = (m, n) => NOISE[(m % f) + (n % f) * 61 + o * 977 + c * 3571 & 8191];
      v += a * ((h(u, w) * (1 - p) + h(u + 1, w) * p) * (1 - q) + (h(u, w + 1) * (1 - p) + h(u + 1, w + 1) * p) * q);
    }
    d[(j * N + i) * 4 + c] = Math.min(Math.max((v / .9375 - .5) * 1.7 + .5, 0), 1) * 255;
  }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}
const NOISE = Float32Array.from({ length: 8192 }, (_, i) => hash(i, 3));

// Painted things lying on the ground, one layer each (see STAMP).
function decoTexture() {
  const N = 256, names = Object.keys(STAMP), out = new Uint8Array(N * N * 4 * names.length);
  const c = document.createElement('canvas'); c.width = c.height = N;
  const g = c.getContext('2d', { willReadFrequently: true });
  let seed = 1; const R = () => hash(seed++, 7.7);
  const blob = (x, y, r, rough, col) => { g.fillStyle = col; g.beginPath(); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, q = r * (1 - rough * R()); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); };
  const ragged = (x, y, w, h, k, col) => { g.fillStyle = col; g.beginPath(); for (let i = 0; i < 80; i++) { const t = i / 20, s = t | 0, f = t - s, e = R() * k; g.lineTo(...[[x + w * f, y + e], [x + w - e, y + h * f], [x + w - w * f, y + h - e], [x + e, y + h - h * f]][s]); } g.fill(); };
  const speck = (n, a, box = [8, 8, N - 16, N - 16]) => { for (let i = 0; i < n; i++) { g.fillStyle = R() > .5 ? `rgba(200,196,188,${a})` : `rgba(12,12,12,${a})`; g.fillRect(box[0] + R() * box[2], box[1] + R() * box[3], 1 + R() * 2, 1 + R() * 2); } };
  const arrow = turn => {
    g.fillStyle = 'rgba(232,230,222,.92)'; g.fillRect(10, 117, 150, 22);
    g.beginPath(); g.moveTo(246, 128); g.lineTo(158, 78); g.lineTo(158, 178); g.fill();
    if (turn) { g.save(); g.translate(0, 128); g.scale(1, turn); g.fillRect(60, 0, 22, 62); g.beginPath(); g.moveTo(71, 122); g.lineTo(28, 58); g.lineTo(114, 58); g.fill(); g.restore(); }
    g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(0,0,0,${R() * .7})`; g.fillRect(R() * N, R() * N, 1 + R() * 7, 1 + R() * 3); } g.globalCompositeOperation = 'source-over';
  };
  const DRAW = {
    manhole() {
      ragged(6, 6, 244, 244, 5, 'rgba(112,110,104,.95)'); speck(500, .3);
      g.fillStyle = '#26241f'; g.beginPath(); g.arc(128, 128, 98, 0, 7); g.fill(); g.fillStyle = '#59524a'; g.beginPath(); g.arc(128, 128, 92, 0, 7); g.fill();
      g.save(); g.clip(); for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { g.fillStyle = (i + j) % 2 ? '#7c7266' : '#6d6459'; g.fillRect(34 + i * 21, 34 + j * 21, 14, 14); g.fillStyle = '#39342e'; g.fillRect(34 + i * 21, 47 + j * 21, 15, 3); } g.restore();
      g.strokeStyle = '#7d7468'; g.lineWidth = 5; g.beginPath(); g.arc(128, 128, 80, 0, 7); g.stroke();
      g.fillStyle = '#14120f'; g.fillRect(62, 120, 16, 10); g.fillRect(178, 120, 16, 10);
    },
    cover() {                                            // the usual hẻm drain cover: a concrete slab in a steel frame
      g.fillStyle = '#4b463f'; g.fillRect(6, 6, 244, 244); g.fillStyle = '#171512'; g.fillRect(17, 17, 222, 222);
      g.fillStyle = '#8f8c84'; g.fillRect(22, 22, 212, 212); g.save(); g.beginPath(); g.rect(22, 22, 212, 212); g.clip(); for (let i = 0; i < 16; i++) blob(R() * N, R() * N, 20 + R() * 40, .5, `rgba(${R() > .5 ? '60,56,48' : '176,172,160'},.16)`); speck(700, .25); g.restore();
      g.strokeStyle = '#2a2723'; g.lineWidth = 7; for (const x of [70, 186]) { g.beginPath(); g.arc(x, 128, 13, 0, 7); g.stroke(); }
    },
    drain() {
      g.fillStyle = '#7f7c74'; g.fillRect(3, 3, 250, 250); g.fillStyle = '#57514a'; g.fillRect(14, 22, 228, 212); g.fillStyle = '#0c0b0a';
      for (let i = 0; i < 11; i++) g.fillRect(24 + i * 19.4, 36, 11, 184); g.fillStyle = '#57514a'; g.fillRect(14, 120, 228, 16);
      for (let i = 0; i < 9; i++) blob(20 + R() * 216, 30 + R() * 190, 7, .6, ['#8a6a34', '#6d4c26', '#7b7a40'][i % 3]);
    },
    oil() { for (let i = 0; i < 9; i++) { const x = 128 + (R() - .5) * 90, y = 128 + (R() - .5) * 90, r = 20 + R() * 60, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(14,13,12,.42)'); q.addColorStop(.6, 'rgba(18,17,15,.2)'); q.addColorStop(1, 'rgba(20,18,16,0)'); g.fillStyle = q; g.fillRect(0, 0, N, N); } },
    patch() { ragged(5, 5, 246, 246, 9, 'rgba(60,60,60,.8)'); ragged(12, 12, 232, 232, 7, 'rgba(92,92,91,.9)'); speck(1500, .3, [14, 14, 226, 226]); },
    trench() { ragged(2, 14, 252, 228, 12, 'rgba(70,68,65,.8)'); ragged(3, 28, 250, 200, 14, 'rgba(122,119,112,.9)'); speck(1700, .3, [4, 30, 246, 196]); for (let i = 0; i < 9; i++) blob(R() * N, 40 + R() * 180, 14 + R() * 22, .6, 'rgba(50,48,45,.35)'); },
    ahead() { arrow(0); }, left() { arrow(-1); }, right() { arrow(1); },
    pit() {                                              // the raised cement rim is painted, the soil lies inside it
      g.fillStyle = '#8b877e'; g.fillRect(3, 3, 250, 250); g.fillStyle = '#b3aea3'; g.fillRect(8, 8, 240, 232); speck(500, .2);
      g.fillStyle = '#241b13'; g.fillRect(36, 36, 184, 184); g.fillStyle = '#5b452f'; g.fillRect(36, 50, 184, 170);
      for (let i = 0; i < 90; i++) blob(42 + R() * 172, 56 + R() * 158, 3 + R() * 9, .5, ['#48351f', '#6f5638', '#7d6446', '#5b6a30', '#8c5a2c'][i % 5]);
    },
    roundPit() {
      for (const [r, color] of [[126, '#8b877e'], [119, '#b3aea3'], [97, '#241b13'], [91, '#5b452f']]) {
        g.fillStyle = color; g.beginPath(); g.arc(128, 128, r, 0, 2 * Math.PI); g.fill();
      }
    },
    seal() {                                             // cracks filled with tar
      g.lineCap = g.lineJoin = 'round';
      for (let k = 0; k < 5; k++) { let x = 20 + R() * 40, y = 30 + k * 46 + R() * 20; g.strokeStyle = `rgba(18,18,18,${.45 + R() * .3})`; g.lineWidth = 1.2 + R() * 2.6; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 16; i++) { x += 6 + R() * 10; y += (R() - .5) * 26; if (y < 12 || y > 244 || x > 240) break; g.lineTo(x, y); } g.stroke(); }
    },
    rumble() {
      g.fillStyle = 'rgba(239,188,67,.89)';
      for (let x = 5; x < 250; x += 36) g.fillRect(x, 3, 29, 250);
    },
    stop() { g.fillStyle = 'rgba(224,222,207,.86)'; g.fillRect(6, 2, 244, 252); },
    crossing() { g.fillStyle = 'rgba(224,222,207,.79)'; for (let y=6; y<250; y+=19) g.fillRect(4,y,248,9); },
    gore() {
      g.save(); g.strokeStyle = 'rgba(225,224,214,.87)'; g.lineWidth = 6;
      g.beginPath(); g.moveTo(6,128); g.lineTo(248,9); g.lineTo(248,247); g.closePath(); g.stroke(); g.clip();
      for (let x=45; x<270; x+=35) { g.beginPath(); g.moveTo(x-22,0); g.lineTo(x+22,256); g.stroke(); }
      g.restore();
    },
    hatch() {
      g.save(); g.strokeStyle = 'rgba(222,174,59,.78)'; g.lineWidth = 3;
      g.strokeRect(3,7,250,242);
      for (let i=0;i<7;i++) for (const y of [8,248]) { g.beginPath(); g.moveTo(3+i*36,y); g.lineTo(39+i*36,256-y); g.stroke(); }
      g.restore();
    },
    leaves() {
      for (let i = 0; i < 34; i++) { const x = 14 + R() * 228, y = 14 + R() * 228; g.save(); g.translate(x, y); g.rotate(R() * 7); const s = 3 + R() * 4; g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(1, 1.5, s * 1.4, s * .72, 0, 0, 7); g.fill(); g.fillStyle = ['#a35a24', '#b98a35', '#7d3f1c', '#7c8236', '#9a7b42', '#8f2f1c'][R() * 6 | 0]; g.beginPath(); g.ellipse(0, 0, s * 1.4, s * .7, 0, 0, 7); g.fill(); g.restore(); }
    },
  };
  names.forEach((k, i) => {
    g.clearRect(0, 0, N, N); g.globalAlpha = 1; DRAW[k]();
    const d = g.getImageData(0, 0, N, N).data;           // premultiplied, so that far mip levels get no dark rims
    for (let p = 0; p < d.length; p += 4) { const a = d[p + 3] / 255; for (let q = 0; q < 3; q++) d[p + q] *= a; }
    out.set(d, i * N * N * 4);
  });
  const t = new THREE.DataArrayTexture(out, N, N, names.length);
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
  return t;
}

const HEAD = `
varying vec3 vP, vN, vRel;
uniform highp sampler2D tSeg; uniform highp usampler2D tCell, tList; uniform ivec3 uBelow; uniform sampler2D uTiles; uniform vec4 uTileGrid; uniform int uHave;
uniform highp sampler2DArray tCol, tNor, tDeco, tCover, tFine; uniform sampler2D tNoise; uniform vec4 uGrid; uniform ivec2 uCells; uniform vec4 uReal[${REAL_ROWS.length}], uPave[${LAID * 4}];
const float SIZE[12]=float[12](${LAYERS.map(l => l[0].toFixed(2)).join(',')});
const vec3 MEAN[12]=vec3[12](${LAYERS.map(([, ...c]) => `vec3(${c.map(v => ((v / 255) ** 2.2).toFixed(3))})`).join(',')});
vec2 gx, gy; vec3 mC; vec2 mN; float mH;                 // pixel footprint; last material read: colour, slope, height
float foot(vec2 d){ return abs(dot(gx,d))+abs(dot(gy,d))+1e-4; }
// share of a pixel of width w covered by the band a..b; thin lines fade instead of flickering
float band(float x,float a,float b,float w){ return clamp((min(x+.5*w,b)-max(x-.5*w,a))/w,0.,1.); }
float dash(float x,float len,float gap,float w){ float p=len+gap, q=abs(fract(x/p)-.5)*p; return mix(clamp((q-(p-len)*.5)/w+.5,0.,1.),len/p,smoothstep(.4,1.2,w/p)); }
float h1(float n){ return fract(sin(n*127.1+3.7)*43758.5453); }
void plain(int l,vec2 p,vec2 u){                         // u = direction of the picture's x axis
  float s=1./SIZE[l]; mat2 m=mat2(u.x,-u.y,u.y,u.x); vec3 q=vec3(p*s,float(l)); vec2 a=m*gx*s,b=m*gy*s;
  if(l>=uHave){ mC=MEAN[l]; mN=vec2(0.); mH=.5; return; }
#if LEVEL > 1
  mC=textureGrad(tCol,q,a,b).rgb; mN=vec2(0.); mH=clamp(.5+(mC.g/max(MEAN[l].g,.02)-1.)*.6,0.,1.); return;      // no slopes; bright grains stand for high ones
#endif
  mC=textureGrad(tCol,q,a,b).rgb; vec3 n=textureGrad(tNor,q,a,b).rgb; mH=n.b; n.xy=n.xy*2.-1.; n.y=-n.y; mN=n.x*u+n.y*vec2(-u.y,u.x);
}
void mat(int l,vec2 p){                                  // two shifted copies, mixed by slow noise, hide the repeat
#if LEVEL > 0
  plain(l,p,vec2(1.,0.));
#else
  if(l>=uHave){ mC=MEAN[l]; mN=vec2(0.); mH=.5; return; }
  float s=1./SIZE[l], k=texture(tNoise,p*.0137).a*8., i=floor(k), f=k-i; vec2 a=gx*s, b=gy*s;
  vec3 q=vec3(p*s+sin(vec2(3.,7.)*i)*.5,float(l)), r=vec3(p*s+sin(vec2(3.,7.)*(i+1.))*.5,float(l));
  vec3 c=textureGrad(tCol,q,a,b).rgb, d=textureGrad(tCol,r,a,b).rgb, n=textureGrad(tNor,q,a,b).rgb, o=textureGrad(tNor,r,a,b).rgb;
  f=smoothstep(.25,.75,f-.6*(n.b-o.b)*f*(1.-f)*4.*.5);
  mC=mix(mix(c,d,f),MEAN[l],.65*smoothstep(.02,.25,max(length(gx),length(gy)))); n=mix(n,o,f); mH=n.b; mN=(n.xy*2.-1.)*vec2(1.,-1.);
#endif
}
float sideWidth(vec3 k){ return (int(uReal[int(k.y)>>6&63].z)&16)!=0?3.2:k.x>=8.?3.:k.x>=5.?1.5:0.; }
// Pavements read from photos (data/raw/paving.json). Style n has four rows: ground, pattern | second colour, kerb | strip, how far it runs on into the forecourts | strip a..b, bed a..b.
#define LAID(f,v) (int(f)>>(v.w<0.?17:12)&31)
float joint(float x,float p,float h,float w){ return band((abs(fract(x/p)-.5)-.5)*p,-h,h,w); }
vec3 kerbTone(int n){ int k=int(uPave[n*4+1].w); return k==1?vec3(.17,.18,.2):k==2?vec3(.56,.55,.51):k==3?vec3(.44,.35,.21):vec3(.3,.29,.26); }
vec3 laid(int n,vec2 q,vec2 u,float t,float ws,float wt){                    // q: along the street and across it, t: from the edge of the road
  vec4 A=uPave[n*4], B=uPave[n*4+1], C=uPave[n*4+2], D=uPave[n*4+3]; int k=int(A.w); vec3 c; float strip=band(t,D.x,D.y,wt);
  if(k<3){                                               // granite: dark slabs, one in four or one in three, every other row half a turn on
    float P=k==1?1.6:1.8, L=k==1?.4:.6, dark=mix(dash(q.x+P*.5,L,P-L,ws),dash(q.x,L,P-L,ws),dash(t-.46,.4,.4,wt)), fade=1.-smoothstep(.1,.4,max(ws,wt));
    plain(2,q,u); vec2 e=vec2(floor(q.x/L+.5),floor((t-.26)/.4)); c=mix(A.rgb,B.rgb,dark*(1.-strip))*mix(vec3(1.),mC/MEAN[2],.45)*(1.+.16*(h1(dot(e,vec2(7.1,31.7)))-.5)*fade);
    c=mix(c,C.rgb*(1.+.3*(dash(q.x,.035,.035,ws)-.5)),strip); c*=1.-.45*max(joint(q.x+L*.5,L,.004,ws)*(1.-dark),joint(t-.26,.4,.004,wt)); mN*=.35;
  } else if(k==3){                                       // cement tiles, their grooves drawn as arcs that meet over four tiles
    plain(4,q,u); vec2 e=fract(q/.8)*2., f=.4*min(e,2.-e); float r=length(f), w=max(ws,wt), arc=step(r,.3);
    float g=mix(max(joint(f.x,.1,.007,ws),joint(f.y,.1,.007,wt)),joint(r,.1,.008,w),mix(arc,.5,smoothstep(.05,.2,w))); c=mix(A.rgb,C.rgb*(1.+.3*(dash(q.y,.04,.04,wt)-.5)),strip)*(mC/MEAN[4])*(1.-.32*g*(1.-strip));
  } else if(k<6){                                        // interlocking blocks; 4: two yellow rows, 5: yellow, red, yellow
    plain(3,q,u); float y=k==5?band(t,.26,.68,wt)+band(t,1.08,D.z,wt):D.y>0.?band(t,D.x,D.x+.24,wt)+band(t,D.y,D.y+.24,wt):0.; c=mix(A.rgb,C.rgb,min(y,1.))*mix(vec3(1.),mC/MEAN[3],.8); mN*=.7;
  } else { plain(2,q,u); c=A.rgb*(mC/MEAN[2]); if(D.y>0.) c=mix(mix(c,B.rgb,band(t,.26,.66,wt)),C.rgb,strip); c*=1.-.35*max(joint(q.x,k==6?.6:1.2,.007,ws),joint(t-.26,k==6?.4:1.,.007,wt)); mN*=.6; }
  if(D.w>0.){                                            // a bed of grass along the pavement, open before the gates
    float bed=band(t,D.z,D.w,wt)*(1.-dash(q.x+1.3*sin(floor(q.x/9.)*2.),2.4,6.6,ws)), rim=band(t,D.z-.1,D.w+.1,wt)-band(t,D.z,D.w,wt);
    if(bed>.01){ vec2 b=mN; plain(5,q,u); c=mix(c,mC*vec3(.62,.8,.5),bed); mN=mix(b,mN,bed); } else c=mix(c,vec3(.3,.29,.26),rim*(1.-dash(q.x+1.3*sin(floor(q.x/9.)*2.),2.4,6.6,ws)));
  }
  return c;
}
`;

const NEAR = `
vec2 p=vP.xz; gx=dFdx(vRel.xz); gy=dFdy(vRel.xz);              // differences of small numbers: 10 km from the origin those of p would tremble
float px=max(length(gx),length(gy)), rough=.92; vec3 col=vec3(.3), N=normalize(vN); vec2 bump=vec2(0.);
vec4 n1=texture(tNoise,p/83.), n2=texture(tNoise,p/17.3+.31), n3=texture(tNoise,p/871.+.7);
`, LISTS = `
float bX=1e3, bL=1e3; vec4 bU=vec4(0.);      // the box of a junction: how far outside its ends and its sides, and the ways towards it
int gn=0; float gd[${MAXG}]; vec4 gv[${MAXG}]; vec3 gk[${MAXG}]; vec2 gl[${MAXG}];
ivec2 cell=ivec2(floor((p-uGrid.xy)/${CELL}.)); uint at=0u;
if(all(greaterThanEqual(cell,ivec2(0)))&&all(lessThan(cell,uCells))) at=texelFetch(tCell,cell,0).r;
int from=int(at>>8u), many=int(at&255u);
vec2 tq=(p-uTileGrid.xy)/uTileGrid.z; ivec2 ti=ivec2(floor(tq)); vec4 tileState=all(greaterThanEqual(ti,ivec2(0)))&&ti.x<29&&ti.y<24?texelFetch(uTiles,ti,0):vec4(0.);     // what is loaded here
for(int i=0;i<many;i++){
  int k=from+i, j=int(texelFetch(tList,ivec2(k&1023,k>>10),0).r)*2; ivec2 e=ivec2(j&1023,j>>10);
  vec4 A=texelFetch(tSeg,e,0), B=texelFetch(tSeg,e+ivec2(1,0),0);
  vec2 u=A.zw-A.xy, q=p-A.xy; float l=length(u); u/=l; float al=dot(q,u), t=dot(q,vec2(-u.y,u.x)), hw=B.x*.5, over=al<0.?-al:al-l, d; int f=int(B.y+.5); if(f==${BOX*64}){ float e=max(-al,al-l), h=abs(t)-hw; if(max(e,h)<max(bX,bL)){ bX=e; bL=h; bU=vec4(u*(al<l*.5?1.:-1.),vec2(u.y,-u.x)*sign(t)); } continue; } vec2 beyond=vec2(1e3);
  if(over<=0.) d=abs(t)-hw;
  else if((f&(al<0.?8:16))!=0){ vec2 c=vec2(abs(t)-hw,over-min(hw,2.75)); beyond=vec2(c.x,over); d=min(max(c.x,c.y),0.)+length(max(c,0.)); }
  else { float r=length(vec2(over,t)); d=r-hw; t=t<0.?-r:r; }
  if(gn>0&&gk[gn-1].z==B.w){ if(d>=gd[gn-1]) continue; } else { if(gn==${MAXG}) break; gn++; }
  gd[gn-1]=d; gv[gn-1]=vec4(u,B.z+clamp(al,0.,l),t); gk[gn-1]=vec3(B.x,float(f),B.w); gl[gn-1]=beyond;
}
float dc=1e3, dp=1e3, soft=1e3; int near=-1, own=-1, pave=-1, sof=-1, hard=0;
for(int i=0;i<gn;i++){
  int kind=int(gk[i].y)&7; float d=gd[i], w=gk[i].x;
  if(kind>1){ if(d<soft){ soft=d; sof=i; } continue; }
  hard=i+1; float pw=sideWidth(gk[i]);
  if(pw>0.&&d-pw<dp){ dp=d-pw; pave=i; }
  if(near<0){ near=i; dc=d; } else {
    float c=abs(gv[i].x*gv[near].y-gv[i].y*gv[near].x), w2=gk[near].x, r=min(w>=8.?5.:w>=5.?3.5:1.5,w2>=8.?5.:w2>=5.?3.5:1.5)*smoothstep(.25,.7,c), old=dc;
    dc=r>.01?max(r,min(old,d))-length(max(vec2(r-old,r-d),0.)):min(old,d); if(d<old) near=i;
  }
  if(own<0&&d<0.) own=i;
}
if(dc>0.&&hard>1&&int(uReal[int(gk[near].y)>>6&63].w)>>3==5) for(int i=0;i<hard;i++)      // two halves with only a fence between them
  if(i!=near&&int(uReal[int(gk[i].y)>>6&63].w)>>3==5&&dot(gv[i].xy,gv[near].xy)<-.7&&gd[i]+gd[near]<3.5&&gv[i].w<0.&&gv[near].w<0.) dc=-.05;
dc=min(dc,max(bL,bX-${STRIPE.toFixed(2)}));
if(own<0) own=near;
`, REST = `
float edge=near<0?px:foot(vec2(-gv[near].y,gv[near].x)), road=clamp(.5-dc/edge,0.,1.), walk=pave<0?0.:clamp(.5-dp/foot(vec2(-gv[pave].y,gv[pave].x)),0.,1.);
#ifdef RAISED
road=0.; if(pave>=0) walk=1.; dc=max(dc,.001);
#endif
vec2 guv=(p-uGrid.xy)/uGrid.zw; float slope=1.-N.y, macro=.86+.28*n3.r; bool isMedian=false;

if(road<1.&&walk>0.){                                    // --- pavement
  vec4 v=gv[pave]; float w=gk[pave].x, id=gk[pave].z, s=v.z, side=v.w<0.?-1.:1., t=abs(v.w)-w*.5, ws=foot(v.xy), wt=foot(vec2(-v.y,v.x));
  vec2 u=v.xy, q=vec2(s,v.w);
  int row=int(uReal[int(gk[pave].y)>>6&63].w), rp=row&7, rm=row>>3;
  if((int(gk[pave].y)&32)!=0) for(int i=0;i<hard;i++) if(i!=pave&&(int(gk[i].y)&32)!=0&&(dot(gv[i].xy,u)<-.7||rm>0&&dot(gv[i].xy,u)>.7)&&gv[i].w*v.w!=0.&&dot(vec2(-gv[i].y,gv[i].x)*gv[i].w,vec2(-u.y,u.x)*v.w)<0.) isMedian=true;
  // residential fronts are paved house by house, big streets in one go
  float plot=floor(s/5.2+h1(id)), pick=w<8.?h1(plot*1.7+id*13.+side*5.):h1(id*3.3), tone=h1(plot*2.9+id);
  vec3 c; float grime=n2.g*.6+n1.b*.4; int lay=LAID(gk[pave].y,v);
  bool shoulder=(int(uReal[int(gk[pave].y)>>6&63].z)&32)!=0;
  if(shoulder){ mat(6,p); c=mC*vec3(.64,.65,.58); bump=mN; float verge=smoothstep(.55,1.6,t+n2.g)*smoothstep(.35,.62,n3.r); c=mix(c,vec3(.075,.105,.027)*(.55+n1.g),verge); }
  else if(isMedian&&rm==5){ mat(2,p); c=mC*vec3(.81,.8,.76); bump=mN; }
  else if(isMedian){ mat(5,p); c=mC*mix(vec3(.62,.76,.5),vec3(.95,.9,.62),n2.r); if(rm>0&&rm!=4) c*=vec3(.62,.6,.6); bump=mN; rough=.95; }
  else if(lay>0){ c=laid(lay,q,u,t,ws,wt)*(.9+.2*n1.g); bump=mN; rp=1; }
  else if(rp==1){ plain(3,q,u); c=mC*vec3(1.55,.68,.64)*(.85+.3*n1.g); bump=mN*.8; }      // what the photos of this street show
  else if(rp==2||rp==3){ plain(4,q,u); vec2 e=mod(floor(q/.4),2.); float k=rp==2?e.x*e.y:abs(e.x-e.y), m=rp==2?.25:.5; c=mC*mix(vec3(1.42,1.27,1.04),vec3(.3,.32,.35),mix(k,m,smoothstep(.15,.5,px))); bump=mN*.6; }
  else if(rp==4){ mat(2,p); c=mC*vec3(.86,.84,.8)*(.85+.25*n1.g); bump=mN; vec2 j=abs(fract(q/vec2(1.2,1.))-.5)*vec2(1.2,1.); c*=1.-.35*max(band(j.x,-1.,.01,ws),band(j.y,-1.,.01,wt)); }
  else if(rp==5){ plain(4,q,u); c=mC*mix(vec3(1.45,1.02,.56),vec3(1.2,.42,.36),band(t,1.2,1.75,wt)); bump=mN; }
  else if(pick<(w<8.?.3:.5)){ plain(3,q,u); c=mC*(h1(id)>.75?vec3(1.35,.93,.8):vec3(1.06,1.03,1.)); bump=mN*.9; }
  else if(pick<(w<8.?.68:.8)){                           // gạch terrazzo in two colours
    plain(4,q,u); vec2 e=floor(q/.4); float chk=mod(e.x+e.y,2.), r=h1(w<8.?tone*9.:id*5.);
    vec3 a=r<.4?vec3(.92,.55,.44):r<.65?vec3(.98,.84,.52):r<.85?vec3(.66,.69,.68):vec3(.9), b=r<.4?vec3(.95,.78,.66):r<.65?vec3(.9,.86,.76):vec3(1.02);
    c=mC*mix(mix(a,b,chk),mix(a,b,.5),smoothstep(.15,.5,px)); bump=mN;
  } else if(pick<(w<8.?.78:1.1)){                        // grey granite, dark and light slabs
    plain(2,q,u); vec2 e=q/vec2(.6,.3); e.x+=mod(floor(e.y),2.)*.5; float r=h1(dot(floor(e),vec2(7.1,31.7))), far=smoothstep(.1,.4,px);
    c=mC*mix(mix(.5,1.12,step(.42,r))*(.9+.2*fract(r*9.)),.86,far); vec2 j=min(fract(e),1.-fract(e))*vec2(.6,.3); c*=mix(1.-.5*smoothstep(.008+px*.5,.0,min(j.x,j.y)),.95,far); bump=mN*.3;
  } else { mat(2,p); c=mC*(.8+.3*tone); bump=mN; float j=band(abs(fract(s/2.6)-.5)*2.6,-1.,.012,ws); c*=1.-.55*j; }
  if(!isMedian){
    if(w<8.&&lay==0) c*=1.-.6*band(abs(fract(s/5.2+h1(id))-.5)*5.2-2.6,-.015,.015,ws);
    c=mix(c,c*vec3(.62,.58,.5),smoothstep(.5,.85,grime)*(lay>0?.4:.7));
    c=mix(c,vec3(.2,.17,.12),smoothstep(-.35,-.02,dp)*smoothstep(.35,.75,n2.b)*.6);
    vec2 slab=floor(q/vec2(.8,.6)+.08*(n1.rb-.5)); float repair=smoothstep(.83,.89,h1(dot(slab,vec2(17.2,43.7))+id)+.18*(grime-.5))*(1.-smoothstep(.08,.35,px));
    c=mix(c,vec3(.245,.224,.20)*(.48+grime),repair*(lay==0?.82:uPave[lay*4+3].w>0.?0.:.3)); bump*=1.-repair*.65;
    float weed=smoothstep(.66,.8,n2.a+.25*smoothstep(-.4,0.,dp)-.12*w*.1)*(1.-smoothstep(.25,.7,mH)); c=mix(c,vec3(.11,.15,.05),weed*(lay>0?.12:rp>0?.2:.5));
  }
  // the kerb: precast concrete, 1 m long; planted medians get the red and white paint
  float kb=shoulder?0.:clamp(.5+(.26-dc)/edge,0.,1.), ks=near<0?s:gv[near].z;
  if(kb>0.){ plain(2,p,vec2(1.,0.)); vec3 k=mC*vec3(1.03,1.,.95); if(lay>0) k*=kerbTone(lay)/MEAN[2]; k*=.82+.3*n2.r; if(isMedian&&(lay==0||(int(uReal[int(gk[pave].y)>>6&63].z)&16)!=0)){ float r=band(abs(fract(ks/3.)-.5)*3.,-1.,.5,ws); k=mix(vec3(.7,.69,.65),vec3(.47,.028,.055),mix(r,.33,smoothstep(.6,2.,ws)))*(.72+.4*mC.g)*(.85+.3*n2.b); }
    k*=1.-.6*band(abs(fract(ks)-.5)-.5,-.012,.012,ws); k*=1.-.35*band(dc,.245,.265,edge); c=mix(c,k,kb); bump=mix(bump,mN*.6,kb); }
  col=c; rough=mix(.86,.8,kb);
}
if(road<1.&&walk<1.){                                    // --- open ground
  vec2 wob=(n2.rg-.5)*5.+(n1.ba-.5)*5.; vec4 A=texture(tCover,vec3(guv+wob/uGrid.zw,0.)), B=texture(tCover,vec3(guv+wob/uGrid.zw,1.));
  float fine=tileState.g*(1.-smoothstep(2.,4.,px)); if(fine>0.){ vec2 fu=fract(clamp(p+wob,uTileGrid.xy+(vec2(ti)+.002)*uTileGrid.z,uTileGrid.xy+(vec2(ti)+.998)*uTileGrid.z)/(uTileGrid.z*uTileGrid.w)-uTileGrid.xy/(uTileGrid.z*uTileGrid.w)); A=mix(A,textureLod(tFine,vec3(fu,0.),0.),fine); B=mix(B,textureLod(tFine,vec3(fu,1.),0.),fine); }
  float y=vP.y, hill=smoothstep(8.,17.,y+(n1.r-.5)*9.), lump=n2.r*.5+n1.g*.5;
  float sand=max(smoothstep(.35,.65,A.b),smoothstep(1.9,1.2,y)), rock=max(smoothstep(.35,.65,B.r),smoothstep(.15,.25,slope+(lump-.5)*.12)), wood=max(A.g,hill*smoothstep(.2,.42,lump+.08)), grass=max(A.r,B.b), dirt=max(B.g,hill*.35), built=B.a;
  float quarry=smoothstep(.35,.65,B.r)*smoothstep(12.,22.,y);      // bare walls high on the hill, not the rocks of the shore
  float rest=max(1.-max(max(sand,rock),max(wood,max(grass,dirt))),0.);
  float W[7]=float[7](rest*smoothstep(-.02,.2,built+(n1.a-.5)*.42)*1.2, grass*(1.-rock), max(dirt,rest*(.32+n2.b*.6)), sand*1.6, wood*1.05*(1.-rock*.7), rock*1.2, max(max(rest*(n1.b*1.15-.1),grass*smoothstep(.55,.8,n1.r)*.95),wood*(.55+n2.a*.9)));
  if(B.b>.5) W[6]=0.;
  float yard=smoothstep(.12,.4,built)*smoothstep(8.,5.,dp)*smoothstep(.5,.9,rest)*(pave<0?0.:step(5.,gk[pave].x));      // before the houses of a street the ground is paved
  W[0]+=yard*1.6; W[2]*=1.-yard; W[6]*=1.-yard;
  int L[7]=int[7](2,5,6,n1.g>.5?7:8,9,10,11); int a=0,b=1; float wa=-1.,wb=-1.;
  for(int i=0;i<7;i++){ if(W[i]>wa){ b=a; wb=wa; a=i; wa=W[i]; } else if(W[i]>wb){ b=i; wb=W[i]; } }
  mat(L[a],p); vec3 ca=mC; vec2 na=mN; float ha=mH; float m=0.;
  #define TINT(i,c) (i==0?c*vec3(1.,.98,.93)*.92:i==1?c*mix(vec3(.74,.88,.86),vec3(1.1,1.,1.05),n1.r):i==2?c*mix(vec3(1.05,1.02,1.),mix(vec3(1.15,.86,.66),vec3(1.3,1.02,.8),n1.g),hill):i==3?c*(n1.g>.5?vec3(1.27,1.42,2.):vec3(1.76,1.88,2.12)):i==4?c*mix(vec3(.5,.62,.36),vec3(.95,.82,.62),smoothstep(.35,.7,n2.b)):i==5?c*mix(vec3(2.1,1.95,1.75),vec3(2.7,2.4,2.1),n2.g):c*vec3(.5,.62,.52))
  ca=TINT(a,ca);
  if(wb>wa*(LEVEL>1?.8:.55)){ mat(L[b],p); vec3 cb=TINT(b,mC); m=smoothstep(-.12,.12,wb-wa+(mH-ha)*.35+.0)*step(wb,wa+1.); m=clamp(m,0.,.5)*1.; float r=smoothstep(.55,1.,wb/wa); m=clamp(.5*r+(mH-ha)*r,0.,1.); ca=mix(ca,cb,m); na=mix(na,mN,m); }
  #if LEVEL > 0
  ca=mix(ca,vec3(.07,.105,.034)*mix(.45,1.3,smoothstep(.25,.75,n2.b*.65+n1.g*.35)),smoothstep(.3,.7,max(A.g,hill*step(8.,y)*(1.-tileState.a)))*smoothstep(110.,260.,length(vRel))*(1.-max(rock*.6,quarry)));      // under the crowns, and where trees are no longer drawn: dark gaps between lit leaves
  #endif
  vec3 c=ca*macro; bump=mix(na,bump,walk); float rr=.95;
  if(a==0) c*=.72+.42*n2.b;
  if(yard>.35&&a==0){                                    // each owner in their own way: bare concrete with joints, or tiles
    vec4 v=gv[pave]; float plot=floor(v.z/5.2+h1(gk[pave].z)), r=h1(plot*2.3+gk[pave].z*7.+(v.w<0.?3.:0.)); vec2 q=v.zw, f=fwidth(q)+1e-4;
    if(r>.45){ plain(4,q,v.xy); vec2 e=floor(q/.4); vec3 k=r<.65?vec3(1.2,.62,.5):r<.8?vec3(1.12,1.05,.92):vec3(.78,.8,.82); c=mix(c,mC*k*mix(1.,.82+.36*mod(e.x+e.y,2.),smoothstep(.5,.15,px))*(.85+.25*n2.b),smoothstep(.35,.6,yard)); bump=mix(mN*.6,bump,walk); }
    else { vec2 j=abs(fract(q/2.6)-.5)*2.6; c*=1.-.4*max(band(j.x,-1.,.012,f.x),band(j.y,-1.,.012,f.y)); }
  }
  if(pave>=0&&dp<4.){                                  // the paving of the street runs on to the houses
    vec4 v=gv[pave]; int lay=LAID(gk[pave].y,v); float ws=foot(v.xy), wt=foot(vec2(-v.y,v.x)), on=lay>0?(1.-smoothstep(.3,.6,max(sand,rock)))*(1.-smoothstep(.12,.25,slope))*clamp(.5-(dp-uPave[lay*4+2].w)/wt,0.,1.):0.;
    if(on>0.){ vec3 k=laid(lay,v.zw,v.xy,abs(v.w)-gk[pave].x*.5,ws,wt)*(.86+.2*n1.g); c=mix(c,mix(k,k*vec3(.62,.58,.5),smoothstep(.5,.85,n2.g*.6+n1.b*.4)*.45),on); bump=mix(bump,mix(mN*.6,bump,walk),on); }
  }
  if(a==5&&wb<wa*.6) c*=.8+.4*n1.r;
  if(quarry>0.){                                         // a broken wall: the stone is laid along the face, once small and once large for the cracks
    float steep=smoothstep(.08,.3,slope); vec2 w=vec2((p.x-p.y)*.707,y*1.1+(p.x+p.y)*.25);      // the wall looks south-east: one fixed direction, or the pattern swims
    mat(10,w*vec2(.16,.1)); float big=mH, tone=dot(mC,vec3(.33)); mat(10,w*.45); float lum=dot(mC,vec3(.33));
    vec3 k=mix(vec3(.3,.285,.265),vec3(.4,.315,.215),smoothstep(.3,.7,n1.r*.35+n2.g*.35+big*.3)); k*=clamp(.35+lum*2.2+tone*1.6,.45,1.5)*mix(.62,1.12,smoothstep(.25,.6,big));
    k=mix(k,vec3(.1,.13,.05),(1.-steep)*smoothstep(.45,.65,n2.a)*.55); c=mix(c,k,quarry); bump=mix(bump,mN*1.4,quarry);
  }
  if(sand>.5){ c*=mix(vec3(.6,.53,.46),vec3(1.),smoothstep(.12,.95,y+(n2.r-.5)*.35)); rr=mix(.45,.95,smoothstep(.1,.7,y)); c=mix(c,vec3(.07,.2,.21),smoothstep(-.3,-8.,y)); }
  if(A.a>.5){ c=mix(vec3(.05,.1,.075),vec3(.08,.14,.1),n1.r); bump=(n2.rg-.5)*.12; rr=.12; }
  if(soft<.6&&sof>=0){                                   // footways, paths and steps lie flat on the ground
    int kind=int(gk[sof].y)&7; vec4 v=gv[sof]; vec2 u=v.xy, q=v.zw; float fw=foot(vec2(-u.y,u.x)), ws=foot(u), k=clamp(.5-(soft+(kind==3?(n2.r-.3)*.7:0.))/max(fw,kind==3?.4:0.),0.,1.);
    vec3 s;
    if(kind==2){ plain(h1(gk[sof].z)>.5?4:3,q,u); s=mC*vec3(1.05,1.,.93); s=mix(s,vec3(.42,.4,.36)*(.7+.5*mC.g),band(soft,-.14,.1,fw)); }
    else if(kind==4){ plain(2,p,vec2(1.,0.)); float f=fract(v.z/.36), far=smoothstep(.1,.35,ws); s=mC*vec3(1.05,1.02,.95)*mix(mix(.35,1.08,smoothstep(.0,.3,f)),.9,far); }
    else { mat(6,p); float rut=gk[sof].x>2.5?band(abs(abs(v.w)-.72),-1.,.26,fw):0.; s=mC*vec3(1.22,1.02,.84)*(1.-.18*rut); s=mix(s,c,gk[sof].x>2.5?(1.-rut)*smoothstep(.45,.7,n2.g)*.7:0.); }
    c=mix(c,s*(.85+.25*n2.b),k); bump=mix(bump,mN,k);
  }
  if(gn>0&&dc<1.) c=mix(c,c*.62,smoothstep(.5,0.,dc)*(1.-walk));
  col=mix(c,col,walk); rough=mix(rr,rough,walk);
}
if(road>0.){                                             // --- carriageway
  vec4 v=gv[own]; float w=gk[own].x, id=gk[own].z, s=v.z, t=v.w, hw=w*.5, at_=abs(t), ws=foot(v.xy), wt=foot(vec2(-v.y,v.x)); int fl=int(gk[own].y); bool div=(fl&32)!=0||w==11., lane=(fl&7)==1, real=fl>63; vec4 R=uReal[fl>>6&63]; int rb=int(R.z);
  vec3 c; vec2 b; float rr=.9, r0=h1(id*1.37);
  if(lane&&r0<.7){                                       // hẻm: cast concrete slabs, grey with age
    mat(2,p); c=mC*vec3(.8,.785,.745)*(.72+.42*n2.r); b=mN; c*=1.-.6*band(abs(fract(s/4.)-.5)*4.-2.,-.012,.012,ws); c*=1.-.3*smoothstep(.55,.8,n1.g); c=mix(c,c*vec3(.55,.6,.45),smoothstep(-.4,0.,dc)*smoothstep(.4,.7,n2.b));
    float cr=abs(n2.g-.5)*17.; if(n1.r>.55) c*=1.-.45*smoothstep(.12+px*4.,.0,cr)*smoothstep(.55,.65,n1.r)/(1.+px*30.);
  } else {
    float old=smoothstep(.52,.6,n1.r*.7+n2.r*.3+(r0-.5)*.25-(w>=10.?.06:0.)); if(real) old*=.25;
    // A plain street takes the asphalt of the surveyed one it meets, so that no seam runs through the junction.
    float join=0., other=1.;
    if(!real) for(int i=0;i<hard;i++) if(i!=own&&int(gk[i].y)>63){ float j=smoothstep(5.,0.,gd[i]); if(j>join){ join=j; int q=int(uReal[int(gk[i].y)>>6&63].z); other=((q&8)!=0?.7:1.)*((q&64)!=0?.84:1.); } }
    old*=1.-join*.75;
    mat(0,p); c=mC*vec3(1.08,1.11,1.13); b=mN; float h=mH;
    if(old>0.){ mat(1,p); c=mix(c,mC*vec3(1.42,1.5,1.58),old); b=mix(b,mN*1.1,old); }
    c*=(real?.47:mix(.53+.1*r0,.47*other,join))*(.92+.16*n1.b)*(.95+.1*n2.g);      // darker and more even than one thinks, on every photo
    if((rb&8)!=0) c*=vec3(.68,.7,.75);
    if((rb&64)!=0) c*=.84;
    bool circle=(fl&${ROUND})!=0;
    if(circle) c*=.78;
    // tyres polish two tracks in every lane, engines drip between them
    float nl=real?(div?max(R.y,1.):R.y>0.?4.:2.):w>=20.?6.:w>=13.?4.:w>=9.9?(div?3.:2.):2., lw=w/nl, lx=(fract((t+hw)/lw)-.5)*lw, tr=exp(-pow((abs(lx)-.78)/.3,2.));
    c*=1.-.11*tr*(.5+n2.b); c*=1.-.14*exp(-lx*lx*9.)*n1.g*(w>=8.?1.:.4); rr=.9-.1*tr;
    if(w<8.) c*=1.-.1*smoothstep(1.,.0,abs(at_-hw*.45));
    // paint
    float oth=1e3, all=1e3, cx=1e3, sgn=0.;
    for(int i=0;i<hard;i++) if(i!=own){ float k=abs(gv[i].x*v.y-gv[i].y*v.x), d=gd[i]; if(k>.35){ all=min(all,d); if(gk[i].x>=5.) oth=min(oth,d); }
      if(gl[i].y<hw+1.) d=gl[i].x;                         // a side road that ends here: its crossing still runs straight over
      if(k>.6&&gk[i].x>=6.&&d<cx){ cx=d; sgn=sign(dot(vec2(-gv[i].y,gv[i].x)*-gv[i].w,v.xy)); } }
    bool inBox=false; if(bX<1e2){ bool over_=abs(bU.x*v.y-bU.y*v.x)>.6; float a=over_?bL:bX, b=over_?bX:bL;      // one line of paint round the whole junction
      if(b<6.&&a<18.){ inBox=true; cx=oth=a; all=min(all,a); sgn=sign(dot(over_?bU.zw:bU.xy,v.xy)); } }
    float white=0., yellow=0., open=smoothstep(.2,.5,oth)*smoothstep(4.9,5.1,cx);
    if(circle){                                        // no centre line or crossings across the circulating lanes
      if(w==13.) white+=band(abs(at_-w/6.),-1.,.07,wt)*dash(s,2.,4.,ws)*open;
    } else if(real&&dc<0.){                                     // as on the photos: streets-real.js
      float far2=smoothstep(4.9,5.1,cx), tt=t+hw;
      if((rb&2)!=0) white+=band(at_,hw-.5,hw-.35,wt)*smoothstep(.5,.8,all)*far2;
      // Solid on the bend past the red parapet (927563775457180).
      // The cape has faded single dashes and parking corners (2664193573783690).
      bool cape=(rb&256)!=0&&p.y>1000.;
      if((rb&128)!=0&&p.x< -2870.&&p.y> -4970.) yellow+=band(at_,-1.,.075,wt)*open;
      else if(cape) yellow+=band(at_,-1.,.075,wt)*dash(s,2.,4.,ws)*open*.65;
      else if(R.x>2.5) yellow+=band(at_,.36,.5,wt)*dash(s,2.,3.,ws)*open; else if(R.x>1.5) yellow+=band(at_,.09,.23,wt)*open; else if(R.x>.5) yellow+=band(at_,-1.,.075,wt)*dash(s,2.,4.,ws)*open;
      if(div){ if(R.y>2.5) white+=(band(abs(tt-w*.38),-1.,.07,wt)+band(abs(tt-w*.73),-1.,.07,wt))*dash(s,2.,4.,ws)*open; else if(R.y>1.5) white+=band(abs(t),-1.,.07,wt)*dash(s,2.,4.,ws)*open; }
      else if(R.y>0.) white+=band(abs(at_-R.y),-1.,.07,wt)*dash(s,2.,4.,ws)*open;
      // Beside Khu 5 tầng the cars stand in bays cut into the pavement (sites/khu5tangdoxe), none at the kerb.
      vec2 k5=p-vec2(-396.2,-2458.8); bool bays=abs(dot(k5,vec2(.7988,.6016))-178.)<156.&&abs(dot(k5,vec2(-.6016,.7988))-12.)<8.;
      if(((rb&1)!=0&&!bays||(cape&&p.x<160.))&&(!div||t>0.)){ float b0=at_-hw+2.2, m=abs(fract(s/6.)-.5)*6.; yellow+=max(band(b0,-.06,.06,wt)*band(m,-1.,.9,ws),band(m,-1.,.06,ws)*band(b0,0.,1.1,wt))*smoothstep(7.,9.,all)*step(9.,cx); }
    } else if(w>=8.&&dc<0.){
      if(w>=10.) white+=band(at_,hw-.62,hw-.48,wt)*smoothstep(.5,.8,all)*smoothstep(4.9,5.1,cx);
      if(!div){
        if(w>=13.) yellow+=(band(at_,.09,.23,wt))*open; else yellow+=band(at_,-1.,.075,wt)*dash(s,2.,3.,ws)*open;
        if(w>=20.) white+=(band(abs(at_-3.5),-1.,.07,wt)+band(abs(at_-7.),-1.,.07,wt))*dash(s,2.,4.,ws)*open;
        else if(w>=13.) white+=band(abs(at_-3.2),-1.,.07,wt)*dash(s,2.,4.,ws)*open;
      } else white+=band(abs(abs(at_-(w>=13.?lw*.5:0.))-(w>=13.?lw*.5:lw*.5)),-1.,.07,wt)*dash(s,2.,4.,ws)*open;
    } else if(w>=5.&&w<8.&&r0>.6&&dc<0.) white+=band(at_,-1.,.06,wt)*dash(s,1.,3.,ws)*open*.8;
    if(!circle&&(w>=8.||real)&&dc<0.){
      if(cx<7.&&oth>.3){
        // At the open mouths of 2 Tháng 9 there are no zebra stripes.
        bool bare=distance(p,vec2(8124.,-8251.))<25.||distance(p,vec2(3016.,-4856.))<45.||distance(p,vec2(6699.,-7264.))<43.||distance(p,vec2(4818.,-6024.))<43.||distance(p,vec2(-408.,-1092.))<26.;
        // Both branches share the same zebra across their unkerbed centre.
        bool fork=inBox&&(rb&4)!=0;
        float stripe=fork?dot(p,bU.xy):t;
        if(!bare && distance(p,vec2(1499.,-978.7))>9.) white+=band(cx,1.3,4.3,foot(v.xy))*dash(stripe,.42,.55,wt)*(fork||(inBox&&at_>hw)?1.:step(at_,hw-.7));
        float into=bare?0.:div?step(0.,sgn):step(0.,sgn*t); white+=band(cx,5.4,5.75,foot(v.xy))*into*step(at_,hw-.5);
      }
    }
    float worn=smoothstep(.12,.5,h*.55+n2.a*.35+n1.a*.3-.1); worn*=1.-.35*tr;
    vec3 pc=white>=yellow?vec3(.72,.71,.67):vec3(.68,.43,.07); float paintK=clamp(max(white,yellow),0.,1.)*mix(.35,.95,worn);
    c=mix(c,pc*(.8+.3*h),paintK); b*=1.-.4*paintK; rr=mix(rr,.72,paintK);
    // cast gutter, then sand and dust blown against the kerb
    if(dp<0.){ float g=band(dc,-.34,.2,edge)*(pave>=0&&gk[pave].x>=5.?1.:0.)*smoothstep(-.2,.3,all-.2); if(g>0.){ plain(2,p,vec2(1.,0.)); vec3 k=mC*vec3(.86,.84,.79)*(.7+.4*n2.r); k*=1.-.5*band(abs(fract(s*.5)-.5)*2.-1.,-.01,.01,ws); c=mix(c,k,g*.85); } }
    c=mix(c,vec3(.36,.3,.21),smoothstep(-1.1,-.05,dc)*smoothstep(.3,.85,n2.b*.6+n1.r*.5)*(real?.25:.4));
  }
  if(walk>0.||dp<0.) c*=1.-.45*smoothstep(-.16,0.,dc);
  col=mix(col,c*macro,road); bump=mix(bump,b,road); rough=mix(rough,rr,road);
}
int sf=0, sn=0; ivec2 sl=ivec2(0);
if(tileState.b>.5&&px<(LEVEL>1?.12:.6)){ ivec2 w=ti&7; uint s=texelFetch(tCell,w*64+ivec2(fract(tq)*float(64))+ivec2(0,uBelow.y),0).r; sf=int(s>>8u); sn=int(s&255u); sl=ivec2(0,(w.y*8+w.x)*4); }     // --- covers, drains, patches, arrows, tree pits, leaves
for(int i=0;i<sn;i++){
  int k=sf+i, j=int(texelFetch(tList,sl+ivec2(k&1023,(k>>10)+uBelow.z),0).r)*2; ivec2 e=sl+ivec2(j&1023,(j>>10)+uBelow.x);
  vec4 A=texelFetch(tSeg,e,0), B=texelFetch(tSeg,e+ivec2(1,0),0); vec2 d=p-A.xy; mat2 m=mat2(A.z,-A.w,A.w,A.z); vec2 q=m*d/B.xy;
  if(max(abs(q.x),abs(q.y))>=1.) continue;
  int kind=int(B.z+.5); float ok=kind==11?1.:(kind==9||kind==12)?(1.-road)*walk:road; if(ok<=0.) continue;
  vec2 lay=vec2(kind==5?B.x/B.y*.5:1.,1.), dq=q*.5*lay+.5; if(kind==5) dq.x=.1+.8*abs(fract(dq.x*.5)*2.-1.); vec4 c=textureGrad(tDeco,vec3(dq,B.z),m*gx/B.xy*.5*lay,m*gy/B.xy*.5*lay); if(c.a<.004) continue;
  vec3 k3=pow(c.rgb/c.a,vec3(2.2)); if(kind==4||kind==5) k3*=.75+.5*B.w;
  if(kind==11) c.a*=(1.-.8*B.w*step(.5,road)*smoothstep(-.8,-2.4,dc)); col=mix(col,k3,c.a*ok); bump*=1.-.5*c.a*ok; if(kind==3) rough=mix(rough,.55,c.a);
}
#ifdef RAISED
if(vFace>.5){ float s=near<0?0.:gv[near].z; plain(2,vec2(s,vP.y),vec2(1.,0.)); int lay=pave<0?0:LAID(gk[pave].y,gv[pave]); vec3 k=mC*vec3(1.,.97,.92)*(.75+.3*n2.r); if(vFace<1.5&&lay>0) k*=kerbTone(lay)/MEAN[2]; float ws=near<0?px:foot(gv[near].xy);
  if(vFace<1.5&&isMedian&&lay==0){ float r=band(abs(fract(s/3.)-.5)*3.,-1.,.5,ws); k=mix(vec3(.7,.69,.65),vec3(.47,.028,.055),r)*(.72+.4*mC.g)*(.85+.3*n2.b); }
  if(vFace<1.5) k*=(1.-.55*band(abs(fract(s)-.5)-.5,-.012,.012,ws))*mix(.75,1.,smoothstep(0.,.07,vLift));
  if(vFace>2.5) k*=vFace>3.5?vec3(.48,.51,.54)*(.85+.3*sin(s*63.)):vec3(.82,.8,.76); col=k; bump=vec2(0.); rough=.86; }
#endif
`, END = `
if(px>3.) bump=vec2(0.);      // nothing to see from so far, and the slopes of such wide pixels are no numbers any more
diffuseColor.rgb=clamp(col,0.,1.); vec3 gN=normalize(N+vec3(bump.x,0.,bump.y)*.9);
`;

// The lightest level: no lists of roads, only the nearest two and, on a carriageway, the first that covers the spot. The rest reads the same.
const PAIR = `
float bX=1e3, bL=1e3; vec4 bU=vec4(0.);      // the box of a junction: how far outside its ends and its sides, and the ways towards it
vec4 v1=vec4(0.),v2=v1,vO=v1,vS=v1; vec3 k1=vec3(0.,0.,-1.),k2=k1,kO=k1,kS=k1; float d1=1e3,d2=1e3,dO=0.,soft=1e3;
ivec2 cell=ivec2(floor((p-uGrid.xy)/${CELL}.)); uint at=0u;
if(all(greaterThanEqual(cell,ivec2(0)))&&all(lessThan(cell,uCells))) at=texelFetch(tCell,cell,0).r;
int from=int(at>>8u), many=int(at&255u);
vec2 tq=(p-uTileGrid.xy)/uTileGrid.z; ivec2 ti=ivec2(floor(tq)); vec4 tileState=all(greaterThanEqual(ti,ivec2(0)))&&ti.x<29&&ti.y<24?texelFetch(uTiles,ti,0):vec4(0.);
for(int i=0;i<many;i++){
  int k=from+i, j=int(texelFetch(tList,ivec2(k&1023,k>>10),0).r)*2; ivec2 e=ivec2(j&1023,j>>10);
  vec4 A=texelFetch(tSeg,e,0), B=texelFetch(tSeg,e+ivec2(1,0),0);
  vec2 u=A.zw-A.xy, q=p-A.xy; float l=length(u); u/=l; float al=dot(q,u), t=dot(q,vec2(-u.y,u.x)), hw=B.x*.5, over=al<0.?-al:al-l, d; int f=int(B.y+.5); if(f==${BOX*64}){ float e=max(-al,al-l), h=abs(t)-hw; if(max(e,h)<max(bX,bL)){ bX=e; bL=h; bU=vec4(u*(al<l*.5?1.:-1.),vec2(u.y,-u.x)*sign(t)); } continue; }
  if(over<=0.) d=abs(t)-hw;
  else if((f&(al<0.?8:16))!=0){ vec2 c=vec2(abs(t)-hw,over-min(hw,2.75)); d=min(max(c.x,c.y),0.)+length(max(c,0.)); }
  else { float r=length(vec2(over,t)); d=r-hw; t=t<0.?-r:r; }
  vec4 V=vec4(u,B.z+clamp(al,0.,l),t); vec3 K=vec3(B.x,B.y,B.w);
  if((f&7)>1){ if(d<soft){ soft=d; vS=V; kS=K; } continue; }
  if(d<0.&&(kO.z<0.||K.z==kO.z&&d<dO)){ dO=d; vO=V; kO=K; }
  if(K.z==k1.z){ if(d<d1){ d1=d; v1=V; k1=K; } } else if(d<d1){ d2=d1; v2=v1; k2=k1; d1=d; v1=V; k1=K; } else if(d<d2){ d2=d; v2=V; k2=K; }
}
#define SIDE(k) (k.x>=5.?sideWidth(k):-999.)
int near=k1.z<0.?-1:0, sof=soft<1e3?0:-1, gn=near<0&&sof<0?0:1; if(kO.z<0.){ vO=v1; kO=k1; }
float dc=d1, p1=d1-SIDE(k1), p2=k2.z<0.?1e3:d2-SIDE(k2), dp=min(p1,p2); bool two=p2<p1; int pave=dp<100.?0:-1; if(pave<0) dp=1e3; vec4 vP_=two?v2:v1; vec3 kP=two?k2:k1;
if(k2.z>=0.){ float c=abs(v1.x*v2.y-v1.y*v2.x), r=min(k1.x>=8.?5.:k1.x>=5.?3.5:1.5,k2.x>=8.?5.:k2.x>=5.?3.5:1.5)*smoothstep(.25,.7,c); if(r>.01) dc=max(r,d1)-length(max(vec2(r-d1,r-d2),0.)); }
dc=min(dc,max(bL,bX-${STRIPE.toFixed(2)}));
`;
const cut = (s, from, to, by) => { const a = s.indexOf(from), b = s.indexOf(to, a); if (a < 0 || b < 0) throw new Error(`ground: ${from}`); return s.slice(0, a) + by + s.slice(b); };
const PLAIN = [['v[near]', 'v1'], ['k[near]', 'k1'], ['v[pave]', 'vP_'], ['k[pave]', 'kP'], ['v[sof]', 'vS'], ['k[sof]', 'kS'], ['v[own]', 'vO'], ['k[own]', 'kO']].reduce((s, [a, b]) => s.replaceAll(`g${a}`, b),
  cut(cut(cut(cut(REST, 'if(!real) for(', '\n', 'if(!real&&k2.z>=0.){ bool f=kO.z==k1.z; int g=int(f?k2.y:k1.y); if(g>63){ join=smoothstep(5.,0.,f?d2:d1); int q=int(uReal[g>>6&63].z); other=((q&8)!=0?.7:1.)*((q&64)!=0?.84:1.); } }'),
  'if((int(gk[pave].y)&32)!=0) for(', '\n', 'if(k2.z>=0.&&(int(k1.y)&32)!=0&&(int(k2.y)&32)!=0&&(dot(v1.xy,v2.xy)<-.7||rm>0&&dot(v1.xy,v2.xy)>.7)&&dot(vec2(-v1.y,v1.x)*v1.w,vec2(-v2.y,v2.x)*v2.w)<0.) isMedian=true;'),
    'for(int i=0;i<hard;i++) if(i!=own)', 'bool inBox=false', 'if(k2.z>=0.){ bool f=kO.z==k1.z; vec4 V=f?v2:v1; float k=abs(V.x*v.y-V.y*v.x), d=f?d2:d1, W=f?k2.x:k1.x; if(k>.35){ all=d; if(W>=5.) oth=d; } if(k>.6&&W>=6.){ cx=d; sgn=sign(dot(vec2(-V.y,V.x)*-V.w,v.xy)); } }\n    '),
    'if(old>0.){ mat(1,p);', '\n', 'c=mix(c,c*MEAN[1]/MEAN[0]*1.33,old);'));
if (/g[dvkl]\[/.test(PLAIN)) throw new Error('ground: a list is left');
// Ground under water that lets nothing through is not worked out.
const BODY = `${NEAR}
if(vP.y<(LEVEL>1?-1.6:LEVEL>0?-3.5:-6.)){ col=vec3(.07,.2,.21)*(LEVEL>1?1.6:1.); rough=.95; } else {
#if LEVEL > 1
${PAIR}${PLAIN}
#else
${LISTS}${REST}
#endif
}${END}`;

let shared;                                              // textures and uniforms, made once
// `tiles`: the state texture of world.js. Fine cover and marks sit in windows that wrap round: a tile always uses the same slot.
export function groundUniforms(roads, cover, city, tiles, renderer, small) {
  const { x0, z0, nx, nz, step } = city.grid, v = value => ({ value }), have = v(0), { tCol, tNor } = arrays(small, renderer, have), WIN = small ? 4 : 8;
  // A shader may read 16 textures at most, so things of one kind share one: the marks of the tiles lie below the roads of the whole area.
  const below = (d, dw, dh, w, h, format, type) => { const t = empty(renderer, new THREE.DataTexture(null, w, dh + h, format, type)); write(renderer, t, d, dw, dh, 0, 0); return t; };
  const RED = THREE.RedIntegerFormat, U32 = THREE.UnsignedIntType, NS = roads.S.length / 4096, NL = roads.list.length / 1024;
  const pair = (d, w, h, wrap) => { const t = new THREE.DataArrayTexture(d, w, h, 2); t.wrapS = t.wrapT = wrap; t.magFilter = t.minFilter = THREE.LinearFilter; return t; };
  const wide = new Uint8Array(cover.A.length * 2); wide.set(cover.A); wide.set(cover.B, cover.A.length); const coarse = freeAfterUpload(pair(wide, cover.W, cover.H, THREE.MirroredRepeatWrapping)); coarse.minFilter = THREE.LinearMipmapLinearFilter; coarse.generateMipmaps = true; coarse.needsUpdate = true;
  const fine = empty(renderer, pair(null, WIN * COVER, WIN * COVER, THREE.RepeatWrapping));
  const u = { tCol: v(tCol), tNor: v(tNor), tNoise: v(freeAfterUpload(noiseTexture())), tDeco: v(freeAfterUpload(decoTexture())), tCover: v(coarse), tFine: v(fine), uTiles: v(tiles), uHave: have,
    tSeg: v(below(roads.S, 1024, NS, 1024, 256, THREE.RGBAFormat, THREE.FloatType)), tCell: v(below(roads.cells, roads.cw, roads.ch, Math.max(roads.cw, 8 * SGRID), 8 * SGRID, RED, U32)), tList: v(below(roads.list, 1024, NL, 1024, 256, RED, U32)), uBelow: v(new THREE.Vector3(NS, roads.ch, NL)),
    uPave: v(Array.from({ length: LAID * 4 }, (_, i) => new THREE.Vector4(...(city.paving?.[i >> 2] ?? []).slice((i & 3) * 4, (i & 3) * 4 + 4)))), uReal: v(REAL_ROWS.map(r => new THREE.Vector4(...r))), uGrid: v(new THREE.Vector4(x0, z0, (nx - 1) * step, (nz - 1) * step)), uCells: v(new THREE.Vector2(roads.cw, roads.ch)), uTileGrid: v(new THREE.Vector4(city.tile.x0, city.tile.z0, city.tile.size, WIN)) };
  shared = { u, small };
  return {
    WIN,
    setCover(i, j, A, B) { [A, B].forEach((d, k) => write(renderer, fine, d, COVER, COVER, i % WIN * COVER, j % WIN * COVER, k)); },
    setStamps(i, j, { D, cells, list }) {
      const row = ((j & 7) * 8 + (i & 7)) * 4; write(renderer, u.tCell.value, cells, SGRID, SGRID, (i & 7) * SGRID, roads.ch + (j & 7) * SGRID);
      if (D.length) write(renderer, u.tSeg.value, D, 1024, D.length / 4096, 0, NS + row); if (list.length) write(renderer, u.tList.value, Uint32Array.from(list), 1024, list.length / 1024, 0, NL + row);
    },
  };
}
export const groundReady = () => shared;

// raised: geometry with attributes aLift (height above the terrain) and aFace (0 top, 1 kerb, 2 back, 3 ramp).
// Far from the camera the lift shrinks to nothing, and as both surfaces look the same, no edge or jump shows.
export function groundMaterial(raised) {
  const { u, small } = shared, mat = new THREE.MeshStandardMaterial({ roughness: 1 });
  mat.defines = { STANDARD: '', ...raised && { RAISED: '' } };
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vP, vN, vRel;${raised ? 'attribute float aLift, aFace; varying float vLift, vFace;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvN=normal;${raised ? `\nvFace=aFace; vLift=aLift; transformed.y+=aLift*(1.-smoothstep(${(S.at.kerbs * .55).toFixed(1)},${(S.at.kerbs * .95).toFixed(1)},distance(cameraPosition,position)));` : ''}\nvP=transformed; vRel=transformed-cameraPosition;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${raised ? 'varying float vLift, vFace;' : ''}${HEAD}`)
      .replace('#include <color_fragment>', BODY).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=rough;')
      .replace('#include <normal_fragment_maps>', 'normal=normalize((viewMatrix*vec4(gN,0.)).xyz);');
  };
  mat.customProgramCacheKey = keyed(`ground${raised}`);
  return mat;
}
export { KERB };
