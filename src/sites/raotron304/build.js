// 1302915377708856. Ba ô vòm, chân xám và trụ đá. Sân sâu ước lượng.
import { front, white } from '../front.js';
export default kit => {
  const { box, pane, panel, stop, pack } = front(kit);
  box(-4.45,4.45,-.3,6.4,-11,-5,'#b6dc96');
  box(-4.5,4.5,6.4,6.6,-11,-4.7,white);
  pane(-3.7,-1,3.6,2,-4.97);
  const cell=kit.paint(160,180,g=>{
    g.fillStyle=white; g.fillRect(-2,-2,164,184);
    g.fillStyle='#545749'; g.beginPath(); g.arc(80,82,61,Math.PI,2*Math.PI);
    g.lineTo(141,167); g.lineTo(19,167); g.fill();
    g.fillStyle=g.strokeStyle='#c0a270'; g.lineWidth=5;
    for (const r of [32,53]) { g.beginPath(); g.arc(80,82,r,0,7); g.stroke(); }
    for (let x=30;x<141;x+=20) g.fillRect(x,142,4,22);
  });
  box(-4.5,4.5,-.25,3,-.25,0,white);
  box(-4.5,4.5,0,.72,0,.06,'#49545a');
  for (const x of [-3,0,3]) panel(x-1.35,x+1.35,.72,3,.02,white,{cell});
  for (const x of [-4.5,-1.5,1.5,4.5]) {
    box(x-.15,x+.15,0,3.2,-.32,.12,'#c3b49b');
    box(x-.21,x+.21,3.2,3.32,-.36,.16,white);
  }
  stop(-4.5,-.25,4.5,-.25,4.5,0,-4.5,0);
  return pack();
};
