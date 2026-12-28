// 995130712438086 và 2167905856963335. Biển xanh ôm góc hẻm, táo trắng trên nền đen.
// Ước lượng chiều cao bảng và tay đỡ trên phòng khám kế bên.
import { front, white } from '../front.js';
export default kit => {
  const { box, sign, panel, at, pack } = front(kit), green = '#175837', gold = '#f3cf68';
  function board(w) {
    box(-w,w,3,4.52,-.12,0,gold);
    sign('NHÀ THUỐC',.06-w,w-.06,4.04,.42,.02,green,gold);
    sign('NANO 3',.06-w,w-.06,3.06,.98,.02,green,gold);
  }
  at(0,0,1.9,0,() => board(2.12));
  at(2.12,0,.97,Math.PI/2,() => board(.93));
  for (const x of [-2,2]) box(x-.12,x+.12,0,3,-.08,1.85,green);
  const apple = kit.paint(128,128,g => {
    g.fillStyle = '#26262a'; g.fillRect(-2,-2,132,132);
    g.fillStyle = white;
    g.beginPath(); g.moveTo(64,36);
    g.bezierCurveTo(10,11,6,80,42,111);
    g.bezierCurveTo(51,119,57,105,72,111);
    g.bezierCurveTo(91,121,99,101,107,83);
    g.bezierCurveTo(85,75,84,51,102,42);
    g.bezierCurveTo(92,26,78,31,64,36); g.fill();
    g.beginPath(); g.ellipse(73,19,6,15,.72,0,2*Math.PI); g.fill();
  });
  at(5.6,0,3.95,Math.PI/2,() => {
    box(-1.8,.05,5.95,6.03,-.05,.05,'#333335');
    box(-.82,.82,6,7.64,-.07,.07,'#26262a');
    panel(-.81,.81,6,7.62,.09,white,{cell:apple});
  });
  return pack();
};
