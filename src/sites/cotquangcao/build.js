// Seen: black cabinet about 2.5 m high with a small ribbed gable roof, a poster on both faces, two bin openings below; four of them along this shore.
// Guessed: places to about 3 m; the posters change, so theirs show the sea, not anyone's advertisement.
import { front, white } from '../front.js';
import { cabinets } from './plan.js';

export default kit => {
  const T = front(kit), { root, box, panel, at, quad, V } = T, [X, Z] = kit.site.at, black = '#23262a';
  const poster = (top, low, ink) => kit.paint(128, 176, g => { const l = g.createLinearGradient(0, 0, 0, 176); l.addColorStop(0, top); l.addColorStop(1, low); g.fillStyle = l; g.fillRect(-3, -3, 134, 182); g.fillStyle = ink; g.beginPath(); g.arc(64, 74, 26, 0, 7); g.fill(); g.globalAlpha = .5; for (let y = 116; y < 170; y += 14) { g.beginPath(); for (let x = -4; x <= 132; x += 4) g.lineTo(x, y + 4 * Math.sin(x * .09 + y)); g.lineTo(132, 182); g.lineTo(-4, 182); g.fill(); } g.globalAlpha = 1; });
  const cells = [poster('#b3202f', '#d8475a', '#f6e7d8'), poster('#d5e9ee', '#4fa3b8', '#f3b53e')];
  cabinets.forEach(([x, z, turn], i) => at(x - X, kit.land(x - X, z - Z), z - Z, turn, () => {
    box(-.5, .5, -.3, 2.2, -.2, .2, black); box(-.54, .54, 0, .1, -.24, .24, '#3a3e43');
    for (const s of [0, Math.PI]) at(0, 0, 0, s, () => { panel(-.41, .41, .82, 2.1, .205, white, { cell: cells[i === 1 ? 1 : 0], glow: .8 }); for (const l of [-.4, .06]) { panel(l, l + .34, .16, .7, .204, '#101214'); panel(l + .08, l + .26, .3, .5, .208, l < 0 ? '#c0703a' : '#6a9a45'); } quad([-.58, 2.2, .3], [.58, 2.2, .3], [.58, 2.5, 0], [-.58, 2.5, 0], '#b9bab6'); });
    for (const s of [-1, 1]) T.tris(s > 0 ? [V(.5, 2.2, .24), V(.5, 2.2, -.24), V(.5, 2.46, 0)] : [V(-.5, 2.2, -.24), V(-.5, 2.2, .24), V(-.5, 2.46, 0)], black);
    T.stop(-.5, -.2, .5, -.2, .5, .2, -.5, .2);
  }));
  return root;
};
