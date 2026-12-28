// 564587449595634, 598577532590860, 1084350679859791, 1202597607487405, 1081644573174601.
// Dãy cửa cuốn, biển xanh trắng và quầy xám đối diện. Cây ở mũi tàu trong
// street_trees. Chỉ đọc được phần đầu của biển đỏ, biển đường để trống.
import { shops } from './plan.js';
import { row } from '../tranphufront.js';
export default kit => {
  const T=row(kit,shops,({sign,box,panel},i,r)=>{
    if(i===0) {
      sign('DŨ HƯNG',-r,r,3.32,.92,.78,'#e5b137','#992842');
      box(-r,r,2.86,3,0,1.16,'#819f8e');
    }
    if(i===1) {
      sign('THẮNG LỢI',-r,r,3.2,1,.77,'#902035','#fbd764');
      box(-r,r,2.82,3,0,1.3,'#d9d6c9');
    }
    if(i===2) {
      box(-r,r,2.85,3,0,.9,'#188270');
      for(let x=-r;x<r;x+=.32) panel(x,x+.13,2.7,3,.92,'#ebebdf');
    }
    if(i===3) {
      panel(-r,r,0,3,.08,'#292d30');
      sign('KAROFI',-r,-r+2.6,3,2.06,.84,'#1463a2');
      sign('CỬA HÀNG MÁY LỌC NƯỚC',-r+2.6,r,4.44,.62,.84,'#e5ecef','#275789');
      sign('ĐẠI DƯƠNG',-r+2.6,r,3,1.44,.84,'#e5ecef','#16629b');
      box(-r,r,2.68,3,0,.82,'#b51b36');
    }
  });
  const {box,panel,local,at,cyl}=T;
  const p=kit.site.houses.at(-1).ring, ends=[];
  for(let i=0;i<p.length;i+=2) ends.push(p.slice(i,i+2));
  const ground=T.land(...local(ends[0]));
  for(let i=0;i<4;i++) T.on(ends[(i+1)%4],ends[i],(l,r)=>{
    panel(l,r,-1,4.3,0,'#b6b1a9');
    if(i===3 || i===0) {
      panel(l+.2,r-.2,0,2.45,.05,'#373433');
      box(l,r,2.4,2.58,0,.54,'#74736f');
      panel(l+.1,r-.1,2.58,3.45,.08,'#e2e4de');
      panel(l+.1,r-.1,2.58,2.82,.1,'#649b9b');
    }
  },ground);
  const roof=ends.map(q=>local(q));
  T.quad(...roof.slice().reverse().map(([u,v])=>[u,ground+4.3,v]),'#88837d');
  const [x,z]=local([-1362.5,-4319.7]);
  at(x,T.land(x,z),z,-.35,()=>{
    for(let i=0;i<7;i++) cyl(0,i*.4,(i+1)*.4,0,.055,.055,5,i%2?'#f2f1e8':'#ae2635');
    at(0,2.75,0,0,()=>{
      T.put(new kit.THREE.CircleGeometry(.43,16),'#b62334');
      T.put(new kit.THREE.CircleGeometry(.35,16).translate(0,0,.01),'#224388');
      T.beam([-.26,-.26,.03],[.26,.26,.03],.06,.07,'#bd2438');
    });
    box(1,1.08,0,3.25,-.04,.04,'#92999c');
    panel(.5,1.6,2.85,3.26,.05,'#277cad');
    T.post(0,0,.08);
  });
  return T.root;
};
