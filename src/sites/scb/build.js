// Front placed by three crossing lines of sight, moved 3 m on to the mapped house; it takes the southern 11,7 m of that house, a white wall the rest.
// Seen: boards, glass, windows of the south side, cash machines. Guessed: north and west side.
import { front, white } from '../front.js';
import { drawLogo } from '../logo.js';
export const logos = ['scb-full-c','scb-full-w'];
import { F } from './plan.js';

export default kit => {
  const T = front(kit), { root, box, panel, at, beam, rail } = T, small = kit.small, fine = { fine: true }, [X,Z] = kit.site.at, navy = '#1e2a54', deep = '#1b2a70';
  const face = ([[a,b],[c,d]],f) => { const L = Math.hypot(c-a,d-b); at((a+c)/2-X,0,(b+d)/2-Z,Math.atan2(b-d,c-a),() => f(-L/2,L/2)); };
  for (const { ring, h, wall, roof } of kit.site.houses) { const p = []; for (let i=0;i<ring.length;i+=2) p.push([ring[i]-X,ring[i+1]-Z]); T.plan(p,-.6,h-.2,wall); T.plan(p,h-.2,h,roof); }
  const put = (l,r,b,t,z,cell,glow = .7,more) => panel(l,r,b,t,z,'#ffffff',{ cell, glow, ...more });
  // 576346718851932, biển trắng xanh nhìn từ phía bắc.
  const logo = (g,x,y,r,col) => {
    if (drawLogo(kit,g,col === navy || col === '#1d2f78' ? 'scb-full-c' : 'scb-full-w',[x-r,y-r,6*r,2*r])) return;
    g.fillStyle = col;
    g.font = `bold ${r*1.55}px Arial`;
    g.textBaseline = 'middle';
    g.fillText('SCB',x-r,y,6*r);
  };
  face(F.main,(l,r) => {
    // frame round the glass, glass four storeys high
    box(l,l+.75,0,24,0,.7,navy); box(r-.75,r,4.3,24,0,.7,navy); box(l,r,21.9,24,0,.7,navy); box(l+.75,r-.75,24,24.25,-.2,.7,'#2b4180');
    const glass = kit.paint(200,100,g => { const v = g.createLinearGradient(0,0,200,100); v.addColorStop(0,'#8fb9cf'); v.addColorStop(.5,'#7ba6bf'); v.addColorStop(1,'#93bdd0'); g.fillStyle = v; g.fillRect(-4,-4,208,108); g.fillStyle = 'rgba(40,72,92,.45)'; g.fillRect(-4,62,208,42); g.fillStyle = '#4d6b7b'; for (let i=0;i<=5;i++) g.fillRect(i*40-1,-4,2,108); g.fillRect(-4,49,208,2); g.fillRect(-4,98,208,3); });
    panel(l+.75,r-.75,7.3,21.9,.12,'#ffffff',{ cell: glass, su: (r-l-1.5)/1.55, sv: 3.65, glow: .4 });
    put(-2.6,2.9,22.1,23.8,.73,kit.paint(320,100,g => { g.fillStyle = navy; g.fillRect(-4,-4,328,108); logo(g,54,50,40,'#e8e6de'); }),.95);
    // fascia, half white and half blue
    box(l,r,5,7.3,0,1.1,'#dfe2e6'); put(l,r,5,7.3,1.12,kit.paint(700,138,g => { g.fillStyle = '#e6e8ec'; g.fillRect(-4,-4,708,146); g.fillStyle = deep; g.beginPath(); g.moveTo(345,-4); g.bezierCurveTo(300,60,390,90,360,142); g.lineTo(704,142); g.lineTo(704,-4); g.fill(); logo(g,95,66,42,'#1d2f78'); g.fillStyle = white; g.font = 'bold 42px Arial'; g.fillText('NGÂN HÀNG SÀI GÒN',398,72,290); }),.85);
    box(l,r,4.3,5,0,1,'#cdd1d2'); box(l,l+4.6,3.3,4.3,.1,.5,'#d9e2ec'); put(l,l+4.6,3.35,4.3,.52,kit.paint(400,84,g => { g.fillStyle = '#e3eaf2'; g.fillRect(-4,-4,408,92); g.fillStyle = '#23407f'; g.font = 'bold 34px Arial'; g.textBaseline = 'middle'; g.fillText('BẢO LONG',10,28); g.font = 'bold 21px Arial'; g.fillText('CÔNG TY BẢO HIỂM BẢO LONG VŨNG TÀU',10,64,380); }),.4);
    // recessed ground floor with steps
    panel(l+.75,r,0,4.3,.02,'#17181b'); panel(l+.9,l+4.1,.1,3.3,.06,'#aaa79c'); for (let y=.5;y<3.3;y+=small ? .7 : .35) panel(l+.9,l+4.1,y,y+.04,.07,'#8c8a80');
    for (let i=0;i<5;i++) box(l+4.3,l+7.4,i*.25,i*.25+.25,.04,1.5-i*.28,'#2e2f33',i&&small ? fine : {}); panel(l+7.4,l+7.9,0,4.3,.05,'#e2e1da'); beam([l+7.4,1,1.5],[l+7.4,2.3,.1],.06,.06,'#cfd2d2',fine); panel(l+8.4,l+9.5,1.6,3.6,.05,'#cbb98a',{ glow: .5 });
    box(r-2.3,r+.3,0,2.5,.1,1.7,'#1d2f78'); put(r-2.3,r+.3,2.1,2.75,1.75,kit.paint(260,66,g => { g.fillStyle = '#e6e8ec'; g.fillRect(-4,-4,268,74); g.fillStyle = deep; g.fillRect(90,-4,80,74); logo(g,22,34,15,'#1d2f78'); g.fillStyle = white; g.font = 'bold 30px Arial'; g.fillText('ATM',98,36); g.fillStyle = deep; g.fillText('ATM',182,36); }),.95); panel(r-1.5,r-.6,.1,2,1.72,'#3b4a62',{ glow: .5 });
  });
  for (const wall of [F.side,[F.main[1],[-844,-2798.2]]]) face(wall,(l,r) => { for (let i=0;i<5;i++) for (let j=0;j<4;j++) { const x = l+1.6+j*4.05, y = 5+i*3.7; box(x-.08,x+2.08,y-.08,y+1.38,0,.06,'#d5d8d8',small ? fine : {}); panel(x,x+2,y,y+1.3,.07,'#56646c',{ glow: .35 }); for (const k of [.5,1,1.5]) panel(x+k-.03,x+k+.03,y,y+1.3,.08,'#d5d8d8',fine); } });
  // mast frames on the roof, white gate wall
  at(-840-X,24,-2792-Z,.1,() => { for (const z of [-2,2]) { rail(-3,3,0,2.6,z,'#a8adaf'); } });
  face(F.gate,(l,r) => { panel(l+.5,r-.5,.05,2.6,.04,'#d2d3ce'); box(l,r,3.05,3.25,-.1,.15,'#f0efea'); });
  return root;
};
