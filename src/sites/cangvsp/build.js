// trụ có chụp sẫm. Ước lượng chiều cao và đoạn tường khuất sau góc đường.
import { tools } from '../nhathovungtau/build.js';

export default kit => {
  const T = tools(kit,kit.site.turn), {box, panel, at, land} = T;
  const cream = '#eee1bb', stone = '#292e36', fine = {fine:true};
  box(-11.4,-2.8,-.4,5.7,-10.4,-5,cream);
  box(-11.8,-2.4,5.6,5.9,-10.8,-4.6,'#fff4d7');
  const a=[-11.8,5.9,-4.6], b=[-2.4,5.9,-4.6], c=[-2.4,5.9,-10.8], d=[-11.8,5.9,-10.8];
  const l=[-8.8,7.35,-7.7], r=[-5.4,7.35,-7.7];
  T.tris([[a,b,r],[a,r,l],[b,c,r],[c,d,l],[c,l,r],[d,a,l]].flat().map(p=>T.V(...p)),'#a97468');
  for (const x of [-10.8,-9.3,-7.8]) panel(x,x+1.2,3,5.4,-4.98,'#54666a');
  for (const s of [-1,1]) {
    const x=s*4.9;
    box(x-.8,x+.8,-.5,6,-1.6,0,'#f2f1e9');
    box(x-.9,x+.9,5.8,7,-1.7,.1,stone);
    panel(x-.35,x+.35,.4,5.45,.02,'#929794',fine);
    T.stop(x-.8,-1.6,x+.8,-1.6,x+.8,0,x-.8,0);
  }
  box(-22,-5.7,-.6,2.4,-.5,-.1,cream);
  box(-20,-11,-.4,3.35,-.65,.12,stone);
  panel(-19.85,-11.15,1,3,.14,'#ffffff',{cell:kit.sign('CẢNG VIETSOVPETRO',{bg:stone,fg:'#f3d89b'})});
  T.stop(-22,-.6,-5.7,-.6,-5.7,.1,-22,.1);
  // 733949222918399, 1123491289811658, 1022145283418865.
  // Ô vòm hồng, đoạn gần 17 có song xanh. Nhịp và vị trí cây ước lượng.
  const arch=kit.paint(192,144,g=>{
    g.fillStyle='#edcc79'; g.fillRect(-2,-2,196,148);
    g.fillStyle='#b67468'; g.beginPath(); g.moveTo(15,124);
    g.lineTo(15,38); g.quadraticCurveTo(96,-18,177,38);
    g.lineTo(177,124); g.fill();
    g.fillStyle='#a45e51'; g.fillRect(0,136,192,8);
  });
  for(const {x,z,length,angle,grille} of kit.site.runs){
    at((x-1429)*Math.cos(.753)-(z+5670)*Math.sin(.753),0,
      (x-1429)*Math.sin(.753)+(z+5670)*Math.cos(.753),angle-kit.site.turn,()=>{
      const n=Math.round(length/4), w=length/n;
      for(let i=0;i<n;i++){
        const l=i*w,r=l+w,y=land(l+w/2,0);
        box(l-.03,r+.03,y-.65,y+(grille?.82:3),-.28,0,'#edcc79');
        if(grille){
          panel(l,r,y,y+.61,.02,'#a34f45');
          for(let j=1;j<12;j++) panel(l+j*w/12,l+j*w/12+.065,y+.8,y+2.85,0,'#365551');
          box(l,r,y+2.83,y+3,-.24,0,'#edcc79');
        }else panel(l,r,y,y+2.97,.02,'#ffffff',{cell:arch});
        box(l-.13,l+.13,y-.45,y+3.12,-.35,.12,'#f4d782');
      }
      T.stop(0,-.3,length,-.3,length,.1,0,.1);
    });
  }
  // 681000628099960, 1022145283418865. Tọa độ chân cẩu sau tường ước từ hai hướng.
  const place=(x,z,f)=>{
    const c=Math.cos(.753),s=Math.sin(.753);
    const u=(x-1429)*c-(z+5670)*s,v=(x-1429)*s+(z+5670)*c;
    at(u,land(u,v),v,0,f);
  };
  place(1468,-5682,()=>{
    box(-.12,.12,-.4,6.7,-.12,.12,stone);
    T.post(0,0,.16);
    T.beam([0,6.5,0],[0,6.7,5],.17,.17,stone);
    at(0,0,4.8,Math.PI/2,()=>{
      box(-.35,.35,5.52,7.15,-.22,.09,stone);
      for(let i=0;i<3;i++) panel(-.2,.2,5.61+i*.51,6+i*.51,.11,i?'#253638':'#55b8a3');
    });
  });
  place(1468,-5651,()=>{
    for(let i=0;i<9;i++) box(-.09,.09,i*.69,i*.69+.69,-.09,.09,i%2?cream:'#b53234');
    T.post(0,0,.1);
  });
  for(const [x,z,h] of [[1370,-5702,34],[1498,-5806,31]]){
    place(x,z,()=>{
      const gold='#c49853';
      box(-1,1,0,9,-1,1,'#858a83');
      for(const d of [-.7,.7]) T.beam([d,9,0],[d-10,h,0],.22,.25,gold);
      for(let i=0;i<10;i++){
        const pt=j=>[-j+(j%2?.7:-.7),9+(h-9)*j/10,0];
        T.beam(pt(i),pt(i+1),.12,.12,gold,fine);
      }
      T.beam([-10,h,0],[-10,h-13,0],.09,.09,stone,fine);
      box(-10.25,-9.75,h-14,h-13,-.3,.3,stone,fine);
    });
  }
  place(1575,-5807,()=>{
    for(let i=-12;i<=12;i+=6){
      box(i-.14,i+.14,0,10,-.15,.15,stone);
      if(i<12) T.beam([i,3,0],[i+6,10,0],.17,.17,stone,fine);
    }
    box(-12,12,9.8,10.16,-4,.4,'#606d75');
  });
  return T.root;
};
