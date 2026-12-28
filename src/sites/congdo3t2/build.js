// Seen: broad crimson beam with an arched underside and a jutting top, a pale round mark at each end, white posts on red feet. The white lettering cannot be read, so it is left out.
// Guessed: depth, angle to the road, the back.
import { front } from '../front.js';

export default kit => {
  const T = front(kit), { box, panel, stop } = T, red = '#b51d38';
  for (const s of [-1,1]) { const l = s*3.4-.45, r = s*3.4+.45; box(l-.1,r+.1,-.3,1.7,-.5,.5,'#a3203a'); box(l,r,1.7,3.6,-.4,.4,'#eceae6'); stop(l-.1,-.5,r+.1,-.5,r+.1,.5,l-.1,.5); }
  const cell = kit.paint(256,86,g => { g.clearRect(-3,-3,262,92); g.fillStyle = red; g.beginPath(); g.moveTo(0,0); g.lineTo(256,0); g.lineTo(256,86); g.lineTo(226,86); g.quadraticCurveTo(128,30,30,86); g.lineTo(0,86); g.fill(); g.fillStyle = '#f0dfe0'; for (const x of [17,239]) { g.beginPath(); g.ellipse(x,44,7,9,0,0,7); g.fill(); } },{ kind: 'cut' });
  for (const z of [-.45,.45]) panel(-4,4,3.5,6.1,z,'#ffffff',{ cell });
  box(-4,4,4.7,6.1,-.43,.43,red); box(-4.4,4.4,6.05,6.4,-.7,.7,'#9d1a31');
  return T.root;
};
