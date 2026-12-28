// (Nov 2024, from the south): sky-blue flared lattice, triangular public notices,
// coastal illustration, yellow hedge and striped curb, grey pylon behind.
// Estimated billboard size and placement, planting and brace pattern.
// Pylon belongs to tuong-dai-dau-khi. Its old low scenic sign remains below this one.
// Only two legible faces reproduced. North side plain, small citations omitted.
import { tools } from '../nhathovungtau/build.js';

export default kit => {
  const T=tools(kit), {box,beam,at,panel,land}=T, {edge}=kit.site;
  const blue='#549aba', pale='#83c6dc', white='#ffffff', fine={fine:true};
  const coast=kit.paint(960,510,(g,w,h)=>{
    const sky=g.createLinearGradient(0,0,0,h);
    sky.addColorStop(0,'#abdff7'); sky.addColorStop(.55,'#effaff'); sky.addColorStop(1,'#45bade');
    g.fillStyle=sky;g.fillRect(-2,-2,w+4,h+4);
    g.fillStyle='#5094ad';g.beginPath();g.moveTo(0,318);
    for(let i=0;i<=96;i++) g.lineTo(i*10,333-43*Math.sin(i*.083)**2-13*kit.random());
    g.lineTo(w,378);g.lineTo(0,345);g.fill();
    for(let i=0;i<240;i++){
      const x=kit.random()*w,y=332+kit.random()*55+Math.sin(x*.01)*20;
      g.fillStyle=i%3?'#d9f2ef':'#86b3c3';g.fillRect(x,y,10,kit.random()*28);
    }
    g.strokeStyle=white;g.lineWidth=7;g.beginPath();g.moveTo(0,378);g.bezierCurveTo(230,354,650,517,960,381);g.stroke();
    g.font='bold 54px Arial';g.fillStyle='#bc613c';g.textAlign='center';
    ['PHÁT TRIỂN THÀNH PHỐ VŨNG TÀU','THÀNH TRUNG TÂM DU LỊCH','CHẤT LƯỢNG CAO, ĐẲNG CẤP QUỐC TẾ'].forEach((s,i)=>g.fillText(s,480,76+68*i,884));
  });
  const digital=kit.paint(900,400,g=>{
    g.fillStyle='#155692';g.fillRect(-2,-2,904,404);g.textAlign='center';
    g.fillStyle='#f6988a';g.font='bold 76px Arial';g.fillText('CHUYỂN ĐỔI SỐ',450,104);
    g.fillStyle='#fff6be';g.font='bold 43px Arial';
    g.fillText('LÀ DÙNG CÔNG NGHỆ SỐ ĐỂ THAY ĐỔI',450,180,825);
    g.fillText('TRẢI NGHIỆM NGƯỜI DÙNG',450,238);
    for(let i=0;i<22;i++){
      g.strokeStyle=i%2?'#48c4e4':'#b1f6ff';g.beginPath();
      g.moveTo(0,320+i*4);g.bezierCurveTo(270,428-i*4,610,280+i*6,900,356+i*2);g.stroke();
    }
  });
  // Curb segments and clipped planting follow the outside of the island.
  const bed=T.plan(edge,-.6,.24,'#57913e');
  const pos=bed.geometry.attributes.position;
  for(let j=0;j<pos.count;j++) pos.setY(j,pos.getY(j)+land(pos.getX(j),pos.getZ(j)));
  let stripe=0;
  edge.forEach(([x,z],i)=>{
    const [u,v]=edge[(i+1)%edge.length], n=Math.ceil(Math.hypot(u-x,v-z)/1.45);
    for(let k=0;k<n;k++){
      const t=(k+.5)/n, a=x+(u-x)*t,b=z+(v-z)*t;
      at(a,land(a,b),b,Math.atan2(z-v,u-x),()=>{
        const r=Math.hypot(u-x,v-z)/n/2;
        box(-r,r,-.14,.29,-.12,.14,stripe++%2?'#bc563b':'#f1eee4');
        if(i===0&&k<2) return;
        box(-r,r,.22,.49,.16,1.26,'#568533');
      });
    }
  });
  T.stop(...edge.flat());
  // Square truss, horizontal ties and crossed diagonals.
  function lattice(y0,levels,col,width) {
    for(let i=1;i<levels.length;i++){
      const [a,r]=levels[i-1],[b,s]=levels[i];
      for(let j=0;j<4;j++) at(0,y0,0,j*Math.PI/2,()=>{
        beam([-r,a,r],[-s,b,s],width,width,col);
        beam([-s,b,s],[s,b,s],width*.74,width*.74,col);
        for(const d of [-1,1]) beam([d*r,a,r],[-d*s,b,s],width*.52,width*.52,col);
      });
    }
  }
  at(4.6,land(4.6,2.4),2.4,-.11,()=>{
    lattice(0,[[0,1.07],[2.4,1],[5,.95],[8.6,1]],blue,.22);
    for(let j=0;j<4;j++) at(0,0,0,j*Math.PI/2,()=>{
      for(const d of [-1,1]){
        beam([d*2.9,.27,2.9],[d*1.05,1.04,1.05],.21,.21,pale);
        beam([d,5,1],[d*3.2,8.6,3.2],.16,.16,pale);
      }
    });
    const radius=3.45, half=radius*Math.sqrt(3);
    for(const [i,cell] of [coast,digital,null].entries()) at(0,0,0,(i-1)*Math.PI*2/3+Math.PI/3,()=>{
      box(-half,half,8.55,14.85,radius-.17,radius,blue);
      if(cell) panel(-half+.06,half-.06,8.62,14.8,radius+.02,white,{cell,glow:.46});
      for(let j=-2;j<=2;j++) beam([0,8.59,0],[j*half/2,8.59,radius],.14,.14,blue);
    });
    T.cyl(0,14.78,14.95,0,6.9,6.9,3,blue);
    box(-.92,.92,14.95,15.55,-.92,.92,pale);
    T.cyl(0,15.55,16.1,0,1.57,0,4,pale,{from:Math.PI/4});
  });
  // 843177561053375. Hiên quán sát cạnh xéo của nhà bản đồ.
  // Độ sâu bạt ước lượng. Không đọc được chữ dưới tán.
  at(29.94,land(29.94,-208.88),-208.88,1.185,()=>{
    box(-6,6,-.25,3.3,0,.13,'#bdb29d');
    for (const x of [-5.7,-1.8,2.1]) {
      box(x,x+3.5,0,2.94,.13,.18,'#353b36');
      box(x,x+.09,0,3.15,1.42,1.51,'#77776b');
    }
    box(-6.15,6.15,3.03,3.19,0,1.6,'#606652');
    box(-6.15,6.15,2.72,3.03,1.54,1.6,'#87473b');
  });
  return T.root;
};
