// One petrol station for all: canopy on columns, islands with dispensers, shop behind, price board at the kerb.
// Local x runs along the front edge of the canopy, +z points to the street; the front edge of the canopy lies at z = 0.
import { front, white, ink } from './front.js';
import { drawLogo } from './logo.js';

// Petrolimex mark: orange tile with a blue P (old) or the P alone on the ground colour.
export const petrolimex = (kit, bg = white) => kit.paint(96,96,g => {
  g.fillStyle = bg; g.fillRect(-4,-4,104,104); if (drawLogo(kit,g,'petrolimex-mark-c',[8,8,80,80])) return;
  g.fillStyle = '#ef7a22'; g.beginPath(); g.moveTo(20,16); g.lineTo(58,16); g.quadraticCurveTo(82,18,82,42); g.quadraticCurveTo(82,66,56,68); g.lineTo(44,68); g.lineTo(44,82); g.lineTo(20,82); g.closePath(); g.fill();
  g.fillStyle = '#1f4fa3'; g.beginPath(); g.moveTo(20,34); g.lineTo(48,34); g.quadraticCurveTo(62,35,62,46); g.quadraticCurveTo(62,56,48,57); g.lineTo(36,57); g.lineTo(36,82); g.lineTo(20,82); g.closePath(); g.fill();
});
// A tall board painted in one picture: rows [text, share of the height, ground, letters].
export const board = (kit, w, h, rows, bg, logo) => kit.paint(w,h,g => {
  g.fillStyle = bg; g.fillRect(-4,-4,w+8,h+8); g.textAlign = 'center'; g.textBaseline = 'middle'; let y = 0;
  for (const [text,share,ground,fg] of rows) {
    const e = h*share; if (ground) { g.fillStyle = ground; g.fillRect(0,y+1,w,e-2); }
    let s = e*.62; g.font = `bold ${s}px "Helvetica Neue", Arial, sans-serif`; s *= Math.min(1,w*.86/Math.max(1,g.measureText(text).width)); g.font = `bold ${s}px "Helvetica Neue", Arial, sans-serif`;
    g.fillStyle = fg; if (text && !(logo && !y && drawLogo(kit,g,logo,[w*.06,e*.08,w*.88,e*.84]))) g.fillText(text,w/2,y+e/2); y += e;
  }
});

export function station(kit, o) {
  const T = front(kit), { box, panel, beam, drape, stop } = T, small = kit.small, fine = { fine: true };
  const { l, r, b, y = 5, bands, soffit = '#e9ebea' } = o.canopy;
  drape(o.apron,o.lift ?? .16,o.floor ?? '#a9a7a2',{ su: 7 });
  // canopy: bands [height, colour, how far it stands out] from the soffit up
  let top = y; box(l+.1,r-.1,y-.06,y,b+.1,-.1,soffit,{ glow: .25 });
  for (const [h,col,out = 0] of bands) { box(l-out,r+out,top,top+h,b-out,out,col,{ glow: .12 }); top += h; }
  if (!small && o.canopy.ribs) for (let x = l+.5; x < r; x += .5) box(x,x+.03,y-.09,y-.06,b+.1,-.1,'#c3c8ca',fine);
  const nl = Math.max(2,Math.round((r-l)/5)), nz = Math.max(1,Math.round(-b/6));
  for (let i=0;i<nl;i++) for (let j=0;j<nz;j++) { const x = l+(r-l)*(i+.5)/nl, z = b*(j+.5)/nz; box(x-.7,x+.7,y-.12,y-.06,z-.14,z+.14,white,{ glow: 1 }); if (!j) kit.lamp(...spot(kit,x,y-.3,z),7,false); }
  const { xs, zs, w = .5, col, parts } = o.columns;
  for (const x of xs) for (const z of zs) {
    if (parts) { let q = 0; for (const [h,c] of parts) { box(x-w/2,x+w/2,q,Math.min(q+h,y),z-w/2,z+w/2,c); q += h; } } else box(x-w/2,x+w/2,0,y,z-w/2,z+w/2,col);
    T.post(x,z,w*.7);
  }
  // islands: centre x, z, dispensers per island
  const p = o.pumps, logo = p.logo;
  for (const [cx,z] of p.at) {
    const n = p.n ?? 2, half = n*.72+.25;
    box(cx-half,cx+half,0,.32,z-.55,z+.55,p.island ?? '#8d8b87'); stop(cx-half,z-.55,cx+half,z-.55,cx+half,z+.55,cx-half,z+.55);
    for (let i=0;i<n;i++) { const u = cx+(i-(n-1)/2)*1.44;
      box(u-.46,u+.46,.32,1.72,z-.3,z+.3,p.body ?? white); box(u-.46,u+.46,1.72,2.35,z-.3,z+.3,p.head ?? ink);
      for (const s of [1,-1]) { if (s < 0 && small) continue; T.at(u,0,z,s > 0 ? 0 : Math.PI,() => {
        panel(-.38,.38,1.8,2.24,.31,'#c9d6d2',{ glow: .7 }); if (logo) panel(-.27,.27,.72,1.26,.31,'#ffffff',{ cell: logo }); else panel(-.36,.36,.5,1.5,.31,p.face ?? '#2a62a8');
        if (!small) { beam([.5,1.9,0],[.62,.8,.12],.045,.045,ink,fine); beam([.62,.8,.12],[.52,1.25,.2],.045,.045,ink,fine); }
      }); }
    }
  }
  const s = o.shop;
  if (s) {
    box(s.l,s.r,-.4,s.h,s.b,s.f,s.wall); box(s.l-.15,s.r+.15,s.h-.1,s.h+.22,s.b-.15,s.f+.35,s.trim ?? white);
    const n = Math.max(2,Math.round((s.r-s.l)/2.6));
    for (let i=0;i<n;i++) { const x = s.l+(s.r-s.l)*(i+.5)/n, door = i === (s.door ?? 1); T.pane(x-(door ? .6 : .8),x+(door ? .6 : .8),door ? .15 : 1,door ? 2.2 : 1.35,s.f+.04,.5); }
    if (s.hip) hip(T,s.l-.6,s.r+.6,s.b-.6,s.f+.6,s.h+.2,s.hip[0],s.hip[1]);
  }
  return { ...T, top, logo: petrolimex, hip: (...a) => hip(T,...a), small,
    // price board on two posts, the same on both faces
    pylon({ x, z, w, y0, y1, cell, frame = white, turn = 0 }) {
      const g = T.land(x,z); T.at(x,g,z,turn,() => { for (const s of [-1,1]) box(s*w*.42-.06,s*w*.42+.06,-.4,y1,-.06,.06,frame); box(-w/2-.05,w/2+.05,y0-.05,y1+.05,-.09,.09,frame);
        for (const a of [0,Math.PI]) T.at(0,0,0,a,() => panel(-w/2,w/2,y0,y1,.1,'#ffffff',{ cell, glow: .8 })); }); T.post(x,z,.4); } };
}
const spot = (kit,x,y,z) => { const t = kit.site.turn, c = Math.cos(t), s = Math.sin(t); return [c*x+s*z,y,-s*x+c*z]; };
// plain hipped roof over a rectangle
export function hip(T, l, r, b, f, y, h, col) {
  const d = Math.min(r-l,f-b)/2, wide = r-l > f-b, m = wide ? [[l+d,y+h,(b+f)/2],[r-d,y+h,(b+f)/2]] : [[(l+r)/2,y+h,f-d],[(l+r)/2,y+h,b+d]], A = [l,y,f], B = [r,y,f], C = [r,y,b], D = [l,y,b], [p,q] = m;
  if (wide) { T.quad(A,B,q,p,col); T.quad(C,D,p,q,col); T.tris([B,C,q].map(v => T.V(...v)),col); T.tris([D,A,p].map(v => T.V(...v)),col); }
  else { T.quad(B,C,q,p,col); T.quad(D,A,p,q,col); T.tris([A,B,p].map(v => T.V(...v)),col); T.tris([C,D,q].map(v => T.V(...v)),col); }
}
