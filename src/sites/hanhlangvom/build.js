// Two levels of ochre arcades with pale archivolts, spindle rail, iron fence. Side returns and depth estimated.
// The compound 101 Lê Lợi: twin arcaded house to the north, gate between them with the company name and flame (panoramas of 9/11/2024 round 10.3633 N).
// North of it the wall of Vietsovpetro runs to Phạm Hồng Thái: white footing, cream posts, dark green bars, two green gates (22/6/2025).
// Guessed: depth of the north house, planting behind the wall, exact place of the two green gates (taken at the mapped driveways).
import { white, ink } from '../front.js';
import { yard } from '../yardwall.js';

export default kit => {
  const { root, box, slab, arch, pane, panel, turned, stop, at, sign, quad, run, pic, land } = yard(kit);
  const sand='#dbbf9e', bone='#f3ebdc';
  const shell=()=>{
  box(-4.3,11.6,-1,9.35,-15.6,-1.8,sand);
  box(-4.6,11.95,9.35,9.61,-16,.56,'#575653');
  for(const y of [0,4.6,9.1]){
    box(-4.4,11.7,y-.04,y+.18,-2,.34,bone);
    box(-4.4,11.7,y-.22,y-.04,-2,.19,sand);
  }
  };
  function bay(x,w,y){
    const l=x-w/2,r=x+w/2;
    pane(l+.31,r-.31,y+.46,2.63,-1.74);
    slab([[l,y+.15],[l+.28,y+.15],...arch(x,w-.56,y+3.02,.94),[r-.28,y+.15],[r,y+.15],[r,y+4.44],[l,y+4.44]],-.23,.12,sand);
    slab([...arch(x,w-.56,y+3.02,.94),...arch(x,w-.28,y+3.02,1.11).reverse()],.12,.21,bone);
    for(const u of [l,r]){
      box(u-.13,u+.13,y,y+3.03,-.1,.22,bone);
      for(const h of [.37,2.87]) box(u-.33,u+.33,y+h,y+h+.18,-.28,.29,bone);
    }
    if(y){
      box(l,r,y+1.06,y+1.21,-.15,.24,bone);
      for(let a=l+.4;a<r-.24;a+=.24){
        if(kit.small) panel(a-.057,a+.057,y+.17,y+1.06,.06,bone);
        else turned([[.09,.17],[.045,.44],[.085,.67],[.044,.93],[.085,1.06]],a,y,.06,6,bone);
      }
    }
  }
  shell();
  for(const y of [0,4.6]){
    for(const [x,w] of [[-2.9,2.6],[.6,4.4],[5,4.4],[9.4,4.4]]) bay(x,w,y);
    at(-4.2,y,-1.74,-Math.PI/2,()=>bay(0,3.4,0));
  }
  at(35.3,0,0,0,()=>{
    shell();
    for(const y of [0,4.6]){
      for(const [x,w] of [[-2.9,2.6],[.6,4.4],[5,4.4],[9.4,4.4]]) bay(x,w,y);
      at(11.5,y,-1.74,Math.PI/2,()=>bay(0,3.4,0));
    }
    // hipped tiles
    const E=[[-4.6,9.6,.5],[11.9,9.6,.5],[11.9,9.6,-15.8],[-4.6,9.6,-15.8]], R=[[3.6,12.6,-6.6],[3.7,12.6,-8.6]], tile='#c4683f';
    quad(E[0],E[1],R[0],R[0],tile); quad(E[1],E[2],R[1],R[0],tile); quad(E[2],E[3],R[1],R[1],tile); quad(E[3],E[0],R[0],R[1],tile);
  });
  box(-4.4,11.6,-1,.63,1.62,2,bone);
  stop(-4.4,1.62,16,1.62,16,2,-4.4,2);
  for(let x=-4.3;x<11.6;x+=.16) panel(x,x+.039,.6,2.47,1.9,ink);
  for(const y of [.81,2.25]) box(-4.4,11.6,y,y+.055,1.81,2,ink);
  for(let x=-4.3;x<=11.6;x+=4) box(x-.18,x+.18,.5,2.58,1.6,2.1,bone);
  slab([[11.6,-1],[12.1,-1],...arch(13.8,3.4,3.28,.55),[15.5,-1],[16,-1],[16,4.38],[11.6,4.38]],1.51,2,sand);
  box(11.48,16.1,4.35,4.56,1.38,2.14,bone);
  for(let x=12.1;x<15.5;x+=.16) panel(x,x+.05,0,2.98,1.82,'#795d34');
  box(12.1,15.5,-1,.6,1.65,1.9,'#775733');
  // small arched gate of the north house and its fence
  at(35.3,0,0,0,()=>{
    slab([[-8.7,-1],[-8.2,-1],...arch(-6.4,3.2,3.28,.55),[-4.8,-1],[-4.3,-1],[-4.3,4.38],[-8.7,4.38]],1.51,2,sand);
    box(-8.8,-4.2,4.35,4.56,1.38,2.14,bone); for(let x=-8.2;x<-4.8;x+=.16) panel(x,x+.05,0,2.98,1.82,'#795d34');
    box(-4.3,11.6,-1,.63,1.62,2,bone); for(let x=-4.3;x<11.6;x+=.16) panel(x,x+.039,.6,2.47,1.9,ink);
    for(const y of [.81,2.25]) box(-4.4,11.6,y,y+.055,1.81,2,ink); for(let x=-4.3;x<=11.6;x+=4) box(x-.18,x+.18,.5,2.58,1.6,2.1,bone);
  });
  stop(16,1.4,18,1.4,18,2.1,16,2.1); stop(26,1.4,47,1.4,47,2.1,26,2.1);
  // gate: two posts, lintel with a gable, gold letters, red and blue flame, gold sliding leaf
  for(const x of [17.1,26.9]){ box(x-.9,x+.9,-1,5.5,1.2,2.2,sand); box(x-1.02,x+1.02,0,.8,1.1,2.32,bone); box(x-1.02,x+1.02,4.6,4.8,1.1,2.32,bone); }
  slab([[16,5.4],[28,5.4],[28,6.8],[25,6.8],[22,8.6],[19,6.8],[16,6.8]],1.3,2.1,sand);
  box(15.8,28.2,5.26,5.44,1.1,2.3,bone); box(15.8,19,6.8,6.98,1.1,2.3,bone); box(25,28.2,6.8,6.98,1.1,2.3,bone);
  sign('TỔNG CÔNG TY KHÍ VIỆT NAM',17.2,26.8,5.62,.78,2.13,sand,'#a8741c'); sign('101',16.7,17.5,3.4,.5,2.23,sand,'#7c5a24');
  const flame=kit.paint(96,128,g=>{ g.clearRect(-2,-2,100,132); for(const [k,c] of [[1,'#c9252c'],[-1,'#1d5fa8']]){ g.fillStyle=c; g.beginPath(); g.moveTo(48,6); g.bezierCurveTo(48+k*8,40,48+k*48,58,48+k*36,96); g.bezierCurveTo(48+k*28,120,48+k*8,124,48,124); g.bezierCurveTo(48+k*24,96,48+k*4,64,48,6); g.fill(); } });
  panel(21.35,22.65,6.55,8.2,2.14,'#ffffff',{kind:'cut',cell:flame});
  for(let x=18.1;x<25.9;x+=.2) panel(x,x+.06,.1,2.2,1.6,'#b48a3a'); for(const y of [.15,1.1,2.15]) box(18,26,y,y+.09,1.55,1.66,'#a77c2f');
  // ---- wall of Vietsovpetro, from south to north
  const G='#1f5b45', wall=[[47.2,2.57],[88.1,2.52],[128.1,2.51],[168.1,2.55],[208.2,2.81],[248.3,3.15],[286,3.5]], gates=[[99,107],[175,183]].map(g=>g.map(x=>x-47.2));
  run(wall,{base:.9,col:'#ece8dd',cap:'#f6f3ea',fence:1.55,bay:4,cell:()=>pic.bars(G,16,5),post:{w:.42,h:.16,col:'#efe3c4',cap:'#f8f4e8'},gaps:gates,depth:.3});
  for(const [l,r] of [[99.2,107.2],[175.2,183.2]]){
    const y=land(l,2.4); for(const x of [l,r]) box(x-.4,x+.4,-1.5,y+3.2,2.1,2.9,'#efe3c4'), box(x-.5,x+.5,y+3.2,y+3.36,2,3,'#f8f4e8');
    box(l+.4,r-.4,y+.15,y+1,2.4,2.5,G); quad([l+.4,y+1,2.45],[r-.4,y+1,2.45],[r-.4,y+2.7,2.45],[l+.4,y+2.7,2.45],'#ffffff',{kind:'cut',cell:pic.bars(G,16,5),su:3.6}); box((l+r)/2-.08,(l+r)/2+.08,y+.1,y+2.8,2.36,2.54,G);
    stop(l,2.1,r,2.1,r,2.9,l,2.9);
  }
  // clipped shrubs behind the bars
  const leaf=kit.paint(256,96,g=>{ g.clearRect(-2,-2,260,100); for(let i=0;i<240;i++){ const x=(i*67)%256, y=14+(i*37)%84; g.fillStyle=['#3f6a2f','#55803a','#2f5427','#6b9446'][i%4]; g.beginPath(); g.ellipse(x,y,9,6,i,0,7); g.fill(); } });
  for(let k=0;k+1<wall.length;k++){ const [a,b]=wall[k],[c,d]=wall[k+1],y=land(a,b-1.6),q=land(c,d-1.6); if(a<107&&c>99||a<183&&c>175) continue; quad([a,y-.2,b-1.6],[c,q-.2,d-1.6],[c,q+1.9,d-1.6],[a,y+1.9,b-1.6],'#ffffff',{kind:'cut',cell:leaf,su:4.6,sv:2.1}); }
  return root;
};
