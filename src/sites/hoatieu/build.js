// 543086518586166: biển tròn, cổng mở. 1497225964293973: mái ngói và đài kính.
// Chiều cao và chiều sâu ước theo ảnh, phần chân tháp khuất sau mái.
import { tools } from '../nhathovungtau/build.js';

export default kit => {
  const { root, box, cyl, loft, panel, stop } = tools(kit, kit.site.turn);
  const blue = '#7899bb', ivory = '#eeeae1', iron = '#242d35';
  for (const [l,r] of [[-25,-3],[3,25]]) {
    box(l,r,-1,.36,-.3,0,blue);
    box(l,r,.36,1.04,-.24,-.05,ivory);
    box(l,r,1.04,1.98,-.18,-.1,iron);
    stop(l,-.4,r,-.4,r,.1,l,.1);
    for (let i=0;i<=5;i++) {
      const x=l+i*4.4, h=Math.abs(x)===3 ? 2.6 : 2.2;
      box(x-.19,x+.19,-.4,h,-.38,.08,blue);
      box(x-.25,x+.25,h,h+.1,-.44,.14,ivory);
    }
  }
  const cell = kit.paint(256,256,g => {
    g.beginPath(); g.arc(128,128,124,0,2*Math.PI);
    g.fillStyle='#15386a'; g.fill();
    g.strokeStyle=ivory; g.lineWidth=3; g.stroke();
    g.fillStyle=ivory; g.textAlign='center'; g.font='bold 28px sans-serif';
    g.fillText('TRẠM HOA TIÊU',128,118,214);
    g.fillText('VŨNG TÀU',128,156);
  });
  box(3.33,3.41,1,3.6,-.15,.02,iron);
  panel(2.56,4.18,2.42,4.04,.12,'#ffffff',{cell,kind:'cut'});
  box(1,21,-1,5.6,-29,-11,'#efd7aa');
  for (const x of [2,6,10,14,18]) box(x,x+1.8,.9,4,-11.1,-10.98,'#66382c');
  box(.55,21.45,5.5,5.85,-29.45,-10.55,ivory);
  loft([[.4,5.85,-10.4],[21.6,5.85,-10.4],[21.6,5.85,-29.6],[.4,5.85,-29.6]],
       [[10.9,12.4,-19.9],[11.1,12.4,-19.9],[11.1,12.4,-20.1],[10.9,12.4,-20.1]],'#b65e49');
  const drum = (a,b,r,t,color) => cyl(7.5,a,b,-43.5,r,t,16,color);
  drum(-1,35,3.25,3.25,'#93bdc6');
  for (let i=0;i<10;i++) {
    const a=i*Math.PI/5;
    cyl(7.5+3.24*Math.sin(a),0,35,-43.5+3.24*Math.cos(a),.12,.12,4,'#627f8a');
  }
  drum(35,36,4.9,5.1,'#c4b1a5');
  drum(36,39,4.8,4.8,'#849fac');
  drum(39,40,5.15,5,ivory);
  drum(40,41,5,1.1,'#aaa6a2');
  drum(41,44,1.1,.14,ivory);
  return root;
};
