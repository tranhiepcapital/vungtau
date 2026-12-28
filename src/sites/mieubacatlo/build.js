// Seen: gates with orange tiled roofs and white ridges, dark pillars with gold characters, carved wooden leaves, yellow wall with gold lattice windows, orange coping and dark lanterns, paved apron at the kerb.
// Guessed: that both arms of the mapped footprint are gates of one form, their width, the temple hall behind (from the footprint), the name board (true name, not seen).
import { temple } from '../templegate.js';

export default kit => {
  const T = temple(kit,{ tile: ['#b0472a','#d2714a','#7f2c18'], roll: '#ece6d4', gold: '#dcae3c' }), { root, box, panel, land, at, roof, wall, pillar, sign, drape, small } = T, yellow = '#e9cb84', wood = '#54251c';
  drape([[-13,-7],[21,-7],[21,3.6],[-13,3.6]],.16,'#a89f92');
  const pair = T.words('#3f1d18','#d9ab35'), carve = kit.paint(128,256,g => { g.fillStyle = '#7a4326'; g.fillRect(-4,-4,136,264); g.strokeStyle = '#4c2413'; g.lineWidth = 8; g.strokeRect(8,8,112,240); g.strokeRect(20,22,88,92); g.strokeRect(20,130,88,102); g.lineWidth = 4; for (const y of [68,181]) { g.beginPath(); g.arc(64,y,26,0,7); g.moveTo(38,y); g.lineTo(90,y); g.moveTo(64,y-26); g.lineTo(64,y+26); g.stroke(); } });
  const lattice = kit.paint(128,128,g => { g.fillStyle = '#5c3a1c'; g.fillRect(-4,-4,136,136); g.strokeStyle = '#d9a83c'; g.lineWidth = 7; g.strokeRect(4,4,120,120); for (let i=1;i<4;i++) { g.beginPath(); g.moveTo(i*32,0); g.lineTo(i*32,128); g.moveTo(0,i*32); g.lineTo(128,i*32); g.stroke(); } g.beginPath(); g.arc(64,64,34,0,7); g.stroke(); });
  for (const [x,main] of [[6,true],[-10,false]]) at(x,land(x,0),0,0,() => {
    for (const s of [-1,1]) { pillar(s*1.7,0,.46,3.1,wood,{ base: '#8b857b', cell: pair }); box(s*2.35-.42,s*2.35+.42,-.4,2.3,-.18,.18,yellow); roof(s*2.45,0,.85,.75,2.3,.55,{ lift: .25, tips: false });
      const a = s > 0 ? 0 : -1.5; T.quad([a,.1,.02],[a+1.5,.1,.02],[a+1.5,2.45,.02],[a,2.45,.02],'#ffffff',{ cell: carve }); }
    box(-1.7,1.7,2.45,3.15,-.2,.2,yellow); if (main) sign('MIẾU BÀ CÁT LỞ',-1.35,1.35,2.54,.5,.22,'#8e2320','#f0c85a'); roof(0,0,2.5,1.25,3.15,.95,{ lift: .4 }); T.stop(-2.8,-.2,2.8,-.2,2.8,.2,-2.8,.2);
  });
  // wall with lattice windows and lanterns
  for (const [l,r,n] of [[-7.2,3.2,4],[8.8,20.6,4]]) { wall(l,r,0,1.75,yellow,{ foot: [.4,'#b98a4a'] }); const w = (r-l)/n; for (let i=0;i<=n;i++) { const x = l+w*i, h = land(x,0); if (i<n) { const m = x+w/2; box(m-.75,m+.75,h+.5,h+1.6,.14,.18,'#caa14c'); panel(m-.65,m+.65,h+.58,h+1.52,.19,'#ffffff',{ cell: lattice }); }
    box(x-.2,x+.2,h-.4,h+2.1,-.24,.24,yellow); box(x-.16,x+.16,h+2.1,h+2.5,-.16,.16,'#2d2a28',{ glow: .15 }); box(x-.24,x+.24,h+2.5,h+2.58,-.24,.24,'#2d2a28'); } }
  // hall behind
  const h = land(3,-13); box(-9,15,h-.8,h+3.6,-20,-7,yellow); box(-9.3,15.3,h-.5,h+.35,-20.3,-6.5,'#a59d90');
  at(3,h,-13.5,0,() => { T.tier([[-13,7.6],[13,7.6],[13,-7.6],[-13,-7.6]],[[-6,.1],[6,.1],[6,-.1],[-6,-.1]],3.5,3,{ cell: T.tiles, roll: '#ece6d4', lift: .5, su: small ? 5 : 2.4, rows: small ? 1 : 3, drop: .3 }); });
  for (let i=0;i<6;i++) { const x = -7+i*4; T.quad([x-.9,h+.3,-6.96],[x+.9,h+.3,-6.96],[x+.9,h+2.7,-6.96],[x-.9,h+2.7,-6.96],'#ffffff',{ cell: carve }); box(x+1.8,x+2.2,h,h+3.5,-6.9,-6.5,wood); }
  return root;
};
