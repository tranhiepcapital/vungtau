// Tiled gates of temples and pagodas: a wide middle bay, lower side bays, curved roofs with corner ornaments, leaves of iron.
import { front, white } from './front.js';

export function temple(kit, { tile = ['#a5361f','#c9583a','#6d2012'], roll = white, gold = '#d9ab35', under = '#f4f1ea' } = {}) {
  const T = front(kit), { box, panel, limb, tier, at } = T, small = kit.small, fine = { fine: true };
  const tiles = kit.paint(96,96,g => { g.fillStyle = tile[0]; g.fillRect(-4,-4,104,104); for (let i=0;i<6;i++) { g.fillStyle = tile[1]; g.fillRect(i*16+2,-4,7,104); g.fillStyle = tile[2]; g.fillRect(i*16+12,-4,4,104); } });
  // strokes that read as gold characters from the road; the real ones cannot be read in the photographs
  const words = (bg,fg) => kit.paint(48,288,g => { g.fillStyle = bg; g.fillRect(-4,-4,56,296); g.lineWidth = 2.6; g.strokeStyle = fg; for (let j=0;j<7;j++) { const y = 16+j*38; g.beginPath(); g.moveTo(12,y+4); g.lineTo(36,y+4); g.moveTo(24,y-2); g.lineTo(24,y+26); g.moveTo(14,y+14+j%3*2); g.lineTo(35,y+14); g.moveTo(13,y+27); g.lineTo(22,y+18); g.moveTo(26,y+18); g.lineTo(36,y+27); g.stroke(); } });
  // roof with half widths w, d at height y, ridge h above
  function roof(x,z,w,d,y,h,{ lift = .3, tips = gold, cove = .35 } = {}) {
    at(x,y,z,0,() => { const r = Math.max(.12,w-d*.8);
      tier([[-w,d],[w,d],[w,-d],[-w,-d]],[[-r,.06],[r,.06],[r,-.06],[-r,-.06]],0,h,{ cell: tiles, roll, under, lift, r: .075, su: small ? 2 : 1.3, rows: small ? 1 : 2, drop: .3, wall: [[-w+cove,d-cove],[w-cove,d-cove],[w-cove,-d+cove],[-w+cove,-d+cove]] });
      if (tips) for (const s of [-1,1]) { limb([[s*(w-.2),lift-.02,d-.15,.08],[s*(w+.1),lift+.14,d+.05,.05],[s*(w+.15),lift+.42,d+.08,.015]],4,tips,fine); limb([[s*r,h,0,.12],[s*(r+.22),h+.16,0,.08],[s*(r+.3),h+.4,0,.02]],4,tips); }
    });
  }
  // an iron leaf of width w from its hinge at the origin
  const leaf = (w,h,col,{ solid = 0, cell } = {}) => { for (const y of [.12,h*.5,h-.05]) box(Math.min(0,w),Math.max(0,w),y-.035,y+.035,-.03,.03,col); const n = small ? 6 : 12; for (let i=0;i<=n;i++) box(w*i/n-.02,w*i/n+.02,.08,h,-.018,.018,col); if (solid) panel(Math.min(0,w),Math.max(0,w),.1,solid,.02,col); if (cell) panel(Math.min(0,w),Math.max(0,w),.1,h,.04,'#ffffff',{ cell }); };
  // wall from l to r with a tiled coping
  function wall(l,r,z,h,col,{ foot, cope = true, panels = 0, inset } = {}) {
    const y = Math.min(T.land(l,z),T.land(r,z)); box(l,r,y-.5,y+h,z-.14,z+.14,col); if (foot) box(l,r,y-.5,y+foot[0],z-.19,z+.19,foot[1]);
    if (cope) { T.quad([l,y+h,z+.32],[r,y+h,z+.32],[r,y+h+.26,z],[l,y+h+.26,z],'#ffffff',{ cell: tiles, su: 1.6 }); T.quad([r,y+h,z-.32],[l,y+h,z-.32],[l,y+h+.26,z],[r,y+h+.26,z],'#ffffff',{ cell: tiles, su: 1.6 }); T.beam([l,y+h+.28,z],[r,y+h+.28,z],.12,.1,roll); }
    for (let i=0;i<panels;i++) { const w = (r-l)/panels, a = l+w*(i+.12), b = l+w*(i+.88); box(a,b,y+h*.36,y+h*.88,z+.14,z+.17,inset); }
    T.stop(l,z-.2,r,z-.2,r,z+.2,l,z+.2);
  }
  const pillar = (x,z,w,h,col,{ base, cell, y = 0 } = {}) => { box(x-w/2,x+w/2,y-.5,y+h,z-w/2,z+w/2,col); if (base) box(x-w/2-.08,x+w/2+.08,y-.5,y+.55,z-w/2-.08,z+w/2+.08,base); if (cell) panel(x-w/2+.06,x+w/2-.06,y+.75,y+h-.3,z+w/2+.02,'#ffffff',{ cell, glow: .15 }); T.post(x,z,w*.65); };
  return { ...T, tiles, words, roof, leaf, wall, pillar, small, gold };
}
