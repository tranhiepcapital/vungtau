import { islands } from './circles.js';

// Part of the median mesh. UV heights 21..24 are the painted concrete and reflectors.
// 1378553960101689, 918841936896081, 545126531707077 (flower bed and floodlights).
// Hàng Điều is estimated from its neighbours. All vertical dimensions estimated.
const white = [.8,.79,.7], silver = [.42,.49,.53], dark = [.06,.073,.08], up = [0,1,0], tau = Math.PI * 2;
export function drawIslands({ inside, height, quad, bush, rings }) {
  for (const [x, z, r, kind] of islands) {
    if (!inside(x, z)) continue;
    const small = kind === 'rail', bright = kind === 'paradise', n = small ? 24 : r > 30 ? 96 : 64;
    const base = height(x,z), rim = [], floor = [];
    for (let i = 0; i < n; i++) {
      const a = tau * i / n, u = Math.cos(a), v = Math.sin(a);
      rim.push(x + r*u, z + r*v);
      floor.push(height(x + r*u,z + r*v));
    }
    rings.push(rim);
    // Profile follows local ground at the perimeter and blends into the centre.
    function band(a, b, h, k, color, paint = 0, leaves = false) {
      const vertex = (i, top) => {
        const t = tau*i/n, u = Math.cos(t), v = Math.sin(t), radius = top ? b : a;
        const y = base + (floor[i%n]-base)*radius/r + (top ? k : h);
        const normal = a === b ? [u,.18,v] : up;
        return [x+u*radius, y, z+v*radius, normal, (bright ? -1 : 1)*i/n*Math.round(tau*r/(paint === 23 ? 2 : 2.6)), leaves ? .16*radius : paint ? paint+top : 20, color, top ? 1 : .78];
      };
      for(let i=0;i<n;i++) quad(vertex(i,0),vertex(i+1,0),vertex(i+1,1),vertex(i,1));
    }
    // 554767767272340: low red arrows below separate blue chevrons.
    const H = bright ? .38 : small ? .48 : .65;
    if (bright) {
      band(r,r,-.24,.02,white);
      band(r,r,.02,H,[.83,.71,.79],21);
    } else band(r,r,-.24,H,white,small ? 0 : 22);
    band(r,r-.24,H,H,white);
    band(r-.04,r-.04,H,H+.29,white,23);
    if (small) { band(r-.24,0,H,H,[.25,.24,.215]); continue; }
    if (bright) {
      // Alternating beds follow the slope, with flowers just above the leaves.
      band(r-.22,r-.55,H,H+.38,[.18,.32,.025],0,true);
      band(r-.55,r-1.55,H+.38,1.05,[.39,.54,.025],0,true);
      band(r-1.55,r-3,1.05,1.41,[.45,.021,.026],0,true);
      band(r-3,r-5,1.41,1.69,[.64,.52,.018],0,true);
      band(r-5,0,1.69,2.1,[.18,.35,.023],0,true);
      for (let i=0;i<5*n;i++) {
        const t=tau*i/(5*n), u=Math.cos(t), v=Math.sin(t), red=i%2, d=(red ? 2.4 : 3.9)+.35*Math.sin(17*i);
        const y=base+(height(x+r*u,z+r*v)-base)*(1-d/r)+(red ? 1.3 : 1.61)+.11*Math.sin(37*i);
        const petal=(a,h)=>[x+(r-d)*u-a*v,y+h,z+(r-d)*v+a*u,[u,.7,v],a*3,-3+h*5,red ? [.85,.025,.04] : [.95,.73,.015],1];
        quad(petal(-.22,0),petal(0,.19),petal(.22,0),petal(0,-.19));
      }
      sculpture(x,base+1.9,z,quad);
      continue;
    }
    band(r-.22,r-.42,H,H+.48,[.095,.2,.019],0,true);
    band(r-.42,r-1.9,H+.48,H+.55,[.18,.31,.028],0,true);
    band(r-1.9,0,H+.55,1.45,[.075,.16,.021],0,true);
    for (let i=0;i<n;i++) {
      const a=tau*i/n, u=Math.cos(a), v=Math.sin(a);
      const y=floor[i]+1.13;
      if (i%4===0) bush(x+(r-2.9)*u,y,z+(r-2.9)*v,.83,1,[.045,.105,.015]);
      if (kind==='flowers') bush(x+(r-.9)*u,y,z+(r-.9)*v,.34,.8,[.72,.69,.49]);
    }
    if (kind==='mast') {
      const h = 27;
      band(.34,.21,1,h,silver);
      band(1.45,1.45,h-.5,h,dark);
      band(1.45,0,h,h,silver);
      for (let i=0;i<10;i++) {
        const t=tau*i/10,u=Math.cos(t),v=Math.sin(t);
        const p=(a,b)=>[x+u*(1.5-b*.28)-v*a,base+h+b,z+v*(1.5-b*.28)+u*a,[u,-.28,v],0,20,white,1];
        quad(p(-.29,-.45),p(.29,-.45),p(.29,.19),p(-.29,.19));
      }
    }
  }
}

// Paradise, 1379515016525618 and 1111240510967991: three white bands with
// blue checks wind round a chequered ball on a dark post. About 9 m high and
// 8 m wide, estimated from the photo; the far side is a guess.
function sculpture(x,y,z,quad) {
  const white = [.55,.6,.62], blue = [.05,.22,.46], teal = [.06,.3,.36], post = [.07,.08,.09], stone = [.52,.49,.42];
  // angle 0 is right and a quarter turn is near, seen from the south-west approach
  const spot = (t,r,h,n,c,k) => {
    const u=Math.cos(t), v=Math.sin(t), X=.94*u-.35*v, Z=.35*u+.94*v;
    return [x+r*X, y+h, z+r*Z, n===0 ? up : [n*X,.25,n*Z], 0, 20, c, k];
  };
  const both = (p,q,r,s) => quad(p,q,r,s); // the material shows both sides
  const drum = (r,h,k,c) => { for (let i=0;i<16;i++) { const a=tau*i/16,b=tau*(i+1)/16; both(spot(a,r,h,1,c,.9),spot(b,r,h,1,c,.9),spot(b,r,k,1,c,1),spot(a,r,k,1,c,1)); both(spot(a,r,k,0,c,1),spot(b,r,k,0,c,1),spot(b,0,k,0,c,1),spot(a,0,k,0,c,1)); } };
  drum(2.9,-.5,.4,stone); drum(.42,.4,1.6,post);
  for (let i=0;i<16;i++) for (let j=0;j<8;j++) {
    const c=(i+j*2)%4===0 ? teal : white, e=(m,n)=>{ const f=Math.PI*(n/8-.5); return spot(tau*m/16,1.65*Math.cos(f),2.9+1.65*Math.sin(f),1,c,.8+.25*n/8); };
    both(e(i,j),e(i+1,j),e(i+1,j+1),e(i,j+1));
  }
  // start angle, end angle, height of the tip, width of the band
  for (const [from,to,top,wide] of [[3.7,.25,5.3,1.9],[4.5,.35,8.2,1.9],[1.15,-2.5,6.2,1.8]]) {
    const n=30, at=(i,w,c)=>{
      const t=i/n, swell=Math.sin(Math.min(1,t*2.4)*Math.PI/2), taper=1-.45*t*t;
      const h=.4+(top-.4)*Math.sin(t*1.45)/Math.sin(1.45)*(.35+.65*t)+(w-.5)*wide*taper, r=1.9+1.95*swell-.55*Math.abs(w-.5)*wide*taper;
      return spot(from+(to-from)*t,r,Math.max(.4,h),1,c,.82+.25*w);
    };
    for (let i=0;i<n;i++) for (let k=0;k<4;k++) {
      const c=((i>>1)+k)%4===0 || ((i>>1)+k*3)%8===5 ? blue : white;
      both(at(i,k/4,c),at(i+1,k/4,c),at(i+1,k/4+.25,c),at(i,k/4+.25,c));
    }
  }
}

// service strip only. Keep the ordinary warm foliage and distant silhouette.
export function blossoms(trees, inside, height, quad, hash) {
  for (let i=0;i<trees.length;i+=3) {
    const x=trees[i], z=trees[i+1], k=trees[i+2];
    if (x<3990 || x>4260 || Math.abs(z+5628+(x-4222)*.67)>1 || Math.floor(k)!==136 || !inside(x,z)) continue;
    const h=(k%1)*4*12.7, y=height(x,z)+h*.635;
    for (let j=0;j<110;j++) {
      const t=j*2.4, u=Math.cos(t), v=Math.sin(t), a=hash(j,x), b=hash(z,j);
      const d=h*(.12+.27*a), r=.2+.22*b;
      const pt=(m,n)=>[x+u*d+v*m*r,y+(.78-a*.95)*h*.36+(b-.5)*h*.12+n*r,z+v*d-u*m*r,[u,.5,v],m,-3+n,[1,.62+.2*a,.012],.85+n*.25];
      quad(pt(-1,0),pt(0,1),pt(1,0),pt(0,-1));
    }
  }
}
