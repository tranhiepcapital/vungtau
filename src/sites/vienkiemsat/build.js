// Seen: cream walls with dark red pilasters, pale hipped sheet roofs, orange pointed turret, red emblem, green awnings, white pierced wall with grey rails, name wall and gate at the corner.
// Guessed: heights (two storeys taken as 6.4 m), depth, everything behind the turret, the annex towards Thống Nhất.
import { front, white } from '../front.js';

export default kit => {
  const T = front(kit), { root, box, panel, sign, rail, tier, at, plan, beam, stop, cyl } = T, small = kit.small, fine = { fine: true };
  const cream = '#e6cf9c', red = '#661a22', roof = '#e9e6d8', trim = '#f2ebd8', dark = '#39444b', tile = kit.paint(96,96,g => { g.fillStyle = '#d5763f'; g.fillRect(-4,-4,104,104); g.fillStyle = '#a9512a'; for (let j=0;j<6;j++) { g.fillRect(-4,j*16,104,3); for (let i=0;i<6;i++) g.fillRect(i*16+(j&1)*8,j*16,2,16); } });
  const block = kit.paint(128,96,g => { g.fillStyle = '#f3f1ea'; g.fillRect(-4,-4,136,104); g.fillStyle = '#4b4a42'; for (let i=0;i<4;i++) for (let j=0;j<3;j++) g.fillRect(i*32+6,j*32+6,21,21); });
  const words = (a,b) => kit.paint(480,b,g => { g.fillStyle = a; g.fillRect(-4,-4,488,b+8); g.fillStyle = '#f2c53d'; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (b<100) { g.font = 'bold 26px Arial'; g.fillText('VIỆN KIỂM SÁT NHÂN DÂN THÀNH PHỐ VŨNG TÀU',240,44,460); } else { g.font = 'bold 44px Arial'; g.fillText('VIỆN KIỂM SÁT NHÂN DÂN',240,b*.34,430); g.fillText('THÀNH PHỐ VŨNG TÀU',240,b*.58,400); } });
  const hip = (l,r,b,f,y,h,o = 1) => { const x = (l+r)/2, z = (b+f)/2, w = (r-l)/2, d = (f-b)/2, m = Math.min(w,d); at(x,y,z,0,() => { tier([[-w,d],[w,d],[w,-d],[-w,-d]],[[-(w-m)-.05,d-m+.05],[w-m+.05,d-m+.05],[w-m+.05,-(d-m)-.05],[-(w-m)-.05,-(d-m)-.05]],0,h,{ col: roof, roll: '#f6f4ec', under: trim, lift: 0, rows: 1, su: 50, drop: .3, r: .07, wall: [[-w+o,d-o],[w-o,d-o],[w-o,-d+o],[-w+o,-d+o]] }); }); };
  const win = (x,y,w,h,z) => { box(x-.08,x+w+.08,y-.1,y+h+.08,z-.05,z+.05,trim); panel(x,x+w,y,y+h,z+.06,dark,{ glow: .3 }); if (!small) for (let i=1;i<4;i++) box(x+w*i/4-.025,x+w*i/4+.025,y,y+h,z+.06,z+.09,'#7f97a0',fine); for (const s of [0,1]) at(x+s*w,0,z,s ? -.5 : .5,() => panel(s ? 0 : -.62,s ? .62 : 0,y,y+h,.1,'#8ba3aa')); };
  // main part and wing
  box(-16,.3,-.5,6.3,-11.6,-.02,cream); box(-23.3,-16,-.5,6.5,-11.6,3.5,cream);
  hip(-16.4,-3.6,-12.2,1.1,6.35,2.1); hip(-6,1.2,-11.8,.7,6.05,1.7); hip(-24,-15.4,-12.2,4.2,6.5,1.7);
  box(-16,-3.8,5.75,6.3,0,.32,trim); for (let x=-15.4;x<-4;x+=small ? 1.1 : .55) panel(x,x+.22,5.35,5.62,.01,'#8b7f63');
  box(-14.6,-4.4,3.35,3.6,0,.42,red); box(-15.9,.2,2.95,3.12,0,.24,trim);
  for (const x of [-13.6,-9.9,-6.6]) win(x,3.95,1.75,1.35,.02); win(-3,3.8,1.6,1.5,.02);
  for (const x of [-14.4,-11.2,-8,-4.8,-2]) panel(x,x+1.7,.7,2.2,.02,'#58666a',{ glow: .25 });
  box(-1.05,-.62,-.3,6.05,-.02,.16,red); box(-3.75,-3.5,-.3,6.05,0,.1,trim,fine);
  // glazed corner room
  box(-.6,.36,3.7,5.6,-3,.06,'#23303a'); for (const y of [3.65,4.6,5.55]) box(-.62,.42,y,y+.08,-3.02,.1,white); for (const z of [-3,-1.5,.04]) box(.34,.42,3.65,5.6,z-.04,z+.04,white);
  for (let i=0;i<5;i++) beam([.4,4.6,-2.9+i*.62],[.85,3.75,-2.9+i*.62],.05,.05,white,fine);
  at(.31,0,-5.5,Math.PI/2,() => { for (const x of [-4.4,-1.4]) win(x,3.9,1.6,1.4,.02); box(-6,2.4,3.3,3.5,0,.2,red); });
  // wing pilasters, windows towards the street and the side
  for (const x of [-23.3,-16.5]) box(x,x+.5,-.4,6.4,3.44,3.72,red); for (const y of [.9,3.9]) { win(-21.2,y,2.6,1.4,3.52); }
  box(-16.02,-15.94,3.9,5.5,1.2,3.3,'#2c3b46'); 
  // emblem and flag
  at(-10,6.7,.95,0,() => { cyl(0,-.1,.02,0,.62,.62,small ? 10 : 18,'#e2b43a'); }); at(-10,6.75,.9,0,() => { T.slab(Array.from({ length: 14 },(_,i) => [.62*Math.cos(i*.4488),.62*Math.sin(i*.4488)]),0,.12,'#d9a531'); T.slab(Array.from({ length: 14 },(_,i) => [.48*Math.cos(i*.4488),.48*Math.sin(i*.4488)]),.1,.17,'#c4252d'); T.slab(Array.from({ length: 10 },(_,i) => { const q = i&1 ? .11 : .27, a = i*.6283+1.5708; return [q*Math.cos(a),q*Math.sin(a)+.05]; }),.16,.2,'#f5cf3c'); });
  beam([-10,6.4,-.4],[-10,10,-.4],.06,.06,'#d6d8d8'); T.quad([-10,8.9,-.4],[-8.5,8.6,-.2],[-8.5,9.6,-.2],[-10,9.9,-.4],'#d3202a',{ kind: 'matt' }); T.quad([-8.5,8.6,-.2],[-10,8.9,-.4],[-10,9.9,-.4],[-8.5,9.6,-.2],'#d3202a');
  // house behind: tiled gable and turret
  box(-23.5,5.8,-.5,6.8,-25,-12,'#ead7a8'); at(-8.8,6.8,-18.5,0,() => tier([[-15,6.9],[15,6.9],[15,-6.9],[-15,-6.9]],[[-10,.1],[10,.1],[10,-.1],[-10,-.1]],0,3.1,{ cell: tile, roll: '#c96a38', lift: 0, rows: 2, su: 2, under: trim, wall: [[-14.5,6.4],[14.5,6.4],[14.5,-6.4],[-14.5,-6.4]] }));
  at(-4.5,0,-13.4,0,() => { box(-1.7,1.7,6,9.3,-1.7,1.7,'#e2b183'); tier([[-2.3,2.3],[2.3,2.3],[2.3,-2.3],[-2.3,-2.3]],[[-.1,.1],[.1,.1],[.1,-.1],[-.1,-.1]],9.2,4.1,{ cell: tile, roll: '#c25f34', lift: .12, rows: 3, su: 1.5, r: .06, under: trim, wall: [[-1.7,1.7],[1.7,1.7],[1.7,-1.7],[-1.7,-1.7]] }); cyl(0,13.2,14.1,0,.12,.03,6,'#c25f34'); });
  // annex with a balcony
  box(6.1,9.3,-.5,5.8,-14.9,-8.7,cream); at(9.3,0,-11.8,Math.PI/2,() => { box(-3.2,3.2,2.9,3.1,0,.9,trim); rail(-3.1,3.1,3.1,.85,.9,'#6f7d80'); win(-2.4,3.6,1.5,1.5,.02); win(.8,3.6,1.5,1.5,.02); panel(-2.6,2.6,.2,2.5,.02,'#6c7a7c'); }); box(5.8,9.8,5.75,5.95,-15.1,-8.2,'#8fa79a');
  // green awnings, then the black arched canopy at the entrance
  T.quad([-15.6,2.35,2.6],[-1.4,2.35,2.6],[-1.4,2.95,.1],[-15.6,2.95,.1],'#4f8d7a'); T.quad([-15.6,2.93,.1],[-1.4,2.93,.1],[-1.4,2.33,2.6],[-15.6,2.33,2.6],'#3d6e61'); box(-15.6,-1.4,2.1,2.38,2.56,2.62,'#5b9c88');
  const arc = Array.from({ length: 9 },(_,i) => [2.7*Math.cos(i*Math.PI/8),1.35*Math.sin(i*Math.PI/8)]);
  at(4.4,2.5,-6,0,() => { for (let i=0;i<8;i++) { const [a,b] = arc[i], [c,d] = arc[i+1]; T.quad([a,b,5.6],[a,b,-2],[c,d,-2],[c,d,5.6],'#33393b'); T.quad([c,d-.03,5.6],[c,d-.03,-2],[a,b-.03,-2],[a,b-.03,5.6],'#565c5c'); if (i) beam([0,0,5.6],[a,b,5.6],.04,.04,'#d5d9d8',fine); } box(-2.7,2.7,-.06,.04,5.55,5.65,'#d5d9d8'); for (const x of [-2.6,2.6]) box(x-.05,x+.05,-2.7,0,5.5,5.6,'#4a5052'); });
  // street wall: stone foot, pierced panels, rails
  const run = (n,w,L) => { for (let i=0;i<n;i++) { const l = L+i*w, r = l+w; box(l,l+.36,-.3,1.7,-.2,.2,'#efe3bd'); box(l+.36,r,-.4,.42,-.17,.17,'#6d6a60'); box(l+.36,r,.42,1.42,-.09,.05,'#d9d5c8'); panel(l+.5,r-.14,.48,1.36,.07,'#ffffff',{ cell: block, su: 1.3, sv: 1 }); at(0,0,0,Math.PI,() => panel(-r+.14,-l-.5,.48,1.36,.1,'#ffffff',{ cell: block, su: 1.3, sv: 1 })); rail(l+.36,r,1.42,0,1,'#a9b0b2'); } stop(L,-.2,L+n*w,-.2,L+n*w,.2,L,.2); };
  at(0,0,4.6,0,() => run(6,3.1,-16));
  at(9.6,0,-3.3,Math.PI/2,() => run(4,2.5,-4.6));
  // gate, red board above it, wall with the name
  at(4.35,0,4.6,0,() => { for (const x of [-1.75,1.75]) { box(x-.25,x+.25,-.3,2.45,-.25,.25,'#efe3bd'); box(x-.32,x+.32,2.45,2.62,-.32,.32,trim); } rail(-1.5,1.5,.12,0,2.1,'#a4acaf'); box(-1.5,1.5,.12,.95,-.02,.02,'#9aa2a5'); stop(-1.5,-.1,1.5,-.1,1.5,.1,-1.5,.1); });
  const long = words('#9c1c25',90); at(2.6,0,4.2,0,() => { box(-2.1,2.1,2.95,3.75,-.08,.05,'#9c1b25'); panel(-2.05,2.05,3,3.7,.07,'#ffffff',{ cell: long, glow: .6 }); for (const x of [-1.9,1.9]) box(x-.04,x+.04,0,3,-.06,0,'#8c9092'); });
  at(8.1,0,3.1,.75,() => { box(-2.15,2.15,-.3,2.25,-.16,.16,'#efe3bd'); box(-2.2,2.2,2.2,2.32,-.2,.2,trim); box(-1.6,1.6,.35,1.95,.14,.2,red); panel(-1.52,1.52,.42,1.88,.22,'#ffffff',{ cell: words('#5c2320',220), glow: .45 }); stop(-2.15,-.2,2.15,-.2,2.15,.2,-2.15,.2); });
  return root;
};
