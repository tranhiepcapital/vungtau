// These photos lie 8 to 15 m off and are turned by 10 to 50 degrees, so the front was placed from the vanishing point of the road and the size of the storeys, on the corner of the mapped house.
// Seen: both boards, red frame, shutters, strip of white words. Guessed: width of the alley side beyond the board, the back.
import { drawLogo } from '../logo.js';
import { front, white } from '../front.js';
import { F } from './plan.js';

export const logos = ['fptshop-full-w'];
export default kit => {
  const T = front(kit), { root, box, panel, at, beam, quad, cyl } = T, small = kit.small, fine = { fine: true }, [X,Z] = kit.site.at, red = '#a91a25', black = '#2a2b2e';
  const face = ([[a,b],[c,d]],f) => { const L = Math.hypot(c-a,d-b); at((a+c)/2-X,0,(b+d)/2-Z,Math.atan2(b-d,c-a),() => f(-L/2,L/2)); };
  for (const { ring, h, wall, roof } of kit.site.houses) { const p = []; for (let i=0;i<ring.length;i+=2) p.push([ring[i]-X,ring[i+1]-Z]); T.plan(p,-.6,h-.2,wall); T.plan(p,h-.2,h,roof); }
  const put = (l,r,b,t,z,cell,glow = .7) => panel(l,r,b,t,z,'#ffffff',{ cell, glow });
  const logo = (g,x,y,s) => drawLogo(kit,g,'fptshop-full-w',[x,y-s*.12,s*1.98,s*1.22],[0,0,.435,1]) || ['#2d64ad','#e8702c','#3aa655'].forEach((c,i) => { g.fillStyle = c; const w = s*.62, u = x+i*s*.66, k = s*.17, y0 = y+(i===1 ? -s*.12 : 0), h = i===1 ? s*1.22 : s; g.beginPath(); g.moveTo(u+k+6,y0); g.lineTo(u+k+w-6,y0); g.quadraticCurveTo(u+k+w,y0,u+k+w-2,y0+8); g.lineTo(u+w-6,y0+h-6); g.quadraticCurveTo(u+w-8,y0+h,u+w-14,y0+h); g.lineTo(u+6,y0+h); g.quadraticCurveTo(u-2,y0+h,u,y0+h-8); g.lineTo(u+k-2,y0+6); g.quadraticCurveTo(u+k,y0,u+k+6,y0); g.fill(); g.save(); g.translate(u+w*.63,y+s*.78); g.transform(1,0,-.16,1,0,0); g.fillStyle = white; g.font = `900 ${s*.72}px Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText('FPT'[i],-s*.02,0); g.restore(); });
  const dark = (w,h,f) => kit.paint(w,h,g => { g.fillStyle = black; g.fillRect(-4,-4,w+8,h+8); g.fillStyle = '#34363a'; for (let x=0;x<w;x+=w/9) g.fillRect(x,-4,1.5,h+8); f(g); });
  const shutters = (l,r,n,col,line) => { const w = (r-l)/n; for (let i=0;i<n;i++) { panel(l+i*w+.12,l+(i+1)*w-.12,.05,3,.08,col); for (let y=.35;y<3;y+=small ? .7 : .35) panel(l+i*w+.12,l+(i+1)*w-.12,y,y+.04,.095,line); box(l+i*w-.12,l+i*w+.12,0,3.05,0,.2,red); } };
  const frame = (l,r) => { box(l,r,10.55,11,.1,.62,red); box(l,r,6.65,7.05,.1,.62,red); box(l,r,7.05,10.55,0,.48,black); box(l,r,5.1,6.65,0,.4,black); };
  const lamps = (l,r,n) => { for (let i=0;i<n;i++) { const x = l+(r-l)*(i+.5)/n; beam([x,10.9,.3],[x,11.7,1.6],.05,.05,'#80878a',fine); box(x-.16,x+.16,11.6,11.78,1.45,1.8,'#3c4246',fine); } };
  face(F.main,(l,r) => {
    frame(l,r); put(l+.2,r-.2,7.08,10.52,.5,dark(700,200,g => { logo(g,255,22,96); g.fillStyle = white; g.font = '900 66px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText('Shop',330,186); }),.85);
    put(l+.2,r-.2,5.15,6.6,.42,dark(700,84,g => { g.fillStyle = white; g.font = 'bold 36px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TRUNG TÂM LAPTOP - ĐIỆN THOẠI',350,42,640); }));
    box(l,r,3.05,5.1,0,.3,red); put(1,r-1,3.3,4.7,.32,kit.paint(300,80,g => { g.fillStyle = '#e9e4e2'; g.fillRect(-4,-4,308,88); g.fillStyle = red; g.fillRect(0,0,110,80); g.fillStyle = '#3f79b8'; g.fillRect(120,8,80,64); g.fillStyle = '#e9b34c'; g.fillRect(212,12,76,56); g.fillStyle = white; g.font = 'bold 30px Arial'; g.fillText('GIẢM',12,48); }),.4);
    shutters(l+.5,r-.1,4,'#2f7a5c','#23604a'); box(l-.1,l+.5,0,7,-.3,.5,red); lamps(l,r,5);
  });
  face(F.side,(l,r) => {
    frame(l,r); put(l+.3,r-.2,7.08,10.52,.5,dark(700,200,g => { logo(g,24,62,74); g.fillStyle = white; g.font = '900 92px Arial, sans-serif'; g.textBaseline = 'middle'; g.fillText('ĐIỆN MÁY',216,104,460); }),.85);
    put(l+.3,r-.2,5.15,6.6,.42,dark(700,84,g => { g.fillStyle = white; g.font = 'bold 40px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LAPTOP - ĐIỆN THOẠI - PHỤ KIỆN',350,42,650); }));
    box(l,r,3.05,5.1,0,.3,red); quad([l,3.2,1.5],[r-.4,3.2,1.5],[r-.4,4.9,.3],[l,4.9,.3],'#b5202b'); put(l+.6,r-1,3.05,3.7,1.52,kit.paint(700,50,g => { g.fillStyle = '#bb242f'; g.fillRect(-4,-4,708,58); g.fillStyle = white; g.font = 'bold 34px Arial'; g.textBaseline = 'middle'; g.fillText('GIẢM NGAY 300K',40,27); g.fillText('LÊN ĐẾN 1.2 TRIỆU',370,27); }),.5);
    shutters(l+.1,r-.5,4,'#d9b75c','#b8974a'); box(r-.5,r+.1,0,7,-.3,.5,red); lamps(l,r,6);
  });
  // red pillar where the two boards meet
  at(F.main[0][0]-X,0,F.main[0][1]-Z,0,() => cyl(0,5.1,11.02,0,.62,.62,small ? 8 : 14,red));
  face(F.long,(l,r) => { const blue = '#2b57a5'; box(l,r,3.4,6.2,0,.5,blue); put(l+.1,r-.1,3.6,6,.52,kit.paint(260,124,g => { g.fillStyle = blue; g.fillRect(-4,-4,268,132); g.fillStyle = white; g.textAlign = 'center'; g.font = 'bold 25px Arial'; g.fillText('NHÀ THUỐC',130,40); g.font = '900 42px Arial'; g.fillText('LONG CHÂU',130,92,246); }),.8);
    panel(l+.2,r-.2,.05,3.3,.05,'#4c6470',{ glow: .8 }); for (const y of [6.9,8.6]) panel(l+.8,r-.8,y,y+1.2,.04,'#4b5a61',{ glow: .3 });
    box(r-.1,r+.06,4,9.6,.5,1.5,'#4aa3c9'); at(r+.08,0,1,Math.PI/2,() => put(-.5,.5,4,9.6,0,kit.paint(56,300,g => { g.fillStyle = '#4aa3c9'; g.fillRect(-4,-4,64,308); g.fillStyle = white; g.fillRect(23,8,10,34); g.fillRect(11,20,34,10); g.font = 'bold 27px Arial'; g.textAlign = 'center'; [...'LONGCHÂU'].forEach((c,i) => g.fillText(c,28,76+i*29)); }),.8)); });
  // 1533617688619659, 642107578174009: the dark return beside Hoàng Huy.
  // The mapped shop ends too soon. Wrap the fascia over its exposed end
  // rather than extending the building into the lane. Depth estimated.
  face([[1013.5,-3013.2],[1016.6,-3016.8]],(l,r) => {
    const y = T.land(0,0);
    panel(l,r,y+.04,y+6.72,.06,'#43504b');
    panel(l+.14,r-.14,y+.08,y+3.2,.11,'#203b32');
    for (let i=0;i<12;i++) panel(l+.14,r-.14,y+.2+i*.24,y+.24+i*.24,.12,'#304c42');
    box(l,r,y+3.2,y+5.3,.07,.32,'#343d4b');
    T.sign('HOÀNG HUY',l+.1,r-.1,y+3.65,1.18,.34,'#354356','#f0ca55');
    quad([l,y+2.9,1.16],[r,y+2.9,1.16],[r,y+3.5,.33],[l,y+3.5,.33],'#24573e');
    panel(l,r,y+2.68,y+2.9,1.16,'#18412e');
  });
  return root;
};
