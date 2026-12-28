// Seen: two storeys of dark brown tiles with white dragons, name on an arched brown board, white iron leaves with round flowers, side doors, cream wall with brown posts and square windows, bougainvillea, second gate with orange tiles, gold dragons on the balustrade of the ramp, yellow wall uphill.
// Guessed: heights (from the width of the door), the small line under the name, characters on the pillars, the back, the hall behind (only its brown eaves are seen).
import { temple } from '../templegate.js';
import { white } from '../front.js';

export default kit => {
  const T = temple(kit,{ tile: ['#3a1716','#57282a','#210b0c'], roll: '#ece7da', gold: '#e9e2cf', under: '#5a3029' }), { root, box, panel, limb, ball, beam, land, at, roof, wall, pillar, leaf, small } = T, wood = '#43191a', cream = '#e9e0cb', gold = '#d9ab35';
  const y = land(0,0), pair = T.words('#4f1c1c',gold);
  const name = kit.paint(512,176,g => { g.fillStyle = '#4a1b19'; g.fillRect(-4,-4,520,184); g.strokeStyle = gold; g.lineWidth = 6; g.beginPath(); g.moveTo(20,158); g.quadraticCurveTo(256,96,492,158); g.stroke(); g.fillStyle = gold; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 82px "Times New Roman", Georgia, serif'; g.fillText('CHÙA PHỔ DIỆU',256,72,440); });
  const flower = kit.paint(128,256,g => { g.fillStyle = '#c9cfc6'; g.fillRect(-4,-4,136,264); g.strokeStyle = '#f7f7f2'; g.lineWidth = 9; g.strokeRect(5,5,118,246); g.beginPath(); g.moveTo(0,112); g.lineTo(128,112); g.moveTo(64,0); g.lineTo(64,112); g.stroke(); g.fillStyle = '#3c3a36'; g.fillRect(16,124,96,96); g.lineWidth = 7; g.beginPath(); g.arc(64,172,40,0,7); g.stroke(); g.beginPath(); g.arc(64,172,18,0,7); g.stroke(); for (let i=0;i<8;i++) { g.beginPath(); g.moveTo(64+18*Math.cos(i*.785),172+18*Math.sin(i*.785)); g.lineTo(64+40*Math.cos(i*.785),172+40*Math.sin(i*.785)); g.stroke(); } });
  at(0,y,0,0,() => {
    for (const s of [-1,1]) { pillar(s*1.95,0,.46,3.6,wood,{ base: '#77716a', cell: pair }); pillar(s*3.45,0,.4,2.7,wood); box(Math.min(s*2.2,s*3.3),Math.max(s*2.2,s*3.3),2.2,2.75,-.2,.2,wood);
      T.quad([s*2.75-.5,.1,.02],[s*2.75+.5,.1,.02],[s*2.75+.5,2.15,.02],[s*2.75-.5,2.15,.02],'#ffffff',{ cell: flower }); roof(s*3.05,0,1.15,.95,2.75,.75,{ tips: '#ece7da' }); }
    box(-1.75,1.75,2.62,3.6,-.2,.2,'#ece7da'); panel(-1.55,1.55,2.66,3.62,.24,'#ffffff',{ cell: name, glow: .5 });
    for (const x of [-1.7,0]) T.quad([x,.1,.02],[x+1.7,.1,.02],[x+1.7,2.6,.02],[x,2.6,.02],'#ffffff',{ cell: flower }); T.stop(-3.6,-.2,3.6,-.2,3.6,.2,-3.6,.2);
    roof(0,0,2.75,1.3,3.62,.85,{ lift: .4, tips: '#ece7da' }); box(-1.5,1.5,4.2,5,-.45,.45,'#8a6c50'); for (const x of [-1.45,-.5,.5,1.45]) box(x-.1,x+.1,4.2,5,-.5,.5,wood); roof(0,0,2.2,1.1,5,.8,{ lift: .4, tips: '#ece7da' });
    ball(0,6.25,0,.24,.24,.1,'#ece7da',{ n: 8, m: 5 }); for (const s of [-1,1]) limb([[1.6,5.85,.1],[1.3,6.2,.14],[1,5.95,.16],[.7,6.25,.14],[.42,6.15,.05]].map(([a,b,r]) => [s*a,b,0,r]),small ? 4 : 6,'#ece7da');
  });
  // cream wall with posts and square windows on both sides
  const eye = kit.paint(96,96,g => { g.fillStyle = '#4a4640'; g.fillRect(-4,-4,104,104); g.strokeStyle = '#ddd6c2'; g.lineWidth = 6; g.strokeRect(6,6,84,84); g.beginPath(); g.arc(48,48,26,0,7); g.stroke(); g.beginPath(); g.moveTo(48,10); g.lineTo(48,86); g.moveTo(10,48); g.lineTo(86,48); g.stroke(); });
  for (const [l,r,n] of [[-11.6,-3.7,3],[3.7,9.6,2]]) { wall(l,r,0,2.05,cream,{ foot: [.35,'#6d655e'] }); const w = (r-l)/n; for (let i=0;i<n;i++) { const m = l+w*(i+.5), h = Math.min(land(l,0),land(r,0)); panel(m-.55,m+.55,h+.65,h+1.75,.17,'#ffffff',{ cell: eye }); box(l+w*i-.16,l+w*i+.16,h-.4,h+2.2,-.2,.22,wood); } }
  // planter with a shrub on the pavement
  const p = land(1.9,3); box(.9,2.9,p-.1,p+.45,2.4,3.6,'#8e6f62'); T.stop(.9,2.4,2.9,2.4,2.9,3.6,.9,3.6);
  // bougainvillea by the second gate
  T.crown(9,land(9,-1)+4,-1.5,1.3,1.6,1,small ? 14 : 40,.6,kit.paint(64,64,g => { g.clearRect(-2,-2,68,68); for (let i=0;i<26;i++) { g.fillStyle = ['#8a3f86','#a2559c','#6c2e6b','#4f6b36'][i%4]; g.beginPath(); g.ellipse(32+24*Math.cos(i*2.4)*(i%5+1)/5,32+24*Math.sin(i*2.4)*(i%5+1)/5,7,5,i,0,7); g.fill(); } }));
  // Đông Lâm Tự
  const orange = kit.paint(96,96,g => { g.fillStyle = '#9c3a22'; g.fillRect(-4,-4,104,104); for (let i=0;i<6;i++) { g.fillStyle = '#c96a3e'; g.fillRect(i*16+2,-4,7,104); } }), q = Math.max(land(12.4,-2.4),y+.2)+.35;
  const lid = (w,d,h,r) => T.tier([[-w,d],[w,d],[w,-d],[-w,-d]],[[-w+d*.8,.05],[w-d*.8,.05],[w-d*.8,-.05],[-w+d*.8,-.05]],h,r,{ cell: orange, roll: '#e9d9b0', under: '#8a4a2c', lift: .3, su: small ? 2 : 1.2, rows: small ? 1 : 2, drop: .25, wall: [[-w+.3,d-.3],[w-.3,d-.3],[w-.3,-d+.3],[-w+.3,-d+.3]] });
  at(12.4,q,-2.4,-.25,() => {
    for (const s of [-1,1]) { box(s*1.35-.2,s*1.35+.2,-1.5,3.1,-.22,.22,wood); panel(s*1.35-.14,s*1.35+.14,.4,2.9,.23,'#ffffff',{ cell: T.words('#5a2322',gold) }); T.post(s*1.35,0,.35); }
    box(-1.3,1.3,2.55,3.15,-.18,.18,wood); T.sign('ĐÔNG LÂM TỰ',-1.05,1.05,2.6,.46,.2,'#4a2018','#efe3c2'); lid(1.9,.9,3.15,.6); box(-.85,.85,3.6,4.3,-.3,.3,'#e8d9a8'); lid(1.35,.75,4.3,.55);
    for (const s of [-1,1]) limb([[s*1.7,3.4,.6,.09],[s*1.98,3.6,.75,.05],[s*2,3.85,.78,.015]],4,gold);
  });
  // ramp up to it with gold dragons on the balustrades
  const a = land(13,3.2), b = q; for (const x of [11,14]) { beam([x,a+.25,3.2],[x,b+.35,-2.1],.24,.9,'#8d877d'); limb([[x,a+.75,3.3,.12],[x,a+1.35,3.1,.16],[x,a+1.15,2.6,.13],[x,(a+b)/2+1,1.2,.13],[x,(a+b)/2+.8,.4,.12],[x,b+1,-.8,.12],[x,b+.85,-1.8,.05]],small ? 4 : 6,gold); T.stop(x-.15,3.2,x+.15,3.2,x+.15,-2.1,x-.15,-2.1); }
  T.quad([11,a+.03,3.2],[14,a+.03,3.2],[14,b+.02,-2.2],[11,b+.02,-2.2],'#a9a59b'); T.stop(11,-1.2,14,-1.2,14,-.9,11,-.9);
  const e = land(16,-1); box(14.3,17,e-.6,Math.max(e+2.6,q+1.6),-2.6,-2.3,'#e8c987'); T.stop(14.3,-2.6,17,-2.6,17,-2.3,14.3,-2.3);
  // hall behind: body with galleries and two brown roofs
  const s0 = kit.site.at, t = kit.site.turn, L = (x,z) => { const u = x-s0[0], v = z-s0[1]; return [u*Math.cos(t)-v*Math.sin(t),u*Math.sin(t)+v*Math.cos(t)]; };
  const A = L(-1516,-4336.5), B = L(-1501.4,-4326.2), C = L(-1514.6,-4307), mx = (A[0]+C[0])/2, mz = (A[1]+C[1])/2, hw = Math.hypot(A[0]-B[0],A[1]-B[1])/2, hd = Math.hypot(C[0]-B[0],C[1]-B[1])/2, g = land(mx,mz);
  at(mx,g,mz,Math.atan2(-(A[1]-B[1]),A[0]-B[0]),() => { box(-hw,hw,-2,3.4,-hd,hd,'#cfc4b0'); box(-hw+1,hw-1,3.4,6.9,-hd+1,hd-1,'#cfc4b0');
    const lid2 = (w,d,h,r,k) => T.tier([[-w,d],[w,d],[w,-d],[-w,-d]],[[-w+k,d-k],[w-k,d-k],[w-k,-d+k],[-w+k,-d+k]],h,r,{ cell: T.tiles, roll: '#8d7a6a', under: '#5a3029', lift: .4, su: small ? 6 : 3, rows: 1, drop: .3 }); lid2(hw+1.1,hd+1.1,3.4,1,2.1); lid2(hw+.6,hd+.6,6.9,2.1,5);
    box(-hw+4.6,hw-4.6,8.9,9.3,-hd+4.6,hd-4.6,'#5b2422'); for (const z of [hd,-hd]) for (let i=0;i<6;i++) { const x = -hw+(i+.5)*hw/3; box(x-.14,x+.14,0,3.4,z*1.05-.14,z*1.05+.14,wood); T.at(x,0,0,z > 0 ? 0 : Math.PI,() => T.pane(-.7,.7,4.4,1.5,hd-.96,.3)); } });
  return root;
};
