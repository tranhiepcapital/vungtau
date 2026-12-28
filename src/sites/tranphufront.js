import { street } from './streetfront.js';

// Mỗi tầng dùng chung ô cửa, cửa xếp và mái hiên cùng nằm trong vật liệu tường.
export function row(kit, shops, draw) {
  const T = street(kit), { box, panel, at } = T;
  const shutter = T.slats('#787b77','#414644',5);
  shops.forEach(([l,r,d,h,wall,z=0],i) => {
    const x=(l+r)/2, w=r-l;
    at(x,T.land(x,z),z,0,()=>{
      box(-w/2,w/2,-1,h,-d,0,wall);
      if(h>5) {
        panel(-w/2,w/2,4.3,h,.03,'#ffffff',{cell:T.window(wall,{rail:'#5d6263',glass:'#46636a'}),su:3.1,sv:3.5});
        box(-w/2,w/2,4.22,4.42,0,.7,wall);
      }
      panel(-w/2+.18,w/2-.18,0,3,.05,'#ffffff',{cell:shutter});
      draw(T,i,w/2);
    });
  });
  return T;
}

// Cùng hệ trục với strip, lấy cao độ riêng ở từng mặt tiền.
export function drawStrip(kit, draw) {
  const T = street(kit), { at, land, box, panel } = T;
  const [X,Z] = kit.site.at;
  kit.site.fronts.forEach(([x,z,a,w,d,h,col],i)=>{
    const r=w/2;
    at(x-X,h ? land(x-X,z-Z) : 0,z-Z,a,()=>{
      if (!h) T.drape([[-r,0],[r,0],[r,-d],[-r,-d]],.045,col);
      const house = () => {
        box(-r,r,-1,h,-d,0,col);
        panel(-r+.18,r-.18,0,3,.025,'#ffffff',{cell:T.slats('#667675','#404646',7)});
        panel(-r,r,3.6,h,.03,'#ffffff',{cell:T.window(col,{rail:'#617377'}),su:3.2,sv:3.6});
        // Hông nhà cũng có cửa sổ, không để mảng tường trơn quay ra đường.
        if(d>3) for(const s of [-1,1]) at(s*r,0,-d/2,s*Math.PI/2,()=>
          panel(-d/2+.8,d/2-.8,3.6,h,.03,'#ffffff',{cell:T.window(col,{rail:'#617377'}),su:4.4,sv:3.6}));
      };
      draw(T,i,r,house);
    });
  });
  return T.root;
}
