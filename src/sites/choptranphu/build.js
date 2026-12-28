// 1085522563071951. Chóp ngói giữa, hai cánh thấp, cửa nâu. Mặt sau ước tính.
import { street } from '../streetfront.js';
export default kit=>{
  const T=street(kit), {box,roof,panel,at}=T, ochre='#edbd83', tile='#ba593b';
  const window=T.window(ochre,{glass:'#503c36',frame:'#e4be88',w:.62,h:.56,rail:'#87553e'});
  for(const [l,r,h] of [[-7,-3,9],[-3,3,12],[3,7,8]]) {
    box(l,r,-1,h,-12,0,ochre);
    panel(l,r,0,h,.03,'#ffffff',{cell:window,su:3,sv:4});
    // Bốn mặt mái dùng chung ô ngói, tránh chia nhỏ hai sườn dài.
    const a=l-.22,b=r+.22,y=h+1.75, left=[a+1.7,y,-6], right=[b-1.7,y,-6];
    const p=[a,h,.36],q=[b,h,.36],u=[a,h,-12],v=[b,h,-12];
    for(const corners of [[p,q,right,left],[v,u,left,right],[u,p,left,left],[q,v,right,right]])
      T.quad(...corners,tile,{cell:T.tile});
    box(l,r,4,4.27,0,.95,'#f3cd90');
    panel(l,r,4.27,5.27,.94,'#ffffff',{cell:T.bars('#70482e'),kind:'cut',su:1.9});
    if(l!==-3) T.cyl((l+r)/2,h+.4,h+3,-2.1,2.65,.02,4,tile,{open:true});
  }
  at(-7.03,0,-6,-Math.PI/2,()=>panel(-6,6,0,9,0,'#ffffff',{cell:window,su:3,sv:3}));
  T.cyl(0,12,13.1,-2,3.4,2,8,tile,{open:true});
  T.cyl(0,13.1,15.6,-2,2,2,8,ochre,{open:true});
  for(let i=0;i<8;i++){
    const a=(i+.5)*Math.PI/4;
    at(1.87*Math.sin(a),0,-2+1.87*Math.cos(a),a,()=>panel(-.46,.46,13.45,15.28,0,'#634233'));
  }
  T.cyl(0,15.6,18.9,-2,2.65,.03,8,tile);
  at(-7.04,0,-6,-Math.PI/2,()=>{
    box(-6,6,4,4.26,0,.8,ochre);
    panel(-6,6,4.26,5.26,.8,'#ffffff',{cell:T.bars('#70482e'),kind:'cut',su:2});
    roof(-6,6,-.1,1.1,7.3,.74,tile,{inset:.8});
  });
  box(-7,7,3.15,3.38,0,1.2,'#9a5038');
  // Lam bê tông đối diện, phía trước khối nhà I264.
  const p=[-1938.11,-5095.05], q=[-1943.71,-5102.73];
  T.on(p,q,(l,r)=>{
    panel(l,r,3.6,10.9,0,'#ffffff',{cell:T.window('#aaa198',{glass:'#79584d',frame:'#ece9e6',w:.8,h:.7}),su:3.2,sv:3.65});
    for(const x of [l,l/3,r/3,r]) box(x-.11,x+.11,3.5,11.4,0,.33,'#e4e2df');
    for(const y of [3.5,10.95]) box(l,r,y,y+.38,0,.39,'#dbd9d4');
  },T.land(...T.local(p)));
  return T.root;
};
