// Ước lượng mép trên. Không chép phần chữ xanh lam khó đọc.
import { tools } from '../nhathovungtau/build.js';
import { logoCell } from '../logo.js';
export const logos = ['ankhang-full-w'];

export default kit => {
  const T=tools(kit), {box,panel}=T;
  // Cùng ngã tư, biển trắng ở trên biển xanh của tiệm nệm đối diện.
  T.at(23.3,kit.land(23.3,-41.7),-41.7,.585,()=>{
    box(-5.4,5.4,5.2,6.18,0,.24,'#e8ecea');
    panel(-5.36,5.36,5.22,6.16,.26,'#ffffff',{
      cell:kit.sign('NỆM VIỆT HÀN',{bg:'#fafafa',fg:'#235fa2',w:768,h:72})
    });
  });
  // Nhà góc thấp, biển Hoàng Phát nằm sát chân biển lớn.
  const {houses,at,turn}=kit.site;
  const ring=houses[0].ring;
  T.plan(ring.flatMap((v,i)=>i%2?[]:[[v-at[0],ring[i+1]-at[1]]]),-.5,3.7,'#dededa');
  T.at(-5.15,0,.65,turn,()=>{
    panel(-4.1,4.1,.06,2.82,.07,'#415758');
    panel(-4.1,.2,2.82,3.68,.09,'#ffffff',{
      cell:kit.sign('HOÀNG PHÁT',{bg:'#f6f4ef',fg:'#bd3935'})
    });
  });
  T.at(-2.95,0,1.8,-2.32,()=>{
    const green='#14764c';
    box(-3.1,3.1,.05,3.42,.55,.66,'#233438');
    box(-3.05,3.05,3.18,3.39,.6,1.32,'#17463e');
    for(const x of [-3,0,3]) panel(x-.07,x+.07,.1,3.18,.69,'#699183',{fine:true});
    box(-3.12,3.12,3.55,8.3,.08,.55,green);
    box(-3.12,3.12,8.3,12.1,.08,.55,'#52b56e');
    panel(-3.08,3.08,4.7,8.24,.57,'#ffffff',{
      cell:logoCell(kit,'ankhang-full-w',['NHÀ THUỐC','AN KHANG'],{bg:green,w:512,h:294,fill:[.94,.8]})
    });
    for(let i=0;i<5;i++) panel(-2.98+i*1.2,-1.87+i*1.2,3.78,4.42,.57,'#dfebc2',{fine:true});
    for(let i=0;i<3;i++) box(3.12,3.17,3.6,12.1,.1+i*.14,.16+i*.14,'#36995a',{fine:true});
  });
  return T.root;
};
