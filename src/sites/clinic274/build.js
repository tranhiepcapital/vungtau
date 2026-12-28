// Mint portal, notice boards, shutter, glazed canopy, recessed balcony with AC units.
// Guessed rear stair block, board layout (no text), dimensions.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, at, box, panel, pane, sign, rail, beam, text } = front(kit);
  const mint = '#bce8e5', green = '#80d2c7', wine = '#611e2b';
  box(-14.8,14.8,-.7,7.24,-10,-2,mint);
  box(-2,14.8,-.7,7.5,-2,0,mint);
  box(-9,-4,7.25,9.3,-9,-5,white);
  box(-15,-2,7.22,7.65,-10,.14,white);
  box(-2.35,15,7.45,7.94,-10,1,white);
  for (const x of [-2,10.7,14.4]) box(x,x+.42,0,7.5,-.1,.44,green);
  sign('PHÒNG KHÁM ĐA KHOA 27/4',-.8,10.3,7.92,1,.86,mint,wine);
  box(1.2,7.7,.1,4.5,0,.27,wine);
  panel(1.57,7.33,.1,3.48,.31,'#92958a',{glow:.32});
  for(let y=.2;y<3.45;y+=.12) panel(1.57,7.33,y,y+.012,.33,'#686863');
  panel(1.42,7.52,3.57,4.35,.31,ink);
  for (let i=0;i<27;i++) {
    const x=1.62+i*.21;
    panel(x,x+.16,4,4.19,.35,'#d42e3e',{glow:1});
    panel(x,x+.15,3.74,3.86,.35,'#58c048',{glow:1});
  }
  box(1,8,4.54,4.65,0,1.82,'#91b2ba');
  for (const x of [1.16,4.5,7.84]) beam([x,5.39,0],[x,4.64,1.76],.04,.04,'#858d8e');
  function windowBay(x,w,z) {
    pane(x,x+w,5,1.69,z,.36);
    for(let j=0;j<=4;j++) box(x+j*w/4-.045,x+j*w/4+.045,4.94,6.76,z,z+.09,white);
    for(let y=5;y<6.7;y+=.21) panel(x,x+w,y,y+.03,z+.1,white);
  }
  windowBay(-.64,1.86,.04); windowBay(2.1,4.7,.04); windowBay(7.75,1.86,.04);
  at(-14.8,0,-5,-Math.PI/2,() => windowBay(-2.4,4.8,.03));
  box(-14.8,-2,3.65,3.98,-2,.01,white);
  rail(-14.8,-2,4,0,.97,white);
  for (const x of [-14,-10,-6]) windowBay(x,2.25,-1.95);
  for (let x=-13;x<-3;x+=1.46) {
    box(x,x+1,4,4.77,-1.7,-1.25,white);
    panel(x+.09,x+.7,4.09,4.69,-1.23,'#858c88');
  }
  const notices = kit.paint(240,150,g=>{
    g.fillStyle='#e4f3ea'; g.fillRect(-4,-4,248,158);
    g.fillStyle=wine; g.fillRect(52,16,136,7);
    g.fillStyle='#76a094';
    for(let i=0;i<8;i++) g.fillRect(12,38+i*13,138+i*41%86,3);
  });
  for(const [l,r,b,t] of [[-14.8,-2,.8,3],[-1.6,1.2,.48,4.4],[7.7,10.7,.48,4.4],[11.1,14.4,2.3,7.1]])
    panel(l,r,b,t,.16,white,{cell:notices,su:4,sv:6});
  for(let x=-14.8;x<-2;x+=4.15) box(x,x+.19,-.4,3.26,.04,.29,mint);
  // Boards above and along the fence, from 1291175131814723 (11/2024).
  box(-11.6,-2.3,3.9,6.9,.12,.24,'#f3f5f3');
  panel(-11.6,-2.3,5.7,6.9,.26,'#c3202c',{glow:.2});
  text('PHÒNG KHÁM ĐA KHOA 27-4',-6.95,6.3,.28,8.8,.7,'#f4d23a');
  text('PHÒNG KHÁM ĐA KHOA 27-4',-6.95,5.2,.27,8.4,.8,wine);
  panel(-11.6,-2.3,3.9,4.2,.26,wine);
  for (const [l,r] of [[-14.4,-10.8],[-10.4,-6.6],[-6.2,-2.4]]) sign(['BỆNH VIỆN CHỢ RẪY'],l,r,2,.75,.3,'#f1f3f1',wine);
  box(-14.8,-2,-.3,.46,0,.68,'#435f27');
  // White corrugated fence round the corner plot, blue tarpaulin roof behind it (second round, comparison view 5).
  const tin=kit.paint(64,32,g=>{ g.fillStyle='#eef0f0'; g.fillRect(-3,-3,70,38); g.fillStyle='#c6cbcd'; for(let x=0;x<64;x+=8) g.fillRect(x,-3,2.5,38); });
  box(-20,-15,-.4,2,-.1,-.04,'#dfe2e3'); panel(-20,-15,.1,2,-.02,white,{cell:tin,su:1.6,sv:2});
  at(-20,0,-3.6,-Math.PI/2,()=>{ box(-3.5,3.5,-.4,2,-.1,-.04,'#dfe2e3'); panel(-3.5,3.5,.1,2,-.02,white,{cell:tin,su:1.6,sv:2}); });
  box(-19.4,-15.2,2.6,2.72,-6,-.8,'#2f6fb8');
  return root;
};
