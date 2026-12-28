// Seen: three red tiled roofs with white ridges and gold tips, gold name on dark red, pillars with gold characters, blue iron leaves, small roof behind, cream wall along Lê Lợi.
// Guessed: heights (from the width between the pillars), the back, the shape of the ridge dragons; the characters on the pillars are only hinted at.
import { front, white } from '../front.js';

export default kit => {
  const T = front(kit), { root, box, panel, beam, limb, tier, ball, at } = T, fine = { fine: true }, small = kit.small;
  const red = '#8e2028', gold = '#e2b23c', blue = '#2f86bd', cream = '#e6d9bd';
  const tile = kit.paint(96,96,g => {
    g.fillStyle = '#8f1c28'; g.fillRect(-4,-4,104,104);
    for (let i=0;i<6;i++) { g.fillStyle = '#b83842'; g.fillRect(i*16+2,-4,7,104); g.fillStyle = '#5a1019'; g.fillRect(i*16+12,-4,4,104); }
    g.fillStyle = '#701a2455'; for (let j=0;j<6;j++) g.fillRect(-4,j*16,104,3);
  });
  const words = kit.paint(48,288,g => {
    g.fillStyle = '#74161d'; g.fillRect(-4,-4,56,296); g.strokeStyle = '#b98f3a'; g.lineWidth = 2; g.strokeRect(4,4,40,280);
    g.lineWidth = 2.6; for (let j=0;j<7;j++) { const y = 16+j*38; g.beginPath(); g.moveTo(12,y+4); g.lineTo(36,y+4); g.moveTo(24,y-2); g.lineTo(24,y+26); g.moveTo(14,y+14+j%3*2); g.lineTo(35,y+14); g.moveTo(13,y+27); g.lineTo(22,y+18); g.moveTo(26,y+18); g.lineTo(36,y+27); g.stroke(); }
  });
  const name = kit.paint(640,136,g => {
    g.fillStyle = '#6f1a20'; g.fillRect(-4,-4,648,144); g.strokeStyle = gold; g.lineWidth = 6; g.strokeRect(6,6,628,124);
    g.fillStyle = gold; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 74px "Arial Narrow", Arial, sans-serif'; g.fillText('ĐÌNH THẦN THẮNG NHÌ',320,74,590);
  });
  const roof = (x,w,d,y,h) => at(x,y,0,0,() => {
    const r = w-d*.75;
    tier([[-w,d],[w,d],[w,-d],[-w,-d]],[[-r,.06],[r,.06],[r,-.06],[-r,-.06]],0,h,{ cell: tile, roll: white, lift: .28, r: .075, su: 1.4, rows: small ? 2 : 3, drop: .32, wall: [[-w+.5,d-.4],[w-.5,d-.4],[w-.5,-d+.4],[-w+.5,-d+.4]] });
    for (const s of [-1,1]) { limb([[s*(w-.25),.28,d-.2,.09],[s*(w+.08),.42,d+.06,.06],[s*(w+.14),.7,d+.1,.015]],5,gold,fine); limb([[s*r,h,0,.12],[s*(r+.24),h+.16,0,.07],[s*(r+.3),h+.36,0,.02]],5,gold); }
  });
  for (const s of [-1,1]) {
    box(s*2.35-.4,s*2.35+.4,0,.75,-.45,.45,'#641b22'); box(s*2.35-.33,s*2.35+.33,.75,5.15,-.36,.36,white);
    box(s*2.35-.42,s*2.35+.42,.72,.86,-.46,.46,white,fine);
    for (const z of [.37]) panel(s*2.35-.27,s*2.35+.27,.95,3.7,z,'#ffffff',{ cell: words, glow: .15 });
    at(s*2.35,0,0,Math.PI,() => panel(-.27,.27,.95,3.7,.37,'#ffffff',{ cell: words, glow: .15 }));
    box(s*3.95-.3,s*3.95+.3,0,.7,-.36,.36,'#641b22'); box(s*3.95-.25,s*3.95+.25,.7,3.3,-.3,.3,'#8f8a76'); panel(s*3.95-.19,s*3.95+.19,.9,3,.31,'#ffffff',{ cell: words });
    box(Math.min(s*2.6,s*4.2),Math.max(s*2.6,s*4.2),3.05,3.42,-.3,.3,white);
    roof(s*3.85,1.35,.95,3.42,.85);
    T.post(s*2.35-0,0,.5); T.post(s*3.95,0,.4);
    beam([s*2.7,3.75,.42],[s*2.7,4.15,.7],.1,.1,'#3c6a8c',fine);
  }
  box(-2.1,2.1,3.72,5.1,-.24,.24,red); panel(-1.95,1.95,3.86,4.72,.26,'#ffffff',{ cell: name, glow: .5 });
  at(0,0,0,Math.PI,() => panel(-1.95,1.95,3.86,4.72,.26,'#ffffff',{ cell: name, glow: .5 }));
  roof(0,3.7,1.35,5.12,1.0);
  // two dragons towards the pearl
  ball(0,6.62,0,.2,.2,.14,gold,{ n: 7, m: 5 });
  for (const s of [-1,1]) {
    limb([[2.3,6.2,.14],[1.95,6.62,.17],[1.6,6.3,.2],[1.2,6.66,.2],[.85,6.35,.18],[.6,6.78,.17],[.38,6.8,.05]].map(([x,y,r]) => [s*x,y,0,r]),small ? 4 : 6,'#8f9a94');
    if (!small) for (let i=0;i<7;i++) box(s*(.7+i*.24)-.03,s*(.7+i*.24)+.03,6.5,6.92-i%2*.1,-.02,.02,'#c0603f',fine);
  }
  // blue iron leaves: the left one shut, the right one swung in
  const leaf = l => { for (const y of [.12,1.2,2.55]) box(0,l,y-.03,y+.03,-.03,.03,blue); const n = small ? 8 : 14; for (let i=0;i<=n;i++) box(l*i/n-.016,l*i/n+.016,.1,2.6+Math.sin(i/n*Math.PI)*.12,-.016,.016,blue); if (!small) panel(0,l,.1,1,0,blue); };
  at(-2,0,-.1,0,() => leaf(1.95)); at(2,0,-.1,Math.PI/2,() => leaf(1.95)); T.stop(-2,-.2,-.05,-.2,-.05,0,-2,0);
  // small open pavilion in the yard
  at(-.6,0,-8,0,() => { box(-1.7,1.7,0,.25,-1.7,1.7,'#b9b3a6'); for (const x of [-1.3,1.3]) for (const z of [-1.3,1.3]) box(x-.14,x+.14,.2,3,z-.14,z+.14,white); box(-1.45,1.45,2.75,3.05,-1.45,1.45,white); tier([[-2,2],[2,2],[2,-2],[-2,-2]],[[-.3,.05],[.3,.05],[.3,-.05],[-.3,-.05]],3.05,1.25,{ cell: tile, roll: '#dfe5ea', lift: .2, su: 1.4, rows: 2, r: .06 }); T.stop(-1.7,-1.7,1.7,-1.7,1.7,1.7,-1.7,1.7); });
  // white wall to the left, cream wall with a fence along Lê Lợi
  box(-9.2,-4.3,-.3,2.5,-.32,-.12,'#ece9e2'); box(-9.25,-4.25,2.5,2.6,-.36,-.08,'#c9c5ba'); T.stop(-9.2,-.35,-4.3,-.35,-4.3,-.1,-9.2,-.1);
  const run = [[4.5,-.4],[2.2,-7.5],[-.2,-15],[-3.1,-25],[-6.1,-35]];
  T.kerb(run,.2,.95,cream); T.kerb(run,.3,1.08,'#cfc09d',{ y: 0, down: -.96 });
  for (let i=0;i+1<run.length;i++) { const [a,b] = run[i], [c,d] = run[i+1], n = Math.ceil(Math.hypot(c-a,d-b)/2.6); T.stop(a-.12,b,a+.12,b,c+.12,d,c-.12,d);
    for (let j=0;j<n;j++) { const f = t => [a+(c-a)*t,b+(d-b)*t], u = f(j/n), v = f((j+1)/n), y = T.land(...u), w = T.land(...v); beam([u[0],y,u[1]],[u[0],y+2.1,u[1]],.3,.3,cream); for (const h of [1.3,1.6,1.9]) beam([u[0],y+h,u[1]],[v[0],w+h,v[1]],.04,.04,blue,h===1.6?fine:{}); } }
  return root;
};
