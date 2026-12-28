// 937560334894645, 1497339027612478, 1192405008491059. Mái giật cấp, chóp tròn,
// hiên cột đôi và cổng vàng. Chiều sâu mái và mặt sau ước theo dấu nhà.
import { street } from '../streetfront.js';
export default kit => {
  const T = street(kit), { box, roof, panel, cyl, beam } = T;
  const edge = '#343c40', clay = '#bf5733', sand = '#cb905b', gold = '#bc8d3b';
  box(-6.2,6.2,-2,12.5,-25,-5,sand);
  const bay=kit.paint(96,96,g=>{
    g.fillStyle='#b67f54'; g.fillRect(-2,-2,100,100);
    g.fillStyle='#374039'; g.fillRect(14,40,68,48);
    g.beginPath(); g.arc(48,40,34,Math.PI,2*Math.PI); g.fill();
    g.strokeStyle='#ebc58b'; g.lineWidth=4; g.stroke();
    g.fillStyle='#40704f'; g.fillRect(0,66,96,24);
    g.fillStyle='#dbe2ca'; g.fillRect(0,65,96,4);
    for(let x=3;x<96;x+=9) g.fillRect(x,69,3,16);
  });
  for (const [y,w,b,f] of [[4.2,6.7,-25,-1.6],[8.4,6.6,-25,-2.6],[12.6,6.5,-25,-3.4]]) {
    panel(-6.2,6.2,y-4.2,y,-4.97,'#ffffff',{cell:bay,su:4.1,sv:4.2});
    T.at(-6.23,0,-15,-Math.PI/2,()=>panel(-10,10,y-4.2,y,0,'#ffffff',{cell:bay,su:4,sv:4.2}));
    for (const x of [-5.7,-1.9,1.9,5.7]) {
      if(y<5) {
        for(const dx of [-.23,.23]) cyl(x+dx,-.2,y,f-.68,.16,.16,6,'#e7d4ac',{open:true});
      } else box(x-.24,x+.24,y-4.3,y,f-.9,f-.44,sand);
      box(x-.35,x+.35,y-.53,y,f-1,f-.34,edge);
    }
    if(kit.small && y<12) box(-w,w,y-.18,y+.15,b,f,clay);
    else roof(-w,w,b,f,y,1.65,clay,{inset:2,under:edge});
    for (const x of [-4,0,4]) {
      const z=f-.15;
      for (const s of [-1,1]) {
        beam([x,y+1.35,z],[x+s*2,y,z],2.6,.22,clay);
        beam([x,y+1.32,z+1.32],[x+s*2,y,z+1.32],.19,.28,edge);
      }
    }
  }
  box(-3,3,13,16,-17,-10,sand);
  panel(-3,3,13.4,15.9,-9.96,'#ffffff',{cell:bay,su:3,sv:2.5});
  roof(-3.7,3.7,-18,-9,16,1.6,clay,{inset:3,under:edge});
  cyl(0,17.4,18,-13.5,1.45,1.26,8,'#e5d7b1',{open:true});
  cyl(0,18,18.65,-13.5,1.26,.32,8,'#628364');
  T.flag(0,18.56,-13.5,3.6,false);
  const gate = kit.paint(128,160,g=>{
    g.fillStyle='#72512d'; g.fillRect(-2,-2,132,164);
    g.strokeStyle=gold; g.lineWidth=4;
    for(let x=6;x<128;x+=12) g.strokeRect(x,4,6,152);
    for(const y of [40,115]) for(const r of [20,27,32]) {
      g.beginPath(); g.arc(64,y,r,0,2*Math.PI); g.stroke();
    }
  });
  box(-6.4,6.4,-.6,.55,-.3,0,'#659477');
  for(const x of [-6.2,-4.2,-.4,2.8,6.2]) box(x-.21,x+.21,-.5,3.25,-.4,.1,'#eee9d8');
  panel(-6.2,6.2,.1,3.1,.02,'#ffffff',{cell:gate,su:1.8,sv:3});
  roof(-6.5,6.5,-.85,.45,3.1,.4,clay);
  for(const s of [-1,1]) beam([-2.3,4.6,0],[-2.3+s*2.35,3.3,0],1.6,.3,edge);
  T.at(-6.45,0,-2.7,-Math.PI/2,()=>{
    box(-2.3,2.3,-.6,1.1,-.22,0,'#619277');
    panel(-2.3,2.3,1.1,2.6,.02,'#ffffff',{cell:T.bars('#eeeeea'),kind:'cut',su:1.5});
  });
  T.stop(-6.4,-.4,6.4,-.4,6.4,.1,-6.4,.1);
  return T.root;
};
