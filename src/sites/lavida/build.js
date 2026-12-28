// Seen: long white sheets, picture panels, tall green panels with the La Vida mark, white gate twice as high as the fence with PHỐ THƯƠNG MẠI LA VIDA RESIDENCES, teal foot strip, lamps on arms, concrete apron.
// Guessed: what the pictures show in detail; they are drawn anew. Left out: telephone numbers, the square code.
import { front } from '../front.js';

export default kit => {
  const T = front(kit), { box, panel, beam, stop, at } = T, small = kit.small, fine = { fine: true }, green = '#17604f';
  T.drape([[-9.5,.2],[2.6,.2],[4.6,9.6],[-11,9.6]],.05,'#c4bba9',{ su: 6 });
  const sheet = kit.paint(128,64,g => { g.fillStyle = '#eceff1'; g.fillRect(-3,-3,134,70); g.fillStyle = '#cdd3d7'; for (let i=0;i<4;i++) g.fillRect(i*32,-3,1.6,70); g.fillStyle = '#d9dcdc'; g.fillRect(-3,56,134,12); });
  // row of white town houses with palms before them
  const houses = kit.paint(200,256,g => { const s = g.createLinearGradient(0,0,0,256); for (const [a,c] of [[0,'#b9d3cf'],[.5,'#dbe6dc'],[1,'#8fb29b']]) s.addColorStop(a,c); g.fillStyle = s; g.fillRect(-3,-3,206,262);
    for (let i=0;i<4;i++) { const x = i*50; g.fillStyle = i%2 ? '#e9ece4' : '#f4f4ee'; g.fillRect(x+1,46+i%2*10,48,150); g.fillStyle = '#6f8f8d'; for (let j=0;j<3;j++) g.fillRect(x+9,62+j*34,32,20); g.fillStyle = '#e0c24d'; g.fillRect(x+4,164,42,9); g.fillStyle = '#5c6b55'; g.fillRect(x+8,175,34,21); }
    g.fillStyle = '#cfdccb'; g.fillRect(-3,196,206,62); g.fillStyle = '#6b9a74'; g.beginPath(); g.ellipse(70,240,110,22,-.12,0,7); g.fill(); for (const x of [30,150]) { g.strokeStyle = '#77644a'; g.lineWidth = 4; g.beginPath(); g.moveTo(x,214); g.lineTo(x+4,120); g.stroke(); g.strokeStyle = '#3f7a4d'; g.lineWidth = 5; for (let a=0;a<8;a++) { g.beginPath(); g.moveTo(x+4,120); g.quadraticCurveTo(x+4+22*Math.cos(a*.8),104+14*Math.sin(a*.8),x+4+34*Math.cos(a*.8),126+20*Math.sin(a*.8)); g.stroke(); } } });
  const shop = kit.paint(200,180,g => { g.fillStyle = '#35443a'; g.fillRect(-3,-3,206,186); for (let i=0;i<46;i++) { g.fillStyle = ['#d9b56a','#8a6a42','#5d7a52','#c9c7a4','#2a332c'][i%5]; g.fillRect(kit.random()*190,30+kit.random()*120,8+kit.random()*26,5+kit.random()*18); } g.fillStyle = '#e9d9a4'; for (let i=0;i<5;i++) g.fillRect(16+i*38,18,16,6); });
  const leaves = kit.paint(256,128,g => { g.fillStyle = '#b8c9b4'; g.fillRect(-3,-3,262,134); for (let i=0;i<34;i++) { g.fillStyle = ['#4f7a55','#76996f','#dfe5cf','#35593f'][i%4]; g.beginPath(); g.ellipse(kit.random()*256,kit.random()*128,26,8,kit.random()*3,0,7); g.fill(); } g.fillStyle = '#efe9cf'; g.fillRect(150,40,46,66); g.fillStyle = '#c7a55a'; g.fillRect(156,54,34,46); });
  const words = big => kit.paint(384,150,g => { g.fillStyle = green; g.fillRect(-3,-3,390,156); g.fillStyle = '#dfe9dd'; for (let k=-1;k<2;k++) { g.beginPath(); g.ellipse(54+k*13,40-(k ? 0 : 6),6,17,k*.6,0,7); g.fill(); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 21px Georgia, serif'; g.fillText('LA VIDA',54,80); g.textAlign = 'left'; g.font = 'bold 38px "Helvetica Neue", Arial, sans-serif'; g.fillText('TÂM ĐIỂM',118,44,250); g.font = 'bold 27px "Helvetica Neue", Arial, sans-serif'; g.fillText('ĐẦU TƯ & GIAO THƯƠNG MỚI',118,88,256); });
  // 1076459583773226: the leasing strip spans the two shop windows.
  const lease = kit.paint(384,96,g => {
    g.fillStyle = '#154e3e'; g.fillRect(-3,-3,390,102);
    g.fillStyle = '#e0e6d7'; g.fillRect(16,30,352,2);
    g.font = 'bold 22px Arial'; g.textAlign = 'center';
    g.fillText('CHO THUÊ SHOPHOUSE THƯƠNG MẠI',192,66,356);
  });
  const W = words(), foot = '#2c9c94', white = (l,r,h) => { box(l,r,-.4,h,-.12,0,'#eceff1'); panel(l,r,0,h,.02,'#ffffff',{ cell: sheet, su: 4, sv: h }); }, pic = (l,r,h,cell,y0=0) => panel(l,r,y0,h,.03,'#ffffff',{ cell, glow: .12 });
  // a stretch of the hoarding from a to b, drawn by f(length)
  const line = ([a,b],[c,d],f) => at(a,0,b,Math.atan2(b-d,c-a),() => { const w = Math.hypot(c-a,d-b); f(w); stop(0,-.2,w,-.2,w,.1,0,.1); });
  line([-88.5,-2],[-53,2.5],w => white(0,w,3.8)); line([-53,2.5],[-22.3,6.4],w => { white(0,w,3.8); panel(w-15,w-11,.2,3.7,.04,'#a9d2e2',{ glow: .1 }); });
  line([-22.3,6.4],[-22.3,.1],w => { box(0,w,-.4,3.8,-.12,0,'#dfe5dc'); pic(0,w,3.8,leaves); });
  line([18.7,.1],[18.7,6.4],w => white(0,w,3.8)); line([18.7,6.4],[40,4.3],w => white(0,w,3.8)); line([40,4.3],[52.9,3.7],w => white(0,w,3.8));
  box(-22.3,-7.8,-.4,7.1,-.14,0,green); pic(-22,-20,4.2,houses); pic(-19.8,-16.2,4.2,leaves,.45); pic(-16,-12.2,4.2,shop,.45); pic(-22,-12.2,7,lease,4.4); pic(-12,-7.9,7,houses);
  box(1,18.6,-.4,7.3,-.14,0,green); pic(1.1,4.6,7.2,houses); pic(4.9,11,4.1,shop,.3); pic(4.9,11,7,W,4.5); pic(11.2,13.6,3.6,houses,.1); pic(14.2,18.5,4,leaves,.4);
  // gate
  box(-7.8,1,-.4,8.9,-.2,.12,'#f1f3f4'); panel(-7.8,1,.3,8.9,.14,'#ffffff',{ cell: sheet, su: 4.4, sv: 8.6 }); panel(-7.6,.8,.7,5.4,.16,'#ffffff',{ cell: kit.paint(320,180,g => { const s = g.createLinearGradient(0,0,0,180); for (const [a,c] of [[0,'#eceff1'],[.55,'#e6ddd6'],[.8,'#d3d3d3'],[1,'#e6e8e8']]) s.addColorStop(a,c); g.fillStyle = s; g.fillRect(-3,-3,326,186); g.fillStyle = '#bfc5c866'; for (let i=0;i<9;i++) g.fillRect(i*36,70+(i%3)*9,30,70-(i%3)*9); g.fillStyle = '#aab1a899'; for (let i=0;i<6;i++) { g.fillRect(20+i*54,60,3,84); g.beginPath(); g.ellipse(21+i*54,58,15,8,0,0,7); g.fill(); } }) });
  box(-7.8,1,0,.28,.1,.2,foot); box(-8.5,1.7,8.8,10.4,-.25,.4,'#f4f5f5'); panel(-8.3,1.5,8.85,10.35,.42,'#ffffff',{ glow: .6, cell: kit.paint(640,98,g => { g.fillStyle = '#f4f5f5'; g.fillRect(-3,-3,646,104); g.fillStyle = '#7f9d8f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 54px Georgia, serif'; g.fillText('PHỐ THƯƠNG MẠI',320,38,560); g.font = 'bold 21px Georgia, serif'; g.fillText('LA VIDA RESIDENCES',320,80); }) });
  // lamps leaning out over the boards
  for (const [x,y] of [[-20,7.1],[-16,7.1],[-12,7.1],[-7,10.4],[-4.6,10.4],[-1.9,10.4],[.4,10.4],[4,7.3],[8,7.3],[12,7.3],[16,7.3]]) { beam([x,y-.2,-.1],[x,y+1,1.2],.05,.05,'#4a5054',small ? fine : {}); box(x-.24,x+.24,y+.92,y+1.08,1.1,1.5,'#33383b'); }
  for (const [l,r] of [[-22.3,-8],[-8,1.2],[1.2,18.6]]) stop(l,-.3,r,-.3,r,.2,l,.2);
  return T.root;
};
