// 902060861633238. Biển đen chạy dọc tường.
// Separate orange-roofed hall, gable above the hoarding, dolphins either side of the drive.
// Estimated roof pitch, dolphin positions, planters and hidden walls.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, panel, sign, quad, slab, beam, post, cyl, ball, at, pic, drape } = front(kit);
  const clay='#c77545', tile=pic.tile(), sand='#e1c7a2';
  box(-23.8,22.9,-2,4,-17,0,sand);
  box(-27,-8,-1,3.9,-8,1.6,sand);
  for(const s of [1,-1]) {
    const p=x=>[x,3.92,-8+s*10];
    const q=x=>[x,7.8,-8];
    quad(p(-26*s-1),p(26*s-1),q(26*s-1),q(-26*s-1),clay,{cell:tile,su:3});
  }
  box(-27,24,3.75,4,1.6,2.12,white);
  slab([[-5,3.9],[0,6.9],[5,3.9]],0,2.2,sand);
  for(const s of [-1,1]) {
    beam([0,6.95,2.33],[s*5.2,3.84,2.33],.22,.2,white);
    box(s*8-.23,s*8+.23,5.66,6.8,-4,-3,ink);
    slab([[s*8-.83,6.04],[s*8,7.06],[s*8+.83,6.04]],-4.2,-3,clay);
  }
  box(-9,21,-1,4.06,0,1.7,'#c5b7ac');
  for(const x of [-9,3,15]) {
    const r=Math.min(x+11.9,21);
    panel(x,r,1.46,4.01,1.72,'#3b424a');
    if (x===-9) { panel(x,r,1.46,4.01,1.75,'#202427'); sign('NHÀ HÀNG HẢI SẢN LÂM ĐƯỜNG',-7,1,2.5,.7,1.77,'#202427'); }
    else if(x===3) { panel(x,9,1.46,4.01,1.75,'#d3d2cd'); panel(9,r,1.46,4.01,1.75,'#202427'); sign('LÂM ĐƯỜNG',9.6,13.4,2.4,.75,1.77,'#202427','#e8e3d4'); }
    else panel(x,r,1.46,4.01,1.76,'#757777',{cell:pic.stone(),su:4});
  }
  panel(-26.9,-9.1,.2,3.5,1.64,'#302d28',{glow:.29});
  for(let x=-26.8;x< -9;x+=4.4) box(x,x+.19,0,3.7,1.62,1.85,sand);
  drape([[-27,1.6],[-18,1.6],[-18,7],[-27,8]],.07,'#bfb7ab');
  for (let x=-17;x<-9;x+=2.2) {
    cyl(x,0,.88,4,.47,.86,9,'#8a4334');
    post(x,4,.7);
  }
  for(const x of [-26,-18.8]) at(x,0,6.8,x< -20?.53:-.53,()=>{
    const blue='#5684a2';
    cyl(0,0,1.35,0,.85,.33,10,'#85bdd4');
    for(let j=0;j<8;j++) {
      const t=j/8,u=t+.125,p=v=>[0,1+3.85*v,.94*v*v-.48*v];
      beam(p(t),p(u),.22+.28*t,.22+.28*u,blue,{n:10});
      beam([0,1+3.85*t,p(t)[2]+.19+.2*t],[0,1+3.85*u,p(u)[2]+.19+.2*u],.125,.125,'#c4dbe2',{n:5});
    }
    ball(0,4.82,.66,.51,.48,.75,blue);
    ball(0,4.7,1.36,.27,.14,.49,blue);
    for(const s of [-1,1]) {
      beam([0,4.28,.3],[s*1.39,3.86,.12],.24,.025,blue,{n:6});
      ball(s*.39,4.96,1,.065,.064,.065,ink,{n:5,m:3});
    }
    for(let i=0;i<9;i++) ball(.48*Math.sin(i*4),i*.13+.3,.48*Math.cos(i*4),.41,.32,.44,i%2?'#bedbe5':'#6bb2cf',{n:6,m:4});
    post(0,0,.82);
  });
  return root;
};
