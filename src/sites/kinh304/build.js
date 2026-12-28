// 673189725721308. Khối cao theo hướng nhìn bên trái, nhận diện ước lượng.
// Thấy kính thành dải, đầu hồi sáng, cột đồng và mái đua. Nhịp tầng ước theo ảnh.
import {block} from '../caotang.js';
export default kit=>{
  const {T,local,walls,pic}=block(kit);
  const p=local(kit.site.houses[0].ring), white='#e7e7df';
  T.plan(p,-1,38,white);
  const glass=pic(128,96,'#57829a',['#82a6b5',0,0,128,33],
    ['#465e6b',0,88,128,8],['#c6d2d1',0,0,2,96],['#adc5cd',0,0,128,3]);
  for(const [i,e] of walls(p).entries()) if(e.w>12) e.on(w=>{
    const a=w/2;
    if(i===3||i===6){
      T.panel(-a,a,1,36,.05,'#ffffff',{cell:glass,su:4,sv:3.5});
      T.box(-a+2,-a+4,0,39,0,.62,'#c18a57');
      T.box(-a,a,37.5,38.1,0,1.25,white);
    }else{
      for(let y=3;y<35;y+=3.5) T.panel(-a+2,a-2,y,y+1.5,.06,'#80949d');
    }
  });
  T.box(-5,5,38,39,-5,5,white);
  return T.root;
};
