// The two wide fronts are placed by crossing four lines of sight; the three houses to the left by two nearly parallel ones, so their depth from the street is a guess.
// Seen: boards, words, colours, windows. Guessed: backs and sides. The map had other outlines here, 8 m too far out at the left.
import { front, white, ink } from '../front.js';
import { F } from './plan.js';

export default kit => {
  const T = front(kit), { root, box, panel, at, beam, slab, rail, cyl, quad } = T, small = kit.small, fine = { fine: true }, [X,Z] = kit.site.at;
  const face = ([[a,b],[c,d]],f) => { const L = Math.hypot(c-a,d-b); at((a+c)/2-X,0,(b+d)/2-Z,Math.atan2(b-d,c-a),() => f(-L/2,L/2)); };
  for (const { ring, h, wall, roof } of kit.site.houses) { const p = []; for (let i=0;i<ring.length;i+=2) p.push([ring[i]-X,ring[i+1]-Z]); T.plan(p,-.6,h-.2,wall); T.plan(p,h-.2,h,roof); }
  const put = (l,r,b,t,z,cell,glow = .7) => panel(l,r,b,t,z,'#ffffff',{ cell, glow });
  const text = (w,h,bg,rows) => kit.paint(w,h,g => { g.fillStyle = bg; g.fillRect(-4,-4,w+8,h+8); g.textBaseline = 'middle'; for (const [t,x,y,s,c = white,al = 'center',f = 'bold'] of rows) { g.fillStyle = c; g.textAlign = al; g.font = `${f} ${s}px "Helvetica Neue", Arial, sans-serif`; g.fillText(t,x,y,w-8); } });
  const gate = (l,r,h,z,col,dark) => { panel(l,r,.05,h,z,col); const n = Math.round((r-l)/(small ? .5 : .24)); for (let i=0;i<=n;i++) panel(l+(r-l)*i/n-.015,l+(r-l)*i/n+.025,.05,h,z+.015,dark); };
  const win = (l,r,b,t,z,frame = white,glass = '#3f5359') => { box(l-.08,r+.08,b-.08,t+.08,z,z+.08,frame); panel(l,r,b,t,z+.09,glass,{ glow: .3 }); };

  // billboard on two floors of brown stone
  const board = kit.paint(430,700,g => {
    const v = g.createLinearGradient(0,0,120,700); v.addColorStop(0,'#5f7fe0'); v.addColorStop(.18,'#2450c4'); v.addColorStop(1,'#1238a8'); g.fillStyle = v; g.fillRect(-4,-4,438,708);
    g.fillStyle = white; g.beginPath(); g.arc(215,250,140,0,7); g.fill(); g.save(); g.beginPath(); g.arc(215,250,128,0,7); g.clip(); g.fillStyle = '#f4f8fb'; g.fillRect(80,115,270,270);
    const w = g.createLinearGradient(90,0,340,0); w.addColorStop(0,'#1c4fae'); w.addColorStop(.6,'#48b9dc'); w.addColorStop(1,'#1c56b4'); g.fillStyle = w;
    g.beginPath(); g.moveTo(80,205); g.bezierCurveTo(170,120,235,215,350,190); g.lineTo(350,100); g.lineTo(80,100); g.fill(); g.beginPath(); g.moveTo(80,275); g.bezierCurveTo(190,290,240,400,350,290); g.lineTo(350,400); g.lineTo(80,400); g.fill(); g.restore();
    g.textAlign = 'center'; g.fillStyle = '#23479c'; g.font = 'bold 54px "Times New Roman", serif'; g.fillText('TRÍ HẢI',215,262); g.fillStyle = '#dff1fb'; g.font = 'bold 38px "Times New Roman", serif'; g.fillText('SINCE 1994',215,432); g.font = 'bold 43px "Times New Roman", serif'; g.fillText('TINH HOA MẮM VIỆT',215,492,400); });
  face(F.motel,(l,r) => {
    box(l+.1,r-.1,7.2,21.3,.35,.6,'#8d9498'); put(l+.1,r-.1,7.2,21.3,.62,board,.75); for (const x of [l+.6,-1.4,1.4,r-.6]) { box(x-.08,x+.08,7,21.2,-.9,-.74,'#767e82'); if (!small) for (let y=8.5;y<20;y+=3.8) beam([x,y,-.82],[x,y+2,.35],.07,.07,'#767e82',fine); }
    for (let i=0;i<(small ? 4 : 8);i++) { const x = l+.6+i*(r-l-1.2)/(small ? 3 : 7); beam([x,21.2,.4],[x,22.2,1.5],.05,.05,'#596164',fine); box(x-.18,x+.18,22.1,22.3,1.35,1.75,'#353c40',fine); }
    // upper floor with loggia
    panel(l+.9,-.7,5.1,6.8,.04,'#2b2622',{ glow: .25 }); panel(.7,r-.7,5.1,6.8,.04,'#2b2622',{ glow: .25 }); for (const x of [l,-.6,.35,r-.45]) box(x,x+.45,4.9,7.1,.05,.4,'#b5835f'); for (const x of [l+1.1,-1,1,r-.9]) cyl(x,5,6.9,.3,.11,.11,small ? 5 : 8,'#c4946f'); box(l,r,6.8,7.15,0,.45,'#b5835f'); box(l,r,4.75,5.1,0,.55,'#9c6c4e');
    box(l,r,3.6,4.8,.5,.7,'#c9ced0'); put(l,r,3.6,4.8,.72,text(520,74,'#dfe5e8',[['KIM CÚC MOTEL',260,37,40,'#30477c'],['PILSNER',45,52,15,'#a33a3f'],['PILSNER',475,52,15,'#a33a3f']]));
    panel(l,r,0,3.6,.03,'#5b2f25'); gate(l+.5,-.9,2.8,.08,'#a8a68c','#7f7e69'); put(-.75,.35,1.1,2.6,.1,text(70,96,'#2f8fb8',[['MOTEL',35,18,16],['KIM CÚC',35,48,17]]),.5); gate(.5,r-.4,2.8,.08,'#3f8a68','#a9c9b4');
    quad([-.2,2.75,1.7],[r-.1,2.75,1.7],[r-.1,3.5,.6],[-.2,3.5,.6],'#e6e0cd'); box(-.2,r-.1,2.45,2.76,1.68,1.71,'#efeade',fine);
  });
  // mint tower, dark glass in the middle, seven rows of small windows
  face(F.hotel,(l,r) => {
    const mint = '#4fd6a6', g0 = l+1.9, g1 = r-1.9; panel(l,r,5,22,.03,mint);
    const glass = kit.paint(128,64,g => { g.fillStyle = '#25454a'; g.fillRect(-4,-4,136,72); g.fillStyle = '#5b8a80'; for (let i=0;i<4;i++) g.fillRect(i*32+3,46,27,10); g.fillStyle = '#15292d'; for (let i=0;i<=4;i++) g.fillRect(i*32-1,-4,2,72); g.fillRect(-4,30,136,2); g.fillRect(-4,61,136,3); });
    box(g0-.12,g1+.12,5.4,20.7,.02,.14,'#2c9c79'); panel(g0,g1,5.5,20.6,.16,'#ffffff',{ cell: glass, su: g1-g0, sv: 2.52, glow: .35 });
    for (let i=0;i<6;i++) for (const x of [l+.55,r-1.15]) win(x,x+.6,6.1+i*2.5,7.6+i*2.5,.03,'#dff0e8','#2a363a');
    box(l-.05,r+.05,20.9,22.6,.1,.35,'#1c6d9d'); put(l,r,21,22.5,.37,kit.paint(520,90,g => { g.fillStyle = '#1b6ea1'; g.fillRect(-4,-4,528,98); g.fillStyle = '#f1d13c'; g.beginPath(); g.arc(44,45,32,0,7); g.fill(); g.fillStyle = '#2f7d42'; g.fillRect(37,22,12,44); g.textBaseline = 'middle'; g.font = 'bold 56px Arial'; g.lineWidth = 7; g.strokeStyle = '#f3e9ea'; g.strokeText('BAMBOO.VN Hotel',88,48,420); g.fillStyle = '#c9364a'; g.fillText('BAMBOO.VN Hotel',88,48,420); }),.9);
    box(l,r,4.55,4.85,-.05,1.3,'#b2a052'); put(l+.7,r-1,4.85,5.8,1.2,kit.paint(420,60,g => { g.clearRect(-4,-4,428,68); g.textBaseline = 'middle'; g.textAlign = 'center'; g.font = 'bold 54px Arial'; g.fillStyle = '#d23a56'; g.fillText('Bamboo.vn Hotel',210,32,410); }),.9);
    put(l+.05,r-.05,3.4,4.55,1.1,text(520,70,'#7fbf3a',[['KHÁCH SẠN TRE VIỆT KÍNH CHÀO QUÝ KHÁCH',260,24,25,'#7a2a1e'],['WELCOME TO BAMBOO.VN HOTEL',260,52,16,'#23502a']])); box(l,r,3.4,4.55,.05,1.08,'#5e8f35');
    panel(l,r,0,3.5,.03,'#4a2a2a'); panel(l+.3,-.3,.05,3.2,.06,'#d8cfae'); for (let y=.4;y<3.2;y+=small ? .7 : .35) panel(l+.3,-.3,y,y+.04,.07,'#b3a988'); panel(.5,r-.4,2.1,3.2,.06,'#d8cfae'); panel(.6,r-.5,.05,2,.06,'#1d1a1a',{ glow: .5 }); put(-.3,.45,.2,2,.3,text(60,140,'#2a4f9f',[['CÒN',30,24,20,'#f6d44c'],['PHÒNG',30,48,16,'#f6d44c']]),.4);
    cyl(1,22.5,25,-.4,.04,.03,5,'#b9bdbd'); quad([1.03,24.1,-.4],[2.3,24.2,-.5],[2.3,24.95,-.5],[1.03,24.9,-.4],'#c8202b',{ kind: 'cut' });
  });
  // cream house with a gable, balconies and tall windows
  face(F.cream,(l,r) => {
    const c = '#d8c9a0'; panel(l+.45,r-.45,3.9,6.7,.05,'#5f7272',{ glow: .3 }); panel(l+.45,r-.45,7.4,10.4,.05,'#5f7272',{ glow: .3 }); panel(l+.6,r-.6,11.3,13.4,.05,'#4a4238'); for (const x of [-.65,.6]) for (const y of [3.9,7.4]) box(x-.04,x+.04,y,y+2.9,.05,.12,c,fine);
    for (const y of [3.5,7,10.7]) { box(l,r,y,y+.35,0,.9,'#e0d3ae'); } rail(l+.1,r-.1,11.05,.8,.8,'#b7c4c0'); for (const x of [l,r-.35]) box(x,x+.35,0,14,0,.4,c);
    slab([[l-.2,13.8],[r+.2,13.8],[0,16.6]],-3,.5,'#e2d5b0'); slab([[l+.7,14.1],[r-.7,14.1],[0,15.7]],.5,.55,'#c2b183'); panel(l+.5,r-.5,.05,3.2,.05,'#6e6a58');
  });
  face(F.pale,(l,r) => { for (const y of [4,7.4]) { win(l+.8,r-.8,y,y+2.2,.05,white,'#2f9468'); box(l,r,y-.6,y-.4,0,.6,white); } box(l,r,10.3,10.6,0,.7,white); rail(l,r,10.6,.8,.6,'#8c8a86'); panel(l+.3,r-.3,.05,2.8,.05,'#b9b8ae'); quad([l,2.6,1.4],[r,2.6,1.4],[r,3.2,.1],[l,3.2,.1],'#ece9e0'); });
  face(F.blue,(l,r) => { for (const y of [4.4,7.6,10.8]) { win(l+.5,l+1.9,y,y+1.6,.05,white,'#9db9c0'); win(r-1.9,r-.5,y,y+1.6,.05,white,'#9db9c0'); box(l,r,y-.6,y-.4,0,.15,'#d5e8f0'); } put(l+.1,r-.1,3,3.7,.2,text(260,44,'#3c78b8',[['TẠP HÓA',130,23,28]])); panel(l+.3,r-.3,.05,2.9,.05,'#8d9796'); box(l,r,13.9,14.5,-.1,.2,'#cfe5ee'); });
  return root;
};
