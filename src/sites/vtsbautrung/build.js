// Left out: earth heaps, tapes and signs of the works. Guessed: the grass between the walk and the wall (bare earth and weeds that day), height of the lake wall.
import { yard } from '../yardwall.js';
import { TILE_HOUSE } from './plan.js';
import { street } from '../vothisau.js';
export default kit => {
  const T = yard(kit), { box, panel, quad } = T, { way, loc, on } = street(T, kit);
  const flags = kit.paint(128, 128, g => { g.fillStyle = '#c9c5ba'; g.fillRect(-3, -3, 134, 134); g.strokeStyle = '#aaa69b'; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.strokeRect(i * 32, -3, 32, 134); g.strokeRect(-3, i * 32, 134, 32); } });
  for (let s = 12; s < 258; s += 10.25) T.drape([loc(s, -6.9), loc(s + 10.25, -6.9), loc(s + 10.25, -12), loc(s, -12)], .13, '#ffffff', { cell: flags, su: 5 });
  T.kerb(way(12, 258, -12.1), .22, .26, '#dedbd2'); T.run(way(20, 256, -30), { base: .75, col: '#d8d3c6', cap: '#ebe7dc', bay: 14 });
  // mint house of five storeys that stands above the roofs at the end of the open ground
  on(281.6, 287.6, -14.6, (l, r) => {
    const mint = '#bfe3cf', w = '#eef6f0', D = 15.4; box(l, r, -.6, 16.4, -D, 0, mint); for (const y of [3.4, 6.6, 9.8, 13]) box(l - .15, r + .15, y, y + .22, -D, .9, w); box(l - .2, r + .2, 16.4, 16.8, -D - .2, .5, w);
    for (const y of [3.62, 6.82, 10.02, 13.22]) { box(l, r, y, y + .75, .75, .85, w); for (const x of [-1.5, 1.5]) T.pane(x - .8, x + .8, y + .2, 2, .03); } panel(l + .5, r - .5, 0, 2.8, .03, '#5d6a62');
    // 431582936656228. Cửa vòm đôi ở hông hướng hồ.
    const arch = kit.paint(128,128,g => {
      g.fillStyle = mint; g.fillRect(-3,-3,134,134);
      for (const x of [34,94]) for (const r of [30,22]) {
        g.fillStyle = r === 30 ? w : '#536e74';
        g.beginPath(); g.arc(x,42,r,Math.PI,2*Math.PI); g.fill();
        g.fillRect(x-r,41,2*r,73);
      }
      g.fillStyle = w; g.fillRect(0,110,128,9);
    });
    for (const y of [4.4, 7.6, 10.8, 14]) for (const z of [-5,-9]) {
      quad([l-.03,y,z-1.2],[l-.03,y,z+1.2],[l-.03,y+2.1,z+1.2],[l-.03,y+2.1,z-1.2],'#ffffff',{cell:arch});
    }
    T.slab(T.arch(0,5.8,16.8,2),-.22,.1,w);
    T.slab(T.arch(0,4.9,16.8,1.55),.1,.17,mint);
  });
  // 431582936656228. Dãy mái tôn, cửa xếp và tường bê tông phía đối diện.
  on(265,279,-13,(l,r) => {
    box(l,r,-.3,5.6,-13,0,'#d8d8cd');
    panel(l,r,.1,2.9,.04,'#535349');
    panel(l,r,3,3.3,.06,'#8a938c');
    for (const x of [-4,2]) panel(x,x+1.6,3.8,4.7,.05,'#627377');
    quad([l,5.7,.5],[r,5.7,.5],[r,6.6,-13],[l,6.6,-13],'#919995');
    T.at(l-.02,0,-6.5,-Math.PI/2, () => {
      panel(-6.5,6.5,.1,2.8,0,'#21845e');
      for (let x=-6;x<6;x+=.6) panel(x,x+.06,.1,2.8,.03,'#86ab84',{fine:true});
    });
  });
  on(263,270,12,(l,r) => {
    box(l,r,-.4,20,-13,0,'#d8d6d2');
    box(l,r-3,20,22,-12,-3,'#c2c0ba');
    for (let y=3;y<20;y+=3.3) {
      T.pane(l+.6,r-.6,y,2,.05);
      box(l,r,y-.2,y,-13,.6,'#a4a7a6');
    }
  });
  on(251,262,11,(l,r) => {
    box(l,r,-.3,3.5,-9,0,'#d4d0c5');
    panel(l+.2,r-.2,.1,2.9,.02,'#3e3c37');
    box(l,r,2.65,2.85,0,2.2,'#536855');
    panel(l,r,2.3,2.65,2.21,'#a4aca2');
    T.stop(l,0,r,0,r,-9,l,-9);
  });
  for (let s=12;s<61;s+=8) T.drape([loc(s,-12.4),loc(s+8,-12.4),loc(s+8,-29),loc(s,-29)],.06,'#91a054');
  // 8729077657140450. Mái ngói xa bên phải, chọn theo hướng nhìn,
  // chưa xác định chắc căn nào trong dãy nhà bên kia đường.
  const [X,Z] = kit.site.at;
  const p = Array.from({length:4},(_,i) => [TILE_HOUSE[2*i]-X, TILE_HOUSE[2*i+1]-Z]);
  const ground = T.land(...p[0]);
  T.plan(p,ground-.6,ground+6.3,'#efede1');
  const eave = p.map(([x,z]) => [x,ground+6.3,z]);
  const ridge = (a,b) => [(a[0]+b[0])/2,ground+8,(a[1]+b[1])/2];
  const a = ridge(p[0],p[1]), b = ridge(p[2],p[3]);
  quad(eave[2],eave[1],a,b,'#a94d36');
  quad(eave[0],eave[3],b,a,'#c66547');
  quad(eave[1],eave[0],a,a,'#f1e8da');
  quad(eave[3],eave[2],b,b,'#f1e8da');
  return T.root;
};
