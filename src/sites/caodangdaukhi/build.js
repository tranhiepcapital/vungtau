// 1112940683871557, 474204805111607. Sảnh xám sâu, kính xanh, bia đá vuông
// góc đường. Lặp cửa sổ ở các tầng trên khuất ảnh.
import { street } from '../streetfront.js';
export default kit => {
  const T=street(kit), {box,panel,sign,at}=T, grey='#343f50', beige='#d1bc99', blue='#1c4264';
  // Sân đậu xe bám theo lề dốc, chừa bia và lối vào sảnh.
  const apron=kit.site.paved[0];
  T.drape([0,2,4,6].map(i=>T.local(apron.slice(i,i+2))),.055,'#98979b',{su:4});
  at(2,T.land(2,-15),-15,0,()=>{
    box(-8,8,-2,29.7,-17,0,'#e1e4e3');
    const band=T.window('#dae0df',{glass:'#7498ac',w:.94,h:.54,frame:'#ccd5d8'});
    panel(-8,8,0,29.6,.02,'#ffffff',{cell:band,su:3.2,sv:3.7});
    at(8.03,0,-8.5,Math.PI/2,()=>panel(-8.5,8.5,0,29.6,0,'#ffffff',{cell:band,su:4,sv:3.7}));
    box(-5,5,8.4,29,-.1,.8,grey);
    panel(-4.85,4.85,8.6,28.8,.83,'#ffffff',{cell:T.window('#234778',{glass:'#22497c',frame:'#7793ad',w:.95,h:.78}),su:2.4,sv:3.4});
    box(-6.7,8,4.8,5.65,0,3.4,grey);
    for(const x of [-6.4,7.7]) box(x-.3,x+.3,-.5,5,0,3.4,grey);
    T.pane(-7,7,0,4.6,.12);
  });
  at(-1,T.land(-1,0),0,Math.PI/2,()=>{
    box(-4.4,4.4,-.7,4,-.22,.22,beige);
    sign('TRƯỜNG CAO ĐẲNG',-1.8,4,2.4,.55,.24,beige,blue);
    sign('DẦU KHÍ',-.5,2.7,1.7,.57,.24,beige,blue);
    sign('PETROVIETNAM COLLEGE',-1.8,4,1.15,.36,.24,beige,blue);
    sign('PV COLLEGE',-4,-2.1,1.8,.35,.24,beige,'#a71922');
    panel(-3.65,-2.45,2.26,3.61,.24,'#ffffff',{cell:kit.paint(96,110,g=>{
      g.fillStyle=beige;g.fillRect(-2,-2,100,114);
      g.fillStyle='#b51a27';g.beginPath();g.moveTo(52,3);g.bezierCurveTo(53,40,90,52,50,90);
      g.bezierCurveTo(4,68,37,45,30,28);g.lineTo(45,44);g.fill();
      g.fillStyle=blue;g.fillRect(6,90,84,10);
    })});
    box(-4.5,4.5,-.3,.4,.22,1,'#aeaa96');
  });
  T.stop(-1.22,-4.5,0,-4.5,0,4.5,-1.22,4.5);
  return T.root;
};
