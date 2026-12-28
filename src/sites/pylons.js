// The 220 kV line that follows 30 Tháng 4: lattice towers, insulators and sagging wires. Used by caothebac and caothenam.
// six pairs of short arms. Guessed: height (48 to 70 m read from five photos, 58 taken), number of wires, the towers south of -9118, which no photo shows from near by.
const { hypot, atan2, sin, cos, max, abs } = Math;
export const LINE = [[8354.8,-9696.7],[8268.8,-9409.8],[8219,-9243],[8079.7,-9118.1],[7840.8,-8902.8],[7575.3,-8660.7],[7321.2,-8432],[7057.4,-8192.3],[6803.9,-7964.1],[6538.4,-7722.3],[6272.3,-7480.5]];
export const H = 58, LEVELS = [27,32.5,38,43.5,49,54.5];
export const turnOf = i => { const a = LINE[max(i-1,0)], b = LINE[i+1] ?? LINE[i]; return atan2(b[0]-a[0],b[1]-a[1]); };
// half width of the shaft at height y
export const half = y => y < 24 ? 4.4-2.4*(y/24)**.85 : 2-.55*(y-24)/(H-24);
export const reachOf = k => k%2 ? 5.6 : 4.8;
export function pylonPlan(name, from, to, at, r, ride) {
  return { name, at, r, ride, up: 63, look: 28, off: [70,12,60], chunk: 20000, clear: [],
    houses: [], far: LINE.slice(from,to).flatMap(([x,z],i) => { const turn = -turnOf(from+i); return [{ x, z, turn, w: 1.5, d: 1.5, h: H, wall: '#aab4ba' }, { x, z, turn, w: 9, d: .5, y: 30, h: .9, wall: '#aab4ba' }]; }), line: [from,to] };
}
export function pylons(kit) {
  const { THREE, small, site: { at: [X,Z], line: [from,to] } } = kit, root = new THREE.Group(), P = [], grey = '#7f898e', V = (...a) => new THREE.Vector3(...a);
  const up = V(0,1,0), side = V(1,0,0);
  // three-sided bar without ends
  const bar = (p,q,r) => { const d = q.clone().sub(p).normalize(), u = d.clone().cross(abs(d.y) > .9 ? side : up).normalize(), v = d.clone().cross(u), c = [0,1,2].map(k => u.clone().multiplyScalar(r*cos(k*2.0944)).addScaledVector(v,r*sin(k*2.0944)));
    for (let k=0;k<3;k++) { const a = c[k], b = c[(k+1)%3], l = [p.clone().add(a),p.clone().add(b),q.clone().add(b),q.clone().add(a)]; P.push(l[0],l[1],l[2],l[0],l[2],l[3]); } };
  const tips = [];
  for (let n=from-(from?1:0);n<to;n++) {
    const [x,z] = LINE[n], base = V(x-X,0,z-Z), t = turnOf(n), c = cos(t), s = sin(t); base.y = kit.land(base.x,base.z);
    const w = (a,y,b) => V(base.x+a*c+b*s,base.y+y,base.z-a*s+b*c), cor = (y,k) => { const h = half(y), [a,b] = [[1,1],[1,-1],[-1,-1],[-1,1]][k&3]; return w(a*h,y,b*h); };
    tips.push([...LEVELS.flatMap((y,k) => [-1,1].map(q => w(q*reachOf(k),y-1.5,0))),w(-2.6,H+1,0),w(2.6,H+1,0)]);
    if (n<from) continue;                                  // only the wires come from the neighbouring part
    const ys = small ? [0,9,17,24,33,43,H] : [0,5.5,10.5,15.5,20,24,27,29.8,32.5,35.2,38,40.7,43.5,46.2,49,51.7,54.5,H];
    for (let i=0;i+1<ys.length;i++) for (let k=0;k<4;k++) {
      const a = ys[i], b = ys[i+1], fat = a<24; bar(cor(a,k),cor(b,k),fat ? .17 : .14);
      bar(cor(a,k),cor(b,k+1),fat ? .09 : .07); if (!small || fat) bar(cor(a,k+1),cor(b,k),fat ? .09 : .07); if (i) bar(cor(a,k),cor(a,k+1),.07); if (i+2===ys.length) bar(cor(b,k),cor(b,k+1),.09);
    }
    LEVELS.forEach((y,k) => { for (const q of [-1,1]) { const e = w(q*reachOf(k),y,0), h = half(y); for (const b of [-1,1]) bar(w(q*h,y,b*h),e,.085); for (const b of small ? [0] : [-1,1]) bar(w(q*half(y+1.7),y+1.7,b*half(y+1.7)),e,.07); bar(e,w(q*reachOf(k),y-1.5,0),.11); } });
    for (const q of [-1,1]) for (const b of [-1,1]) bar(w(q*half(H),H,b*half(H)),w(q*2.6,H+1,0),.07);
    for (const a of [-1,1]) for (const b of [-1,1]) { const f = w(a*half(0),0,b*half(0)); kit.post(f.x,f.z,.55); bar(V(f.x,f.y-.8,f.z),V(f.x,f.y+.7,f.z),.42); }
  }
  // wires hang 5 m through; the ends of neighbouring parts meet at the same tower
  const m = small ? 4 : 12; for (let i=0;i+1<tips.length;i++) tips[i].forEach((a,k) => { const b = tips[i+1][k], f = t => a.clone().lerp(b,t).setY(a.y+(b.y-a.y)*t-20*t*(1-t)); for (let j=0;j<m;j++) bar(f(j/m),f((j+1)/m),k<12 ? .045 : .03); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P.flatMap(p => [p.x,p.y,p.z]),3)); g.computeVertexNormals(); root.add(kit.mesh(g,grey)); return root;
}
