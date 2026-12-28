// Seen: blue wall with pale posts and white openings, blue lintel with the school's name on granite posts, guard house with a wide pale blue eave and tiled hip, pale blue school behind;
// cream walls on a rough stone foot, stone gate pier, the long blue-green house with arched windows and shutters, CAFE 89, cream gate with a dark canopy and brick-red foot further south.
// Guessed: heights, number of windows, what lies behind the walls. The name on the southern gate cannot be read and is left out.
import { yard } from '../yardwall.js';
import { white, ink } from '../front.js';

export default kit => {
  const T = yard(kit), { root, box, panel, sign, stop, land, quad, run, pic, slab, arch, at, beam } = T, blue='#2c5288', sky='#8fc6e2', cream='#ead9a6', stone='#77736b';
  // ---- school wall: one picture per bay, blue panel with a barred white opening
  const wall = kit.paint(256,144,g => { g.fillStyle=blue; g.fillRect(-2,-2,260,148); g.fillStyle='#24446f'; g.fillRect(-2,112,260,34); g.fillStyle='#dfe5ea'; g.fillRect(70,22,116,78); g.fillStyle='#5a6b62'; g.fillRect(74,26,108,70); g.fillStyle='#e8edf0'; for (let x=80;x<182;x+=13) g.fillRect(x,24,5,74); g.fillStyle='#6d9cc9'; g.fillRect(-2,8,260,7); });
  const school = pts => { for (let k=0;k+1<pts.length;k++) { const [a,b]=pts[k],[c,d]=pts[k+1],n=Math.max(1,Math.round((c-a)/3)); stop(a,b-.3,c,d-.3,c,d+.1,a,b+.1);
    for (let i=0;i<n;i++) { const l=a+(c-a)*i/n,r=a+(c-a)*(i+1)/n,z=b+(d-b)*(i+.5)/n,y=land((l+r)/2,z); box(l,r,y-.6,y+2,z-.3,z,blue); panel(l,r,y,y+2,z+.02,'#ffffff',{cell:wall}); box(l,r,y+2,y+2.12,z-.36,z+.06,'#44719f'); box(l-.16,l+.16,y-.5,y+2.3,z-.36,z+.08,'#c9d6e0');
      quad([l,y+2.1,z-.15],[r,y+2.1,z-.15],[r,y+2.8,z-.15],[l,y+2.8,z-.15],'#ffffff',{kind:'cut',cell:pic.bars('#dfe3e4',12,4)}); } } };
  school([[-32,.17],[26,.06]]); school([[-62,.3],[-52,.3]]);
  // gate
  { const y=land(-37,.2); for (const x of [-41,-33.1]) { box(x-.55,x+.55,y-.6,y+5.2,-.6,.5,'#c79a84'); box(x-.65,x+.65,y,y+.7,-.7,.6,'#a87a66'); }
    box(-42.4,-31.7,y+5.2,y+6.7,-.35,.35,'#2d57a6'); sign('TRƯỜNG THCS DUY TÂN',-42.1,-32,y+5.35,1.2,.38,'#2d57a6','#f2f4f6');
    ['#2f9ec2','#e0559a','#2a55b0','#35b0a8','#f0c52e','#d8352f'].forEach((c,i) => { const x=-41.2+i*1.7; beam([x,y+6.7,0],[x+.1,y+8.1,0],.04,.04,'#d5d8da'); quad([x+.1,y+7.1,0],[x+.8,y+7.3,.1],[x+.6,y+8,.1],[x+.1,y+8.1,0],c); quad([x+.8,y+7.3,.1],[x+.1,y+7.1,0],[x+.1,y+8.1,0],[x+.6,y+8,.1],c); });
    box(-40.4,-33.7,y+.1,y+1.2,-.1,0,'#3f9bd0'); quad([-40.4,y+1.2,-.05],[-33.7,y+1.2,-.05],[-33.7,y+2.5,-.05],[-40.4,y+2.5,-.05],'#ffffff',{kind:'cut',cell:pic.bars('#eef2f4',12,7),su:2.2}); stop(-40.4,-.2,-33.7,-.2,-33.7,.1,-40.4,.1); }
  // guard house
  { const y=land(-46.5,3); box(-51,-42.2,y-.6,y+2.9,-3.6,2.9,'#eceff0'); box(-51.9,-41.4,y+2.9,y+3.3,-4.4,3.9,sky); const e=[[-51.7,3.7],[-41.6,3.7],[-41.6,-4.2],[-51.7,-4.2]].map(([x,z])=>[x,y+3.3,z]), a=[-48,y+4.7,-.3], b=[-45.3,y+4.7,-.3], t='#c98b5a';
    quad(e[0],e[1],b,a,t); quad(e[1],e[2],b,b,t); quad(e[2],e[3],a,b,t); quad(e[3],e[0],a,a,t); panel(-50.2,-43.4,y+.9,y+2.4,2.93,'#b9c6cd'); for (const x of [-48,-45.6]) box(x-.04,x+.04,y+.9,y+2.4,2.9,2.98,white); box(-50.3,-43.3,y+.8,y+.9,2.9,3,sky); }
  // three pale blue storeys behind, set just before the mapped walls
  { const c=kit.paint(192,160,g => { g.fillStyle='#d9eaf1'; g.fillRect(-2,-2,196,164); g.fillStyle='#6d8797'; g.fillRect(14,34,72,74); g.fillRect(106,34,72,74); g.fillStyle='#eef5f7'; for (const x of [48,140]) g.fillRect(x,34,4,74); g.fillRect(-2,56,196,4); g.fillStyle='#7fbfe0'; g.fillRect(-2,-2,196,18); g.fillRect(-2,122,196,8); g.fillStyle='#f5f8f8'; for (let x=2;x<192;x+=12) g.fillRect(x,130,6,28); g.fillRect(-2,124,196,5); });
    const y=land(-50,-14); for (const [l,r,z] of [[-38.6,-24.4,-11.4],[-71.6,-39,-12.6]]) { box(l,r,y-.5,y+10.4,z-.7,z-.05,'#cfe4ee'); T.face(l,r,y+.2,y+10,z,c,4.2,3.27); box(l-.3,r+.3,y+10,y+10.5,z-.9,z+.6,'#7fbfe0'); } }
  // ---- cream walls: rough stone foot, plaster, pipe rail
  const plaster = (pts,H=2.5) => { for (let k=0;k+1<pts.length;k++) { const [a,b]=pts[k],[c,d]=pts[k+1],n=Math.max(1,Math.round((c-a)/5)); stop(a,b-.3,c,d-.3,c,d,a,b);
    for (let i=0;i<n;i++) { const l=a+(c-a)*i/n,r=a+(c-a)*(i+1)/n,z=b+(d-b)*(i+.5)/n,y=land((l+r)/2,z); panel(l,r,y-.3,y+.75,z+.06,'#ffffff',{cell:pic.rubble(),su:2.4,sv:1.05}); box(l,r,y-.6,y+H,z-.3,z,cream); box(l,r,y+H,y+H+.12,z-.4,z+.1,'#d8c591'); beam([l,y+H+.55,z-.15],[r,y+H+.55,z-.15],.05,.05,'#8f8f89'); beam([l,y+H+.12,z-.15],[l,y+H+.6,z-.15],.05,.05,'#8f8f89'); } } };
  plaster([[112.2,.26],[163,1.1]],2.6); plaster([[62,.1],[69.8,.1]]); plaster([[-122,.5],[-62.3,.3]],2.2);
  { const y=land(164.6,1.4); box(163.6,165.6,y-.6,y+4.6,.2,2.2,'#a7a294'); box(163.3,165.9,y+4.6,y+4.9,-.1,2.5,'#bdb8a9'); box(163.7,165.5,y+5,y+6,.3,2.1,'#a7a294'); stop(163.6,.2,165.6,.2,165.6,2.2,163.6,2.2); }
  // tan house seen above the wall
  { const y=land(145,-6); box(131.8,158.4,y,y+9.6,-6.3,-5.5,'#c99b5e'); const w=kit.paint(160,128,g => { g.fillStyle='#c99b5e'; g.fillRect(-2,-2,164,132); g.fillStyle='#e0bd85'; g.fillRect(30,20,100,80); g.fillStyle='#4e4a45'; g.fillRect(40,30,80,60); }); T.face(131.8,158.4,y,y+9.5,-5.45,w,5.3,3.2); }
  // ---- old blue-green house: arches below, shuttered arched windows above
  { const y=land(82,-2.4), c='#74aeac', d='#4d7f80'; box(70,94,y-1,y+8.2,-15.8,-2.75,c); box(69.7,94.3,y+8.2,y+8.5,-16,-2.2,'#a5cbc7'); box(69.8,94.2,y+4.1,y+4.4,-3,-2.35,'#a5cbc7');
    const n=6, w=24/n; for (let i=0;i<n;i++) { const x=70+w*(i+.5); slab([[x-w/2,y+.0],[x-1.5,y],...arch(x,3,y+2.6,.8),[x+1.5,y],[x+w/2,y],[x+w/2,y+4.1],[x-w/2,y+4.1]],-2.75,-2.45,c); panel(x-1.5,x+1.5,y,y+3.4,-2.72,'#3a4745'); panel(x-1.5,x+1.5,y,y+1,-2.6,'#ffffff',{kind:'cut',cell:pic.bars('#dfe6e2',12,8)});
      slab([[x-1.05,y+5],[x+1.05,y+5],...arch(x,2.1,y+7,.45).reverse()],-2.8,-2.62,'#6d6a5c'); for (let k=0;k<4;k++) box(x-1+k*.52,x-.55+k*.52,y+5.1,y+6.9,-2.64,-2.56,k%2?'#8b8674':'#7a7565'); slab([...arch(x,2.5,y+7.05,.6),...arch(x,2.15,y+7.05,.45).reverse()],-2.75,-2.5,'#a5cbc7'); } stop(70,-15.8,94,-15.8,94,-2.4,70,-2.4); }
  // CAFE 89 at the lane
  { const y=land(99,-1); box(95.2,104.4,y-1,y+3.9,-6,-1.6,'#e6dcc4'); T.pane(96,103.6,y+.6,2,-1.55); panel(95.4,104.2,y+2.4,y+3,-.6,'#3f6fa8'); quad([95.4,y+2.4,-.6],[104.2,y+2.4,-.6],[104.2,y+3,-1.55],[95.4,y+3,-1.55],'#ffffff',{cell:kit.paint(128,32,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#f1efe8':'#3a66a4';g.fillRect(i*16,-2,16,36);}}),su:2}); sign('CAFE 89',96,103.6,y+3.1,1.1,-1.5,'#4b3324','#f0c23a'); stop(95.2,-6,104.4,-6,104.4,-1.5,95.2,-1.5); }
  // ---- southern gate: cream frame, dark canopy, brick-red foot, dark plaque on the wall
  { const y=land(-129,.6); for (const x of [-133.6,-124.4]) { box(x-.7,x+.7,y-.6,y+4.1,-4.8,.6,cream); box(x-.76,x+.76,y-.6,y+1.3,-4.86,.66,'#b4603f'); } box(-135,-123,y+4.1,y+4.7,-5,1.4,'#3f3e40'); for (let x=-132.7;x<-125.2;x+=.28) panel(x,x+.12,y+.1,y+2.9,-3,'#8fa0a4'); box(-132.9,-125.1,y+2.9,y+3.9,-3.3,-3,'#5b4038'); stop(-134.3,-4.8,-123.7,-4.8,-123.7,.6,-134.3,.6);
    slab([[-121.5,y+.7],[-111,y+.7],[-112.5,y+2.2],[-121.5,y+2.2]],.52,.6,ink); ['#2a55b0','#eef0f2','#2f9a4a','#d8352f'].forEach((c,i) => { const x=-133+i*2; quad([x,y+5,1],[x+.7,y+5.1,1],[x+.6,y+5.9,1],[x,y+5.8,1],c); beam([x,y+4.7,1],[x,y+5.9,1],.04,.04,'#d5d8da'); }); }
  return root;
};
