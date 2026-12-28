// The photos lie about 18 m too far south: the zebra crossings and the corner of the road show it. The front is laid on the mapped corner house, its cut corner drawn from the first photo.
// Seen: ground floor, green band and its words, board of the house next door. Guessed: upper floors (hidden by leaves), the front to Cô Giang beyond the first window.
import { front, white } from '../front.js';
import { F } from './plan.js';

export default kit => {
  const T = front(kit), { root, box, panel, at, quad, cyl } = T, small = kit.small, fine = { fine: true }, [X,Z] = kit.site.at, green = '#43852a', deep = '#356d1f', cream = '#e9eae2';
  const face = ([[a,b],[c,d]],f) => { const L = Math.hypot(c-a,d-b); at((a+c)/2-X,0,(b+d)/2-Z,Math.atan2(b-d,c-a),() => f(-L/2,L/2)); };
  for (const { ring, h, wall, roof } of kit.site.houses) { const p = []; for (let i=0;i<ring.length;i+=2) p.push([ring[i]-X,ring[i+1]-Z]); T.plan(p,-.6,h-.2,wall); T.plan(p,h-.2,h,roof); }
  const words = (w,h,rows) => kit.paint(w,h,g => { g.fillStyle = green; g.fillRect(-4,-4,w+8,h+8); g.fillStyle = '#4d9230'; for (let i=0;i<5;i++) g.fillRect(-4,i*h/5,w+8,1.5); g.textBaseline = 'middle'; for (const [t,x,y,s,al = 'center',m = w] of rows) { g.font = `900 ${s}px "Helvetica Neue", Arial, sans-serif`; g.textAlign = al; g.fillStyle = '#2f5f1a'; g.fillText(t,x+3,y+3,m); g.fillStyle = '#f1f2ea'; g.fillText(t,x,y,m); } });
  const poster = kit.paint(150,84,g => { g.fillStyle = '#d5dcd6'; g.fillRect(-4,-4,158,92); g.fillStyle = '#b7c3bf'; for (let i=0;i<4;i++) { g.beginPath(); g.ellipse(28+i*32,34,13,17,0,0,7); g.fill(); g.fillRect(25+i*32,44,6,16); } g.fillStyle = green; g.fillRect(-4,64,158,24); g.fillStyle = white; g.font = 'bold 14px Arial'; g.textAlign = 'center'; g.fillText('IMPLANT CHUYÊN SÂU',75,79); });
  const base = (l,r) => { box(l,r,5.35,5.95,0,.75,cream); box(l,r,5.95,6.1,0,.6,'#d2d4cb'); box(l,r,6.1,8.3,0,.45,deep); };
  const shopwin = (l,r) => { for (const x of [l,r-.28]) box(x,x+.28,0,5.35,0,.3,cream); box(l,r,5,5.35,0,.3,cream); box(l,r,0,.5,0,.2,'#b9b7ac'); panel(l+.28,r-.28,.5,3.6,.05,'#6f8583',{ glow: .7 }); panel(l+.28,r-.28,3.6,5,.06,'#ffffff',{ cell: poster, glow: .6 }); panel(l+.45,r-.45,.6,1.7,.07,'#3b4f4e',{ glow: .5 }); };
  // upper floors: glass bands behind white slabs
  const upper = (l,r) => { for (const y of [8.7,11.3]) { panel(l+.5,r-.5,y,y+1.7,.04,'#536a70',{ glow: .45 }); for (let x=l+.5+1.4;x<r-.6;x+=1.4) box(x-.04,x+.04,y,y+1.7,.04,.1,cream,fine); box(l,r,y+1.9,y+2.2,0,.35,cream); } };
  face(F.cut,(l,r) => { base(l,r); panel(l,r,0,5.35,.02,green); shopwin(l+.35,l+3.2); shopwin(l+3.9,l+6.6); panel(l,r,6.15,8.25,.47,'#ffffff',{ cell: words(620,168,[['TRUNG TÂM',14,96,52,'left',255],['IMPLANT',285,82,86,'left',325]]), glow: .85 }); upper(l,r);
    panel(l+3.8,r-.5,8.45,9.5,.5,'#ffffff',{ cell: kit.paint(300,84,g => { g.clearRect(-4,-4,308,92); g.font = '900 74px Arial'; g.fillStyle = '#5fae36'; g.textAlign = 'center'; g.fillText('HOA SỨ',150,70); }), kind: 'cut', glow: .9 }); });
  face(F.troi,(l,r) => { base(l,r); panel(l,r,0,5.35,.02,cream); panel(l+.9,r-.7,.05,3.4,.05,'#dfe3e0',{ glow: .5 }); box(l+2.2,l+2.28,.05,3.4,.05,.1,'#aeb3b0',fine); panel(l,r,6.15,8.25,.47,'#ffffff',{ cell: words(340,168,[['NHA KHOA',170,42,40],['DENTAL CLINIC',170,104,46]]), glow: .85 }); upper(l,r); });
  face(F.giang,(l,r) => { base(l,r); panel(l,r,0,5.35,.02,deep); shopwin(r-3.6,r-.7); panel(l+.6,r-4.6,.05,3.8,.05,'#4b5a55',{ glow: .5 }); for (let x=l+.6;x<=r-4.5;x+=2.2) box(x-.1,x+.1,0,4,.03,.2,cream); panel(l,r,6.15,8.25,.47,'#ffffff',{ cell: words(700,120,[['NHA KHOA HOA SỨ',350,62,74]]), glow: .85 }); upper(l,r); });
  // neighbour: brown board and shutter
  face(F.next,(l,r) => { panel(l,r,3,6.6,.05,'#d8dcdb'); box(l+.1,r-.1,3.2,4.5,0,.5,'#b5532c'); panel(l+.1,r-.1,3.2,4.5,.52,'#ffffff',{ cell: kit.paint(220,70,g => { g.fillStyle = '#b5532c'; g.fillRect(-4,-4,228,78); g.fillStyle = '#f2e2cf'; g.font = 'bold 44px Arial'; g.textAlign = 'center'; g.fillText('SỐ 81',110,52); }), glow: .6 }); panel(l+.2,r-.2,.05,2.9,.05,'#7f97a6'); if (!small) for (let y=.35;y<2.9;y+=.35) panel(l+.2,r-.2,y,y+.04,.06,'#64798a'); quad([l,2.75,1.3],[r,2.75,1.3],[r,3.15,.2],[l,3.15,.2],'#3f6f94'); });
  // green sunshade of the pavement seller
  face(F.cut,() => at(1.6,0,2.4,0,() => { cyl(0,2.05,2.55,0,1.25,.05,small ? 6 : 10,'#a9c94a'); box(-.02,.02,0,2.5,-.02,.02,'#d5d8d5',fine); }));
  return root;
};
