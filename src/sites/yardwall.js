// Yard walls of schools: a footing (rough stone or painted), an open fence on it drawn as one see-through picture per bay, posts between.
// Points [x, z] run from left to right as seen from the street; the wall follows the ground.
import { front, white } from './front.js';

const crisp = (g,w,h,f) => { g.clearRect(-2,-2,w+4,h+4); f(); };
export function yard(kit) {
  const T = front(kit), { box, beam, quad, land, stop } = T, cells = {};
  const once = (k,f) => cells[k] ??= f();
  const pic = {
    // rough stones laid without courses
    rubble: () => once('rubble',() => kit.paint(256,128,g => { g.fillStyle = '#4e4a45'; g.fillRect(-4,-4,264,136); const tone = ['#7d766c','#8c857a','#6d675f','#968d80','#756b60'];
      for (let j=0;j<6;j++) for (let i=0;i<9;i++) { const x = i*30+(j%2)*13-6, y = j*22; g.fillStyle = tone[(i*3+j*5)%5]; g.beginPath(); g.moveTo(x+4,y+2+(i%3)*2); g.lineTo(x+22+(j%3)*2,y+1); g.lineTo(x+27,y+11+(i%2)*4); g.lineTo(x+17,y+20); g.lineTo(x+3,y+18-(i%3)*2); g.closePath(); g.fill(); } })),
    // upright bars between two rails
    bars: (col,n = 9,thick = 7) => once('bars'+col+n,() => kit.paint(192,128,g => crisp(g,192,128,() => { g.fillStyle = col; g.fillRect(-2,6,196,8); g.fillRect(-2,112,196,10); for (let i=0;i<n;i++) g.fillRect((i+.5)*192/n-thick/2,2,thick,126); }))),
    // turned balusters under a rail
    urns: (col,rail,n = 8) => once('urns'+col,() => kit.paint(192,128,g => crisp(g,192,128,() => { g.fillStyle = col; for (let i=0;i<n;i++) { const x = (i+.5)*192/n; g.fillRect(x-6,8,12,114); g.fillRect(x-8.5,54,17,44); } g.fillStyle = rail; g.fillRect(-2,-2,196,18); g.fillRect(-2,114,196,16); }))),
    // brick lattice: upright bars, every third bay a honeycomb
    brick: (col,dark,comb) => once('brick'+comb,() => kit.paint(192,128,g => crisp(g,192,128,() => { g.fillStyle = col; g.fillRect(-2,-2,196,20); g.fillRect(-2,108,196,22);
      if (comb) for (let j=0;j<5;j++) for (let i=0;i<8;i++) g.fillRect(i*24+(j%2)*12,18+j*18,14,17); else for (let i=0;i<12;i++) g.fillRect(i*16+3,10,10,110); g.fillStyle = dark; g.fillRect(-2,16,196,3); g.fillRect(-2,106,196,3); }))),
  };
  // o: base height and picture or colour, cap colour, fence cell(i) and height, posts { w, h, col, cap }, bay length; gaps: [[from, to] along the run]
  function run(p, o) {
    let s = 0; const { base = .5, stone, col = white, cap = white, fence = 1.1, bay = 2.4, cell, post, gaps = [], depth = .26, back = true } = o;
    for (let k=0;k+1<p.length;k++) { const [a,b] = p[k], [c,d] = p[k+1], L = Math.hypot(c-a,d-b), n = Math.max(1,Math.round(L/bay)), ux = (c-a)/L, uz = (d-b)/L, ox = uz*depth, oz = -ux*depth;
      for (let i=0;i<n;i++) { const m = s+L*(i+.5)/n; if (gaps.some(([u,v]) => m > u && m < v)) continue;
        const f = t => [a+(c-a)*t,b+(d-b)*t], u = f(i/n), v = f((i+1)/n), yu = land(...u), yv = land(...v), P = (q,y,e = 0) => [q[0]+ox*e,y,q[1]+oz*e];
        quad(P(u,yu-.5),P(v,yv-.5),P(v,yv+base),P(u,yu+base),stone ? '#ffffff' : col,stone ? { cell: stone, su: bay, sv: base+.5 } : {});
        if (back) quad(P(v,yv-.5,1),P(u,yu-.5,1),P(u,yu+base,1),P(v,yv+base,1),stone ? '#8b857b' : col);
        const mid = [ox/2,oz/2]; beam([u[0]+mid[0],yu+base+.05,u[1]+mid[1]],[v[0]+mid[0],yv+base+.05,v[1]+mid[1]],depth+.1,.1,cap);
        if (cell) { const w = P(u,yu+base+.1,.5), z = P(v,yv+base+.1,.5), hi = q => [q[0],q[1]+fence,q[2]]; quad(w,z,hi(z),hi(w),'#ffffff',{ kind: 'cut', cell: cell(i+k*7) }); }
        if (post) { const e = P(u,yu,.5); T.at(e[0],yu,e[2],Math.atan2(-uz,ux),() => { box(-post.w/2,post.w/2,base,base+fence+(post.h ?? .2),-post.w/2,post.w/2,post.col); if (post.cap) box(-post.w/2-.05,post.w/2+.05,base+fence+(post.h ?? .2),base+fence+(post.h ?? .2)+.08,-post.w/2-.05,post.w/2+.05,post.cap); }); }
      }
      let from = 0; for (const [u,v] of [...gaps.map(([u,v]) => [Math.max(0,u-s),Math.min(L,v-s)]).filter(([u,v]) => v > u),[L,L]]) { if (u > from) { const A = [a+ux*from,b+uz*from], B = [a+ux*u,b+uz*u]; stop(...A,...B,B[0]+ox,B[1]+oz,A[0]+ox,A[1]+oz); } from = v; }
      s += L; }
  }
  // a house front as repeated pictures: bays of about su metres, storeys of sv
  const face = (l,r,y0,y1,z,cell,su,sv = y1-y0) => quad([l,y0,z],[r,y0,z],[r,y1,z],[l,y1,z],'#ffffff',{ cell, su, sv, glow: .25 });
  const side = (z0,z1,y0,y1,x,out,cell,su,sv = y1-y0) => out > 0 ? quad([x,y0,z1],[x,y0,z0],[x,y1,z0],[x,y1,z1],'#ffffff',{ cell, su, sv, glow: .25 }) : quad([x,y0,z0],[x,y0,z1],[x,y1,z1],[x,y1,z0],'#ffffff',{ cell, su, sv, glow: .25 });
  // one storey and bay of a school: wall, window with frame, optional shade above
  const bay = ({ wall, frame = white, shade, sill, w = 128, h = 128, lo = .3, hi = .8, l = .16, r = .84, k = 3 }) => kit.paint(w,h,g => { g.fillStyle = wall; g.fillRect(-4,-4,w+8,h+8);
    const x = w*l, y = h*(1-hi), W = w*(r-l), H = h*(hi-lo); g.fillStyle = frame; g.fillRect(x-3,y-3,W+6,H+6); g.fillStyle = '#4c5b66'; g.fillRect(x,y,W,H); g.fillStyle = '#7d93a0'; g.fillRect(x,y,W,H*.4); g.fillStyle = frame; for (let i=1;i<k;i++) g.fillRect(x+W*i/k-1.5,y,3,H); g.fillRect(x,y+H*.32,W,2.5);
    if (shade) { g.fillStyle = shade; g.fillRect(x-6,y-9,W+12,9); } if (sill) { g.fillStyle = sill; g.fillRect(-4,h-9,w+8,13); } });
  return { ...T, pic, run, face, side, bay, small: kit.small };
}
