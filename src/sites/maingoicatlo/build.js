// 1022990073327821. Mái thấp hai bên, chóp cao giữa, bờ trắng và đầu đao.
// Ước lượng mặt sau và thân nhà khuất sau tường. Chưa xác định tên công trình.
import { temple } from '../templegate.js';
export default kit => {
  const { box, roof, cyl, pack } = temple(kit,{tile:['#bb693e','#d98b5a','#8e462c'],roll:'#f5e7cf'});
  const cream = '#f0e4cb';
  box(-5.25,5.25,-.4,3.6,-9.7,-.85,'#9e8066');
  for (const x of [-5,0,5]) box(x-.15,x+.15,2.45,3.6,-.85,-.6,cream);
  box(-5.9,5.9,-.45,2.42,-.6,-.3,'#dfded2');
  box(-6,6,2.42,2.57,-.67,-.23,'#978a77');
  roof(0,-5.25,6.65,5.2,3.45,2.2,{lift:.68,tips:cream});
  roof(0,-5.25,5.35,4.25,4.95,2.05,{lift:.68,tips:cream});
  box(-2.45,2.45,4.35,7.55,-7.7,-2.8,cream);
  roof(0,-5.25,3.65,3.25,7.45,1.85,{lift:.8,tips:cream});
  cyl(0,9.22,9.85,-5.25,.42,.22,8,'#aa5437');
  cyl(0,9.85,10.85,-5.25,.23,.02,8,'#aa5437');
  return pack();
};
