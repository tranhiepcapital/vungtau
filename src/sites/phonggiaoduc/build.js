// under the dark red corrugated front and the aqua house with an orange stripe. Guessed: rears.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { root, at, box, panel, plan, sign, text, slab, bars, cyl, rail, stop, pack } = street(kit), blue = '#2452a8', w = '#eef0f2', deep = '#7c1a30';
  const tile = kit.paint(96, 96, g => { g.fillStyle = w; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#cfd3d6'; for (let i = 0; i < 2; i++) { g.fillRect(i * 48, -3, 1.6, 102); g.fillRect(-3, i * 48, 102, 1.6); } });
  const glass = kit.paint(96, 144, g => { g.fillStyle = '#f2f4f4'; g.fillRect(-3, -3, 102, 150); g.fillStyle = '#3f8f94'; for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) g.fillRect(5 + i * 45, 5 + j * 46, 41, 42); g.fillStyle = '#7fc0c0'; g.fillRect(5, 5, 16, 42); g.fillRect(50, 97, 14, 42); });
  const disc = (r, n = 14) => Array.from({ length: n + 1 }, (_, i) => [1.4 + r * Math.cos(Math.PI - i * Math.PI / n), -1.6 + r * Math.sin(Math.PI - i * Math.PI / n)]);
  box(-2.6, 1, -.6, 19, -16, -.6, w); box(1, 3.6, -.6, 19, -16, -1.6, w); panel(-2.6, .3, 3.4, 19, -.57, white, { cell: tile, su: 1.45, sv: 1.5 }); for (const [a, b] of [[4, 6.3], [7.4, 9.7], [11, 18.4]]) panel(-2.3, -.7, a, b, -.54, white, { cell: glass, su: 1.6, sv: (b - a) > 4 ? 3.7 : 2.3, glow: .2 });
  at(-2.62, 0, -8.3, -Math.PI / 2, () => panel(-7.7, 7.7, 8.4, 19, 0, w)); at(3.62, 0, -8.8, Math.PI / 2, () => panel(-6, 6, 4, 18, 0, white, { cell: glass, su: 4, sv: 4.6, glow: .15 }));
  // round stair tower
  plan(disc(1.75), -.4, 19, w); for (const y of [4.2, 7.6, 11]) plan(disc(1.79), y, y + 2.4, '#3f8f94', { glow: .2 }); plan(disc(3.1), 13.6, 14, w); plan(disc(3.12), 14, 14.9, '#e4e8f2'); plan(disc(3.16), 14.3, 14.75, blue); plan(disc(3.3), 18.6, 19, w); plan(disc(3.36), 19, 19.6, blue); plan(disc(2.7), 3.2, 4.1, blue);
  box(-2.7, 3.7, -.5, 3.3, -16.1, -.5, blue); for (const x of [-2.2, -1.5, -.8, -.1]) panel(x, x + .28, .9, 2.7, -.47, '#dfe6ee'); panel(.8, 2.6, .1, 2.6, .2, '#8d989e');
  box(-.55, .95, 5.4, 10.2, -.5, .35, blue); sign(['PHÒNG', 'GIÁO DỤC', 'VÀ', 'ĐÀO TẠO'], -.5, .9, 6.3, 3.1, .38, blue, '#f4d32c'); text(['ỦY BAN NHÂN DÂN', 'THÀNH PHỐ VŨNG TÀU'], .2, 9.5, .4, 1.3, .5, '#e8d98a');
  // folding gate
  panel(4.4, 10, .05, 1.9, .1, white, { cell: kit.paint(96, 96, g => { g.strokeStyle = '#b9c0c4'; g.lineWidth = 4; for (let i = -1; i < 4; i++) { g.beginPath(); g.moveTo(i * 24, 94); g.lineTo(i * 24 + 48, 26); g.moveTo(i * 24 + 48, 94); g.lineTo(i * 24, 26); g.stroke(); } g.lineWidth = 5; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(12 + i * 24, 16, 9, Math.PI, 0); g.stroke(); } }), kind: 'cut', su: 1.9, sv: 1.85 }); stop(4.4, -.1, 10, -.1, 10, .3, 4.4, .3);
  // red corrugated shop front
  box(-12.4, -3.4, -.6, 6.4, -9, -.4, '#eceef2'); panel(-11, -9.8, 6, 7.6, -.36, '#7a5a4a'); box(-12.4, -3.4, 7.9, 8.3, -9, .2, white); box(-12.4, -3.4, 6.4, 8, -9, -.8, '#eceef2'); panel(-7.8, -4.8, 6.1, 7.7, -.3, '#2456b8'); rail(-12.3, -3.5, 8.3, .1, .8, '#c9cdd0');
  const rib = kit.paint(64, 32, g => { g.fillStyle = deep; g.fillRect(-3, -3, 70, 38); g.fillStyle = '#5c1022'; for (let x = 0; x < 64; x += 8) g.fillRect(x, -3, 3, 38); g.fillStyle = '#98304a'; for (let x = 4; x < 64; x += 8) g.fillRect(x, -3, 1.6, 38); });
  box(-12.6, -3.2, 3.9, 5.9, -.4, .5, deep); panel(-12.6, -3.2, 3.95, 5.95, .53, white, { cell: rib, su: 1.6, sv: 2 }); box(-12.7, -3.1, 3.7, 3.9, -.4, 1.1, '#e8d890'); panel(-12.4, -3.4, 2.9, 3.6, .4, '#6e2230', { glow: .3 }); for (const x of [-12.5, -8.2, -3.6]) box(x, x + .3, -.5, 3.7, .1, .4, x < -12 ? deep : '#26242a'); panel(-12.2, -3.6, .05, 2.9, -.35, '#3a302c', { glow: .4 }); box(-11.6, -4.6, 0, .9, -.1, .3, '#a5542e'); box(-11.4, -8.6, .9, 2.1, -.2, .25, '#c4c9ca');
  // aqua gabled house
  slab([[-17, -.5], [-13, -.5], [-13, 9.6], [-15, 11], [-17, 9.6]], -14, -6, '#8fd3d6'); box(-13.9, -13, 0, 9.8, -6, -5.9, '#c9583c'); for (const y of [3.4, 6.6]) panel(-16.6, -14.2, y, y + 2.4, -5.95, '#5c7f86'); box(-17, -12.6, -.5, 3, -.5, -.2, '#a9cfe0'); panel(-16.6, -14, .05, 2.4, -.17, '#c4c6c4');
  return pack();
};
