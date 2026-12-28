// Seen: white bars with green crosses between grey-white pillars, red tiled eaves, white fascia with red letters and a small cross, greenish glass bay, overhanging upper floor with a second red eave,
// tall middle with a red roof; to the right a plain pale grey wall with green edges, dark blinds, air conditioners; to the left a white overhang on brown stone behind low white bars.
// Guessed: depths, the backs, the top storey (hidden by trees). Left out: the health insurance banner, which hangs only for a time.
import { front } from '../front.js';

export default kit => {
  const T = front(kit), { box, panel, quad, pane, sign, stop } = T, small = kit.small, fine = { fine: true };
  const wall = '#e9e8e4', pillar = '#d8d9d6', red = '#b02a33', green = '#5d8a72', F = 2.6;
  T.drape([[-32,-.2],[10.5,-.2],[10.5,F+.5],[-32,F+.5]],.06,'#b7a794',{ su: 8 });
  const tiles = kit.paint(64,48,g => { g.fillStyle = red; g.fillRect(-3,-3,70,54); for (let i=0;i<8;i++) { g.fillStyle = '#d2505a'; g.fillRect(i*8+1,0,3,48); g.fillStyle = '#7f1c25'; g.fillRect(i*8+6,0,2,48); } g.fillStyle = '#8d202a'; for (let j=1;j<4;j++) g.fillRect(-3,j*12,70,1.6); });
  const eave = (l,r,y,z,out,h=.62) => { quad([l,y,z+out],[r,y,z+out],[r,y+h,z],[l,y+h,z],'#ffffff',{ cell: tiles, su: 1.6, sv: 1.2 }); box(l,r,y-.12,y,z,z+out,'#efeeea'); };
  // white bars in one picture: see-through, posts of a panel left and right
  const bars = kit.paint(240,160,g => { g.clearRect(-3,-3,246,166); g.fillStyle = '#eceeed'; for (let i=0;i<20;i++) g.fillRect(i*12+3,0,6.4,160); for (const y of [6,30,132,150]) g.fillRect(-3,y,246,5); });
  const cross = (x,y,z,s=.36) => { box(x-s,x+s,y-s/3,y+s/3,z,z+.05,'#23857a'); box(x-s/3,x+s/3,y-s,y+s,z+.002,z+.052,'#23857a'); };
  const fence = (l,r,y0,y1,x) => { quad([l,y0,F],[r,y0,F],[r,y1,F],[l,y1,F],'#ffffff',{ kind: 'cut', cell: bars, su: r-l, sv: y1-y0 }); box(l,r,y1-.05,y1+.05,F-.05,F+.05,'#dfe2e1'); if (x !== undefined) cross(x,2.15,F+.02); };
  for (const [l,r,gate] of [[-12.2,-9.7],[-9.3,-5.2],[-4.8,-.7],[-.3,3.7],[4.1,8.7,1],[9.1,13.3,2]]) {
    if (!gate) box(l-.1,r+.1,-.4,.72,F-.12,F+.12,'#dbdbd6'); fence(l,r,gate ? .12 : .72,3.65,(l+r)/2);
    box(r,r+.4,-.4,3.95,F-.2,F+.24,pillar); box(r-.07,r+.47,3.95,4.07,F-.27,F+.31,'#8fa39a');
  }
  box(-12.7,-12.2,-.4,3.95,F-.2,F+.24,pillar); stop(-12.7,F-.2,13.7,F-.2,13.7,F+.2,-12.7,F+.2);
  // clinic
  box(-12.4,10.4,-.4,7,-15.2,-1.4,wall); box(-12,9.9,.1,3.6,-1.4,-1.36,'#8b9693'); if (!small) for (const x of [-10,-5.6,-1.4,2.2,6.6]) pane(x-1.3,x+1.3,.3,2.7,-1.34,.5);
  eave(-12.6,-5.4,4.15,-1.4,2.5); eave(4.3,10.5,4.15,-1.4,2.5);
  box(-5.3,4.1,4,5.35,-1.4,1.15,'#efeeea'); panel(-4.4,3.9,4.3,5.02,1.17,'#ffffff',{ glow: .85, cell: kit.paint(720,62,g => { g.fillStyle = '#f1f0ec'; g.fillRect(-4,-4,728,70); g.fillStyle = '#c8222e'; g.fillRect(16,24,34,12); g.fillRect(27,13,12,34); g.font = 'bold 43px "Helvetica Neue", Arial, sans-serif'; g.textBaseline = 'middle'; g.fillText('PHÒNG KHÁM ĐA KHOA THIÊN NAM',66,33,645); }) });
  box(-4.9,3.6,5.35,6.95,-1.4,.6,'#a9c9c0'); if (!small) for (const x of [-4.9,-2.1,.7,3.5]) box(x-.04,x+.04,5.35,6.95,.58,.64,'#dfe9e6',fine);
  for (const [l,r] of [[-12.6,-5.4],[4.1,10.5]]) { box(l,r,6.55,6.95,-1.4,1.7,'#efeeea'); eave(l,r,6.95,.2,1.7,.55); pane((l+r)/2-1.1,(l+r)/2+.5,5.05,1.35,-1.35,.5); }
  const cooler = (x,y,z) => { box(x-.42,x+.42,y,y+.58,z,z+.3,'#e6e7e4'); if (!small) panel(x-.3,x+.12,y+.06,y+.5,z+.31,'#4c5356',fine); };
  cooler(-7.2,5.3,-1.38); cooler(5.5,5.3,-1.38); cooler(9.4,5.3,-1.38);
  box(-10.8,8.8,7,9,-14,-2.2,wall); for (const x of [-8,-3.2,1.6,6.4]) pane(x-.9,x+.9,7.5,1.1,-2.16,.4);
  { const a = [[-11.4,-1.6],[9.4,-1.6],[9.4,-14.6],[-11.4,-14.6]], b = [[-9.6,-3.6],[7.6,-3.6],[7.6,-12.6],[-9.6,-12.6]]; for (let i=0;i<4;i++) { const j = (i+1)%4; quad([a[i][0],9,a[i][1]],[a[j][0],9,a[j][1]],[b[j][0],11,b[j][1]],[b[i][0],11,b[i][1]],'#ffffff',{ cell: tiles, su: 2.4, sv: 2.4 }); } T.floor(-9.6,7.6,-12.6,-3.6,11,'#a2a19c'); box(-2.2,.6,9,10.9,-5,-2,'#f1f0ec'); pane(-1.6,0,9.4,1.1,-1.97,.4); }
  // grey neighbour: plain wall on the line of the fence, upper floor set back, green edges
  const grey = '#d3d7d8'; box(13.7,33.6,-.4,4.05,-14.5,2.75,grey); box(13.6,33.7,4.05,4.25,-1,2.85,green); box(10.6,33.6,-.4,6.35,-14.5,.2,grey); box(10.5,33.7,6.3,6.5,-14.6,.75,green); box(10.6,13.6,3.9,4.1,-.2,2.6,green);
  const blind = kit.paint(64,64,g => { g.fillStyle = '#39474a'; g.fillRect(-3,-3,70,70); g.fillStyle = '#6a7b7e'; for (let i=0;i<10;i++) g.fillRect(-3,i*6.6,70,2); });
  for (const [l,r] of [[17.6,20.4],[25.4,28]]) { box(l-.08,r+.08,1.05,3.05,2.75,2.79,'#e8ebeb'); panel(l,(l+r)/2-.04,1.13,2.97,2.8,'#ffffff',{ cell: blind }); panel((l+r)/2+.04,r,1.13,2.97,2.8,'#ffffff',{ cell: blind }); }
  for (const x of [15.2,18.5,21.8,24]) cooler(x,4.55,.22); for (const x of [16.7,27,30.8]) pane(x-.7,x+.7,4.6,1.2,.24,.4);
  stop(13.6,-1,33.6,-1,33.6,2.8,13.6,2.8);
  // white neighbour on the left: brown stone below, overhang above, low white bars
  box(-32,-14.2,-.4,3.3,-13.4,-2.4,'#7a6553'); for (const x of [-29,-24.5,-20,-16.5]) pane(x-1.3,x+1.3,.2,2.5,-2.36,.6); box(-32,-14.2,3.3,7.4,-13.4,.6,'#eff0ee'); box(-32.1,-14.1,3.2,3.6,-13.4,.75,'#f8f8f6'); box(-32.1,-14.1,7.2,7.6,-13.5,.75,'#f8f8f6'); for (const x of [-29,-24.4,-19.8,-16]) pane(x-1.5,x+1.5,4.4,1.7,.62,.5); for (const x of [-31.4,-23,-14.8]) box(x-.2,x+.2,-.4,3.3,0,.4,'#e8e8e5');
  for (let i=0;i<4;i++) { const l = -32+i*4.8, r = Math.min(l+4.7,-12.8); quad([l,.2,F],[r,.2,F],[r,1.55,F],[l,1.55,F],'#ffffff',{ kind: 'cut', cell: bars, su: r-l, sv: 1.35 }); box(l-.09,l+.09,-.3,1.65,F-.09,F+.09,'#eceeed'); } box(-32,-12.7,-.4,.24,F-.1,F+.1,'#d5d5d0'); stop(-32,F-.1,-12.7,F-.1,-12.7,F+.1,-32,F+.1);
  kit.lamp(0,4,F,8,false);
  return T.root;
};
