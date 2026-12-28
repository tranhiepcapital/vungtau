// Kim Minh jewellery shop with its curved blue glass, Con Cưng, the steel hoarding frame, the noodle shop and Nệm Vạn Thành along Trương Công Định.
// The first two lie about 14 m too far south (the island of the junction stands on the wrong side of the camera); with that put right the lines of sight meet on the mapped outline.
// Seen: glass, bands, words, pink gable, frame, boards. Guessed: heights from the storeys, joints between the shops to a metre or so, everything behind.
import { front, white, ink } from '../front.js';
import { F } from './plan.js';

export default kit => {
  const T = front(kit), { root, box, panel, at, beam, slab, quad, rail } = T, small = kit.small, fine = small ? {} : { fine: true }, [X,Z] = kit.site.at, stone = '#b5a27e', gold = '#c9983c';
  const edge = ([a,b],[c,d],f) => { const L = Math.hypot(c-a,d-b); at((a+c)/2-X,0,(b+d)/2-Z,Math.atan2(b-d,c-a),() => f(-L/2,L/2,L)); }, face = ([p,q],f) => edge(p,q,f);
  for (const { ring, h, wall, roof } of kit.site.houses) { const p = []; for (let i=0;i<ring.length;i+=2) p.push([ring[i]-X,ring[i+1]-Z]); T.plan(p,-.6,h-.2,wall); T.plan(p,h-.2,h,roof); }
  const put = (l,r,b,t,z,cell,glow = .7,more) => panel(l,r,b,t,z,'#ffffff',{ cell, glow, ...more });
  const text = (w,h,bg,rows) => kit.paint(w,h,g => { if (bg) { g.fillStyle = bg; g.fillRect(-4,-4,w+8,h+8); } else g.clearRect(-4,-4,w+8,h+8); g.textBaseline = 'middle'; for (const [t,x,y,s,c = white,al = 'center',f = 'bold',m = w-8,face = '"Helvetica Neue", Arial, sans-serif'] of rows) { g.fillStyle = c; g.textAlign = al; g.font = `${f} ${s}px ${face}`; g.fillText(t,x,y,m); } });
  const serif = '"Times New Roman", serif';

  // Kim Minh: words run on over the facets
  const top = text(900,100,'#b5714c',[['TIỆM VÀNG',215,54,62,'#efe6da','center','bold',330,serif],['KIM MINH',600,52,84,'#f3ebe0','center','bold',420,serif]]);
  const glass = kit.paint(128,96,g => { const v = g.createLinearGradient(0,0,0,96); v.addColorStop(0,'#2f9db4'); v.addColorStop(.6,'#1f7d98'); v.addColorStop(1,'#185f78'); g.fillStyle = v; g.fillRect(-4,-4,136,104); g.fillStyle = '#134a5e'; for (let i=0;i<=3;i++) g.fillRect(i*128/3-1,-4,2,104); g.fillStyle = '#1c2c38'; g.fillRect(-4,82,136,20); });
  const lens = F.arc.slice(1).map((q,i) => Math.hypot(q[0]-F.arc[i][0],q[1]-F.arc[i][1])), total = lens.reduce((a,b) => a+b); let off = 0;
  lens.forEach((w,i) => { edge(F.arc[i],F.arc[i+1],(l,r) => {
    const [a,c,b,d] = top, s = (b-a)/total; put(l,r,17.7,19.5,.32,[a+off*s,c,a+(off+w)*s,d],.8); box(l,r,17.6,19.6,-.1,.3,'#b5714c'); rail(l,r,19.6,.7,.2,'#c9cdcd');
    panel(l,r,7.6,17.6,.12,'#ffffff',{ cell: glass, su: 4.4, sv: 3.34, glow: .35 });
    box(l,r,5.6,7.6,0,.3,stone); for (const x of [l,r-.35]) box(x,x+.35,0,5.6,0,.3,stone); box(l,r,0,.45,0,.35,'#a98f66'); panel(l+.35,r-.35,.45,5.6,.05,'#3b352c',{ glow: .75 }); box(l+.35,r-.35,3.5,3.7,.05,.2,'#2c241d');
    for (let x=l+.35+1.3;x<r-.5;x+=1.3) box(x-.05,x+.05,.45,5.6,.05,.13,'#5a4a33',small ? fine : {});
    if (i===1) box(l+1.2,r-1.2,3.35,3.5,.1,1.5,ink); if (i===1) for (const x of [-1,1]) box(x-.09,x+.09,.4,3.3,.15,.27,gold);
  }); off += w; });
  edge(F.arc[1],F.arc[3],(l,r) => { box(l+.2,r-.4,5.75,7.45,-.2,1,'#5a3427'); put(l+.3,r-.5,5.8,7.4,1.02,text(560,100,'#5a3427',[['KIM MINH',280,54,96,'#e9c25a','center','bold',530,serif]]),.95);
    const km = kit.paint(130,170,g => { g.clearRect(-4,-4,138,178); if (small) { g.fillStyle = '#25879f'; g.fillRect(-4,-4,138,178); } g.fillStyle = '#e3c263'; g.beginPath(); g.moveTo(65,8); g.lineTo(112,52); g.lineTo(65,96); g.lineTo(18,52); g.fill(); g.fillStyle = '#1f7d98'; g.beginPath(); g.moveTo(28,54); g.lineTo(65,70); g.lineTo(102,54); g.lineTo(65,84); g.fill(); g.fillStyle = '#e3c263'; g.font = `bold 66px ${serif}`; g.textAlign = 'center'; g.fillText('KM',65,162); }); put(-3.4,-1.4,11.4,14,1.02,km,.9,small ? {} : { kind: 'cut' }); });
  // upright board at the left end
  edge(F.arc[0],F.arc[1],l => { box(l-.1,l+.25,7,15,.3,1.7,white); at(l-.12,0,1,-Math.PI/2,() => put(-.65,.65,7.1,14.9,0,text(80,480,'#eef0ee',[...'KIM MINH'].map((c,i) => [c,40,38+i*57,54,ink])),.7)); });
  // stone column with a strip of green glass
  face(F.column,(l,r) => { panel(l,r,0,19,.02,stone); box(l,l+.5,0,19.6,0,.4,'#cfc4aa'); box(r-.5,r,0,19.6,0,.4,'#cfc4aa'); box(l+.5,r-.5,16,19.6,0,.35,'#bdb7a2'); panel(l+.5,r-.5,6.2,16,.1,'#3a9276',{ glow: .35 }); box(-.09,.09,7,14,.12,.2,gold); beam([0,14,.2],[-.6,15.2,.2],.12,.12,gold,fine); beam([0,14,.2],[.6,15.2,.2],.12,.12,gold,fine); put(l+.55,r-.55,16.6,18.9,.37,text(110,130,'#bdb7a2',[['KM',55,92,58,'#efe3b4','center','bold',100,serif],['VÀNG',55,36,30,'#efe3b4']]),.6); put(l+.3,r-.3,1.7,2.5,.42,text(170,50,stone,[['KIM MINH',85,26,34,ink]]),.4); });

  // Con Cưng, pink gable
  const pink = '#a3155f';
  face(F.cung,(l,r) => { slab([[l,0],[r,0],[r,9.9],[0,11.3],[l,9.9]],0,.5,pink); slab([[l+.7,4.3],[r-.7,4.3],[r-.7,9.4],[0,10.5],[l+.7,9.4]],.5,.54,'#8d1452'); put(l+1,r-1,4.6,6.2,.58,text(420,90,'#8d1452',[['concung',210,42,84,'#f7eef2','center','bold']]),.95); put(l+.3,r-.3,3.2,3.95,.56,text(520,46,'#c02a78',[['SIÊU THỊ MẸ BẦU VÀ EM BÉ   -30%',260,24,30]]),.6); panel(l+.5,r-.5,.05,2.9,.53,'#3a2a34',{ glow: .8 }); for (const x of [-1.6,1.4]) box(x-.4,x+.4,0,2.9,.5,.62,'#7f1f38'); });
  // house behind an empty steel frame, red shop below
  face(F.frame,(l,r) => { const g = '#a9adad'; for (const y of [4.4,7.4]) { panel(l+1,r-1,y+.6,y+2.5,.04,'#4c5148',{ glow: .3 }); box(l,r,y-.3,y,0,.9,'#c2ab78'); rail(l+.2,r-.2,y,.9,.8,'#8f8a7c'); } slab([[-2.6,10.5],[2.6,10.5],[0,12.6]],-3,.4,'#cda86b');
    for (let i=0;i<=(small ? 3 : 5);i++) { const x = l+.4+i*(r-l-.8)/(small ? 3 : 5); box(x-.06,x+.06,4.2,16.3,1,1.12,g); if (!small) beam([x,9,1],[x,13.5,-.8],.05,.05,g,fine); } for (let y=6;y<=16.3;y+=small ? 5.1 : 2.55) box(l+.4,r-.4,y,y+.1,1,1.1,g); for (const s of [-1,1]) beam([s*.2,8.6,1.05],[s*(r-.5),16.2,1.05],.07,.07,g);
    box(l,r,2.7,4.3,.2,1,'#b01b30'); put(l+.1,r-.1,2.75,4.25,1.02,text(560,100,'#b01b30',[['DƯỠNG VIỆT THỐNG',290,22,24],['2 ĐƯỜNG VIỆT THỐNG',330,64,38,white,'center','bold',400]]),.7); box(l+.2,l+1.7,2.6,5,1,1.12,'#e6e9ea'); panel(l,r,0,2.7,.05,'#8a1a28'); for (let y=.3;y<2.6;y+=small ? .6 : .3) panel(l+.2,r-.2,y,y+.04,.07,'#64121d'); });
  // noodle shop
  face(F.pho,(l,r) => { box(l,r,3.4,5.9,.1,1.2,'#d9a51f'); put(l+.05,r-.05,3.45,5.85,1.22,text(300,160,'#dda91f',[['PHỞ BÒ - GÀ',150,48,56,'#a62a56','center','900'],['BÚN - MIẾN',160,100,36,'#2f8a3e','center','900'],['ĂN SÁNG - TRƯA - CHIỀU',150,142,20,'#2b3f86']]),.8); quad([l,2.6,2.6],[r,2.6,2.6],[r,3.3,.9],[l,3.3,.9],'#c9c4b8'); panel(l+.2,r-.2,.05,2.8,.04,'#1f1b19',{ glow: .5 });
    for (const y of [6.3,9]) { panel(l+.5,r-.5,y+.4,y+2.2,.04,'#46545a',{ glow: .3 }); box(l,r,y,y+.25,0,1.1,white); panel(l+.1,r-.1,y+.25,y+1,1.08,'#9fb9bd'); } });
  // white mattress shop, words slanting across the wall
  const crown = kit.paint(700,460,g => { g.fillStyle = '#e4e7e8'; g.fillRect(-4,-4,708,468); g.fillStyle = '#a9203a'; g.beginPath(); g.moveTo(190,60); g.lineTo(225,120); g.lineTo(255,40); g.lineTo(290,112); g.lineTo(330,24); g.lineTo(368,112); g.lineTo(405,40); g.lineTo(433,120); g.lineTo(470,60); g.lineTo(445,178); g.lineTo(215,178); g.fill(); g.textAlign = 'center'; g.font = '900 74px Arial'; g.fillText('QUEEN',330,250); g.font = `900 104px ${serif}`; g.fillText('NỆM VẠN THÀNH',350,356,680); g.fillStyle = '#2b3f86'; g.font = 'bold 30px Arial'; g.fillText('TRƯƠNG CÔNG ĐỊNH - VŨNG TÀU',350,424); });
  face(F.nem,(l,r) => { box(l,r,4.7,12.5,0,.7,'#e4e7e8'); put(l+.05,r-.05,6,12,.72,crown,.8); put(l+.05,r-.05,4.75,5.95,.74,text(620,82,'#eac9da',[['MỪNG NGÀY 20/11 - VẠN TRI THỨC',310,42,38,'#a22a5c']]),.6); panel(l+.4,r-.4,.1,4.4,.05,'#26343a',{ glow: .9 }); for (const x of [l,0,r-.4]) box(x,x+.4,0,4.7,0,.4,'#d9dcdd'); box(l-.2,l+.1,8,12.6,.7,2.1,white); at(l-.22,0,1.4,-Math.PI/2,() => put(-.65,.65,8.1,12.5,0,text(90,300,'#f3f3f2',[['QUEEN',45,60,24,'#a9203a'],['NỆM',45,130,34,'#a9203a'],['VẠN',45,185,34,'#a9203a'],['THÀNH',45,240,26,'#a9203a']]),.8)); });
  // fish-ball shop, last grey board
  face(F.vien,(l,r) => { box(l,r,4,9,0,.6,'#d3dcdc'); put(l+.05,r-.05,4.1,7.6,.62,text(500,270,'#d3dfde',[['Thế Giới Cá Viên',250,90,64,'#a02440'],['Hoàng Nhi',270,190,84,'#a02440','center','italic bold']]),.8); panel(l+.2,r-.2,.05,3.7,.05,'#2a2321',{ glow: .8 }); put(l+.3,l+2.6,2.7,3.7,.5,text(230,100,'#1d1d20',[['Thế Giới',115,30,40,'#e8cf3c'],['Cá Viên',115,72,40,'#e8cf3c']]),.9); });
  face(F.last,(l,r) => { box(l,r,3.8,7.3,0,.5,'#dfe3e3'); put(l+.1,r-.1,4.1,7,.52,text(700,210,'#e4e8e8',[['GHẾ MASSAGE',190,70,48,'#3a4a55'],['THÀNH ĐẠT',520,70,56,'#5a9a3c'],['NHÀ PHÂN PHỐI',350,150,40,'#3a4a55']]),.6); panel(l+.3,r-.3,.05,3.6,.05,'#33404a',{ glow: .6 }); for (let x=l+3;x<r-1;x+=3) box(x-.1,x+.1,0,3.7,.04,.2,'#e6e6e2'); });
  return root;
};
