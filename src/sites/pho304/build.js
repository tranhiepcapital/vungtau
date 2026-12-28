// 1398819557927773, 1041596084780207, 940654864688757.
// Ước lượng bề ngang từng căn và độ lùi cổng. Không đọc được tên tiệm.
import {tools} from '../nhathovungtau/build.js';
export default kit=>{
  const T=tools(kit),{panel,box}=T,{houses,at,turn,corner,gate}=kit.site;
  const place=(p,f)=>{
    const x=p.at[0]-at[0],z=p.at[1]-at[1];
    T.at(x,kit.land(x,z),z,p.turn,f);
  };
  T.at(0,0,0,turn,()=>{
    for(let i=0;i<4;i++){
      const x=i*4.0-8,{h,wall}=houses[i];
      box(x,x+4.0,-.5,h,-10,0,wall);
      panel(x+.22,x+3.78,.1,3.2,.03,'#37444a');
      box(x,x+4.0,3.12,4.12,0,.32,['#c72528','#eac167','#f6f0db','#be863d'][i]);
      for(let y=4.4;y+2<h;y+=3.1){
        panel(x+.7,x+3.6,y,y+2.1,.04,'#587277');
        box(x+.15,x+3.94,y-.2,y,0,.65,'#fbf4e4');
        for(let j=1;j<=9;j++) panel(x+j*.42,x+j*.42+.05,y,y+.82,.63,'#57544c');
        panel(x+.2,x+4.1,y+.8,y+.88,.63,'#57544c');
      }
    }
  });
  place(corner,()=>{
    box(-6,6,-.5,12,-7,0,'#edf1eb');
    for(let y=0;y<12;y+=4){
      panel(-5.6,5.6,y+.35,y+3.5,.02,'#7da5a3');
      for(let x=-4;x<6;x+=2) panel(x,x+.16,y+.35,y+3.5,.04,'#ffffff');
      box(-6,6.2,y+3.55,y+4,0,.45,'#58b8a6');
      T.at(6.01,0,0,Math.PI/2,()=>{
        panel(.4,6.6,y+.6,y+3.4,0,y===8?'#2763a0':'#86aead');
        panel(0,7,y+3.55,y+4,.02,'#58b8a6');
      });
    }
  });
  // 1041596084780207: rào song thoáng thay mảng tường kín phía trước sân.
  place(corner,()=>{
    box(6,18,-.45,.63,-.35,-.16,'#d9d6bd');
    for(let i=6;i<=18;i+=3) box(i-.12,i+.12,0,2.3,-.4,-.1,'#dcd8c9');
    for(let i=6;i<18;i+=.24) panel(i,i+.04,.63,2.1,-.16,'#626966',{fine:true});
    panel(6,18,2,2.1,-.14,'#676e68');
    T.stop(6,-.35,18,-.35,18,-.16,6,-.16);
  });
  place(gate,()=>{
    for(const x of [-4,0,4]){
      box(x-.28,x+.28,-.4,3.65,-.55,0,'#579fb5');
      T.post(x,-.25,.3);
    }
    for(const x of [-4,0,4]) T.beam([x,3,0],[x,3.58,1],.1,.1,'#184358',{fine:true});
    box(-4.4,4.4,3.55,3.8,-3,1.05,'#19485a');
    // Ba đèn vàng ngang đường, không có chữ đủ rõ trên bảng phía sau.
    T.beam([4,3.6,0],[4,6.2,0],.14,.14,'#80898a');
    T.beam([4,6.2,0],[4,6.2,10],.12,.12,'#80898a');
    for(const z of [5,7.5,10]){
      box(3.84,4.16,5.93,6.47,z-.26,z+.26,'#40494b');
      box(4.16,4.19,6.02,6.38,z-.18,z+.18,'#e5a238',{fine:true});
    }
    box(-4,0,-.4,.7,-.32,-.1,'#559cb0');
    for(let i=1;i<23;i++) panel(-4+i*.17,-3.89+i*.17,.7,3.2,-.12,'#6cbcd0');
    T.stop(-4,-.32,0,-.32,0,-.1,-4,-.1);
  });
  return T.root;
};
