// Position from two photographs, heights from the first one. The figures 2024 are what hung there then; the city changes them with the seasons.
// Guessed: section of the steel, the exact scrolls.
import { front } from '../front.js';

export default kit => {
  const { root, beam, box, panel, at, post, ball } = front(kit), steel = '#eef1f2', fine = { fine: true }, small = kit.small, S = 6.2;
  const top = x => 8.35-.95*(x/S)**2, mid = x => 7.55-.75*(x/S)**2, low = x => 6.75-.45*(x/S)**2, n = small ? 8 : 14;
  for (const s of [-1,1]) for (const z of [-.3,.3]) { box(s*S-.07,s*S+.07,-.3,7.4,z-.07,z+.07,steel); }
  for (const s of [-1,1]) { for (let y=.9;y<7;y+=small ? 1.5 : .8) box(s*S-.04,s*S+.04,y,y+.05,-.3,.3,steel,y<3 ? {} : fine); post(s*S,0,.45); box(s*S-.3,s*S+.3,-.3,.18,-.55,.55,'#c9c6bd'); }
  for (let i=0;i<n;i++) {
    const a = -S+2*S*i/n, b = -S+2*S*(i+1)/n;
    for (const z of [-.3,.3]) for (const f of [top,mid,low]) beam([a,f(a),z],[b,f(b),z],.07,.07,steel);
    for (const z of [-.3,.3]) beam([a,low(a),z],[a,top(a),z],.05,.05,steel);
    beam([a,top(a),-.3],[a,top(a),.3],.05,.05,steel,fine); beam([a,top(a),.3],[b,mid(b),.3],.04,.04,steel,fine);
  }
  // all flowers on one picture, 64 dots a metre
  const W = 900, Hh = 330, art = kit.paint(W,Hh,g => {
    g.lineCap = 'round'; const sky = '#2f9fd0';
    const curl = (x,y,r,a,s) => { g.strokeStyle = sky; g.lineWidth = r*.34; g.beginPath(); g.arc(x,y,r,a,a+s*4.4,s<0); g.stroke(); };
    const bloom = (x,y,r,c) => { g.fillStyle = c; for (let i=0;i<6;i++) { g.beginPath(); g.arc(x+Math.cos(i*1.047)*r*.55,y+Math.sin(i*1.047)*r*.55,r*.55,0,7); g.fill(); } g.fillStyle = c==='#ffffff' ? '#e7e2cf' : '#fff6a8'; g.beginPath(); g.arc(x,y,r*.32,0,7); g.fill(); };
    const star = (x,y,r) => { g.fillStyle = '#f59a22'; g.beginPath(); for (let i=0;i<10;i++) { const q = i&1 ? r*.45 : r, a = i*.6283-1.5708; g.lineTo(x+q*Math.cos(a),y+q*Math.sin(a)); } g.fill(); };
    for (const s of [0,1]) { g.save(); if (s) { g.translate(W,0); g.scale(-1,1); }
      g.strokeStyle = sky; g.lineWidth = 13; g.beginPath(); g.moveTo(10,120); g.bezierCurveTo(70,120,110,30,235,26); g.stroke(); g.beginPath(); g.moveTo(34,322); g.bezierCurveTo(0,260,70,220,30,150); g.stroke();
      for (const [x,y,r,a,d] of [[40,62,26,2,1],[98,30,20,3,1],[222,46,22,-1.5,1],[168,24,16,3,1],[66,186,17,2.5,1],[20,238,15,0,-1],[60,300,18,2,1]]) curl(x,y,r,a,d);
      for (const [x,y] of [[60,112],[104,72],[112,122],[150,96],[160,54],[196,108],[202,70]]) bloom(x,y,20,'#f1d62c');
      for (const [x,y] of [[48,176],[34,214],[60,248],[40,286]]) bloom(x,y,20,'#ffffff');
      g.fillStyle = '#d3222f'; g.beginPath(); g.moveTo(322,96); g.bezierCurveTo(300,152,240,150,196,146); g.lineTo(212,166); g.bezierCurveTo(270,178,330,166,340,112); g.fill(); star(330,84,31); g.restore(); }
    g.font = '900 122px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    [['2','#2ba6d8'],['0','#e9447e'],['2','#2ba6d8'],['4','#f0a020']].forEach(([t,c],i) => { g.fillStyle = c; g.fillText(t,356+i*63,104); });
  });
  const o = { cell: art, kind: 'cut', glow: .9 };
  panel(-6.7,6.7,3.25,8.4,.42,'#ffffff',o);
  at(0,0,0,Math.PI,() => panel(-6.7,6.7,3.25,8.4,.42,'#ffffff',o));
  if (!small) for (const s of [-1,1]) kit.lamp(s*3*Math.cos(kit.site.turn),6.6,-s*3*Math.sin(kit.site.turn),5,true);
  return root;
};
