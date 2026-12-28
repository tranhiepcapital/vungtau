// Seen: white guardhouse with a terracotta tiled roof, deep orange eaves, a glazed notice case and a grey stone foot; gate with grey posts under its own tiled roof, dark green leaves;
// orange brick wall, posts and green mesh as far as the corner. The name board beside the gate is out of focus, so it stays blank. Guessed: depths.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { box, panel, at, window, bars, roof, stop, pack } = street(kit), brick = '#c0664a', tile = '#a8483a';
  const course = kit.paint(128, 64, g => { g.fillStyle = '#c0664a'; g.fillRect(-3, -3, 134, 70); g.fillStyle = '#9c4c36'; for (let y = 0; y < 64; y += 9) g.fillRect(-3, y, 134, 2); });
  const mesh = kit.paint(128, 96, g => { g.fillStyle = '#4f8a72'; for (let x = 4; x < 128; x += 12) g.fillRect(x, 0, 2.6, 96); for (let y = 6; y < 96; y += 13) g.fillRect(-2, y, 132, 2.6); });
  const stone = kit.paint(96, 64, g => { g.fillStyle = '#8b8c8e'; g.fillRect(-3, -3, 102, 70); g.fillStyle = '#6f7073'; for (let y = 0; y < 64; y += 8) g.fillRect(-3, y, 102, 1.6); for (let i = 0; i < 26; i++) g.fillRect(i * 37 % 96, i % 8 * 8, 1.6, 8); });
  // guardhouse
  box(-14.6, -8, -.5, 3, -5.4, 0, '#dedad0'); panel(-14.6, -10.2, -.2, .75, .03, white, { cell: course, su: 2.2 }); panel(-10.2, -8, -.2, 1.3, .03, white, { cell: stone, su: 2.2 });
  box(-14.2, -10.6, .85, 2.45, .03, .3, '#3a4a58'); panel(-14.05, -10.75, .95, 2.3, .32, '#c3ccd0', { glow: .15 }); box(-14.4, -10.4, 2.45, 2.55, 0, .7, '#4d6a86'); panel(-9.8, -8.6, 1.35, 2.6, .04, white, { cell: window('#dedad0', { w: .92, h: .74, frame: '#f4f4f0', glass: '#6d7d86' }) });
  at(-8, 0, -2.7, Math.PI / 2, () => { panel(-2.7, 2.7, -.2, 1.3, .03, white, { cell: stone, su: 2.7 }); panel(-.7, 1.1, 1.35, 2.6, .04, white, { cell: window('#dedad0', { w: .92, h: .74, frame: '#f4f4f0', glass: '#6d7d86' }) }); });
  box(-15.3, -7.3, 3, 3.45, -6, .7, '#c9704c'); roof(-15.2, -7.4, -5.9, .6, 3.45, .9, tile);
  // gate
  for (const x of [-6.4, .2]) { box(x - .55, x + .55, -.5, 3.4, -.8, .2, '#85868a'); panel(x - .55, x + .55, -.2, 3.4, .23, white, { cell: stone, su: 1.1, sv: 1.6 }); at(x + .55, 0, -.3, Math.PI / 2, () => panel(-.5, .5, -.2, 3.4, .02, white, { cell: stone, su: 1.1, sv: 1.6 })); }
  box(-7.2, 1, 3.4, 3.8, -1.7, 1, '#4a3b36'); roof(-7.6, 1.4, -2.1, 1.4, 3.8, 1.1, tile, { inset: .9 }); panel(-5.85, -.35, .05, .95, -.3, '#2f8a70'); panel(-5.85, -.35, .95, 2.3, -.3, white, { cell: bars('#3d5a50', 9), kind: 'cut', su: 2.7 }); stop(-6, -.4, 0, -.4, 0, -.1, -6, -.1);
  // brick fence
  const run = (l, r) => { box(l, r, -.5, .75, -.2, .1, brick); panel(l, r, -.2, .75, .13, white, { cell: course, su: 2.6 }); box(l, r, 2.05, 2.3, -.2, .1, brick); panel(l, r, .75, 2.05, -.05, white, { cell: mesh, kind: 'cut', su: 1.9 }); const n = Math.round((r - l) / 4.1), d = (r - l) / n; for (let i = 0; i <= n; i++) box(l + i * d - .24, l + i * d + .24, -.5, 2.55, -.32, .2, '#b85d43'); stop(l, -.3, r, -.3, r, .2, l, .2); };
  run(-24.6, -14.9); run(5.4, 54); box(1, 5.2, -.5, 2.4, -.25, .1, '#b85d43'); panel(1.4, 4.8, .9, 2.1, .13, '#7c4632');
  return pack();
};
