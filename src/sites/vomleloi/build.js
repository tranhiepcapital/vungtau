// Ochre arched skin, open steel trusses and pierced mint wall. Estimated span, rear enclosure and roof length.
import { front, white, ink } from '../front.js';

export default kit => {
  const { root, box, slab, beam, panel, stop, pane, sign } = front(kit);
  const steel='#474339', mint='#b5d2b1', roof='#c4a362';
  const n=kit.small?12:24, x=i=>-17.6+36.6*i/n, h=i=>11.7-5.1*(2*i/n-1)**2;
  box(-17.7,19,-1,6.64,-90,-47,'#a89771');
  for(const a of [-17.6,18.7]) box(a,a+.28,-1,6.62,-47,-3.2,mint);
  for(let i=0;i<n;i++){
    const l=x(i),r=x(i+1),b=h(i),t=h(i+1);
    slab([[l,b-.14],[r,t-.14],[r,t],[l,b]],-90,-3.2,i%2?roof:'#c7ab6c');
    slab([[l,6.25],[r,6.25],[r,t],[l,b]],-3.24,-3.14,roof,{glow:.14});
    beam([l,6.22,-3.1],[l,b,-3.1],.054,.06,steel);
    for(let z=-3.3;z>-47;z-=kit.small?14:7){
      beam([l,b-.2,z],[r,t-.2,z],.1,.1,steel);
      beam([l,b-.2,z],[r,t-1,z],.065,.065,steel);
      beam([l,b-1,z],[r,t-1,z],.085,.085,steel);
    }
  }
  for(const y of [6.23,7.5,8.8,10.1,11.4]){
    const a=18.3*Math.sqrt((11.7-y)/5.1);
    panel(.7-a,.7+a,y,y+.05,-3.05,steel);
  }
  box(19,26,-1,4.7,-39,-3.2,white);
  box(18.75,26.2,4.7,5,-39,-2.8,mint);
  pane(20,24,1.1,2,-3.14);
  box(-17.7,26,-1,.52,-1.2,-.86,'#aa6452');
  stop(-17.7,-1.2,26,-1.2,26,-.86,-17.7,-.86);
  for(let x=-17.7;x<25;x+=4.3){
    box(x,x+3.2,.52,2.68,-1.2,-.86,mint);
    for(let j=0;j<9;j++) panel(x+3.2+j*.12,x+3.24+j*.12,.5,2.7,-.98,steel);
  }
  box(-17.7,26,2.62,2.8,-1.25,-.8,mint);
  // gate of the Câu lạc bộ Thể thao (panoramas 9-10/11/2024): green arch with a wine-red soffit rising out of the pavement, leaning post, dark red board, iron leaves
  const green='#3d7a53', wine='#7d2438', lemon='#dfe08e';
  const arc=(a,b,h,n=14)=>Array.from({length:n+1},(_,i)=>[a+(b-a)*i/n,h*Math.sin(Math.PI*(.02+.8*i/n))**.62]);
  const top=arc(27.4,45.2,7.2), low=arc(31.6,44.4,5.9).reverse();
  slab([[27.4,-1],...top,...low,[31.6,-1]],-.9,.1,green); slab([[31.3,-1],...low.slice().reverse().map(([x,y])=>[x-.05,y]),...low.map(([x,y])=>[x+.4,y-.42]),[33.4,-1]],-1.2,.3,wine);
  slab([[41.6,-1],[45.1,-1],[47,4.4],[43.9,4.4]],-.8,.35,green); slab([[42.5,-1],[43.2,-1],[45,4.3],[44.4,4.3]],.35,.42,lemon); slab([[44,-1],[44.6,-1],[46.4,4.3],[45.8,4.3]],.35,.42,lemon); box(43.6,47.3,4.4,4.62,-1,.5,lemon);
  slab(Array.from({length:14},(_,i)=>[31.4+.95*Math.cos(i*Math.PI/7),2.2+.95*Math.sin(i*Math.PI/7)]),.1,.42,lemon);
  for(let x=33.7;x<42;x+=.22) panel(x,x+.05,.75,2.6,-.5,ink); for(const y of [.8,2.5]) box(33.6,42,y,y+.07,-.55,-.45,ink); box(33.6,42,.1,.8,-.56,-.46,'#2c5b41');
  stop(27.4,-.9,33.5,-.9,33.5,.3,27.4,.3); stop(41.6,-.9,47,-.9,47,.4,41.6,.4);
  slab([[47.4,.35],[57.2,.35],[59,3.1],[47.4,3.1]],-.7,-.2,'#4c1c22'); stop(47.4,-.8,58,-.8,58,-.1,47.4,-.1);
  sign('CÂU LẠC BỘ THỂ THAO',48,57.4,1,.95,-.17,'#4c1c22','#e9e4d8'); sign('CÔNG TY CỔ PHẦN THỂ THAO VŨNG TÀU',50,57,2.2,.4,-.17,'#4c1c22','#e9e4d8');
  slab(Array.from({length:12},(_,i)=>[49.1+.36*Math.cos(i*Math.PI/6),2.42+.36*Math.sin(i*Math.PI/6)]),-.2,-.15,lemon);
  // wall on to Lê Hồng Phong: lime panels with a diamond, grey-green posts, brick foot, red gate
  const cell=kit.paint(192,144,g=>{ g.fillStyle='#c9dc9c'; g.fillRect(-2,-2,196,148); g.fillStyle='#8a3d2a'; g.fillRect(30,112,132,28); g.fillStyle='#39453c'; g.fillRect(10,38,28,66); g.fillRect(154,38,28,66); g.strokeStyle='#a9bf84'; g.lineWidth=4; g.beginPath(); g.moveTo(96,44); g.lineTo(122,72); g.lineTo(96,100); g.lineTo(70,72); g.closePath(); g.stroke(); g.fillStyle='#dbe9b6'; g.fillRect(-2,12,196,9); });
  for(const [a,b] of [[95.6,100.5],[107.5,128]]){ const n=Math.round((b-a)/4), w=(b-a)/n; stop(a,-.5,b,-.5,b,.1,a,.1);
    for(let i=0;i<n;i++){ const l=a+i*w; box(l,l+w,-1,3.05,-.4,-.02,'#c9dc9c'); panel(l+.2,l+w,0,3,.01,'#ffffff',{cell}); box(l-.2,l+.2,-1,3.3,-.45,.14,'#6e907c'); } box(b-.2,b+.2,-1,3.3,-.45,.14,'#6e907c'); }
  box(100.7,107.3,.15,2,-.35,-.25,'#c3242b'); for(let x=100.8;x<107.3;x+=.25) panel(x,x+.06,2,2.8,-.3,'#c3242b'); stop(100.5,-.4,107.5,-.4,107.5,-.1,100.5,-.1);
  return root;
};
