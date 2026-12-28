// Seen: a clipped hedge on the pavement; the empty cream house with stained balconies, louvred west wall, fluted posts and a red iron gate; the tall white fin and its booth;
// a white five-storey block behind a railing; gate posts cut like stone under a green board; guardhouse with a deep stained canopy; then the long old wall, grey panels on a dark red foot,
// a rusty gate between white posts, low old roofs behind. Guessed: depths, the block's height, the side towards the yard. The green board could not be read and stays blank.
import { white } from '../front.js';
import { street } from '../streetfront.js';

export default kit => {
  const { box, panel, at, quad, window, fence, stop, pack } = street(kit), cream = '#e4dcc8', stain = '#8f897c', slab = '#d3cab4';
  const grime = (col, w = 128, h = 96) => kit.paint(w, h, g => { g.fillStyle = col; g.fillRect(-3, -3, w + 6, h + 6); for (let i = 0; i < 46; i++) { const x = i * 53 % w, l = h * (.15 + (i * 31 % 60) / 100); g.fillStyle = i % 3 ? '#4a463c1c' : '#3c382f30'; g.fillRect(x, -2, 2 + i % 5, l); } g.fillStyle = '#5a554833'; g.fillRect(-3, h - 7, w + 6, 10); });
  const leaves = kit.paint(128, 64, g => { g.fillStyle = '#4c7a2c'; g.fillRect(-3, -3, 134, 70); for (let i = 0; i < 170; i++) { g.fillStyle = ['#79a83f', '#5f9034', '#a3c152', '#3a6323'][i % 4]; g.beginPath(); g.ellipse(i * 47 % 128, i * 29 % 64, 5, 2.6, i, 0, 7); g.fill(); } });
  const hedge = (l, r) => { box(l, r, -.3, .72, .5, 1.6, '#54812f'); panel(l, r, -.1, .74, 1.64, white, { cell: leaves, su: 2.4, sv: .9 }); quad([l, .75, 1.64], [r, .75, 1.64], [r, .75, .46], [l, .75, .46], white, { cell: leaves, su: 2.4 }); stop(l, .5, r, .5, r, 1.6, l, 1.6); };
  hedge(58, 89); hedge(20.5, 37); hedge(-46, 5.5);
  // railing and pale canopy before the old house
  const pales = (l, r, y, h, col) => { box(l, r, h - .14, h - .06, -.03, .03, col); for (let x = l + .3; x < r; x += .45) box(x - .025, x + .025, y, h, -.025, .025, col); }; // solid bars: one draw call less than a cut-out picture
  fence(71, 89, 0, { base: .5, h: 1.5, post: 3.2, w: .4, col: '#ebe6d8', wall: '#d8d1bf'}); pales(71, 89, .5, 1.5, '#ece8dc'); box(71, 80, 3, 3.3, -5, -.6, '#cfe2d8'); for (const x of [72, 79]) box(x - .12, x + .12, -.5, 3, -1, -.76, '#8fb5a5');
  // empty three-storey house, gallery side to the street
  box(43, 69, -.6, 10.4, -15.4, -5.8, cream); for (const y of [3.5, 6.9]) box(43, 69.3, y - .35, y + .1, -5.8, -3.6, slab);
  for (const y of [3.6, 7]) { box(43, 69.3, y, y + .95, -3.8, -3.6, cream); panel(43, 69.3, y - .4, y + .95, -3.57, white, { cell: grime(slab), su: 5, sv: 1.4 }); }
  box(42.6, 69.8, 10.2, 11.1, -15.8, -3.2, stain); panel(42.6, 69.8, 10.2, 11.1, -3.17, white, { cell: grime('#b9b2a0'), su: 5 });
  for (let x = 43.2; x < 69.4; x += 3.7) box(x - .14, x + .14, 0, 10.3, -5.8, -3.7, cream);
  const dark = window(cream, { w: .8, h: .72, glass: '#4a4c48', frame: '#a89f8a' }); for (const y of [0, 3.6, 7]) panel(43.2, 69, y + .1, y + 3.1, -5.77, white, { cell: dark, su: 3.7, sv: 3 });
  const side = kit.paint(256, 256, g => { g.fillStyle = cream; g.fillRect(-3, -3, 262, 262); g.fillStyle = stain; for (const y of [2, 88, 168]) g.fillRect(-3, y, 262, 9); for (const y of [20, 104, 184]) { g.fillStyle = '#9fa49b'; g.fillRect(176, y, 44, 60); g.fillStyle = '#6d716a'; for (let k = 0; k < 10; k++) g.fillRect(176, y + k * 6, 44, 2); g.fillStyle = '#3f4240'; g.fillRect(96, y + 10, 46, 38); g.fillRect(22, y + 10, 46, 38); } g.fillStyle = '#5a554826'; for (let i = 0; i < 40; i++) g.fillRect(i * 71 % 256, 0, 3, 40 + i * 37 % 150); });
  at(69, 0, -10.6, Math.PI / 2, () => panel(-4.8, 4.8, 0, 10.2, .04, white, { cell: side }));
  // porch with fluted posts, red gate, white fin, booth
  const flute = kit.paint(96, 96, g => { g.fillStyle = '#e9e3d3'; g.fillRect(-3, -3, 102, 102); g.fillStyle = '#a59c88'; for (const x of [10, 28, 46, 64, 82]) g.fillRect(x, 4, 6, 74); g.fillStyle = '#c8bfab'; for (const x of [6, 24, 42, 60, 78]) g.fillRect(x, 78, 14, 8); });
  box(45, 58, 3.9, 4.7, -4.4, .5, '#e9e3d3'); panel(45, 58, 3.9, 4.7, .53, white, { cell: grime('#e2dbc9'), su: 5 });
  for (const [l, r] of [[45, 47.8], [53, 58]]) { box(l, r, -.5, 3.9, -.9, -.3, '#e9e3d3'); panel(l, r, 0, 3.8, -.27, white, { cell: flute, su: 2.4 }); }
  panel(47.8, 53, 0, 3.3, -.6, white, { cell: kit.paint(128, 96, g => { g.fillStyle = '#6e1f24'; g.fillRect(-3, -3, 134, 102); g.fillStyle = '#a83a3c'; for (let x = 4; x < 128; x += 9) g.fillRect(x, 0, 3, 96); g.fillRect(0, 20, 128, 4); g.fillRect(0, 70, 128, 4); }) }); box(47.8, 53, 3.3, 3.9, -.9, -.4, '#c9c1ae');
  box(43, 44.2, -.5, 7.4, -4.4, .5, '#f0ece1'); at(44.2, 0, -2, Math.PI / 2, () => panel(-2.4, 2.4, 0, 7.3, .03, white, { cell: kit.paint(128, 192, g => { g.fillStyle = '#f0ece1'; g.fillRect(-3, -3, 134, 198); g.fillStyle = '#8f897c55'; for (let i = 0; i < 14; i++) g.fillRect(i * 41 % 128, 0, 5, 20 + i * 23 % 60); g.fillStyle = '#8a8475'; for (const x of [34, 56, 78]) g.fillRect(x, 26, 9, 42); }) }));
  box(39.4, 43, -.5, 2.7, -3, .1, '#ebe5d4'); box(39.2, 43, 2.7, 2.95, -3.2, .3, '#c9c1ae'); panel(40.2, 42, 1, 2.2, .13, '#5a5046'); stop(39, -5, 69, -5, 69, .5, 39, .5);
  // white five-storey block behind the railing
  fence(20, 39, 0, { base: .7, h: 2, post: 4, w: .3, col: '#d8d1bf', wall: '#cfc7b4'}); pales(20, 39, .7, 2, '#8d9184'); box(20, 34, -.5, 3.5, -8.6, -5, '#ece7d9'); panel(20, 34, .9, 3, -4.97, white, { cell: window('#ece7d9', { w: .8, h: .6, glass: '#6d7470', frame: '#c4bca8' }), su: 3.5 });
  box(15, 39, -.6, 17, -21, -10.4, '#ebe7dc'); const band = window('#cfcabd', { w: .94, h: .74, glass: '#59636a', frame: '#efece3', bars: 2 });
  for (let f = 0; f < 5; f++) { const y = f * 3.4; box(15, 39, y + 3, y + 3.5, -10.4, -9.4, '#f1eee5'); panel(15.2, 38.8, y + .3, y + 3, -10.36, white, { cell: band, su: 3.4, sv: 2.7 }); } for (let x = 15.2; x < 40; x += 4.7) box(x - .14, x + .14, 0, 17, -10.4, -9.5, '#f1eee5'); at(39, 0, -15.7, Math.PI / 2, () => panel(-5.3, 5.3, 0, 17, .03, white, { cell: grime('#e6e1d5'), su: 5.3, sv: 5.7 }));
  // stone-cut gate posts, green board
  const cut = kit.paint(48, 128, g => { g.fillStyle = '#e4dfd2'; g.fillRect(-3, -3, 54, 134); g.fillStyle = '#7d776a'; for (let y = 10; y < 128; y += 19) g.fillRect(-3, y, 54, 2.4); });
  for (const x of [20, 14.6]) { box(x - .45, x + .45, -.5, 4.3, -.5, .4, '#ddd7c8'); panel(x - .45, x + .45, -.3, 4.3, .43, white, { cell: cut }); at(x + .45, 0, 0, Math.PI / 2, () => panel(-.4, .5, -.3, 4.3, .02, white, { cell: cut })); }
  box(14.2, 20.4, 4.5, 5.9, -.2, -.08, '#8fc4b0'); for (const y of [4.45, 5.9]) box(14.2, 20.4, y - .05, y + .05, -.25, 0, '#5d6a64');
  // guardhouse, its canopy, the dark eaves next to it
  box(7, 14, -.5, 3, -6, -.8, '#cdc5b3'); panel(7.4, 13.6, .9, 2.5, -.77, white, { cell: window('#cdc5b3', { w: .7, h: .74, glass: '#565b56', frame: '#8a8475', rail: '#77736a' }), su: 3.1 }); box(6.6, 14.8, 3, 3.95, -6.4, .7, '#b7b1a3'); panel(6.6, 14.8, 3, 3.95, .73, white, { cell: grime('#c4beb0'), su: 4 }); at(14.8, 0, -2.8, Math.PI / 2, () => panel(-3.5, 3.6, 3, 3.95, .02, white, { cell: grime('#b4ae9f'), su: 4 }));
  at(14, 0, -3.4, Math.PI / 2, () => panel(-2.6, 2.6, .6, 2.6, .03, white, { cell: window('#bdb5a3', { w: .5, h: .7, glass: '#4d524e', frame: '#8a8475' }), su: 2.6 }));
  box(-13, 6, -.5, 3.3, -10.5, -4.6, '#7b6d5d'); box(-13.4, 6.4, 3.3, 4.4, -11, -3.8, '#a59d8e'); panel(-13.4, 6.4, 3.3, 4.4, -3.77, white, { cell: grime('#b9b2a2'), su: 5 });
  box(-45, -15, -.5, 4.5, -11.5, -4.6, '#e6dfcc'); const lattice = kit.paint(96, 48, g => { g.fillStyle = '#efe9d8'; g.fillRect(-3, -3, 102, 54); g.fillStyle = '#6f7069'; for (let i = 0; i < 6; i++) g.fillRect(i * 16 + 3, 12, 11, 22); }); panel(-45, -15, 3, 4.5, -4.57, white, { cell: lattice, su: 4, sv: 1.5 }); box(-45.3, -14.7, 4.5, 4.75, -11.8, -4.2, '#f3efe2');
  // the long wall; Thống Nhất bends a little beyond the rusty gate
  const old = kit.paint(256, 128, g => { g.fillStyle = '#d6d2c6'; g.fillRect(-3, -3, 262, 134); g.fillStyle = '#c3beb0'; g.fillRect(14, 26, 104, 86); g.fillRect(138, 26, 104, 86); g.fillStyle = '#e6e2d6'; g.fillRect(120, -3, 16, 134); g.fillStyle = '#4b473d2e'; for (let i = 0; i < 46; i++) g.fillRect(i * 67 % 256, 0, 2 + i % 6, 20 + i * 43 % 80); g.fillStyle = '#8f8a7d'; g.fillRect(-3, -3, 262, 12); });
  const brick = kit.paint(128, 48, g => { g.fillStyle = '#6a3527'; g.fillRect(-3, -3, 134, 54); for (let i = 0; i < 24; i++) { g.fillStyle = ['#7d4331', '#5a2c22', '#87503b'][i % 3]; g.fillRect(i % 8 * 16 + 1, (i / 8 | 0) * 16 + 1, 14, 14); } });
  const wall = (l, r) => { box(l, r, -.5, .85, -.24, .04, '#6a3527'); panel(l, r, -.2, .85, .07, white, { cell: brick, su: 2.6, sv: 1 }); box(l, r, .85, 2.3, -.2, 0, '#cfcabd'); panel(l, r, .85, 2.3, .03, white, { cell: old, su: 5.2, sv: 1.45 }); box(l, r, 2.3, 2.42, -.3, .1, '#9b9689'); stop(l, -.25, r, -.25, r, .1, l, .1); };
  wall(-47, 6.6);
  at(-47, 0, 0, 2.18 * Math.PI / 180, () => {
    for (const x of [-.6, -6.4]) { box(x - .5, x + .5, -.5, 2.8, -.5, .4, '#eeeade'); box(x - .62, x + .62, 2.8, 2.98, -.62, .52, '#d5d0c2'); }
    panel(-5.9, -1.1, .05, 2.4, -.1, white, { cell: kit.paint(192, 96, g => { g.fillStyle = '#7a4c3a'; g.fillRect(-3, -3, 198, 102); g.fillStyle = '#4f2f26'; for (let x = 4; x < 192; x += 11) g.fillRect(x, 0, 3, 96); g.strokeStyle = '#a87860'; g.lineWidth = 3; for (const x of [48, 144]) { g.strokeRect(x - 38, 8, 76, 80); g.beginPath(); g.moveTo(x - 38, 48); g.lineTo(x, 12); g.lineTo(x + 38, 48); g.lineTo(x, 84); g.closePath(); g.stroke(); } }) }); stop(-6, -.3, -1, -.3, -1, .1, -6, .1);
    wall(-48.6, -6.9); hedge(-22, -9); hedge(-47, -25);
    box(-48.6, -33, -.5, 4.3, -9, -3.4, '#a8a294'); panel(-48.6, -33, 1.5, 4.3, -3.37, white, { cell: grime('#bdb7a9'), su: 4 }); at(-33, 0, -6.2, Math.PI / 2, () => panel(-2.8, 2.8, 1, 4.3, .02, white, { cell: grime('#b3ad9f'), su: 2.8 }));
  });
  return pack();
};
