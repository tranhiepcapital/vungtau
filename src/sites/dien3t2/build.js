// Sources: see plan.js. Seen: two round concrete masts side by side, three storeys of pointed steel arms with an insulator on each, a steel frame on top; one slim lattice pole.
// Guessed: exact length of the arms, sag of the wires. The line ends where the photos stop giving a place.
import { front } from '../front.js';

export default kit => {
  const T = front(kit), { beam } = T, { site: { at: [X,Z], poles }, small } = kit, tips = [], steel = '#838b8f', stone = '#b0aca3', fine = { fine: true };
  poles.forEach(([x,z,h,lattice],i) => {
    const a = poles[Math.max(i-1,0)], b = poles[i+1] ?? poles[i], l = Math.hypot(b[0]-a[0],b[1]-a[1]), [dx,dz] = l ? [(b[0]-a[0])/l,(b[1]-a[1])/l] : [.8,-.6];
    const g = kit.land(x-X,z-Z), w = (s,y,f=0) => [x-X-dz*s+dx*f,g+y,z-Z+dx*s+dz*f], half = lattice ? y => .85-.5*y/h : () => .6;
    if (lattice) {
      const n = small ? 7 : 14, c = (y,k) => w([1,1,-1,-1][k&3]*half(y),y,[1,-1,-1,1][k&3]*half(y));
      for (let k=0;k<4;k++) { beam(c(-.3,k),c(h,k),.09,.09,steel); for (let j=0;j<n;j++) { const y = h*j/n, v = h*(j+1)/n; beam(c(y,k),c(v,k+1),.05,.05,steel); if (!small) beam(c(y,k+1),c(v,k),.05,.05,steel,fine); } }
    } else {
      for (const s of [-.6,.6]) { beam(w(s,-.4),w(s,h),.38,.38,stone); }
      for (let y=3;y<h-1;y+=small ? 6 : 3) beam(w(-.6,y),w(.6,y),.14,.2,stone);
      beam(w(-1.7,h),w(1.7,h),.12,.12,steel);
    }
    T.stop(x-X-.9,z-Z-.9,x-X+.9,z-Z-.9,x-X+.9,z-Z+.9,x-X-.9,z-Z+.9);
    const mine = []; for (const y of [h-2.6,h-5.6,h-8.6]) for (const s of [-1,1]) { const e = s*2.7;
      for (const f of small ? [0] : [-.3,.3]) beam(w(s*half(y),y,f),w(e,y),.08,.08,steel); beam(w(s*half(y+1.1),y+1.1),w(e,y),.07,.07,steel); beam(w(e,y),w(e,y-1.2),.11,.11,'#6d5347'); mine.push(w(e,y-1.2)); }
    tips.push(mine);
  });
  const n = small ? 3 : 8; for (let i=0;i+1<tips.length;i++) tips[i].forEach((a,k) => { const b = tips[i+1][k], f = t => a.map((v,j) => v+(b[j]-v)*t-(j===1 ? 3.6*t*(1-t) : 0)); for (let j=0;j<n;j++) beam(f(j/n),f((j+1)/n),.05,.05,'#50565a'); });
  return T.root;
};
