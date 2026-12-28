// Seen: three bays with orange tiles and white ridges, ochre pillars with characters, name on the lintel, yellow iron leaves (the middle ones open), yellow wall with panels and an orange coping on a stone foot, two flags, stained white blank house on the right, concrete apron.
// Guessed: heights (from the position on the road and the footprint of the white house), what the characters say, the back.
import { temple } from '../templegate.js';
import { white } from '../front.js';

export default kit => {
  const T = temple(kit,{ tile: ['#a83f26','#cd6444','#7a2817'], roll: '#f2eee0', gold: '#e2bd4a' }), { root, box, panel, ball, limb, land, at, roof, wall, pillar, leaf, sign, drape, small } = T, ochre = '#d79a3e', sand = '#efd9a4';
  drape([[-14,-2.4],[6.6,-2.4],[6.6,8],[-14,8]],.14,'#a39c90');
  const y = land(0,0), pair = T.words('#c9822f','#6a2414');
  at(0,y,0,0,() => {
    for (const s of [-1,1]) { pillar(s*2.25,0,.62,4,ochre,{ base: '#8d8880', cell: pair }); pillar(s*4.45,0,.5,2.75,ochre,{ base: '#8d8880', cell: pair }); at(s*2.25,0,0,Math.PI,() => panel(-.25,.25,.75,3.7,.33,'#ffffff',{ cell: pair }));
      box(Math.min(s*2.5,s*4.3),Math.max(s*2.5,s*4.3),2.4,2.8,-.2,.2,sand); roof(s*3.55,0,1.45,.95,2.85,.8,{ tips: '#eac95c' }); at(s*2.6,0,0,s > 0 ? 0 : Math.PI,() => { leaf(1.6,2.2,'#d8a92e',{ solid: 1 }); }); T.stop(Math.min(s*2.5,s*4.4),-.1,Math.max(s*2.5,s*4.4),-.1,Math.max(s*2.5,s*4.4),.1,Math.min(s*2.5,s*4.4),.1);
      at(s*1.95,0,-.2,s > 0 ? Math.PI/2 : Math.PI/2,() => leaf(1.8,2.5,'#d8a92e',{ solid: 1.1 })); limb([[s*1.9,3.2,0,.06],[s*1.5,3.6,0,.09],[s*1.1,3.75,0,.04]],4,'#e2bd4a'); }
    box(-2,2,3.85,4.6,-.24,.24,ochre); sign('HƯNG THẮNG TỰ',-1.8,1.8,3.93,.58,.26,'#d79a3e','#8a2416'); at(0,0,0,Math.PI,() => sign('HƯNG THẮNG TỰ',-1.8,1.8,3.93,.58,.26,'#d79a3e','#8a2416'));
    roof(0,0,3.05,1.3,4.6,1,{ lift: .35, tips: '#eac95c' }); ball(0,6.1,0,.34,.34,.08,'#b05a48',{ n: small ? 7 : 12, m: 5 }); box(-.12,.12,5.5,5.85,-.1,.1,'#eac95c');
  });
  // walls on both sides
  for (const [l,r] of [[4.8,6.65],[-9.6,-4.8],[-14.4,-9.6],[-19.4,-14.4]]) { wall(l,r,0,1.75,sand,{ foot: [.35,'#77736c'], panels: 1, inset: '#e6c77e' }); const h = land(l,0); box(l-.17,l+.17,h-.4,h+2.15,-.2,.2,sand); ball(l,h+2.28,0,.14,.17,.14,'#e2bd4a',{ n: 6, m: 4 }); }
  // flags behind the wall
  for (const [x,c] of [[-5.6,'#e8c23a'],[5.6,'#c4262c']]) { const h = land(x,-1); box(x-.03,x+.03,h,h+7,-1.03,-.97,'#c3c6c6'); T.quad([x,h+5.6,-1],[x+.35,h+5.3,-1],[x+.5,h+6.7,-1],[x,h+6.9,-1],c,{ kind: 'cut' }); }
  // stained white house, blank towards the road
  const stain = kit.paint(256,128,g => { g.fillStyle = '#e4e5e1'; g.fillRect(-4,-4,264,136); for (let i=0;i<70;i++) { g.fillStyle = `rgba(70,72,70,${.03+(i%5)*.018})`; const x = i*i*31%256, w = 5+(i*7)%23; g.beginPath(); g.ellipse(x,i%3 ? (i*17)%30 : 96+(i*11)%28,w,3+(i*13)%16,0,0,7); g.fill(); } g.fillStyle = 'rgba(60,62,60,.45)'; for (let i=0;i<22;i++) g.fillRect(i*12,114+(i*7)%9,12,20); g.fillStyle = 'rgba(70,72,70,.5)'; for (let i=0;i<22;i++) g.fillRect(i*12,-2,12,2+(i*5)%4); }), h = land(13,6);
  box(6.7,19.3,h-.6,h+3.9,-2.2,6.95,'#dcdcd6'); T.quad([6.7,h-.1,7],[19.3,h-.1,7],[19.3,h+3.9,7],[6.7,h+3.9,7],'#ffffff',{ cell: stain, su: 6.3, sv: 4 }); T.quad([6.67,h-.1,-2.2],[6.67,h-.1,7],[6.67,h+3.9,7],[6.67,h+3.9,-2.2],'#ffffff',{ cell: stain, su: 9.2, sv: 4 }); box(6.5,19.5,h+3.9,h+4.08,-2.4,7.4,'#bfbfb9');
  return root;
};
