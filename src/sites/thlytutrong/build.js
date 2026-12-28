// Seen: cream front with a row of narrow slits on top, wide windows and air conditioners below, green band, bright green blank end wall, flat cream entrance roof with red letters, low fence with cream and green posts, blue and red boards, light box and grass beds on a broad tiled pavement, big trees.
// Guessed: number of bays, storey heights (from the mapped height), text on the entrance (the name is true, the exact wording is not legible), what the boards say.
import { yard } from '../yardwall.js';

export default kit => {
  const T = yard(kit), { root, box, panel, run, pic, face, side, sign, drape, land } = T, cream = '#ece2b4', green = '#4fbf2f';
  drape([[-36,-7],[16,-7],[16,7.4],[-36,7.4]],.17,'#ffffff',{ su: 3, cell: kit.paint(128,128,g => { g.fillStyle = '#b5a68e'; g.fillRect(-4,-4,136,136); g.strokeStyle = '#8f826e'; g.lineWidth = 2; for (let i=0;i<=4;i++) { g.beginPath(); g.moveTo(i*32,0); g.lineTo(i*32,128); g.moveTo(0,i*32); g.lineTo(128,i*32); g.stroke(); } g.fillStyle = '#c3b59d66'; g.fillRect(34,2,28,28); g.fillRect(98,66,28,28); }) });
  const bay = kit.paint(256,512,g => { g.fillStyle = cream; g.fillRect(-4,-4,264,520); g.fillStyle = '#d8cc97'; g.fillRect(-4,128,264,7); g.fillRect(-4,250,264,6);
    g.fillStyle = '#3b444c'; for (let i=0;i<5;i++) g.fillRect(18+i*50,34,16,74);
    const win = (x,y,w,h) => { g.fillStyle = '#f3f3ee'; g.fillRect(x-4,y-4,w+8,h+8); g.fillStyle = '#3f5160'; g.fillRect(x,y,w,h); g.fillStyle = '#7f97a6'; g.fillRect(x,y,w,h*.35); g.fillStyle = '#f3f3ee'; g.fillRect(x+w/3,y,3,h); g.fillRect(x+w*2/3,y,3,h); };
    win(24,162,86,62); win(146,162,86,62); g.fillStyle = '#e9ecec'; g.fillRect(112,196,26,24); g.fillStyle = green; g.fillRect(-4,256,264,58); win(24,330,86,62); win(146,330,86,62); g.fillStyle = green; g.fillRect(-4,424,264,92); });
  const y = land(-15,-8);
  box(-35.5,4.6,y-1,y+13.4,-19,-7.05,cream); face(-35.5,4.6,y,y+13.4,-7,bay,6.7); side(-19,-7,y,y+13.4,-35.55,-1,bay,6); box(-36,4.6,y+13.3,y+13.7,-19.4,-6.4,'#f4edc9');
  box(-27,-20,y+13.6,y+15.6,-18,-10,cream); box(-27.4,-19.6,y+15.5,y+15.8,-18.4,-9.6,'#f4edc9');
  box(4.6,14,y-1,y+13.8,-19,-5.6,green); box(4.4,14.2,y+13.7,y+14,-19.2,-5.4,'#6bd24a'); for (const h of [4.4,7.7,11]) side(-18,-7,y+h-3.2,y+h-.2,14.03,1,T.bay({ wall: '#57c437', k: 4 }),3.6);
  // entrance roof
  const e = land(-15,2); box(-22,-8,e+3,e+3.75,-2.4,3.2,cream); box(-22.2,-7.8,e+3.7,e+3.85,-2.6,3.4,'#f7f1d2'); sign('TRƯỜNG TIỂU HỌC LÝ TỰ TRỌNG',-20,-10,e+3.05,.6,3.22,cream,'#c0282a');
  for (const x of [-21.4,-17.6,-12.4,-8.6]) { box(x-.25,x+.25,e-.3,e+3,2.3,2.8,cream); T.post(x,2.55,.35); } panel(-17.3,-12.7,e+.2,e+2.4,.6,'#4b7f3b'); box(-21.9,-17.8,e-.3,e+3,-2.2,.4,'#e2d79f'); T.stop(-22,-2.3,-8,-2.3,-8,.6,-22,.6);
  // fence
  run([[-36,.4],[-22,.4]],{ base: .45, col: green, cap: cream, fence: 1.3, bay: 2.8, cell: () => pic.bars('#4aa338',12,5), post: { w: .3, h: .15, col: cream, cap: green } });
  run([[-8,.4],[16,.4]],{ base: .45, col: green, cap: cream, fence: 1.3, bay: 2.7, cell: () => pic.bars('#4aa338',12,5), post: { w: .34, h: .15, col: cream, cap: green } });
  box(-7.6,-4.6,e+1.5,e+3.6,.5,.58,'#2b86c4'); box(-4.4,-2.7,e+1.7,e+3.7,.5,.58,'#a8322f'); panel(-7.3,-4.9,e+1.7,e+3.3,.6,'#e9eef0'); box(-.6,1.1,e+1,e+1.9,.5,.58,'#33307c');
  // light box and grass beds
  box(1.2,2.3,e,e+2.7,5.3,5.7,'#1d1f24'); for (const a of [0,Math.PI]) T.at(1.75,0,5.5,a,() => panel(-.42,.42,e+.95,e+2.5,.22,'#c2476a',{ glow: .8 })); T.post(1.75,5.5,.6);
  for (const [l,r] of [[-4.4,3.6],[5,10.6]]) { box(l,r,e-.2,e+.27,4.1,4.25,'#8d8274'); box(l,r,e-.2,e+.27,6.4,6.55,'#8d8274'); drape([[l,4.2],[r,4.2],[r,6.45],[l,6.45]],.24,'#5e8a3c'); }
  return root;
};
