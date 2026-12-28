// Seaview seafood place at the corner of 3 Tháng 2 and Nguyễn Hữu Cảnh with what stands around the crossing: pink and white DIC tower, DIC stone, advertising screen, wavy brick wall of the Gateway.
// Seen: gold letters HỆ THỐNG ẨM THỰC SEAVIEW and crimson BIA HƠI HÀ NỘI on the roof edge, bright banners, open terrace over a brown brick parapet with white squares, orange board, tiled entrance on wooden posts,
// white mug, wooden hut; tower with pink bays, red bands under the roof and at the seventh floor, cream floors below; yellow stone with the DIC sign; wall in waves about 11 m long.
// Guessed: height of the tower (55 m from four photos, the map says 78), its back, depth of the restaurant. Left out: phone numbers, small print, the picture on the screen.
import { front } from '../front.js';
import { TOWER, H, WAVE } from './plan.js';

const wood = '#693319', brick = '#6d4034', gold = '#e5a01c', red = '#bb4457', cream = '#f1e3c4', pink = '#eebfc1', pale = '#eef0f3';
export default kit => {
  const T = front(kit), { box, panel, quad, plan, beam, stop, post, at, cyl } = T, small = kit.small, fine = { fine: true }, [X,Z] = kit.site.at, { cos, sin, PI, max, round, hypot, atan2 } = Math;
  const world = f => at(0,0,0,-kit.site.turn,f);
  // letters cut out of the air, on thin rails
  const letters = (t,l,r,y,h,z,fg,edge) => { const w = Math.min(1000,round(88*(r-l)/h)); panel(l,r,y,y+h,z,'#ffffff',{ kind: 'cut', glow: .85, cell: kit.paint(w,88,g => { g.clearRect(-3,-3,w+6,94); g.font = 'bold 84px "Helvetica Neue", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 7; g.strokeStyle = edge; g.strokeText(t,w/2,48,w*.97); g.fillStyle = fg; g.fillText(t,w/2,48,w*.97); }) }); for (const q of [.12,.8]) box(l,r,y+h*q,y+h*q+.04,z-.12,z-.08,'#9aa0a3',fine); };
  // ad board: ground, coloured blocks [from, to, colour], words [text, middle, width, colour, line, size]
  const banner = (l,r,y,h,z,bg,blocks,words) => { const w = Math.min(700,round(110*(r-l)/h)); panel(l,r,y,y+h,z,'#ffffff',{ glow: .5, cell: kit.paint(w,110,g => { g.fillStyle = bg; g.fillRect(-3,-3,w+6,116); for (const [a,b,c] of blocks) { g.fillStyle = c; g.fillRect(a*w,6,(b-a)*w,98); }
    g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [t,m,q,c,v=.5,s=.7] of words) { g.font = `bold ${110*s}px "Helvetica Neue", Arial, sans-serif`; g.lineWidth = 7; g.strokeStyle = '#ffffffcc'; if (c !== '#fff') g.strokeText(t,m*w,v*110,q*w); g.fillStyle = c; g.fillText(t,m*w,v*110,q*w); } }) }); };
  // terrace
  T.drape([[-9,-9],[-3,-9],[-3,.2],[21,.2],[21,3],[-3,5.6],[-9,5.6]],.05,'#a39b8f',{ su: 8 });
  box(-3.2,21,-.4,3.1,-13,-12.7,'#4a3a33'); box(-3.4,21.2,3.95,4.1,-13,.3,'#7c8389'); box(20.7,21,-.4,3.1,-13,-.2,brick); T.floor(-3,20.8,-12.7,-.2,.12,'#77604f');
  const parapet = kit.paint(256,72,g => { g.fillStyle = brick; g.fillRect(-3,-3,262,78); g.fillStyle = '#593228'; for (let j=0;j<8;j++) g.fillRect(-3,j*9,262,1.5); g.lineWidth = 5; for (let i=0;i<4;i++) for (const [a,b,s] of [[8,34,15],[34,16,17]]) { g.strokeStyle = '#e8ddd0'; g.strokeRect(i*64+a,b,s,s); g.fillStyle = '#3c2620'; g.fillRect(i*64+a+3,b+3,s-6,s-6); } });
  box(6,20.8,-.4,1.02,-.2,0,brick); panel(6,20.8,0,1.02,.02,'#ffffff',{ cell: parapet, su: 3.7 }); banner(6,20.8,1.02,.34,.05,'#f4d534',[],[['HẢI SẢN TƯƠI SỐNG',.17,.26,'#b3202a'],['CƠM TRƯA',.5,.15,'#b3202a'],['CƠM ĐOÀN DU LỊCH',.8,.27,'#b3202a']]);
  for (let x=6;x<21.1;x+=3.7) { box(x-.06,x+.06,1,3.1,-.18,-.06,'#b9bfc2'); post(x,-.1,.2); } if (!small) for (let i=0;i<5;i++) for (const z of [-3,-7]) { box(7+i*2.8,8.3+i*2.8,.75,.82,z-.4,z+.4,'#a5552f',fine); box(7.55+i*2.8,7.75+i*2.8,.1,.75,z-.1,z+.1,'#4b3a31',fine); }
  for (const x of [8,13,18]) kit.lamp(...(() => { const c = cos(kit.site.turn), s = sin(kit.site.turn); return [c*x-3*s,2.8,-s*x-3*c]; })(),6,true); box(6,20.8,2.98,3.04,-4,-2,'#fff3d6',{ glow: 1 });
  box(-.6,6,-.4,3.1,-3,0,'#c9ced0'); banner(-.5,5.9,2.12,.96,.04,'#c7dde8',[],[['VUA HẢI SẢN TƯƠI SỐNG',.5,.94,'#1c2f63',.27,.42],['SEAVIEW',.32,.5,'#8fa4b8',.74,.44]]); banner(1,5.9,.55,1.45,.06,'#f3cf25',[[.02,.24,'#dcb21d']],[['BÁNH CANH',.62,.66,'#b3202a',.4,.42]]); panel(-.4,.9,0,2,.04,'#9aa3a8'); box(-.45,.95,1.98,2.06,.02,.06,'#dfe3e4',fine);
  const roof = 3.12; box(-.6,21,roof,4.2,-.2,.02,'#d8c48a');
  banner(-.5,4.2,roof,1.05,.05,'#f5d243',[[.02,.16,'#c9a35c']],[['GIÁ CẢ BÌNH DÂN',.58,.66,'#1f6b3c',.5,.5]]); banner(4.2,9,roof,1.05,.05,'#64c3d6',[],[['SEAVIEW',.5,.9,'#d5202b',.45,.8]]); banner(9,13.1,roof,1.05,.05,'#f5d243',[[0,.12,'#4bb1c9'],[.84,1,'#a86a3c']],[['HẢI SẢN',.48,.42,'#1c3f8c',.3,.42],['TƯƠI SỐNG',.48,.56,'#1c3f8c',.74,.42]]); banner(13.1,17,roof,1.05,.05,'#f5d243',[[.82,1,'#8f5d3a']],[['BÊ THUI',.42,.5,'#1c3f8c',.3,.42],['CẦU MÓNG',.42,.62,'#1c3f8c',.74,.42]]); banner(17,21,roof,1.05,.05,'#f3dc8a',[[.62,.97,'#e8ecec'],[.72,.86,'#d07c33']],[]);
  letters('HỆ THỐNG ẨM THỰC SEAVIEW',-.6,12.9,4.3,1.1,.02,gold,'#a46a10'); letters('BIA HƠI HÀ NỘI',13.2,20.8,4.3,1.1,.02,'#b5203a','#7c1226');
  stop(-.6,-13,21,-13,21,.1,-.6,.1);
  // entrance towards Nguyễn Hữu Cảnh: tiled roof on four wooden posts, orange board beside it
  for (const z of [1.2,-3]) for (const x of [-3.5,-.8]) { box(x-.17,x+.17,-.2,2.9,z-.17,z+.17,'#7b2f24'); post(x,z,.25); }
  box(-3.6,-.7,2.25,2.85,1.1,1.25,wood); quad([-4.3,2.75,1.9],[-.6,2.75,1.9],[-.6,3.75,-.9],[-4.3,3.75,-.9],'#b4523a'); quad([-4.4,2.75,-3.8],[-4.4,2.75,2],[-2.5,3.8,1.2],[-2.5,3.8,-3],'#b4523a'); quad([-2.5,3.8,-3],[-2.5,3.8,1.2],[-.6,2.75,2],[-.6,2.75,-3.8],'#a34832'); T.tris([[-4.3,2.75,1.9],[-.6,2.75,1.9],[-2.5,3.8,1.2]].map(v => T.V(...v)),'#a34832');
  at(-3.7,0,0,-PI/2,() => { T.sign('NHÀ HÀNG SEAVIEW',-2.9,1,2.3,.42,.06,wood,'#d9b25a'); letters('BIA HƠI HÀ NỘI',-3.4,1.3,3.75,.72,-.6,'#efc64a','#8a6414');
    box(-9.8,-3.3,1.75,4.75,-.35,-.2,'#8d4a16'); panel(-9.8,-3.3,1.75,4.75,-.18,'#ffffff',{ glow: .7, cell: kit.paint(390,180,g => { g.fillStyle = '#d0701f'; g.fillRect(-3,-3,396,186); g.fillStyle = '#e8eef3'; g.beginPath(); g.arc(45,42,20,0,7); g.fill(); g.fillStyle = '#2f62a8'; g.fillRect(28,42,34,9); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'italic bold 42px Georgia, serif'; g.fillStyle = '#2b4fa0'; g.strokeStyle = '#f4d9b0'; g.lineWidth = 5; g.strokeText('Ẩm Thực',185,42); g.fillText('Ẩm Thực',185,42); g.font = 'bold 78px Georgia, serif'; g.strokeStyle = '#f6e3c6'; g.lineWidth = 8; g.strokeText('SEAVIEW',200,106,340); g.fillStyle = '#a81e2c'; g.fillText('SEAVIEW',200,106,340); g.fillStyle = '#f4e8d6'; g.fillRect(40,150,310,9); }) });
    for (const x of [-9.4,-6.6,-3.7]) box(x-.06,x+.06,-.4,1.8,-.34,-.22,'#6b6b69'); });
  // mug on the roof, tilted
  at(-1.9,4.75,-2.4,.5,() => { cyl(0,0,1.7,0,.48,.52,small ? 7 : 12,'#f3f2ee'); T.beam([.45,.5,0],[.95,.6,0],.12,.12,'#f3f2ee'); T.beam([.95,.5,0],[.95,1.3,0],.12,.12,'#f3f2ee'); cyl(0,.6,.95,0,.51,.53,small ? 7 : 12,'#c22b2b',{ open: true }); }).rotation.z = -.35;
  // hut of dark wood on the verge
  const planks = kit.paint(96,96,g => { g.fillStyle = '#6f3a20'; g.fillRect(-3,-3,102,102); g.strokeStyle = '#452010'; g.lineWidth = 3; g.strokeRect(8,8,36,36); g.strokeRect(52,8,36,36); g.strokeRect(8,52,80,36); }); box(-8.4,-5.7,-.4,3.1,2.4,5,'#643019'); box(-8.7,-5.4,3.1,3.45,2.1,5.3,'#4a2414'); at(-7.05,0,3.7,0,() => { for (let k=0;k<4;k++) at(0,0,0,k*PI/2,() => panel(-1.28,1.28,0,3.05,1.37,'#ffffff',{ cell: planks, su: 1.3 })); }); stop(-8.4,2.4,-5.7,2.4,-5.7,5,-8.4,5);
  // parasols of the stall
  if (!small) for (const [z,c] of [[-5.4,'#e9b321'],[-7.9,'#dfe3e6']]) { cyl(-6.2,2.05,2.6,z,1.35,.05,8,c); beam([-6.2,0,z],[-6.2,2.5,z],.05,.05,'#8b8f91'); }
  world(() => {
    // pink tower
    const [tx,tz,a,b,t] = TOWER, wall = (bg,n) => kit.paint(96,96,g => { g.fillStyle = bg; g.fillRect(-3,-3,102,102); for (let j=0;j<2;j++) for (let i=0;i<n;i++) { const w = 96/n, x = i*w+w*.24, y = j*48+12; g.fillStyle = '#f7f7f5'; g.fillRect(x-3,y-3,w*.52+6,28); g.fillStyle = (i+j)%2 ? '#6d7f8d' : '#8296a2'; g.fillRect(x,y,w*.52,22); g.fillStyle = '#d8dee1'; g.fillRect(x+w*.24,y,2.5,22); } });
    const P = wall(pink,2), W = wall(pale,2), C = wall(cream,2), y1 = 21, step = 5.7;
    at(tx-X,0,tz-Z,t,() => {
      box(-a+1.2,a-1.2,-1,H-1.4,-b+1.2,b-1.2,pale);
      const side = (half,off,bays) => bays.forEach(([l,r,c,d]) => { const x0 = l*half, x1 = r*half; box(x0,x1,-1,H+(c === P ? .9 : 0),off-2,off+d-.05,c === P ? pink : pale); panel(x0,x1,0,y1,off+d,'#ffffff',{ cell: C, su: 5, sv: step, glow: .12 }); panel(x0,x1,y1+.9,H-1.6,off+d,'#ffffff',{ cell: c, su: 5, sv: step, glow: .12 });
        for (const [y,h] of [[y1,.9],[y1-3.2,.45],[H-1.6,1.6]]) box(x0-.15,x1+.15,y,y+h,off-1.5,off+d+.16,red); });
      const BAYS = [[-1,-.5,P,.9],[-.5,.1,W,0],[.1,.36,P,.7],[.36,1,W,.2]];
      side(a,b,BAYS); at(0,0,0,PI/2,() => side(b,a,[[-1,-.4,W,.3],[-.4,.05,P,.9],[.05,.55,W,0],[.55,1,P,.6]])); at(0,0,0,PI,() => side(a,b,BAYS)); at(0,0,0,-PI/2,() => side(b,a,[[-1,-.6,P,.5],[-.6,-.05,W,.1],[-.05,.35,W,.9],[.35,1,P,.3]]));
      box(-6,4,H-1.4,H+3,-6,4,pale); box(-6.2,4.2,H+3,H+3.8,-6.2,4.2,red);
    });
    // DIC stone on a low mound, turned to the crossing
    at(3307-X,0,-4295.5-Z,1.25,() => { cyl(0,-.3,1,0,3,2.3,small ? 8 : 14,'#9d8a5f'); const n = small ? 8 : 12, ring = [[1.75,.9],[1.9,2.1],[1.7,3.6],[1.25,4.9],[.75,5.7],[.25,6]], S = ring.map(([r,y],k) => Array.from({length:n},(_,i) => { const q = i*2*PI/n, w = r*(1+.08*sin(i*2.7+k*1.9)); return [w*sin(q)+.12*k*.5,y+.12*sin(i*1.7+k),.55*w*cos(q)]; }));
      for (let k=0;k+1<S.length;k++) T.loft(S[k],S[k+1],['#d6a54f','#dfb366','#d9aa58','#e2bb74','#cf9f50'][k]);
      const sign = kit.paint(128,120,g => { g.clearRect(-3,-3,134,126); g.fillStyle = '#c4262f'; g.beginPath(); g.moveTo(4,42); g.lineTo(64,4); g.lineTo(124,42); g.fill(); g.fillStyle = '#24458f'; g.fillRect(10,40,108,52); g.fillStyle = '#ffffff'; g.font = 'bold 50px "Helvetica Neue", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DIC',64,68); g.fillStyle = '#c4262f'; g.fillRect(20,96,88,12); }); quad([-1.05,2.2,1.16],[1.05,2.2,1.16],[1.05,4.2,1.02],[-1.05,4.2,1.02],'#ffffff',{ kind: 'cut', cell: sign, glow: .3 }); post(0,0,2); });
    // advertising screen on one column
    at(3306.5-X,0,-4300.6-Z,.6,() => { box(-.45,.45,-.5,10,-.45,.45,'#a9b2b8'); box(-2.2,2.2,10,18.6,-1.1,1.1,'#c3ccd3'); for (const z of [1.12]) panel(-2,2,10.3,18.3,z,'#5a6670',{ kind: 'gloss' }); at(0,0,0,PI,() => panel(-2,2,10.3,18.3,1.12,'#5a6670',{ kind: 'gloss' })); post(0,0,.6); });
    // wavy wall
    const tile = kit.paint(64,64,g => { g.fillStyle = '#ecd08f'; g.fillRect(-3,-3,70,70); g.fillStyle = '#d9b974'; for (let j=0;j<8;j++) { g.fillRect(-3,j*8,70,1.4); for (let i=0;i<4;i++) g.fillRect(i*16+(j%2)*8,j*8,1.4,8); } });
    let run = 0; const pts = []; for (let k=0;k+1<WAVE.length;k++) { const [p,q] = [WAVE[k],WAVE[k+1]], L = hypot(q[0]-p[0],q[1]-p[1]), n = round(L/(small ? 2.75 : 1.375)); for (let i=0;i<n+(k===WAVE.length-2);i++) { const f = i/n, x = p[0]+(q[0]-p[0])*f-X, z = p[1]+(q[1]-p[1])*f-Z, s = run+L*f; pts.push([x,z,T.land(x,z),1.38+.4*cos(s*2*PI/11)]); } run += L; }
    const [ux,uz] = [(WAVE[2][0]-WAVE[0][0])/run,(WAVE[2][1]-WAVE[0][1])/run], nx = uz*.3, nz = -ux*.3;      // towards the towers
    for (let i=0;i+1<pts.length;i++) { const [x,z,g,h] = pts[i], [u,v,k,m] = pts[i+1]; quad([x,g-.3,z],[u,k-.3,v],[u,k+m,v],[x,g+h,z],'#ffffff',{ cell: tile, sv: 3, su: 3 }); quad([x,g+h,z],[u,k+m,v],[u+nx,k+m,v+nz],[x+nx,g+h,z+nz],'#e3c98f'); quad([u+nx,k-.3,v+nz],[x+nx,g-.3,z+nz],[x+nx,g+h,z+nz],[u+nx,k+m,v+nz],'#dcc186'); if (i%8===0) { const e = pts[Math.min(i+8,pts.length-1)]; stop(x,z,e[0],e[1],e[0]+nx,e[1]+nz,x+nx,z+nz); } }
    // hedge behind it
    const leaf = kit.paint(128,64,g => { g.clearRect(-3,-3,134,70); for (let i=0;i<420;i++) { const x = kit.random()*134-3, y = 7+kit.random()*60; g.fillStyle = ['#2f5a24','#3f7430','#4f8a39','#27491e','#61993f'][i%5]; g.beginPath(); g.ellipse(x,y+4*sin(x/11),5,3.2,i,0,7); g.fill(); } });
    const hop = small ? 4 : 4; for (const d of small ? [.7] : [.7,1.5]) for (let i=0;i<pts.length-1;i+=hop) { const [x,z,g] = pts[i], [u,v,k] = pts[Math.min(i+hop,pts.length-1)], X0 = nx/.3*d, Z0 = nz/.3*d; quad([x+X0,g+.6,z+Z0],[u+X0,k+.6,v+Z0],[u+X0,k+2.35+d*.2,v+Z0],[x+X0,g+2.35+d*.2,z+Z0],'#ffffff',{ kind: 'cut', cell: leaf, su: 3 }); }
  });
  return T.root;
};
