// with blue fascia and dark window, green Vietcombank and blue VIB ATM, pale
// piers on dark plinth and spiked ironwork. OSM and tile 8_11 for alignment.
// Inferred opening width, booth depth, opposite pier and short return fence.
// Gate centre out of frame. No evidence for an overhead sign at this entrance.
// Photos of GA HÀNG KHÔNG show the separate terminal inside the grounds.
import { tools } from '../nhathovungtau/build.js';

export default kit => {
  const T=tools(kit,kit.site.turn), {box,panel,at,land}=T;
  const cream='#f5e6b7', stone='#464644', white='#ffffff', green='#164e40', blue='#184695';
  const fine={fine:true}, glass={kind:'gloss',glow:.24};
  const booth=()=>{
    box(-8.4,-3.75,-.8,3.1,-9,-.2,cream);
    box(-8.5,-3.65,-.75,.36,-9,-.15,stone);
    box(-8.85,-3.3,3,3.17,-9.42,.45,white);
    box(-8.86,-3.29,3.17,3.68,-9.43,.46,blue);
    for(const [x,z,a,w] of [[-6.1,-.18,0,3.8],[-3.74,-4.4,Math.PI/2,6.4]]){
      at(x,0,z,a,()=>{
        box(-w/2,w/2,1,2.75,-.04,.08,white);
        for(let i=0;i<4;i++) panel(-w/2+i*w/4+.05,-w/2+(i+1)*w/4-.05,1.08,2.67,.09,'#223439',glass);
        box(-w/2,w/2,.95,1.04,.06,.23,cream,fine);
      });
    }
  };
  booth();
  const atm=(x,z,w,h,col,title)=>{
    at(x,land(x,z),z,0,()=>{
      box(-w/2,w/2,-.6,h,-3,0,cream);
      box(-w/2,w/2,.1,h,0,.23,col);
      box(-w/2,w/2,h-.62,h,0,1,col);
      panel(-w/2,w/2,h-.61,h,.015+1,white,{cell:kit.sign(title,{bg:col}),glow:.9});
      for(const s of [-1,1]) box(s*(w/2-.12)-.13,s*(w/2-.12)+.13,0,h-.5,.21,.88,col);
      panel(-w/2+.25,w/2-.25,.12,h-.65,.24,'#557274',glass);
      box(-.5,.5,.13,1.94,.25,.59,'#9caeaa');
      panel(-.39,.39,1,1.76,.6,'#1b2933');
      panel(-.31,.31,1.23,1.65,.61,'#6d9eab',{glow:.7});
      box(-.36,.36,.88,1,.61,.78,stone,fine);
      box(-w/2,w/2,-.3,.15,0,1.26,'#bcb7a9');
      T.stop(-w/2,-3,w/2,-3,w/2,.85,-w/2,.85);
    });
  };
  atm(-10.4,.02,3.25,3.85,green,'Vietcombank');
  atm(-14,-.35,2.35,3.12,'#1862b4','VIB   ATM   VIB');
  const pier=(x,z,y)=>{
    box(x-.21,x+.21,y-.8,y+2.52,z-.22,z+.22,cream);
    box(x-.25,x+.25,y+2.52,y+2.66,z-.25,z+.25,white);
    T.post(x,z,.23);
  };
  function run(x,n,step) {
    for(let i=0;i<n;i++){
      const a=x+step*i,b=a+step,y=land((a+b)/2,0);
      pier(a,0,y);
      box(a,b,y-.7,y+.44,-.14,.14,stone);
      box(a,b,y+.44,y+.55,-.17,.17,cream);
      for(const h of [.72,1.95,2.23]) box(a,b,y+h,y+h+.064,-.05,.05,stone);
      for(let j=1;j<22;j++){
        const p=a+step*j/22;
        box(p-.026,p+.026,y+.53,y+2.35,-.03,.03,'#313a3b');
        T.cyl(p,y+2.35,y+2.53,0,.057,0,4,stone,fine);
      }
      T.stop(a,-.16,b,-.16,b,.16,a,.16);
    }
    pier(x+n*step,0,land(x+n*step,0));
  }
  run(-47.35,8,4);
  run(4,3,3.8);
  pier(-3.65,0,0);
  kit.lamp(-6,3,.36,5);
  return T.root;
};
