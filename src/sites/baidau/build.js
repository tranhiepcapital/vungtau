// Raised infant, stepped white silhouette, triangular church with parallel
// sculpture details, stairs, rear walls and lighting are interpretations.
import { tools } from '../nhathovungtau/build.js';

export default function build(kit) {
  const T = tools(kit), { box, beam, ball, cyl, quad, at, land } = T;
  const white = '#fff7e5', stone = '#746e64', glow = {glow:.5}, lit = {glow:1};
  function cross(x,y,z,h) {
    const d = h/17;
    box(x-d/2,x+d/2,y,y+h,z-d/2,z+d/2,white,lit);
    box(x-h*.29,x+h*.29,y+h*.68,y+h*.68+d,z-d/2,z+d/2,white,lit);
  }
  // A fluted mantle, porcelain face framed by the veil, child lifted out to sea.
  at(0,0,0,-.55,()=>{
    cyl(0,-8,1,0,11.5,10,32,stone);
    for (let i=0;i<5;i++) cyl(0,1+i*.21,1.21+i*.21,0,9-i*.45,9-i*.45,32,white);
    cyl(0,2,5,0,3.8,3,12,'#d6c6b4',glow);
    const marble = '#fffbef', face = '#ede4d3';
    const robe = [[3.2,5],[3,7],[2.9,10],[2.5,16],[2,19],[2.75,21],[2.4,22.3],[1,23]];
    const cloth=T.turned(robe,0,0,0,54,marble,glow);
    const pos=cloth.geometry.attributes.position;
    for(let i=0;i<pos.count;i++) {
      const a=pos.getX(i),b=pos.getZ(i),y=pos.getY(i);
      const k=1+.06*Math.sin(Math.atan2(a,b)*15+y*.37);
      pos.setXYZ(i,a*k,y,b*k*.81+(y-17)*.08);
    }
    cloth.geometry.computeVertexNormals();
    ball(0,23.7,.6,1.65,2.55,1.65,marble,glow);
    ball(0,24.3,1.54,1.23,1.6,1.2,face,glow);
    ball(0,24.3,2.68,.24,.37,.25,face,glow);
    for(const s of [-1,1]){
      T.tube([[0,25.8,1.7],[1.28*s,25,1.83],[1.55*s,22,.93],[2.25*s,16,-.8]],.46,8,marble,glow);
      beam([2*s,21,.2],[2.7*s,22,3.45],1.45,1.12,marble,{n:12,...glow});
      beam([2.7*s,22,3.45],[1.23*s,26.3,4.17],1.1,.52,marble,{n:12,...glow});
      ball(1.12*s,26.6,4.3,.51,.86,.56,face,glow);
      beam([.59*s,26,4.5],[.95*s,24.35,5.4],.44,.31,marble,{n:9,...glow});
      ball(.95*s,24.2,5.6,.33,.3,.55,face,glow);
      beam([.95*s,28.35,4.5],[2.79*s,30.18,4.65],.45,.27,marble,{n:9,...glow});
      ball(2.9*s,30.33,4.65,.32,.45,.31,face,glow);
    }
    cyl(0,25.5,28.8,4.5,1.48,.98,14,marble,glow);
    ball(0,29.56,4.6,.95,1.09,.97,face,glow);
    for(let i=0;i<6;i++) ball(Math.sin(i)*.67,30.2,4.5+Math.cos(i)*.62,.35,.46,.37,marble,glow);
  });
  at(83,land(83,-190),-190,-.6,()=>cross(0,0,0,15));
  // Church faces the approach, long axis up the hill.
  at(1,land(1,112)+1,112,-1.046,()=>{
    box(-19,19,-14,.25,-21,21,stone);
    box(-16.5,16.5,.25,6,-19,17,white);
    const red='#bf6947', glass='#39505e';
    for(let i=0;i<6;i++){
      const z=-19+i*6.4;
      T.slab([[-16,6],[16,6],[16,6.2],[-16,24]],z,z+6.4,white);
      beam([-17,24.8,z+3.2],[18,5.4,z+3.2],6.4,.56,red);
      beam([-17,25.2,z],[18,5.8,z],.7,1.1,white);
    }
    beam([-17,25.2,19.4],[18,5.8,19.4],.8,1.1,white,glow);
    box(-16.8,-15.4,0,25,-19,20,white);
    for(let j=0;j<9;j++) {
      const x=-14+j*3.25;
      box(x,x+2.9,.55,5.35,17,17.1,glass,{glow:.36});
      box(x,x+.42,.2,6.4,17,19.5,white);
      box(16.5,16.65,1.1,5.2,-18+4*j,-15+4*j,glass,{glow:.38});
    }
    for(const x of [-17,-14]) box(x,x+.6,19,28,17,19,white);
    box(-17,-13.4,27,28,17,19,white);
    cross(-15.2,27.8,18,3);
    T.saint(-9,10,20,6,'#db9478',{veil:true,glow:.28});
    // front steps from the platform down to the walk (their number is guessed from the slope)
    for(let i=0;i<21;i++) {
      const y=.25-(i+1)*.3,z=21+i*.56,col=i%2?'#cdc5bb':'#d6cfc6';
      quad([-14,y,z],[14,y,z],[14,y+.3,z],[-14,y+.3,z],'#b9b1a7'); quad([-14,y,z+.57],[14,y,z+.57],[14,y,z],[-14,y,z],col);
    }
    quad([-14,-9,32.8],[14,-9,32.8],[14,-6.05,32.8],[-14,-6.05,32.8],stone);
    quad([14,-9,32.8],[14,-9,21],[14,-.05,21],[14,-6.05,32.8],stone); quad([-14,-9,21],[-14,-9,32.8],[-14,-6.05,32.8],[-14,-.05,21],stone);
  });
  at(-89.5,land(-89.5,66),66,0,()=>{
    box(-4.25,4.25,-4,5.8,-5.5,5.5,stone);
    T.slab([[-4.25,5.8],[4.25,5.8],[0,9]],-5.5,5.5,stone);
    for (const s of [-1,1]) {
      beam([0,9,0],[s*4.7,5.65,0],12,.45,'#ae6241');
      box(s*2.4-.35,s*2.4+.35,0,5,5.5,7,stone);
    }
    box(-1.5,1.5,0,4,5.5,5.65,'#37261e',glow);
    cross(0,8.1,5.8,1.75);
  });
  // Stairway along the steep central axis, each landing sampled against the DEM.
  for(let i=0;i<100;i++) {
    const x=-6-i*.44,z=9+i*.66,y=land(x,z)+.33;
    at(x,y,z,-.588,()=>{
      box(-2.45,2.45,-1.6,0,-.45,.45,'#b3a99b');
      for(const s of [-1,1]) box(2.4*s-.15,2.4*s+.15,-1.6,.48,-.5,.5,white);
    });
  }
  // A widening stair and a cross walk link the statue to the chapel,
  // church forecourt and upper end of the entrance road, following the hill.
  function walk(a,b,width,steps) {
    const dx=b[0]-a[0],dz=b[1]-a[1],n=Math.ceil(Math.hypot(dx,dz)/(steps ? .76 : 1.6));
    const t=Math.atan2(dx,dz),span=Math.hypot(dx,dz)/n;
    for(let j=0;j<n;j++) {
      const u=(j+.5)/n,x=a[0]+dx*u,z=a[1]+dz*u;
      const y=land(x,z)+.23;
      at(x,y,z,t,()=>{
        box(-width,width,-1.4,0,-span*.55,span*.55,j%2?'#c1ae98':'#c9b7a4');
        for(const side of [-1,1]) {
          const w=side*width;
          box(w-.18,w+.18,-1.5,.16,-span*.56,span*.56,white);
          if(steps && j%3===0) {
            const g=side*(width+1.5), h=land(g,0)-y;
            cyl(g,h,h+1.9,0,.94,.07,7,'#486139');
          }
        }
      });
    }
  }
  walk([-50,74.5],[-60,121.5],4,true);
  walk([-89.5,73],[-54,94],2.3,false);
  walk([-54,94],[-20,123.5],2.6,false);
  for(const side of [-1,1]) for(let j=0;j<12;j++){
    const x=-7.2-3.55*j+side*5.8,z=12+j*5.3+side*3.85,y=land(x,z);
    cyl(x,y,y+1.15,z,.85,1.2,8,'#386342');
    if(j%4===0) {
      cyl(x,y,y+3.45,z,.075,.075,7,stone);
      ball(x,y+3.65,z,.34,.34,.34,white,lit);
      kit.lamp?.(x,y+3.65,z,4,true);
    }
  }
  // Portal spans the access drive, with its footings behind the main kerb.
  at(-145,land(-145,198),198,-.82,()=>{
    for(const s of [-1,1]){
      const x=s*9;
      box(x-1.55,x+1.55,-1,6,-.85,.85,stone);
      box(x-.5,x+.5,-1,6,.85,1,white);
      beam([s*12,5.4,0],[s*5,8.35,0],.45,.48,white);
      box(x-.9,x+.9,4.9,5.7,1,1.05,'#314057');
      for(let j=0;j<27;j++){
        const a=s*(11+j*.66);
        box(a-.04,a+.04,0,2.3,-.05,.05,white);
        box(a-.34,a+.34,-1,.55,-.2,.2,stone);
        box(a-.34,a+.34,2.2,2.32,-.1,.1,white);
      }
    }
    for(const [label,h,w] of [['ĐỀN THÁNH',7.75,10],['ĐỨC MẸ BÃI DÂU',6.5,13.5]]){
      const cell=kit.sign(label,{w:768,h:92,bg:'#f9f4df',fg:'#193456'});
      quad([-w/2,h-.6,.4],[w/2,h-.6,.4],[w/2,h+.6,.4],[-w/2,h+.6,.4],white,{cell,glow:.66});
    }
  });
  for(let i=0;i<7;i++)for(const side of [-1,1]){
    const x=-141+i*13+side*6,z=194-i*11.7+side*6,y=land(x,z);
    cyl(x,y,y+5.1,z,.1,.065,7,'#575447');
    ball(x,y+5.25,z,.32,.32,.32,'#ffe1a8',lit);
    kit.lamp?.(x,y+5.25,z,5,true);
    for(let k=1;k<=4;k++){
      const a=x+k*2.6,b=z-k*2.34,h=land(a,b);
      cyl(a,h,h+2.3,b,.78,.04,8,'#426133');
    }
  }
  // Stops: pedestal of the statue, pillars of the chapel, piers and railings of the portal, bushes and lamps beside the stairs.
  kit.post(0,0,10.9); for(const x of [-91.9,-87.1]) kit.post(x,72.3,.6);
  for(const s of [-1,1]) for(const [a,b,w] of [[7.45,10.55,.85],[10.55,28.4,.2]]) kit.wall([[a*s,-w],[b*s,-w],[b*s,w],[a*s,w]].flatMap(([u,v])=>[-145+u*Math.cos(-.82)+v*Math.sin(-.82),198-u*Math.sin(-.82)+v*Math.cos(-.82)]));
  for(const side of [-1,1]) for(let j=0;j<12;j++) kit.post(-7.2-3.55*j+side*5.8,12+j*5.3+side*3.85,.8);
  for(let i=0;i<7;i++) for(const side of [-1,1]) kit.post(-141+i*13+side*6,194-i*11.7+side*6,.15);
  return T.root;
}
