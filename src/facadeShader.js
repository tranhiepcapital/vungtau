// Windows are traced as real recesses (reveal, frame, glass, curtain, room behind), so depth is right at any distance and angle.
import * as THREE from 'three';
import { TOWN_PAINT } from './townFront.js';
import { PALETTE, EXTRA_BALCONY } from './facadePlan.js';
import { freeAfterUpload } from './textures.js';
import { Q, changed } from './quality.js';
import { signPool, goodsArray, GOODS, SIGN_COLORS } from './facadeSigns.js';

const lin = c => { const k = new THREE.Color(c); return `vec3(${k.r.toFixed(4)},${k.g.toFixed(4)},${k.b.toFixed(4)})`; };
const LAYERS = 8, SIZE = 512;

// CC0 photo materials: 0 plaster, 1 stained plaster, 2 worn steel sheet, 3 clay tiles, 4 glazed tiles, 5 concrete, 6 brick, 7 clean steel sheet
function photoArray(prefix, start) {
  const data = new Uint8Array(SIZE * SIZE * LAYERS * 4);
  new Uint32Array(data.buffer).fill(start);
  const t = new THREE.DataArrayTexture(data, SIZE, SIZE, LAYERS);
  Object.assign(t, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, anisotropy: 8, needsUpdate: true });
  const cv = document.createElement('canvas'); cv.width = cv.height = SIZE;
  const g = cv.getContext('2d', { willReadFrequently: true });
  Promise.all(Array.from({ length: LAYERS }, async (_, i) => {
    const im = new Image(); im.src = `${import.meta.env.BASE_URL}tex/buildings/${prefix}${i}.webp`; await im.decode();
    g.save(); g.translate(0, SIZE); g.scale(1, -1); g.drawImage(im, 0, 0); g.restore();      // v up
    data.set(g.getImageData(0, 0, SIZE, SIZE).data, i * SIZE * SIZE * 4);
    await new Promise(requestAnimationFrame);
  })).then(() => { freeAfterUpload(t).needsUpdate = true; }).catch(e => console.warn('building textures', e));
  return t;
}

export function facadeUniforms(uniforms, small, tiles) {
  const pool = signPool(small);
  const near = { value: Q.near }; changed.push(() => { near.value = Q.near; });
  return Object.defineProperty({ ...uniforms, uMatC: { value: photoArray('c', 0xff808080) }, uMatN: { value: photoArray('n', 0xffb08080) }, uSign: { value: pool.tex },
    uGoods: { value: goodsArray() }, uTiles: { value: tiles }, uNear: near, uEye: { value: new THREE.Vector3() } }, 'pool', { value: pool });      // not a uniform: hidden from Object.assign
}

export const COMMON = /* glsl */`
uniform float uNight, uTime, uNear; uniform vec3 uEye;
uniform highp sampler2DArray uMatC, uMatN, uSign;
const vec3 BOARD[${SIGN_COLORS.length * 2}]=vec3[${SIGN_COLORS.length * 2}](${SIGN_COLORS.flat().map(lin).join(',')});
vec3 gN; float gLamp=0., gRough=.85, gMetal=0., gSun=1., gDif=1., gAO=1., gSky=0.; vec3 gEmit=vec3(0.);
uint ih(uint a, uint b){
  uint h=(a*0x9E3779B1u)^((b+0x7F4A7C15u)*0x85EBCA77u);
  h^=h>>15; h*=0x2C1B3C6Du; h^=h>>12; h*=0x297A2D39u; h^=h>>15; return h;
}
float rn(uint s, int k){ return float(ih(s,uint(k))>>8)/16777216.; }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
vec3 photo(int l, vec2 uv, vec2 dx, vec2 dy){ return pow(textureGrad(uMatC,vec3(uv,float(l)),dx,dy).rgb*2.,vec3(2.2)); }
vec3 bump(int l, vec2 uv, vec2 dx, vec2 dy){ vec3 n=textureGrad(uMatN,vec3(uv,float(l)),dx,dy).rgb; return vec3(n.xy*2.-1.,n.z); }
float sat(float x){ return clamp(x,0.,1.); }
// Where real geometry stands in for drawn detail: 1 near the eye, 0 beyond uNear. The two fade into each other pixel by pixel.
uniform sampler2D uTiles;
float nearness(vec3 p){ return smoothstep(uNear,uNear*.78,distance(p,uEye)); }
vec3 sunWorld(){
  #if NUM_DIR_LIGHTS > 0
  return normalize((vec4(directionalLights[0].direction,0.)*viewMatrix).xyz);
  #else
  return vec3(0.,1.,0.);
  #endif
}`;

const WALLS = /* glsl */`
uniform highp sampler2DArray uGoods;
flat varying uvec4 vI; varying vec4 vW; varying vec3 vP; varying vec3 vC; varying vec3 vNw; flat varying vec3 vS;
const vec3 PAL[${PALETTE.length}]=vec3[${PALETTE.length}](${PALETTE.map(lin).join(',')});
const vec3 LIME[${TOWN_PAINT.length}]=vec3[${TOWN_PAINT.length}](${TOWN_PAINT.map(lin).join(',')});
const vec3 FRAME[6]=vec3[6](${['#f2f2ef', '#e9e8e2', '#5a4334', '#39424a', '#3f6f8f', '#8a5a36'].map(lin).join(',')});
const vec3 CLOTH[6]=vec3[6](${['#efe9da', '#d9cfbb', '#b9c7cf', '#c79a8a', '#8fa58c', '#e6d9b0'].map(lin).join(',')});
const vec3 TILES[6]=vec3[6](${['#6f7274', '#c9c3b6', '#8c6f5a', '#dfddd6', '#7f8f8c', '#4a4c50'].map(lin).join(',')});
const vec3 GATE[6]=vec3[6](${['#b9bdbd', '#a9aeb0', '#c9ccca', '#5d7f9c', '#4f7a66', '#8f3d34'].map(lin).join(',')});

int near1(float v){ return max(1,int(floor(v+.5))); }
int bays(uint us,int type,int kind,int shop,float U,int fl){
  if(kind!=1) return near1(U/3.6);
  if(type==3) return fl<1?near1(U/4.5):near1(U/3.1);
  if(type==2) return near1(U/3.2);
  if(type==4) return near1(U/3.7);
  if(type==5) return fl<1?near1(U/4.):near1(U/1.6);
  if(type==6) return near1(U/7.);
  if(type==7) return near1(U/3.2);
  if(fl<1) return shop>0?1:U>3.8?2:1;
  return U<3.4?1:U>6.?near1(U/2.6):rn(us,2)<.5?1:2;
}
vec4 mid(float bw,float w,float y0,float y1){ return vec4((bw-w)*.5,(bw+w)*.5,y0,y1); }
bool loggia(uint us,int bay){ return (bay+int(ih(us,81u)%3u))%3==0; }
vec4 opening(uint us,int type,int kind,int shop,float bw,int fl,int bay,int nb,float ch,out int what){
  vec4 o=vec4(0.); what=0; float c=rn(us,50+bay*13+fl*31);
  if(kind==0) return o;
  if(kind==2){ if(c<.42){ o=mid(bw,1.,1.,2.1); what=1; } }
  else if(kind==3){ if(c<.85){ o=mid(bw,min(1.5,bw*.55),.9,2.25); what=1; } }
  else if(fl<1){
    if(type>=2&&(shop==5||shop==7)){ o=mid(bw,bw*.84,.15,min(3.1,ch-.75)); what=shop; }
    else if(type==3&&shop<7){ if(shop==4){ o=mid(bw,min(bw*.84,4.),.15,min(3.,ch-.6)); what=4; } else { o=mid(bw,min(1.5,bw*.5),.9,2.35); what=1; } }
    else if(type==3||type==4||type==5){ o=mid(bw,bw*.84,.15,min(3.1,ch-.75)); what=7; }
    else if(type==6){ if(c<.55){ o=mid(bw,min(bw*.7,4.6),.1,min(4.,ch-.9)); what=4; } }
    else if(type==7||type==2){ if(bay*2==nb-nb%2){ o=mid(bw,min(1.8,bw*.6),.15,2.5); what=6; } else { o=mid(bw,min(1.7,bw*.55),.9,2.35); what=1; } }
    else if(shop>0){ o=mid(bw,bw-.5,.15,min(3.,ch-.55)); what=shop; }
    else if(bay==((nb>1&&rn(us,12)<.5)?1:0)){ o=mid(bw,min(bw*.72,2.4),.15,2.5); what=6; }
    else { o=mid(bw,min(1.6,bw*.62),.95,2.3); what=1; }
  }
  else if(type==3){ if(rn(us,3)<.5){ o=mid(bw,min(1.9,bw*.6),.75,2.4); what=1; } else { o=mid(bw,min(1.9,bw*.6),.06,2.4); what=2; } }
  else if(type==4){ if(loggia(us,bay)){ o=mid(bw,bw*.74,.06,2.4); what=2; } else { o=mid(bw,min(bw*.42,1.5),.9,2.3); what=1; } }
  else if(type==5){ o=mid(bw,bw-.1,.5,ch-.06); what=3; }
  else if(type==7){ o=mid(bw,bw*.62,.9,2.5); what=1; }
  else { float s=rn(us,3);
    if(s<.42||(type<2&&bay==0&&rn(us,4)<${EXTRA_BALCONY})){ o=mid(bw,min(bw*.66,2.3),.06,2.4); what=2; } else if(s<.78){ o=mid(bw,min(bw*.6,1.8),.85,2.3); what=1; } else { o=mid(bw,bw*.86,.45,2.5); what=3; } }
  o.w=min(o.w,ch-.25);
  return o;
}
float balcony(uint us,int type,int kind){
  if(kind!=1) return 0.;
  if(type<2) return rn(us,3)<.42||rn(us,4)<${EXTRA_BALCONY}?(rn(us,101)<.76?1.2:.8):0.;
  if(type==3) return rn(us,3)>=.5?.9:0.;
  return type==4?1.25:type==2?1.2:0.;
}
// Coverage of a line of width w around 0, blurred to the pixel
float line(float d,float w,float px){ return sat((w*.5-abs(d))/px+.5)*min(1.,w/px); }
float every(float x,float s){ return (fract(x/s+.5)-.5)*s; }

// The same picture turned round in every second shop, and repeated in wide ones.
float shelf(float x,float bw,uint us){ float f=fract(x/bw*max(1.,floor(bw/6.+.5))); return (us&4u)==0u?f:1.-f; }
// Room behind an opening: a box hit by the view ray. Returns its colour; dark is how little daylight reaches the hit point.
vec3 room(vec2 q,vec2 k,float bw,float ch,float deep,uint us,int id,int goods,vec2 dx,vec2 dy,out float dark){
  float tx=k.x>0.?(bw-q.x)/k.x:-q.x/min(k.x,-1e-4), ty=k.y>0.?(ch-q.y)/k.y:-q.y/min(k.y,-1e-4), t=min(deep,min(tx,ty));
  vec2 h=q+k*t; vec3 wallc=PAL[int(rn(us,id+3)*13.)], c; dark=exp(-t*.42);
  if(goods>=0){
    vec2 gu=k*1.1+q;                                      // a counter or table stands a metre inside
    if(t>1.1&&gu.y<ch&&gu.x>0.&&gu.x<bw){ vec4 f=textureGrad(uGoods,vec3(shelf(gu.x,bw,us),gu.y/ch,float(goods+${GOODS})),dx/bw,dy/ch); if(f.a>.5){ dark=.55; return pow(f.rgb,vec3(2.2)); } }
  }
  if(t==deep){ c=wallc*.8;
    if(goods>=0){ vec4 f=textureGrad(uGoods,vec3(shelf(h.x,bw,us),h.y/ch,float(goods)),dx/bw,dy/ch); gLamp=1.-f.a; c=pow(f.rgb,vec3(2.2)); }
    else { vec2 f=abs(h-vec2(bw*(.3+.4*rn(us,id+4)),1.5)); if(f.x<.45&&f.y<.3) c=CLOTH[int(rn(us,id+5)*6.)]*.6; if(h.y<.8&&h.x<bw*.7) c=vec3(.16,.09,.05); } }
  else if(t==ty) c=k.y>0.?vec3(goods>=0?.42:.78):vec3(.42,.36,.3)*(.8+.2*step(.5,fract((h.x+floor(t*1.7)*.5)*1.7)));
  else { c=wallc*.62; if(goods>=0) c=pow(textureGrad(uGoods,vec3(t/deep,h.y/ch,float(goods)),dx/bw,dy/ch).rgb,vec3(2.2))*.7; }
  return c;
}

vec3 wall(vec3 N){
  vec2 P=vW.xy; float L=vW.z,H=vW.w;
  int kind=int(vI.y&3u),type=int((vI.y>>2)&7u),n=int(vI.z>>8),units=int(vI.z&255u);
  bool para=(vI.y&32u)!=0u,shop=(vI.y&64u)!=0u; ivec3 F=ivec3(vS*255.+.5); int front=F.z&15; bool named=F.x>0;
  bool guessed=(F.z&16)!=0, panel=(F.z&32)!=0, grille=(F.z&128)!=0; float gf=float(vI.w&32767u)*.01;
  float day=(vI.w&32768u)!=0u?1.-uNight:0.;
  vec3 T=vec3(N.z,0.,-N.x),V=normalize(uEye-vP); vec3 v=vec3(dot(V,T),V.y,max(dot(V,N),.04)); vec2 k=-v.xy/v.z;
  vec3 S=sunWorld(); vec3 s=vec3(dot(S,T),S.y,dot(S,N)); vec2 ks=s.xy/max(s.z,.04);
  vec2 dx=dFdx(P),dy=dFdy(P); vec2 px=max(vec2(length(vec2(dx.x,dy.x)),length(vec2(dx.y,dy.y))),1e-4);
  float U=L/float(units); int un=clamp(int(floor(P.x/U)),0,units-1); uint us=units>1?ih(vI.x,uint(un))&0xffffu:vI.x;
  float ux=P.x-float(un)*U,use=H-(para?.9:.15),fh=n>1?(use-gf)/float(n-1):use; if(n<2) gf=use;
  bool faux=ign(gl_FragCoord.xy)>=nearness(vP);
  bool tall=type>=3&&type!=6;

  // ---- plain wall: paint, dirt under edges, streaks from rain, damp at the foot
  vec3 paint=PAL[int(rn(us,1)*${PALETTE.length}.)], c;
  bool real=vC.r>=0.; if(real) paint=vC;                 // as photographed
  if(guessed&&type<3&&!real) paint=LIME[int(rn(us,1)*${TOWN_PAINT.length}.)];
  if(tall&&!real) paint=mix(paint,PAL[int(rn(us,1)*11.)],step(.06,rn(us,6)));
  if(type==5&&!real) paint=mix(vec3(.62,.65,.66),vec3(.28,.32,.36),step(.6,rn(us,6)));
  float age=rn(us,7); int skin=0;
  bool party=(kind==0||kind==2)&&type<3;
  if(party){
    float r=rn(us,8);
    if(r<.08333){ skin=7; paint=vec3(.48,.53,.54); }
    else if(r<.33333){ skin=1; paint=vec3(.46,.44,.40); }
    else paint=mix(paint,vec3(.68,.66,.62),.54);
  } else if((kind==0||kind==2)&&rn(us,8)<.5) skin=1;
  bool flank=guessed&&kind!=1;
  if(flank){
    float finish=rn(us,8);
    if(finish<.065) skin=6;
    else if(finish<.27){ skin=5; paint=vec3(.47,.455,.425); }
    else skin=1;
  }
  if(type==6) skin=rn(us,8)<.6?7:1;
  // many street fronts are clad in glazed tiles or stone up to the first floor
  if(kind==1&&type<4&&!real&&P.y<gf-.05&&P.y>0.&&rn(us,38)<.42){ skin=4; paint=mix(paint,TILES[int(rn(us,39)*6.)],.85); }
  float ms=skin==6?1.7:skin==7?2.4:skin==4?1.6:skin==1?4.4:2.6; vec2 mu=P/ms;
  vec2 mdx=dx/ms,mdy=dy/ms;
  #if LEVEL > 1
  vec3 ph=photo(skin,mu,mdx,mdy),bp=vec3(0.,0.,.8); if(skin==1) ph=mix(vec3(1.),ph,.6);
  float cloud=textureGrad(uMatC,vec3(P*.047+rn(us,9),5.),dx*.047,dy*.047).g*2.,streak=cloud*.7+.32;
  #else
  vec3 ph=photo(skin,mu,mdx,mdy),bp=bump(skin,mu,mdx,mdy);
  if(skin==1){ vec2 o=vec2(-mu.y*1.37,mu.x*1.37)+.37,ox=vec2(-mdx.y,mdx.x)*1.37,oy=vec2(-mdy.y,mdy.x)*1.37; ph=mix(vec3(1.),mix(ph,photo(1,o,ox,oy),.5),.75); bp=mix(bp,vec3(0.,0.,.8),.45); }   // a second, turned copy hides the repeat
  float cloud=textureGrad(uMatC,vec3(P*.047+rn(us,9),5.),dx*.047,dy*.047).g*2.;        // large soft variation
  float streak=textureGrad(uMatC,vec3(P.x*.31+rn(us,9),P.y*.035,5.),vec2(dx.x*.31,dx.y*.035),vec2(dy.x*.31,dy.y*.035)).g*2.;
  #endif
  c=skin==6?vec3(.42,.16,.09)*ph:paint*ph;
  c*=mix(1.,cloud,party?.38:.22);
  if(guessed){
    // Faded limewash, rain tracks under floor joints, splash at the base.
    float runoff=sat((1.07-streak)*5.), h=mod(gf-P.y,max(fh,2.));
    c*=1.-age*(.13+.38*runoff*exp(-h*1.7)+.24*exp(-abs(P.y)*.85));
    if(flank){
      float span=U/max(1.,floor(U/3.7+.5));
      float seam=max(line(every(P.y-gf,max(fh,2.)),.046,px.y),line(every(ux,span),.029,px.x));
      c*=1.-.34*seam-.5*runoff*exp(-max(H-P.y,0.)*.45);
      // A service drop tied to the slab ends, sagging between clips.
      if(age>.45&&gf>2.9){
        float t=every(ux,span)/span;
        float wire=P.y-gf+.21+.55*(.25-t*t);
        c*=1.-.78*line(wire,.025,px.y);
      }
      if(skin==6) c=mix(c,vec3(.28,.26,.23),max(line(every(ux,span),.18,px.x),line(every(P.y-gf,max(fh,2.)),.2,px.y)));
    }
  }
  // Concentrate runoff under exposed copings. Strong trails on one of twelve party walls.
  float wet=party&&age>.75?(age>.91667?.65:.28):.035+.055*age;
  float down=exp(-max(H-P.y,0.)*(.65+cloud*.4-wet));
  c*=1.-sat((1.07-streak)*3.)*down*wet;
  c=mix(c,c*vec3(.5,.52,.47),sat((1.02-streak)*3.)*exp(-max(P.y+.1,0.)*2.2)*.6*age);
  // Water tracks below slab ends and soot near the street. Keep night lighting intact.
  if(day>0.){
    float drip=exp(-mod(max(H-P.y,0.),max(fh,2.))*1.35)*sat((1.1-streak)*3.);
    c*=1.-day*((.12+.28*age)*drip+.19*exp(-max(P.y,0.)*.65));
  }
  gRough=skin==4?.22:mix(.7,.95,bp.z); vec3 wn=normalize(N+(T*bp.x+vec3(0.,1.,0.)*bp.y)*(skin==7?.9:.5));
  gAO=.8+.2*smoothstep(0.,1.6,P.y);
  if(P.y<-.02) c=mix(vec3(.42,.41,.39),c,.4);
  if(kind>0&&(type==3||type==4)&&rn(us,22)<.6) { float b=fract((P.y-gf)/fh); c*=1.-.28*step(P.y,use)*step(gf,P.y)*step(b,.09); }

  bool town=kind==1&&type<2&&n>1;
  if(town&&para&&P.y>use&&rn(us,106)<.075){
    // Shadowed reveals between the parapet piers, without punching through the roof liner.
    float cell=U/max(2.,floor(U/.62)), slot=abs(every(ux-U*.5,cell));
    float edge=max(slot-cell*.2,abs(P.y-use-.46)-.23);
    c*=1.-.8*sat(.5-edge/max(px.x,px.y))*smoothstep(.04,.1,min(ux,U-ux));
  }
  if(P.y>use||P.y<0.||kind==0&&!tall){ gN=wn; return c; }
  // ---- which storey and bay
  int fl=P.y<gf?0:1+min(int((P.y-gf)/fh),n-2); float ch=fl<1?gf:fh,fy=fl<1?P.y:P.y-gf-float(fl-1)*fh;
  if(shop&&fl==0) gAO*=1.-day*(.12+.38*smoothstep(.4,3.,fy));
  float D=balcony(us,type,kind);
  bool inset=type==3||type==4; float Bw=U/float(bays(us,type,kind,front,U,1));
  bool hood=town&&D>1.;
  if(town&&fl>0){
    if(rn(us,27)<.4){
      float band=sat((.22-fy)/px.y+.5);
      c=mix(c,rn(us,23)<.5?vec3(.82):paint*.54,band);
    }
    if(D>0.&&(fl<n-1||hood)){
      float shade=smoothstep(0.,ch,fy);
      gAO*=1.-D*(.18+.36*shade);
      if(s.z>0.) gSun*=smoothstep(-.12,.18,ch-fy-.17-ks.y*D);
    }
  }
  // ---- balconies drawn in front of the wall, as seen along the view ray
  if(D>0.&&n>1&&px.y<1.2){
    vec2 f=P-k*D; float fx=f.x-float(un)*U; if(inset) fx=mod(fx,Bw); float R=inset?Bw:U, m=type==3?.35:type==4?.06:.1;
    int top=type==2?1:n-1;
    if(hood&&faux&&fx>m&&fx<R-m&&f.y>use-.16&&f.y<use){ gN=N; return rn(us,23)<.5?vec3(.82):paint; }
    if(town&&faux&&rn(us,102)<.16&&U>2.6){
      float bend=clamp((2.*fx-U)/(U-.2),-1.,1.);
      f+=k*(.27*bend*bend); fx=f.x-float(un)*U;
    }
    float slab=town?.21:.15;
    float a=(f.y-gf+slab)/fh,b=(P.y-gf+slab)/fh; float fa=floor(a),fb=floor(b); float vy=(a-fa)*fh-slab;
    bool ok=fx>m&&fx<R-m&&(type!=4||loggia(us,int((f.x-float(un)*U)/Bw)));
    if(faux){
      vec3 trim=rn(us,23)<.5?vec3(.82):paint;
      if(fa>=0.&&fa<float(top)&&ok&&f.x>0.&&f.x<L){
        if(vy<.0){ gN=N; return trim*.95; }
        if(vy<1.){ float st=type==3?rn(us,5)*.5:rn(us,5); vec3 rc=st<.35?vec3(.72):st<.55?vec3(.05,.11,.25):st<.8?vec3(.06):paint;
          float cv=st>=.8?1.:line(vy-.97,.07,px.y)+line(every(fx,.13),.03,px.x)+line(vy-.08,.04,px.y);
          if(town){
            rc=st<.24?vec3(.45):st<.48?vec3(.04):st<.6?vec3(.82):st<.76?vec3(.35,.5,.53):paint;
            if(st<.24) cv=line(every(vy-.13,.21),.036,px.y)+line(every(fx-m,.92),.04,px.x);
            else if(st>=.48) cv=st<.6?line(every(fx-m,.24),.12,px.x):st<.76?.55:1.;
            cv=max(cv,line(vy-.98,.06,px.y));
          }
          if(type>2&&st<.5){ cv=.45+line(vy-.97,.08,px.y); rc=vec3(.4,.52,.55); }
          if(ign(gl_FragCoord.xy+17.)<cv){ gN=N; gRough=.5; return rc; } } }
      if(fa!=fb&&max(fa,fb)>=0.&&max(fa,fb)<=float(top)&&min(fa,fb)>=-1.){         // between front and wall the ray meets a slab
        float yc=gf+max(fa,fb)*fh-(k.y>0.?slab:0.),t=(yc-f.y)/(k.y+(k.y>0.?1e-4:-1e-4)); float x=fx+k.x*t;
        if((max(fa,fb)<float(top)||hood)&&x>m&&x<R-m&&t>0.&&t<D&&(type!=4||loggia(us,int(ux/Bw)))){ gN=vec3(0.,k.y>0.?-1.:1.,0.); gAO=k.y>0.?.55:.8; gSun=0.; return k.y>0.?vec3(.7):vec3(.35,.25,.2); } }
      float sy=P.y+ks.y*D; if(floor((sy-gf+slab)/fh)>fb&&fb<float(top)&&(type!=4||loggia(us,int(ux/Bw)))) gSun=0.;
      if(!town&&fb<float(top)&&fl<=top) gAO*=.62+.3*(1.-fract(b));
    }
  }
  // ---- shop sign and awning, flat stand-ins for the real ones
  if(shop&&faux&&fl<2){
    float y1=min(3.,gf-.55),wide=rn(us,92),sh=max(1.,min(2.7,(U-.08)/(wide<.3333?2.1:wide<.6667?2.7:3.5))),z=D>0.&&n>1?D+.06:.3,y0=D>0.&&n>1?gf-.32:y1+.12; vec2 f=P-k*z; float fx=f.x-float(un)*U;
    if(panel) sh=min(1.48,min(sh,max(1.,H+.4-y0))*.8);
    if(named&&fx>.04&&fx<U-.04&&f.y>y0&&f.y<y0+sh){ vec2 uv=vec2((fx-U*.5)/sh,(f.y-y0)/sh);     // too far to read: a row of strokes in the right colours
      float ink=panel?1.-step(.09,f.y-y0):step(abs(uv.x),1.5)*step(abs(uv.y-.5),.24)*(.35+.4*step(.45,rn(us,60+int(floor(uv.x*4.)+20.)))); vec3 t=mix(BOARD[F.x*2-2],BOARD[F.x*2-1],ink)*.8+.012; gN=N; gSun=1.; gAO=1.; gRough=.45; gEmit=t*uNight*(panel?.38:.75); return t; }
    if((F.z&64)!=0||(!guessed||named&&!panel)&&rn(us,14)<(named?.6:.2)){ f=P-k*.6; fx=f.x-float(un)*U; if(fx>.1&&fx<U-.1&&f.y>y1-.42&&f.y<y1+.05){ vec3 a=GATE[int(rn(us,15)*6.)]*.8; gN=normalize(N+vec3(0.,1.,0.)); gSun=1.; return mix(a,vec3(.8),.6*step(.5,fract(fx/.5))); } }
  }
  // ---- the opening in this bay
  int nb=bays(us,type,kind,front,U,fl),bay,what; float bw=U/float(nb); bay=clamp(int(ux/bw),0,nb-1); float x=ux-float(bay)*bw;
  vec4 o=opening(us,type,kind,front,bw,fl,bay,nb,ch,what);
  if(what==0){ gN=wn; return c; }
  vec2 p=vec2(x,fy);
  // Segmental arch, evaluated again at the recessed frame.
  float rise=town&&fl>0&&rn(us,107)<.075?min(.43,(o.y-o.x)*.23):0.;
  float archX=(2.*x-o.x-o.y)/(o.y-o.x), head=o.w-rise*archX*archX;
  float cov=sat((x-o.x)/px.x+.5)*sat((o.y-x)/px.x+.5)*sat((fy-o.z)/px.y+.5)*sat((head-fy)/px.y+.5);
  float far=smoothstep(.25,.8,max(px.x/bw,px.y/ch)); cov=mix(cov,(o.y-o.x)*(o.w-o.z)/(bw*ch),far);
  // surround: a raised plaster band or sill, and the streak under it
  if(type<3||type==7){ float e=max(max(o.x-x,x-o.y),max(o.z-fy,fy-head)); if((rise>0.||rn(us,24)<.55)&&e>0.) c=mix(c,vec3(.86),sat((.11-e)/px.x+.5)*(1.-far)*.8);
    if(fy<o.z&&x>o.x-.1&&x<o.y+.1){
      float trail=guessed?.48+.4*exp(-abs(min(x-o.x,o.y-x))*12.):.35;
      c*=1.-trail*age*exp(-(o.z-fy)*1.6)*sat(1.6-streak);
    } }
  if(cov<.01){ gN=wn; return c; }

  int id=300+bay*37+fl*101; float r=what==5?.22:what==3?.05:what==4||what==6?.1:.15; if(type==5&&fl>0) r=.02;
  vec2 q=p+k*r, w=o.yw-o.xz; vec3 g; float rough=.85,ao=1.,sun=1.,dif=1.,sky=0.,met=0.; vec3 em=vec3(0.),gn=N;
  float frameX=(2.*q.x-o.x-o.y)/w.x, frameTop=o.w-rise*frameX*frameX;
  vec2 qs=q+ks*r; if(qs.x<o.x||qs.x>o.y||qs.y>o.w) sun=0.;
  float warm=rn(us,id+1); vec3 lamp=warm<.55?vec3(1.,.66,.34):warm<.85?vec3(.95,.92,.82):vec3(.72,.86,1.);
  if(q.x<o.x||q.x>o.y||q.y<o.z||q.y>frameTop){ g=c*(q.y>frameTop?.6:.85); ao=q.y>frameTop?.5:.7; sun=q.y<o.z?sun:0.; }
  else if(what==4){ float z=every(q.y,.09)/.09; g=GATE[int(rn(us,15)*6.)]*photo(2,q/3.,dx/3.,dy/3.)*(1.-.35*line(z*.09-.04,.02,px.y)); rough=.5; ao=.8; gn=normalize(N+vec3(0.,z*.8*(1.-far),0.)); }
  else if(what==6){                                      // folding lattice gate on shops, panelled iron door on houses
    vec3 col=GATE[int(rn(us,16)*6.)]; float bar,ang;
    if(grille){
      float h=q.y-o.z;
      bar=max(line(every(q.x,.135),.027,px.x),line(every(h,.74),.052,px.y));
      bar=max(bar,line(q.x-bw*.5,.085,px.x));
      g=mix(vec3(.026,.035,.033),col,h<.58?.78:bar);
    } else if(front>0){ ang=every(q.x,.11); bar=max(line(ang,.035,px.x),max(line(every(q.x+q.y*.45,.22),.02,px.x),line(every(q.x-q.y*.45,.22),.02,px.x)));
      g=mix(vec3(.035,.035,.04),col,mix(.5,bar,1.-far)); gn=normalize(N+T*ang*9.*(1.-far)); }
    else { float h=q.y-o.z; vec2 pn=vec2(every(q.x-o.x,w.x*.25),every(h,w.y/3.)); g=col*(.72+.28*sat((min(w.x*.125-abs(pn.x),w.y/6.-abs(pn.y))-.03)/px.x)); 
      if(h>w.y*.67){ float b=line(every(q.x,.1),.025,px.x); g=mix(vec3(.03,.04,.05),col,mix(.5,b,1.-far)); } }
    rough=.5; ao=.85; }
  else {
    // panes and frames
    bool open=what==5; float cols=max(1.,floor(w.x/(what==3||what==7?1.1:.7)+.5)),bars=0.; if(type==5) cols=1.;
    vec3 fr=FRAME[int(rn(us,20)*(tall?4.:6.))]; if(type==5) fr=vec3(.3,.33,.36);
    if(town&&fl>0){
      float tone=rn(us,20);
      fr=FRAME[tone<.8?int(tone*2.5):min(5,2+int((tone-.8)*20.))];
    }
    if(guessed&&fl>0&&what<4){
      float style=rn(us,118+bay);
      cols=max(1.,floor(w.x/(style<.38?.49:style<.73?.86:1.15)+.5));
    }
    if(!open){ float e=min(min(q.x-o.x,o.y-q.x),min(q.y-o.z,frameTop-q.y)); bars=max(sat((.055-e)/px.x+.5),line(every(q.x-o.x+w.x/cols*.5,w.x/cols)-0.,.05,px.x)*step(.5,cols-.5));
      if(what!=1||w.y>1.6||guessed&&age<.38) bars=max(bars,line(q.y-o.z-w.y*(guessed&&age<.38?.64:.76),.05,px.y)); }
    bool louvre=what<3&&type<3&&rn(us,25)<(town?.025:.26)&&(town||rn(us,id+9)<.55);
    float grid=0.; if((town&&fl>0?rn(us,21)<.125:!tall&&what==1&&rn(us,21)<.55)||type<2&&fl<1&&what==1){ vec2 qb=p+k*.04; grid=max(line(every(qb.x,.12),.016,px.x),line(every(qb.y,.45),.02,px.y)); }
    float dark; int goods=what==5||what==7?((type==4||type==5)&&front==0?7:F.y):-1; float deep=goods>=0?4.2:3.;
    #if LEVEL > 1
    vec3 in1; dark=.45; if(goods>=0){ vec3 gc=vec3(shelf(q.x,bw,us),clamp(q.y/ch,0.,1.),float(goods)); vec4 f0=textureGrad(uGoods,gc,dx/bw,dy/ch),f1=textureGrad(uGoods,gc+vec3(0.,0.,${GOODS}.),dx/bw,dy/ch); gLamp=(1.-f0.a)*(1.-f1.a); in1=pow(mix(f0.rgb*.8,f1.rgb,f1.a),vec3(2.2))*1.6; dark=.34; } else in1=PAL[int(rn(us,id+3)*13.)]*mix(.25,.6,sat(q.y/ch));
    #else
    vec3 in1=room(q,k,bw,ch,deep,us,id,goods,dx,dy,dark);
    #endif
    float lit=goods>=0?1.:step(type==3?.62:.52,rn(us,id)); 
    float cu=rn(us,id+6),cw=cu<.3?1.:cu<.75?.18+.22*rn(us,id+7):0.; float side=min(q.x-o.x,o.y-q.x)/w.x*2.;
    if(goods<0&&type!=5&&side<cw){ vec3 cl=CLOTH[int(rn(us,id+8)*6.)]; in1=cl*(.72+.28*sin(q.x*46.+sin(q.x*13.)*2.)*(1.-smoothstep(.02,.08,px.x))); dark=.85; }
    if(type==5) { float bl=rn(us,id+6); if(q.y>o.w-w.y*bl*.6) { in1=vec3(.75); dark=.8; } }
    g=in1; ao=(open?1.1:.62)*dark; dif=open?.35*exp(-abs(1.-dark)*3.):.16; em=in1*(goods>=0?.1+gLamp*.8:.05)*(1.-uNight); sun*=1.;
    if(goods>=0){ ao*=.75-.16*day; em*=1.-.65*day; dif*=1.-.55*day; sun*=1.-.72*day; lamp=mix(lamp,vec3(.93,.96,1.),.6); } float bright=goods>=0?1.7+gLamp*2.5:.95; em+=in1*lamp*lit*uNight*bright*(.45+.55*dark);
    if(!open){ rough=.05; sky=1.; uint hp=ih(us,uint(id+int((q.x-o.x)/w.x*cols)*5)); gn=normalize(N+(T*(float(hp&255u)/255.-.5)+vec3(0.,1.,0.)*(float((hp>>8)&255u)/255.-.5))*(type==5?.018:.03)); }
    if(type==5&&fl>0){ g=mix(vec3(.2,.3,.36),vec3(.34,.4,.4),rn(us,26)); met=.85; ao=.9; dif=1.; em*=.7; }
    if(louvre){ float z=every(q.y,.07)/.07; g=FRAME[2+int(rn(us,20)*4.)]*(1.-.45*(z+.5)*(1.-smoothstep(.02,.06,px.y))); bars=max(bars,line(q.x-(o.x+o.y)*.5,.06,px.x)); rough=.65; sky=0.; em=vec3(0.); ao=.85; dif=1.; gn=N; }
    bars=mix(bars,.16,far); g=mix(g,fr,bars); ao=mix(ao,.9,bars); dif=mix(dif,1.,bars); rough=mix(rough,.5,bars); sky*=1.-bars; em*=1.-bars; met*=1.-bars;
    grid=mix(grid,.12,far); g=mix(g,vec3(.75),grid); ao=mix(ao,1.,grid); dif=mix(dif,1.,grid); sky*=1.-grid; em*=1.-grid;
  }
  if(shop&&named&&fl<1) gEmit+=c*vec3(1.,.8,.55)*uNight*(what==5||what==7?.34:.08)*(.35+.65*exp(-abs(P.y-1.8)*.9));          // light spilling on the wall
  gN=normalize(mix(wn,gn,cov)); gRough=mix(gRough,rough,cov); gAO*=mix(1.,ao,cov); gSun=mix(gSun,gSun*sun,cov); gDif=mix(1.,dif,cov); gSky=sky*cov; gMetal=met*cov; gEmit=mix(gEmit,em,cov);
  return mix(c,g,cov);
}

vec3 roof(vec3 N){
  vec2 uv=vW.xy; int l=int(vI.z); uint us=vI.x; vec2 dx=dFdx(uv),dy=dFdy(uv); vec2 d1=vec2(dx.x,dy.x),d2=vec2(dx.y,dy.y);
  float sc=l==3?2.7:l==4?2.4:l==5?4.:l==2?2.8:2.2; vec2 off=vec2(rn(us,31),rn(us,32));
  #if LEVEL > 1
  vec3 ph=photo(l,uv/sc+off,dx/sc,dy/sc),b=vec3(0.,0.,.8); float cloud=textureGrad(uMatC,vec3(uv*.06+off,1.),dx*.06,dy*.06).g*2.,run=cloud*.7+.32;
  #else
  vec3 ph=photo(l,uv/sc+off,dx/sc,dy/sc),b=bump(l,uv/sc+off,dx/sc,dy/sc);
  float cloud=textureGrad(uMatC,vec3(uv*.06+off,1.),dx*.06,dy*.06).g*2.,run=textureGrad(uMatC,vec3(uv.x*.24,uv.y*.03+off.x,5.),vec2(dx.x*.24,dx.y*.03),vec2(dy.x*.24,dy.y*.03)).g*2.;
  #endif
  vec3 c=vC*ph; float age=rn(us,7);
  vec3 dpx=dFdx(vP),dpy=dFdy(vP); float det=dx.x*dy.y-dx.y*dy.x; vec3 T=normalize((dpx*dy.y-dpy*dx.y)*sign(det)+1e-9),B=normalize((dpy*dx.x-dpx*dy.x)*sign(det)+1e-9);
  bool metal=l==2||l==7;
  gRough=metal?.42+.3*b.z:l==4?.45:mix(.6,.95,b.z);
  c*=mix(1.,cloud,l==5?1.3:.8);
  if(metal){ c=mix(c,vec3(.23,.1,.05),sat((1.12-run)*(4.*age-1.2))*.75); c*=1.-.3*line(every(uv.x+off.x*3.,1.05),.04,max(length(d1),1e-4)); c*=1.-.25*line(every(uv.y+off.y*3.,2.6),.05,max(length(d2),1e-4)); }
  else c*=1.-sat((1.1-run)*2.)*.3*(.4+age);
  if(l==5) c*=1.-.25*line(every(uv.x,3.1),.05,max(length(d1),1e-4))-.25*line(every(uv.y,3.1),.05,max(length(d2),1e-4));
  if(vI.w>=3u){
    // Panel UVs run down from the coping. Let rain collect below the lip.
    float y=-uv.y, aa=max(length(d1),.001);
    c*=1.-(1.-uNight)*(.13+.52*sat((1.14-run)*3.)*exp(-y*.85));
    if(vI.w==4u){
      float x=uv.x+.14*mod(floor(y/.09),2.);
      float joint=min(abs(every(x,.28)),abs(every(y,.09)));
      c=mix(c,vec3(.29,.255,.21),line(joint,.006,aa)*(1.-smoothstep(.02,.08,aa)));
    } else if(vI.w==5u){
      if(abs(every(uv.x,.14))>.018&&y>.09&&y<1.51&&abs(y-.28)>.04) discard;
    } else if(vI.w==7u) c*=.85+.24*cos(uv.x*52.)*(1.-smoothstep(.03,.12,aa));
  }
  gN=normalize(N+(T*b.x+B*b.y)*(metal?.75:l==3?1.:.5)); gAO=.95;
  return c;
}`;

// Shared by the far and near materials: hands our values to three's standard lighting.
export function plug(s, body) {
  const chunk = THREE.ShaderChunk;
  s.fragmentShader = s.fragmentShader
    .replace('#include <clipping_planes_pars_fragment>', `#include <clipping_planes_pars_fragment>\n${COMMON}\n${body.pars}`)
    .replace('#include <color_fragment>', body.main)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gRough;')
    .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gMetal;')
    .replace('#include <normal_fragment_maps>', 'normal=normalize((viewMatrix*vec4(gN,0.)).xyz);')
    .replace('#include <emissivemap_fragment>', `totalEmissiveRadiance+=gEmit;
      #if !defined(USE_ENVMAP) && defined(USE_FOG) && NUM_HEMI_LIGHTS > 0
      { vec3 vd=normalize(uEye-vP),rf=reflect(-vd,gN); float fr=gMetal>.1?.5:.05+.95*pow(1.-sat(dot(vd,gN)),5.);   // no environment map: the sky's two colours stand in
        totalEmissiveRadiance+=max(gSky,gMetal)*fr*mix(fogColor,hemisphereLights[0].skyColor*.35,sat(rf.y*1.6))*.9; }
      #endif`)
    .replace('#include <lights_fragment_begin>', chunk.lights_fragment_begin.replace(/getDirectionalLightInfo\([^;]*;/g, '$&\ndirectLight.color*=gSun;'))
    .replace('#include <aomap_fragment>', 'float baseAO = mix(.84, 1., smoothstep(0., 3.0, max(vP.y, 0.))); reflectedLight.indirectDiffuse*=gAO*baseAO; reflectedLight.indirectSpecular*=mix(gAO,1.,gSky); reflectedLight.directDiffuse*=gDif*mix(.90, 1., baseAO);');
}

// aSlot: the tile; its share in uTiles says how much of it is drawn yet. The boxes of city-far.js cover the other pixels.
export function farMaterial(U) {
  const m = new THREE.MeshStandardMaterial();
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 aW; attribute uvec4 aI; attribute vec4 aC; flat varying uvec4 vI; varying vec4 vW; varying vec3 vP; varying vec3 vC; varying vec3 vNw; flat varying vec3 vS; attribute float aSlot; flat varying float vIn; uniform sampler2D uTiles;`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvIn=texelFetch(uTiles,ivec2(int(aSlot)&63,int(aSlot)>>6),0).r; vI=aI; vW=aW; vP=position; vC=pow(aC.rgb,vec3(2.2)); vNw=normal; vS=aC.rgb;\nif((aI.y&32768u)==0u){ uint q=(aI.y>>7&255u)<<8|uint(aC.a*255.+.5); vC=q==0u?vec3(-1.):pow(vec3(q>>11,q>>5&63u,q&31u)/vec3(31.,63.,31.),vec3(2.2)); }\n#if LEVEL > 1\nif(vIn<=.5) transformed=vec3(0.,-9e4,0.);\n#endif');
    plug(s, { pars: WALLS + '\nflat varying float vIn;', main: '\n#if LEVEL < 2\nif(vIn<.999&&ign(gl_FragCoord.xy)>=vIn) discard;\n#endif\ndiffuseColor.rgb=(vI.y&32768u)!=0u?roof(normalize(vNw)):wall(normalize(vNw));' });
  };
  return m;
}
