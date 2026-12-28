// Seen: cream tower on a podium screened with upright slats, brick-red corner pier, canopies, the shops from north to south, parking court before them.
// Guessed: widths of the shops, storeys and windows of the tower, its far sides. The small green board north of the yellow one cannot be read and is left out.
import { logoBoard } from '../logo.js';
import { yard } from '../yardwall.js';
import { white, ink } from '../front.js';

export const logos = ['gs25-full-w','highlands-full-w'];
export default kit => {
  const T = yard(kit), { root, box, panel, sign, stop, cyl, land, bay, quad } = T, cream='#ecd9a9';
  // tower
  const cell = bay({ wall: cream, frame: '#f6f1e2', shade: '#f8f3e6', w: 96, h: 96, lo: .22, hi: .78, l: .2, r: .8, k: 2 }), o = { cell, su: 3.9, sv: 3.25 };
  const L=-30, R=30, B=-37, F=-5.5, y0=13.2, y1=61.5;
  T.face(L,R,y0,y1,F,cell,3.9,3.25); T.side(B,F,y0,y1,R,1,cell,3.9,3.25); T.side(B,F,y0,y1,L,-1,cell,3.9,3.25); quad([R,y0,B],[L,y0,B],[L,y1,B],[R,y1,B],'#ffffff',o);
  box(L-.4,R+.4,y1,y1+1.3,B-.4,F+.4,'#f2e6c4'); for (const x of [-16,0,16]) box(x-1.1,x+1.1,y0,y1,F-.3,F+.7,'#f4ead0');
  // podium: cream wall, slats over two storeys, red pier at the north corner
  box(-32.5,32,-1.5,13.2,-38,-.3,cream); box(-32.7,32.2,12.6,13.4,-38.2,.3,'#f3e7c6');
  const slat = kit.paint(192,192,g => { g.fillStyle='#8b8272'; g.fillRect(-2,-2,196,196); for (let i=0;i<12;i++) { g.fillStyle=i%3?'#d8cfbc':'#c3b496'; g.fillRect(i*16+2,-2,8,196); } });
  panel(-32,27.4,4.9,12.5,-.12,'#ffffff',{ cell: slat, su: 3.4, sv: 7.6 }); box(27.4,30.2,-1,12.8,-.4,.45,'#a6503c'); T.face(30.3,32,4.9,12.5,-.1,cell,2,3.8);
  // ground floor
  for (let i=0;i<14;i++) { const l=-31.6+i*4.2; T.pane(l+.2,l+4,.35,3,-.08,.5); box(l-.12,l+.12,0,4,-.3,.12,white); }
  box(-32.2,27.2,3.7,3.86,-.1,1.7,'#9fc6bb');
  // shops, north to south
  logoBoard(T,kit,'gs25-full-w','GS25',18.4,27.2,3.9,1.15,1.72,'#1f6fae','#ffffff',[.4,.78]); logoBoard(T,kit,'gs25-full-w','GS25',19.6,24.4,9,1.9,.02,'#a79d8a','#ffffff',[.9,.9]);
  box(8.2,18.2,-.1,.3,0,.4,'#c9c2b2'); logoBoard(T,kit,'highlands-full-w','HIGHLANDS COFFEE',8.4,18,3.9,1.3,1.72,'#b0202b','#ffffff',[.9,.7]);
  for (const x of [10,14.4]) { const y=land(x,4.4); cyl(x,y,y+2.5,4.4,.04,.04,5,'#e8e6e0'); cyl(x,y+2.1,y+2.9,4.4,1.7,.05,8,'#c3202c'); }
  sign('CO.OP FOOD',.2,8,5.3,2.6,.05,'#12805a'); box(.2,8,3.2,3.62,0,.1,'#5fb848');
  sign('THẨM MỸ QUỐC TẾ',-8,-.2,10.4,.9,.05,'#143a78','#d9c27a'); sign('LIM·A',-8,-.2,7.6,2.8,.05,'#143a78','#e3cd84'); panel(-8,-.2,5,7.6,.05,'#2b50b8'); sign('PHÒNG KHÁM CHUYÊN KHOA DA LIỄU',-7.6,-.6,3.95,.85,1.74,'#f1f2f4','#253a7c');
  // yellow language school, blue chemist at the south end
  sign('TRUNG TÂM NGOẠI NGỮ',-23.6,-14.6,7.9,.8,.05,'#f2c81d','#2d7a3c'); sign('GK',-19.6,-14.6,5.2,2.7,.05,'#f2c81d','#2f8a3f');
  const mark = kit.paint(128,96,g => { g.fillStyle='#f2c81d'; g.fillRect(-2,-2,132,100); g.lineWidth=15; for (const [x,c] of [[40,'#2f8a3f'],[76,'#c8262c']]) { g.strokeStyle=c; g.beginPath(); g.arc(x+4,84,34,Math.PI,1.6*Math.PI); g.stroke(); } g.strokeStyle='#2a62b0'; g.beginPath(); g.arc(62,96,26,Math.PI,2*Math.PI); g.stroke(); }); panel(-23.6,-19.6,5.2,7.9,.05,'#ffffff',{ cell: mark, glow: .8 });
  sign('NHÀ THUỐC\nGIÁ TỐT'.split('\n')[0],-31.6,-24.6,9.2,1.9,.05,'#1b86d0'); sign('GIÁ TỐT',-31.6,-24.6,7.2,2,.05,'#1b86d0'); sign('Hệ thống Drugmart',-31.6,-24.6,5,2.2,.05,'#26318c');
  panel(-32,-14.4,3.55,3.75,1.74,'#4aa446');
  stop(-32.5,-38,32,-38,32,.2,-32.5,.2);
  // court: kerbed beds along the street, wooden kiosk
  const g=land(0,8); quad([-41,land(-41,14.2)+.03,14.2],[39,land(39,14.2)+.03,14.2],[32,g+.05,0],[-32.5,g+.05,0],'#b9b2a4');
  for (const [a,b] of [[14,24],[-6,2],[-26,-19]]) { const y=land((a+b)/2,11); box(a,b,y-.4,y+.42,10.4,12,'#e4ddcc'); box(a+.2,b-.2,y+.4,y+.8,10.6,11.8,'#4d7a3a'); stop(a,10.4,b,10.4,b,12,a,12); }
  { const y=land(-38,9); box(-40.2,-37.2,y-.3,y+2.5,7.6,10,'#8a4f2c'); box(-40.5,-36.9,y+2.5,y+2.7,7.3,10.3,'#5f3520'); panel(-39.6,-37.8,y+.9,y+2,10.02,ink); stop(-40.2,7.6,-37.2,7.6,-37.2,10,-40.2,10); }
  return root;
};
