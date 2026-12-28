// Seen: pale blue house of two storeys, balcony with level slats along Lê Lợi, white name board on it, flat roof edge with a low red roof behind, iron awning on the side of Bà Triệu, blue fence hung with blue, red and white banners, stone benches on the pavement, blue board of the sea border area.
// Guessed: number of windows, depth, the small print of the banners (left out).
import { yard } from '../yardwall.js';
import { hip } from '../fuel.js';
import { white } from '../front.js';

export default kit => {
  const T = yard(kit), { root, box, panel, run, pic, sign, land, pane } = T, sky = '#c3dade', deep = '#9dbdc7';
  const y = land(0,0);
  box(-9.3,9.3,-.6,7.1,-11.5,-2.2,sky); box(-9.9,9.9,7.1,7.4,-12.1,-.5,'#e9eef0'); hip(T,-8.4,8.4,-11.4,-3.4,7.4,1.5,'#a9503f');
  // balcony along the street
  box(-9.3,9.3,3.2,3.45,-2.2,-.7,'#dce8ec'); for (let i=0;i<4;i++) box(-9.3,9.3,3.62+i*.27,3.76+i*.27,-.8,-.72,i%2 ? '#f2f6f7' : deep); for (const x of [-9.1,-4.6,0,4.6,9.1]) { box(x-.14,x+.14,-.4,7.1,-.95,-.68,'#dfeaee'); }
  for (let i=0;i<6;i++) { const x = -7.8+i*3.1; pane(x-.75,x+.75,i%3 === 1 ? 3.5 : 4.3,i%3 === 1 ? 2.3 : 1.5,-2.14,.35); pane(x-.75,x+.75,i%3 === 1 ? .2 : 1,i%3 === 1 ? 2.3 : 1.5,-2.14,.35); }
  box(-6.4,1.2,3.5,4.62,-.7,-.6,white); sign('TRẠM Y TẾ PHƯỜNG 1',-6.2,1,3.62,.86,-.58,white,'#1f4d8f');
  // side towards Bà Triệu
  T.at(9.3,0,-6.8,Math.PI/2,() => { for (const x of [-2.6,1.7]) { box(x-.85,x+.85,4.1,5.95,0,.06,'#eef4f5'); pane(x-.72,x+.72,4.25,1.55,.08,.35); } box(-4.6,4.6,3.2,3.35,0,.05,deep); T.quad([-4.4,2.75,1.3],[4.4,2.75,1.3],[4.4,3.1,0],[-4.4,3.1,0],'#8c999e',{ kind: 'cut' }); for (const x of [-4.3,0,4.3]) T.beam([x,2.7,1.2],[x,3.05,0],.06,.06,'#6f7c82'); pane(-3,-1.4,.9,1.4,.05,.3); });
  // fence round the corner
  const f = { base: .55, col: '#9fc2cd', cap: '#d5e4e8', fence: 1.35, bay: 2.5, cell: () => pic.bars('#c3dbe2',11,6), post: { w: .36, h: .14, col: '#a9cad4', cap: '#dfeaed' } };
  run([[-10.2,.7],[9.8,.7]],f); run([[9.8,.7],[9.8,-11.3]],f);
  const flag = (l,r,b,t,col,text) => { box(l,r,b,t,.74,.78,col); if (text) sign(text,l+.1,r-.1,b+.1,(t-b)-.2,.8,col); };
  flag(-1.2,3.2,1.35,2,'#2a86c0'); flag(-1.6,3.4,.62,1.3,'#c2282d','PHÒNG CHỐNG SỐT XUẤT HUYẾT'); flag(4.4,6.9,.5,2,'#4a9ed0'); panel(4.8,6.5,.8,1.8,.8,'#eaf3f4'); T.at(9.84,0,-4,Math.PI/2,() => { panel(-2.6,0,.5,1.95,.05,'#e9efef'); panel(.6,2.8,.5,1.95,.05,'#5aa3c9'); });
  // benches, border sign
  for (const x of [-3.4,-.8,1.8,5]) { box(x-.75,x+.75,y+.42,y+.5,1.5,1.95,'#d9d6cc'); box(x-.75,x+.75,y+.55,y+.9,1.42,1.5,'#d9d6cc'); for (const s of [-.55,.55]) box(x+s-.07,x+s+.07,y-.2,y+.42,1.5,1.92,'#c9c5b9'); T.stop(x-.75,1.4,x+.75,1.4,x+.75,1.95,x-.75,1.95); }
  const q = land(5.4,3.4); T.at(5.4,q,3.4,Math.PI/2,() => { for (const x of [-.85,.85]) for (let i=0;i<5;i++) box(x-.045,x+.045,i*.5-.1,i*.5+.4,-.045,.045,i%2 ? '#f3f3f0' : '#c33330'); box(-1,1,1.7,2.9,-.04,.04,'#1f5fa8'); panel(-1,1,1.7,2.9,.05,'#ffffff',{ cell: kit.sign(['KHU VỰC BIÊN GIỚI BIỂN','SEA BOUNDARY AREA'],{ w: 320, h: 176, bg: '#1f5fa8', fit: .9 }), glow: .4 }); T.post(0,0,.9); });
  // 1056192346577557. Tường trắng và khung tròn xám sau trạm.
  run([[-58,-2],[-21,-2]],{...f,base:1.65,fence:.36,col:white,cap:white,
    post:{...f.post,col:white,cap:white}});
  const base=land(-18,-2);
  T.at(-18,base,-2,0,()=>{
    const arc=r=>Array.from({length:17},(_,i)=>[r*Math.cos(i*Math.PI/16),.72+r*Math.sin(i*Math.PI/16)]);
    box(-3,3,-.6,2.1,-.28,0,white);
    T.slab([...arc(2.9),...arc(2.5).reverse()],.02,.32,'#a5a8a6');
    T.stop(-3,-.28,3,-.28,3,.32,-3,.32);
  });
  return root;
};
