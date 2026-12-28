// 530427893300345, 1952531431914096. Cột thu phát và mạch gạch ước lượng.
import { along, gate } from '../tpnorthbuild.js';
export default kit => {
  let brick;
  return along(kit,(T,k,l,r)=>{
    if(k==='antenna'){
      T.cyl(0,-.4,14,0,.26,.11,7,'#888d8f');
      for(const s of [-1,1]){
        T.box(.47*s-.14,.47*s+.14,11.4,13.4,-.15,.15,'#afb1af');
        T.box(-.55,.55,12+s*.42,12.14+s*.42,-.06,.06,'#818589',{fine:true});
      }
      T.post(0,0,.26);
    } else if(k==='wood') gate(T,l,r);
    else {
      brick??=kit.paint(128,96,g=>{
        g.fillStyle='#858588'; g.fillRect(-3,-3,134,102);
        g.fillStyle='#e6e4df';
        for(let y=0;y<96;y+=12) for(let x=-32;x<128;x+=32) g.fillRect(x+(y%24?16:0),y,30,10);
      });
      T.box(l,r,-.6,2.94,-.28,0,'#afaaa5');
      T.panel(l,r,-.4,2.94,.03,'#ffffff',{cell:brick,su:1.65,sv:1.35});
      T.stop(l,-.28,r,-.28,r,0,l,0);
    }
  });
};
