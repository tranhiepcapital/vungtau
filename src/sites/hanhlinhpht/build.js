// 621062280366168. The red and white halves share a frame above the fabric.
import { street } from '../streetfront.js';
export default kit => {
  const { box, panel, text, quad, pack } = street(kit);
  box(-2.54, 2.54, -.4, 5.1, -9.9, 0, '#bfc2bb');
  panel(-2.42, 2.42, .03, 3.38, .02, '#393835');
  box(-2.54, 2.54, 4.98, 5.13, -10, .48, '#545852');
  // Same painted mark as minhdangbinhgia, beside the lettering here.
  panel(-2.54, .34, 3.46, 4.94, .24, '#ffffff', { cell: kit.paint(300, 150, g => {
    g.fillStyle = '#983635'; g.fillRect(-3, -3, 306, 156);
    g.fillStyle = '#e2b84a'; g.beginPath(); g.arc(42, 80, 22, 0, 7); g.fill();
    g.textAlign = 'center'; g.font = 'bold 24px Arial'; g.fillText('BIA', 178, 54);
    g.fillStyle = '#fff1d6'; g.font = 'bold 50px Arial'; g.fillText('SAIGON', 178, 107, 212);
  }) });
  text(['TẠP HÓA','HẠNH LINH'], 1.44, 3.46, .24, 2.2, 1.48, '#434953', { on: '#efeee8' });
  quad([-2.54, 2.55, 1.98], [2.54, 2.55, 1.98], [2.54, 3.4, 0], [-2.54, 3.4, 0], '#547682', { kind: 'cut' });
  box(-2.54, 2.54, 2.34, 2.55, 1.93, 2, '#456471');
  return pack();
};
