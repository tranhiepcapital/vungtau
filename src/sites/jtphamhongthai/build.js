// Seen: one storey under a dark box with a bright yellow rim, all yellow at its east end, red board in the middle; ochre posts, glass, a wide opening; long plain yellow side with sunk panels along Hẻm 82.
// Ochre house: brick coloured tiles with a gable to the street, turret with a pointed tiled roof, deep balconies on round posts, small red tiled porch over the door.
// Guessed: inside, back, heights to half a metre. Left out: flags, goods, the small lines on the red board that cannot be read.
import { white } from '../front.js';
import { street } from '../streetfront.js';
import { drawLogo } from '../logo.js';
export const logos = ['jt-full-w'];

export default kit => {
  const T = street(kit), { box, panel, quad, cyl, stop, pack, at, roof } = T, yellow = '#f7cb12', wall = '#efc684', dark = '#33353b', post = '#e9a94a';
  // hall
  box(-5, 5, -.5, 5.7, -14, -.9, wall); box(-5, 5, 3.6, 4, -.95, 0, '#a9a8a4');
  box(-5.02, 5.02, -.5, .45, -1, -.02, '#7f848c');
  for (const [l, r] of [[-5, -4.55], [-2.1, -1.65], [1.75, 2.2], [4.55, 5]]) box(l, r, .45, 3.6, -.95, 0, post);
  for (const [l, r] of [[-4.55, -2.1], [2.2, 4.55]]) { panel(l, r, .45, 3.6, -.3, '#a9c3c4', { kind: 'gloss' }); box((l + r) / 2 - .03, (l + r) / 2 + .03, .45, 3.6, -.3, -.24, '#d8dcda', { fine: true }); }
  panel(-1.65, 1.75, .02, 3.6, -.86, white, { cell: kit.paint(128, 128, g => { g.fillStyle = '#23252a'; g.fillRect(-3, -3, 134, 134); g.fillStyle = '#4a4d52'; g.fillRect(0, 0, 128, 20); g.fillStyle = '#6b6f73'; for (const y of [54, 78, 102]) g.fillRect(8, y, 112, 3); g.fillStyle = '#a98a5c'; for (const [x, y, w, h] of [[14, 60, 20, 18], [40, 64, 26, 14], [80, 58, 22, 20], [20, 84, 30, 18], [70, 86, 34, 16], [12, 108, 26, 20], [84, 106, 30, 22]]) g.fillRect(x, y, w, h); }) });
  box(-1.65, 1.75, 0, .45, -.9, -.02, '#8d9096', { fine: true });
  // the box
  const f = .75; box(-5.15, 5.15, 3.95, 6.75, -1.1, f, yellow);
  panel(-4.85, 4.95, 4.3, 6.5, f + .02, white, { su: 1.63, sv: 2.2, cell: kit.paint(96, 128, g => { g.fillStyle = dark; g.fillRect(-3, -3, 102, 134); g.fillStyle = '#26282d'; g.fillRect(0, 0, 2, 128); g.fillRect(0, 63, 96, 2); }) });
  panel(-4.9, -2.4, 4.0, 4.25, f + .02, white, { fine: true, cell: kit.sign('80-82 PHẠM HỒNG THÁI', { w: 480, h: 48, bg: yellow, fg: '#6b4a12', fit: .9 }) });
  box(-1.4, 2.1, 4.12, 6.05, f, f + .1, '#c9202b');
  panel(-1.38, 2.08, 4.14, 6.03, f + .11, white, { glow: .6, cell: kit.paint(512, 280, g => {
    g.fillStyle = '#d3222d'; g.fillRect(-4, -4, 520, 288); g.fillStyle = white; g.textAlign = 'center'; g.font = 'bold 38px Arial, sans-serif'; g.fillText('Chuyển Phát Nhanh J&T Express', 256, 62, 440);
    if (!drawLogo(kit, g, 'jt-full-w', [96, 86, 320, 140])) { g.font = 'italic 900 118px Arial, sans-serif'; g.fillText('J&T', 256, 184, 330); g.font = 'italic bold 46px Arial, sans-serif'; g.fillText('EXPRESS', 256, 232, 300); }
  }) });
  // side along the lane: sunk panels, grey foot
  at(-5, 0, 0, -Math.PI / 2, () => {
    box(-14, 0, -.5, .5, 0, .06, '#8c9098'); box(-14, -1.1, 5.5, 5.8, 0, .12, '#dfa955');
    for (const [l, r] of [[-13.4, -9.4], [-8.8, -5], [-4.4, -1.4]]) { panel(l, r, .9, 4.7, .02, '#e6b564'); box(l, r, 4.7, 4.78, 0, .08, '#cf9a48'); }
  });
  box(-5.05, 5.05, 5.7, 5.85, -14.05, -1.1, '#c5c9c5'); stop(-5, -14, 5, -14, 5, 0, -5, 0);

  // ochre house, from x 5.05 to 11.7
  const L = 5.1, R = 11.7, o = '#e6b964', trim = '#f2d08a', shade = '#4a3a30';
  box(L, R, -.5, 7.7, -13, -2.6, o); box(L, L + .25, 3.2, 7.7, -2.6, -.6, o);
  for (const y of [3.2, 6.05]) { box(L, R, y - .28, y, -2.7, -.6, trim); }
  box(L, R, 3.2, 4.1, -.75, -.6, o); box(L, R, 4.1, 4.2, -.8, -.55, trim); box(L, R, 6.05, 6.75, -.75, -.6, o); box(L, R, 6.75, 6.85, -.8, -.55, trim);
  for (const x of [L + .4, 8.4, R - .3]) { cyl(x, -.4, 3, -.85, .17, .15, 8, trim); cyl(x, 4.1, 5.85, -.85, .16, .14, 8, trim); cyl(x, 6.8, 7.7, -.85, .15, .14, 8, trim); }
  const arch = kit.paint(96, 96, g => { g.fillStyle = o; g.fillRect(-3, -3, 102, 102); g.fillStyle = shade; g.beginPath(); g.arc(48, 42, 28, Math.PI, 0); g.lineTo(76, 96); g.lineTo(20, 96); g.fill(); g.strokeStyle = '#8a6a3e'; g.lineWidth = 3; g.beginPath(); g.moveTo(48, 14); g.lineTo(48, 96); g.stroke(); });
  for (const [a, b] of [[L + .5, 8.3], [8.5, R - .2]]) panel(a, b, 3.25, 5.75, -2.57, white, { cell: arch }); panel(L + .5, R - .2, .05, 2.8, -2.57, '#5b5148');
  // gable to the street
  const e = 7.7, m = (L + R) / 2, k = 1.75; quad([L - .3, e, -.1], [R + .3, e, -.1], [m, e + k, -.1], [m, e + k, -.1], trim);
  const tl = { cell: T.tile, su: 2.4, sv: 2.4 }; quad([L - .35, e - .05, 0], [m, e + k + .08, 0], [m, e + k + .08, -13], [L - .35, e - .05, -13], '#96573c', tl); quad([m, e + k + .08, 0], [R + .35, e - .05, 0], [R + .35, e - .05, -13], [m, e + k + .08, -13], '#96573c', tl);
  quad([L - .35, e - .08, -13], [R + .35, e - .08, -13], [R + .35, e - .08, 0], [L - .35, e - .08, 0], trim);
  // turret behind the J&T box
  cyl(4.4, 5.6, 7.9, -5.2, 1.5, 1.5, 8, o); cyl(4.4, 7.85, 11, -5.2, 1.95, .05, 8, '#a8623f'); cyl(4.4, 10.9, 11.6, -5.2, .1, .02, 5, '#8c4a2a');
  // red tiled porch
  box(L + .3, L + .75, -.4, 2.5, -.5, .1, '#b0583c'); box(8.1, 8.5, -.4, 2.5, -.5, .1, '#b0583c'); roof(L, 8.8, -.9, .75, 2.5, .95, '#a3402c', { inset: .7, under: '#7b3020' }); panel(L + .8, 8.05, .05, 2.4, -.45, '#8d9294');
  stop(L, -13, R, -13, R, -.5, L, -.5);
  return pack();
};
