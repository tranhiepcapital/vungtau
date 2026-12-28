// 3383379745132859, 1983253175432591 (10 November 2024), 1057987079871473 (July 2025). Fronts placed by crossing the lines of sight of two or three of them; the corner of the map is no longer built up.
// Seen: all boards and their words, the blue fins of ILA, roof letters. Guessed: heights (from the first two), depths, the pattern of the blue panels, everything behind.
import { front, white, ink } from '../front.js';
import { F } from './plan.js';

export default kit => {
  const T = front(kit), { root, box, panel, pane, sign, at, beam, slab, stop, cyl } = T, small = kit.small, fine = small ? {} : { fine: true }, [X,Z] = kit.site.at;
  const face = ([[a,b],[c,d]],f) => { const L = Math.hypot(c-a,d-b); at((a+c)/2-X,0,(b+d)/2-Z,Math.atan2(b-d,c-a),() => f(-L/2,L/2)); };
  for (const { ring, h, wall, roof } of kit.site.houses) { const p = []; for (let i=0;i<ring.length;i+=2) p.push([ring[i]-X,ring[i+1]-Z]); T.plan(p,-.6,h-.2,wall); T.plan(p,h-.2,h,roof); }
  const text = (w,h,bg,rows) => kit.paint(w,h,g => { g.fillStyle = bg; g.fillRect(-4,-4,w+8,h+8); g.textBaseline = 'middle'; for (const [t,x,y,s,c = white,al = 'center',f = 'bold',m = w] of rows) { g.fillStyle = c; g.textAlign = al; g.font = `${f} ${s}px "Helvetica Neue", Arial, sans-serif`; g.fillText(t,x,y,m); } });
  const put = (l,r,b,t,z,cell,glow = .7) => panel(l,r,b,t,z,'#ffffff',{ cell, glow });
  const shopglass = (l,r,h,n,z = .04) => { const w = (r-l)/n; for (let i=0;i<n;i++) { panel(l+i*w,l+(i+1)*w,.1,h,z,i%3===1 ? '#1d2a30' : '#2c3a40',{ glow: .55 }); box(l+i*w-.06,l+i*w+.06,0,h,z,z+.1,white,fine); } };
  const lights = (l,r,y,n) => { for (let i=0;i<n;i++) { const x = l+(r-l)*(i+.5)/n; beam([x,y,0],[x,y+.45,.95],.035,.035,'#8f9698',fine); box(x-.12,x+.12,y+.4,y+.5,.9,1.05,'#4a5256',fine); } };

  // red band round the corner
  const red = '#9c1027';
  const band = kit.paint(1000,196,g => { g.fillStyle = red; g.fillRect(-4,-4,1008,204); g.fillStyle = '#b51d33'; for (let i=0;i<3;i++) g.fillRect(872+i*44,-4,22,204);
    g.fillStyle = white; g.font = '500 150px "Helvetica Neue", Arial, sans-serif'; g.textBaseline = 'middle'; g.fillText('cellphone',120,92,610); g.lineWidth = 17; g.strokeStyle = white; g.lineJoin = 'round'; g.beginPath(); g.moveTo(846,48); g.lineTo(790,48); g.lineTo(790,96); g.lineTo(846,96); g.lineTo(846,148); g.lineTo(784,148); g.stroke(); });
  const strip = text(1000,72,white,[['TRUNG TÂM ĐIỆN THOẠI - MÁY TÍNH - ÂM THANH -',30,38,46,ink,'left','bold',960]]);
  face(F.cell,(l,r) => {
    box(l,r,4.2,8.15,0,.3,'#e9e9e6'); put(l+.1,r,5.3,8,.32,band,.85); put(l+.1,r,4.35,5.2,.32,strip,.5); box(l,r,3.35,4.25,0,.42,'#5a1a26');
    const w = r-l; put(l+.1,l+w*.22,3.42,4.18,.44,text(240,60,'#40151f',[['LAPTOP AI',120,32,44]])); put(l+w*.24,l+w*.64,3.42,4.18,.44,text(420,60,'#8e2230',[['4 Triệu',130,32,40,'#f6d57a'],['800k',330,32,42,'#f6d57a']])); put(l+w*.72,r,3.42,4.18,.44,text(300,60,'#1c7fc0',[['Asus TUF Gaming',160,32,32]]));
    shopglass(l+.2,r-.1,3.35,small ? 7 : 10); for (let x=l;x<=r+.1;x+=w/5) box(x-.12,x+.12,0,3.4,.05,.3,white); lights(l,r,8.1,9);
  });
  face(F.logos,(l,r) => {
    box(l,r,4.2,8.15,0,.3,'#e9e9e6'); panel(l,r-.1,5.3,8,.32,red,{ glow: .6 }); for (let i=0;i<3;i++) for (let j=0;j<2;j++) panel(l+.7+i*(r-l-1)/3,l+.35+(i+1)*(r-l-1)/3,5.55+j*1.2,6.6+j*1.2,.35,'#f4f2f0',{ glow: .7 });
    put(l,r-.1,4.35,5.2,.32,text(420,72,white,[['THIẾT BỊ NHÀ THÔNG MINH',210,38,30,ink]]),.4); box(l,r,3.35,4.25,0,.42,'#1c7fc0'); shopglass(l+.1,r-.1,3.35,4); panel(r-3,r-.3,.3,2.9,.17,'#c33a45',{ glow: .4 }); lights(l,r,8.1,4);
  });
  // Lien'A
  face(F.lien,(l,r) => {
    box(l,r,3.4,8,0,.35,'#eceeec'); put(l+1.2,r-1.1,4.5,7.4,.38,text(420,160,'#1b2763',[["LIEN 'A",210,62,72],['Làm Mới Cuộc Sống',210,122,34,'#e8ecf5','center','400']]),.7);
    shopglass(l+.3,r-.3,2.8,6); for (const x of [l+.1,0,r-.35]) box(x,x+.25,0,3.4,.05,.32,white); for (const [a,b] of [[l+.2,-.1],[.1,r-.2]]) T.quad([a,2.75,1.3],[b,2.75,1.3],[b,3.3,.3],[a,3.3,.3],'#e6e8e8'); box(l,r,2.55,2.77,1.27,1.31,'#d5d9da',fine);
  });
  // Music & Color, Cedarwood
  face(F.music,(l,r) => {
    put(l+.05,r-.05,3.55,8.35,.3,text(420,300,'#1f74ad',[['M',210,40,60,'#0f3f63'],['MUSIC',120,112,60],['&',250,142,50],['COLOR',310,178,60],['CÔNG TY CỔ PHẦN NHẠC CỤ MUSIC & COLOR',210,228,21]])); box(l,r,3.5,8.4,0,.28,'#1b6396'); put(l+.1,r-.1,2.95,3.45,.2,text(420,34,'#184f78',[['TỔ CHỨC SỰ KIỆN - ÂM THANH ÁNH SÁNG',210,18,20,'#e8d25c']]),.4);
    box(l,r,0,3,0,.1,'#2272aa'); panel(l+1,r-2.2,.05,2.75,.13,'#cdbd86'); for (let y=.3;y<2.7;y+=small ? .5 : .25) panel(l+1,r-2.2,y,y+.03,.14,'#a4966a'); panel(r-1.9,r-.5,.05,2.75,.13,'#d8dcdc'); lights(l,r,8.3,2);
  });
  const fret = kit.paint(256,256,g => { g.fillStyle = '#6b3414'; g.fillRect(-4,-4,264,264); for (let i=0;i<4;i++) for (let j=0;j<4;j++) { g.fillStyle = '#c0672a'; g.fillRect(i*64+4,j*64+4,56,56); g.fillStyle = '#4a210d'; g.beginPath(); if ((i+j)&1) { g.moveTo(i*64+8,j*64+56); g.lineTo(i*64+56,j*64+56); g.lineTo(i*64+56,j*64+8); } else { g.moveTo(i*64+8,j*64+8); g.lineTo(i*64+56,j*64+8); g.lineTo(i*64+8,j*64+56); } g.fill(); } });
  face(F.cedar,(l,r) => { box(l,r,3.5,8.5,0,.25,'#6b3414'); panel(l,r,3.5,8.5,.27,'#ffffff',{ cell: fret, su: 2.4, sv: 2.5, glow: .2 }); put(l+.05,r-.05,4.15,5.9,.36,text(256,96,'#5e2210',[['CEDARWOOD',128,46,38,'#f0a03a'],['THIẾT KẾ XÂY DỰNG - NỘI THẤT',128,78,13]])); box(l,r,0,3.5,0,.12,'#4a1d17'); panel(l+.8,r-.8,.05,2.8,.15,'#c9b25f'); if (!small) for (let x=l+.9;x<r-.8;x+=.17) panel(x,x+.03,.05,2.8,.16,'#8d7c42'); });
  // gabled house behind a small gate, photocopy, coconut ice cream
  face(F.yard,(l,r) => { at(0,0,-3.4,0,() => { box(l-1.6,r,0,5.6,-2,0,'#cdb494'); slab([[l-1.9,5.5],[r+.3,5.5],[(l+r)/2-.8,7.4]],-2,.15,'#dcc49a'); slab([[l-1,5.7],[r-.5,5.7],[(l+r)/2-.8,6.95]],.15,.2,'#b3925f'); }); box(l,r,0,.2,-.1,.1,'#8a8a84'); T.rail(l+.1,r-.1,.2,0,2,'#5b6266'); stop(l,-.15,r,-.15,r,.15,l,.15); });
  face(F.copy,(l,r) => { box(l,r,3.1,5.4,0,.2,'#dfe0da'); put(l+.1,r-.1,3.85,5.1,.22,text(300,84,'#e9ecea',[['IN',44,44,64,'#8b3a2a'],['PHOTOCOPY',165,26,30,ink],['AUTOCAD',165,60,30,'#2a8f5c'],['A0',268,44,34,ink]])); T.quad([l,2.6,1.3],[r,2.6,1.3],[r,3.1,.1],[l,3.1,.1],'#e3e2da'); panel(l+.4,r-1.2,.05,2.5,.05,'#6a6e68'); panel(r-1.1,r-.1,.3,2.5,.05,'#a14a48'); });
  face(F.coco,(l,r) => { box(l,r,3.1,5.7,0,.2,'#cfcdbf'); put(l+.1,r-.1,5,6.1,.22,text(300,70,'#c9d3d2',[['COCODELI',180,36,40,'#2c6b4f']])); put(l+.1,r-.1,2.95,3.7,.24,text(300,56,'#1f2a28',[['KEM TRÁI DỪA',160,30,34]])); panel(l+.2,r-.2,.05,2.8,.04,'#26221f',{ glow: .3 }); T.quad([l,2.55,1],[r,2.55,1],[r,2.95,.2],[l,2.95,.2],'#c98a3a'); });
  // ILA: blue panelled front, fins, white side with roof letters
  const blues = ['#1b2e58','#1f3565','#22396c','#1b2e58','#2a5a96','#3a78ac'], quilt = kit.paint(256,384,g => { g.fillStyle = '#1c2f5a'; g.fillRect(-4,-4,264,392); for (let i=0;i<8;i++) for (let j=0;j<12;j++) { const q = kit.random(); g.fillStyle = blues[Math.floor(q*6)]; g.fillRect(i*32+1,j*32+1,30,30); if (kit.random()<.12) { g.fillStyle = '#b58a35'; g.fillRect(i*32+1,j*32+24,30,7); } if (kit.random()<.1) { g.fillStyle = '#8fb0c8'; g.fillRect(i*32+3,j*32+4,26,16); } } });
  face(F.ila,(l,r) => {
    box(l,r,6.4,20.3,.1,.5,'#1c2f5a'); panel(l,r,6.4,21,.55,'#ffffff',{ cell: quilt, glow: .25 }); panel(-2,2.4,10.6,14,.58,'#1f3263',{ glow: .3 });
    const logo = kit.paint(200,140,g => { g.clearRect(-4,-4,208,148); g.font = '600 130px "Helvetica Neue", Arial, sans-serif'; g.textBaseline = 'alphabetic'; g.fillStyle = white; g.fillText('ıla',14,122); g.fillStyle = '#e23a3f'; g.beginPath(); g.arc(32,32,12,0,7); g.fill(); }); panel(-1.6,2,11,13.6,.62,'#ffffff',{ cell: logo, kind: 'cut', glow: .9 });
    const fins = ['#1b3a78','#173163','#2459a8','#1b3a78','#2fb3c4','#173163','#2459a8','#1b3a78'], n = small ? 12 : 18; for (let i=0;i<n;i++) box(l+(r-l)*i/n,l+(r-l)*(i+.8)/n,4.3,6.7,.5,.85+(i%2)*.15,fins[i%8]); box(l,r,3.95,4.35,-.1,.95,'#8c8055');
    box(l,l+3,0,3.95,0,.1,'#cfd9dc'); panel(l+3.2,l+6.6,.9,3.8,.03,'#2a2420',{ glow: .6 }); put(l+3.2,l+6.6,3,3.85,.14,text(200,50,'#d8736b',[['ila',30,26,34]])); box(l+3.2,l+6.6,0,.9,0,1.6,'#7a3a34'); box(l+6.7,r,0,3.95,0,.12,'#968a5c'); panel(l+7,r-.4,.05,1.9,.14,'#17181a'); panel(l+7,r-.4,2.5,3.6,.14,'#2c3438');
  });
  // Diễm Diễm tool shop next to it
  face(F.diem,(l,r) => { put(l+.1,r-.1,3.9,7.2,.5,text(300,190,'#a3152a',[['DIỄM DIỄM',150,52,52],['ĐỒ NGHỀ - MÁY CÔNG CỤ',150,108,22]])); box(l,r,3.8,7.3,.05,.48,'#a3152a'); panel(l+.4,r-1.4,.05,2.9,.05,'#c9c8bb'); box(l,r,2.95,3.6,0,.15,'#3a1a1c'); for (const y of [7.6,10.2]) box(l,r,y,y+.35,0,.9,white); panel(l+.8,r-.8,8.1,10,.05,'#42525a',{ glow: .3 }); });
  // white side towards the junction, slogan and roof letters read from Lê Hồng Phong
  face([F.ila[1],[491.5,-1855.1]],(l,r) => { put(l+.3,l+9,12.3,19.6,.04,kit.paint(360,300,g => { g.fillStyle = '#eef0ef'; g.fillRect(-4,-4,368,308); g.fillStyle = '#2a4a78'; g.font = '600 40px "Helvetica Neue", Arial, sans-serif'; g.fillText('ila',18,50); g.font = 'bold 27px Arial'; g.fillText('GREATER YOU',18,92); g.fillText('EVERYDAY',18,122); for (const [x,y,s,c] of [[120,200,42,'#d9b48c'],[180,190,48,'#7fb0a0'],[245,205,44,'#c9cfd2'],[300,215,36,'#4f8f86']]) { g.fillStyle = c; g.beginPath(); g.ellipse(x,y,s*.7,s,0,0,7); g.fill(); } }),.35); for (const x of [l+13,l+18]) for (const y of [8,12,16]) panel(x,x+1.7,y,y+1.3,.05,'#4a565c'); lights(l,l+9,20,5); });
  const roofila = kit.paint(200,140,g => { g.clearRect(-4,-4,208,148); g.font = 'bold 136px "Helvetica Neue", Arial, sans-serif'; g.fillStyle = '#2b3f87'; g.fillText('ıla',10,124); g.fillStyle = '#d7303b'; g.beginPath(); g.arc(30,28,14,0,7); g.fill(); });
  at(484-X,0,-1860.5-Z,-1.05,() => { panel(-3.2,3.2,20.4,24.9,0,'#ffffff',{ cell: roofila, kind: 'cut', glow: .9 }); for (const x of [-2,0,2]) beam([x,19.8,-.9],[x,22.4,-.1],.06,.06,'#8d9698',fine); });
  // Biti's: red front, upright board, letters on the roof turned to the junction
  face(F.biti,(l,r) => { box(l,r,3.2,7.4,0,.25,'#9b1c26'); put(l+.4,r-.3,3.6,4.8,.28,text(256,64,'#b01f2a',[["biti's",128,32,50]])); shopglass(l+.1,r-.1,3.1,4); box(l-.1,l+.12,4.4,9.2,.3,1.4,white); at(l-.12,0,.85,-Math.PI/2,() => put(-.52,.52,4.5,9.1,.02,kit.paint(56,250,g => { g.fillStyle = white; g.fillRect(-4,-4,64,258); g.fillStyle = '#1d2f6f'; g.font = 'bold 48px Arial'; g.textAlign = 'center'; ['b','i','t','i',"'s"].forEach((c,i) => g.fillText(c,28,48+i*46)); }))); });
  const biti = kit.paint(420,240,g => { g.clearRect(-4,-4,428,248); g.fillStyle = '#1c2c6c'; g.font = '900 170px "Arial Black", Arial, sans-serif'; g.fillText('bıtı',6,224,250); g.fillText('S',268,224,130); g.fillStyle = '#d2232f'; g.beginPath(); g.arc(262,66,42,0,7); g.fill(); g.fillStyle = '#1c2c6c'; g.beginPath(); g.moveTo(270,14); g.quadraticCurveTo(400,8,398,112); g.quadraticCurveTo(372,44,300,52); g.fill(); g.fillStyle = '#d2232f'; g.beginPath(); g.moveTo(330,18); g.quadraticCurveTo(412,22,410,100); g.quadraticCurveTo(392,44,330,30); g.fill(); });
  at(453-X,2,-1819-Z,-1.31,() => { panel(-3.9,3.9,8.7,13.1,.1,'#ffffff',{ cell: biti, kind: 'cut', glow: .9 }); for (let x=-3.9;x<=3.95;x+=1.3) { box(x-.03,x+.03,6,x>.4 ? 13 : 11.4,-.03,.03,'#a5abad',x%2 ? {} : fine); if (!small) beam([x,6.2,-1.8],[x,11.4,0],.04,.04,'#a5abad',fine); } for (const y of [8.5,9.9,11.3]) box(-3.9,3.9,y,y+.05,-.03,.03,'#a5abad',fine); });
  return root;
};
