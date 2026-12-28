// 1009504868058514. Cửa tối, viền vàng và bạt dưới hàng cây.
// Không đọc chắc tên quán. Chiều sâu theo đoạn tường bên.
import { front } from '../front.js';
export default kit => {
  const { box, pane, pack } = front(kit);
  box(-4.1,4.1,-.3,5.3,-11,0,'#a2b4a4');
  pane(-3.9,-.2,0,3,.02);
  box(.1,3.9,0,3,0,.04,'#444946');
  box(-4,4,3,3.18,0,1,'#302f35');
  box(-4,4,2.92,3.04,1,1.02,'#e3b341');
  box(-4,.1,3.22,4.7,.87,1,'#252335');
  box(-4,.1,4.7,4.81,.87,1.01,'#dfaa35');
  for (const x of [-3.9,-.1]) box(x,x+.07,3.14,4.72,0,.93,'#373535',{fine:true});
  return pack();
};
