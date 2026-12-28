// 1317853166251369, 938268191513726, 1482131365818687, 1749724209742823, 858943259451687.
// Biển dọc nhìn hai chiều, nha khoa cửa xếp, bạt sọc xanh góc hẻm.
// Ước độ lùi theo các dấu nhà, không ghi dòng nhỏ.
import { shops } from './plan.js';
import { row } from '../tranphufront.js';
export default kit => row(kit,shops,({sign,at,box,panel,quad,pane},i,r)=>{
  if(i===0) {
    const bg='#b99a73', ink='#502b1d';
    sign('KIM PHÁT ĐẠI NAM',-r,r,3,1,.07,bg,ink);
    box(-.2,.2,0,3,0,.14,'#94242c');
    box(r-.4,r,3.5,10.3,0,2.3,bg);
    for(const side of [-1,1]) at(r-.2+side*.22,0,1.15,side*Math.PI/2,()=>{
      [...'KIM PHÁT'].forEach((c,k)=>{ if(c!==' ') sign(c,-.94,.94,9.4-k*.81,.8,0,bg,ink); });
    });
  } else if(i===1) {
    sign('NHA KHOA',-r,-r+1.55,3.24,.76,1.05,'#f1eee4','#8c1832');
    sign('ĐỨC ANH',-r+1.55,r,3,1.24,1.05,'#f1eee4','#a11b38');
    box(-r,r,2.82,2.95,0,.95,'#373439');
  } else if(i===3) {
    pane(-r+.1,r-.1,.1,2.7,.09);
    const stripe=kit.paint(32,32,g=>{
      g.fillStyle='#178b80';g.fillRect(-2,-2,36,36);g.fillStyle='#aacbc3';g.fillRect(4,0,5,32);
    });
    quad([-r,2.95,.72],[r,2.95,.72],[r,3.6,.12],[-r,3.6,.12],'#ffffff',{cell:stripe,su:.32,sv:2});
    sign('HỒNG NHUNG',-r,r,2.38,.61,.73,'#176e79');
    at(r+.02,0,-1.7,Math.PI/2,()=>sign('HỒNG NHUNG',-1.7,1.7,2.45,.5,0,'#305987','#f8c1bf'));
    panel(-r,r,3.7,4.1,.08,'#374e48');
  }
}).root;
