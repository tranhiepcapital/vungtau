// Seen: ground floor set back between cream stone walls, white canopy bent around the corner, white folding gate, dark plaque and white board, three storeys of folded pale fins
// over dark blue glass, grey louvres on top, corner drum of light blue glass between grey piers with gold letters and the gold house mark, white ring on the roof, three flags on poles, blue and green roof boards.
// Guessed: heights (17 m on the map), the back, number of fins (counted 11 and 12), small print of the boards, which is left out.
import { front } from '../front.js';

const gold = '#e2a01f', pier = '#b4b8bf', fin = '#d3d8de', stone = '#d9d3c4';
const house = (g,x,y,s) => {                                 // mark: roof with a small chimney over the letters
  g.save(); g.translate(x,y); g.scale(s,s); g.strokeStyle = g.fillStyle = gold; g.lineWidth = .11; g.beginPath(); g.moveTo(-.62,-.08); g.lineTo(0,-.55); g.lineTo(.62,-.08); g.moveTo(-.16,-.45); g.lineTo(-.16,-.62); g.lineTo(.16,-.62); g.lineTo(.16,-.45); g.stroke();
  g.font = 'bold .56px "Helvetica Neue", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('GC',0,.2); g.fillRect(-.55,.46,1.1,.09); g.restore();
};
const word = (g,t,x,y,s,col) => { g.font = `bold ${s}px "Helvetica Neue", Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(t,x,y); };

export default kit => {
  const T = front(kit), { box, panel, quad, plan, pane, stop, post, at, cyl, beam } = T, small = kit.small, fine = kit.small ? {} : { fine: true };
  const y0 = 3.9, y1 = 14.9, top = 16.4, body = d => [[-9.3+d,-17.8+d],[9.2-d,-17.8+d],[9.2-d,-5-d*.4],[3.6-d*.4,-d],[-9.3+d,-d]];
  T.drape([[-9.6,.1],[3.6,.1],[9.3,-5],[9.3,-17],[11.4,-17],[11.4,-1.4],[6.6,4.4],[-9.6,4.4]],.12,'#bdb8ab',{ su: 7 });
  plan([[-7.6,-17],[7.4,-17],[7.4,-5.8],[2.8,-1.8],[-7.6,-1.8]],-.4,y0,stone); plan(body(.28),y0-.3,top,pier); plan(body(0),y0-.35,y0,'#8b9099'); plan(body(0),top-1.35,top,'#9a9da3');
  // glass of one storey behind the fins: a pale band at the slab, blue above, greenish on the lowest storey
  const glass = low => kit.paint(120,72,g => { const s = g.createLinearGradient(0,0,0,72); for (const [a,c] of low ? [[0,'#4c5f74'],[1,'#7d9a94']] : [[0,'#26345f'],[.6,'#35508a'],[1,'#5d7ba6']]) s.addColorStop(a,c); g.fillStyle = s; g.fillRect(-3,-3,126,78); g.fillStyle = '#8fa3b8'; g.fillRect(-3,64,126,11); g.fillStyle = '#1d2740'; for (let i=0;i<4;i++) g.fillRect(i*30,0,2,64); });
  const G = [glass(true),glass(false)], step = (y1-y0)/3;
  const wing = (l,r,n) => {
    for (let k=0;k<3;k++) panel(l,r,y0+k*step,y0+(k+1)*step,-.26,'#ffffff',{ cell: G[k ? 1 : 0], su: 4.4, sv: 9, glow: .3 });
    const w = (r-l)/n, m = (y0+y1)/2;
    for (let i=0;i<=n;i++) {                                 // a folded blade: wide at the foot, turning to the other side half way up
      const x = l+i*w; quad([x-.04,y0,0],[x+.17,y0,-.24],[x+.04,m,-.24],[x-.1,m,.02],fin); quad([x-.1,m,.02],[x+.04,m,-.24],[x+.17,y1,-.24],[x-.02,y1,0],fin); quad([x-.2,y0,-.24],[x-.04,y0,0],[x-.1,m,.02],[x-.2,m,-.24],'#a9b0ba'); quad([x-.2,m,-.24],[x-.1,m,.02],[x-.02,y1,0],[x-.2,y1,-.24],'#a9b0ba');
    }
    if (!small) for (let y=y1+.12;y<top;y+=.24) box(l,r,y,y+.1,.01,.07,'#c2c5c9',fine);
  };
  wing(-9.1,2.2,11); at(9.2,0,0,Math.PI/2,() => wing(6.3,17.6,12));
  // corner: piers and drum. Centre of the drum behind the cut corner, normal at 42 degrees
  const a0 = Math.atan2(5,5.6), cx = 4.75, cz = -3.75, R = 3.1, half = 1.2, n = small ? 6 : 10;
  plan([[2.2,.12],[3.2,.12],[3.6,-.3],[3.6,-1.6],[2.2,-1.4]],y0,top,pier); plan([[9.32,-6.4],[9.32,-5.4],[8.9,-4.9],[7.4,-4.9],[7.4,-6.4]],y0,top,pier);
  const W = 480, H = 1100, art = i => kit.paint(W/n,H,g => { g.translate(-i*W/n,0);
    const s = g.createLinearGradient(0,0,W,0); for (const [a,c] of [[0,'#3f86bd'],[.2,'#5fb0de'],[.42,'#a9dcf2'],[.52,'#d3f0fa'],[.62,'#8fcbe9'],[.85,'#5a9fcb'],[1,'#41789f']]) s.addColorStop(a,c); g.fillStyle = s; g.fillRect(-9,-9,W+18,H+18);
    g.fillStyle = '#5b7f7499'; g.fillRect(W*.7,H*.72,W*.24,H*.27); g.fillStyle = '#2d5f8a'; for (const y of [.12,.36,.4,.66,.7]) g.fillRect(-9,H*y,W+18,5); for (let i=0;i<=8;i++) g.fillRect(i*W/8-1,0,2.4,H);
    word(g,'GIA CAT GROUP',W/2,H*.055,56,gold); house(g,W/2,H*.875,112); word(g,'GIA CAT GROUP',W/2,H*.965,30,gold); });
  const pt = i => { const a = a0-half+2*half*i/n; return [cx+R*Math.sin(a),cz+R*Math.cos(a)]; };
  for (let i=0;i<n;i++) { const [x,z] = pt(i), [u,v] = pt(i+1); quad([x,y0+.55,z],[u,y0+.55,v],[u,top-.2,v],[x,top-.2,z],'#ffffff',{ cell: art(i), kind: 'gloss', glow: .4 }); }
  const cap = (r,b,c,col) => plan([...Array.from({length: n+1},(_,i) => { const a = a0-half*1.12+2.24*half*i/n; return [cx+r*Math.sin(a),cz+r*Math.cos(a)]; }),[7,-5.6],[3.4,-2]].reverse(),b,c,col);
  cap(R+.18,y0-.35,y0+.55,'#c9ccd1'); cap(R+.06,top-.2,top+.05,'#c9ccd1');
  // white ring over the roof, carried by short posts, with ribs to the roof edge
  const ring = [[-8.8,.35],[-4.4,.55],[0,.75]]; for (let i=0;i<=6;i++) { const a = a0-.75+1.5*i/6; ring.push([cx-.9+5*Math.sin(a),cz-.6+5*Math.cos(a)]); } ring.push([9.95,-9],[9.75,-13],[9.5,-17.4]);
  const Y = 17.55; for (let i=0;i+1<ring.length;i++) { const [a,b] = ring[i], [c,d] = ring[i+1]; beam([a,Y,b],[c,Y,d],.42,.3,'#f3f3f0'); }
  ring.forEach(([x,z],i) => { const q = x > 7 && z < -4 ? [x-2.2,z] : z > 0 && x < 2 ? [x,z-2.2] : [x-1.6,z-1.6]; beam([x,Y,z],[q[0],Y,q[1]],.22,.24,'#f3f3f0'); if (i%2 === 0) box(q[0]-.1,q[0]+.1,top-.05,Y,q[1]-.1,q[1]+.1,'#dfe0de'); });
  // roof boards at the far end: blue with the mark, green below
  at(-8.2,0,-3.6,.5,() => { box(-2.4,2.4,17.9,20.2,-.12,.08,'#2f7fbe'); panel(-2.4,2.4,17.9,20.2,.1,'#ffffff',{ glow: .7, cell: kit.paint(192,92,g => { g.fillStyle = '#2b84c6'; g.fillRect(-4,-4,200,100); house(g,96,36,48); word(g,'GIA CAT GROUP',96,77,20,gold); }) }); box(-2.2,2.4,16.7,17.6,-.1,.1,'#2f9a58'); for (const x of [-2,2]) box(x-.06,x+.06,top,18,-.1,0,'#8b9099'); });
  // canopy around the corner, entrance behind it
  plan([[-1.4,-1],[-1.4,1.5],[4.4,1.5],[10.3,-3.6],[10.3,-8],[8,-8],[8,-5],[3,-1]],3.28,3.52,'#f4f3ef');
  pane(-7.4,2.4,.6,2.5,-1.76,.6); at(5.1,0,-3.8,a0,() => { pane(-2.6,2.6,.3,2.8,.05,.8); for (const x of [-2.75,2.75]) box(x-.32,x+.32,-.3,3.3,-.1,.55,stone); box(-2.7,2.7,-.2,.3,-.1,1,'#c9c4b7'); });
  for (const [x,z] of [[-1,1.1],[9.9,-7.4]]) { box(x-.25,x+.25,-.3,3.3,z-.25,z+.25,stone); post(x,z,.35); }
  // garden walls left and right, plaque and board, folding gate
  box(-9.3,-3.1,-.4,2.95,.55,.85,stone); box(-3.7,-1.7,-.4,3.1,1,1.3,stone); panel(-3.45,-1.95,.75,2.85,1.32,'#ffffff',{ glow: .4, cell: kit.paint(96,136,g => { g.fillStyle = '#3a3b3f'; g.fillRect(-4,-4,104,144); house(g,48,38,42); word(g,'GIA CAT GROUP',48,72,10.5,gold); g.fillStyle = '#25262a'; for (let i=0;i<5;i++) g.fillRect(12,84+i*9,72,6); }) });
  at(10,0,-5.2,a0+.42,() => { box(-1.3,1.3,-.4,3.1,-.15,.15,'#eceae4'); panel(-1.1,1.1,.6,2.8,.17,'#f6f7f8'); box(-.95,.95,2.35,2.5,.16,.18,'#7fa9d6',fine); }); box(9.7,10,-.4,2.95,-17.4,-6.6,stone);
  if (!small) for (const [x,z,ry] of [[-7,.9,0],[-5,.9,0]]) at(x,0,z,ry,() => panel(-.55,.55,.2,2.7,.02,'#5f7d3d',fine));
  for (let i=0;i<11;i++) { const x = -1.5+i*.42; box(x,x+.07,.05,1.35,1.55,1.62,'#f7f7f5'); if (!small) { beam([x,.15,1.6],[x+.42,1.2,1.6],.05,.05,'#f7f7f5',fine); beam([x,1.2,1.6],[x+.42,.15,1.6],.05,.05,'#f7f7f5',fine); } }
  stop(-9.3,.5,-1.6,.5,-1.6,1.3,-9.3,1.3); stop(-1.6,1.4,3,1.4,3,1.7,-1.6,1.7); stop(9.6,-17.4,10.2,-17.4,10.6,-5,9.6,-5);
  box(-9.2,-1.9,-.3,.42,2.1,2.3,'#a3a7a4'); box(-9.2,-1.9,-.3,.36,1.3,2.1,'#6f5a42');
  // three flags in front of the drum
  const flag = kit.paint(72,48,g => { g.fillStyle = '#d3222c'; g.fillRect(-3,-3,78,54); g.fillStyle = '#ffdf2e'; g.beginPath(); for (let i=0;i<10;i++) { const a = -Math.PI/2+i*Math.PI/5, r = i%2 ? 5.4 : 14; g.lineTo(36+r*Math.cos(a),24+r*Math.sin(a)); } g.fill(); });
  at(6.7,0,-2,a0,() => { for (const [x,h] of [[-1.1,10.2],[0,11.4],[1.1,10.2]]) { cyl(x,3.5,h,1.1,.05,.035,5,'#dfe3e6'); const f = [[x+.05,h-1.55,1.1],[x+.35,h-1.75,1.25],[x+.42,h-.4,1.25],[x+.05,h-.1,1.1]]; quad(...f,'#ffffff',{ cell: flag }); quad(f[1],f[0],f[3],f[2],'#ffffff',{ cell: flag }); } });
  kit.lamp(5.6,3.1,-1.6,7,true);
  return T.root;
};
