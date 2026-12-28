// 2696099573917587, 4079495302306766, 1269614577902935, 1300730868437103.
// Seen: cream house of three storeys with an open gallery, white block above it, bare stained party wall, rusty sheet shed with a grey front, mouldy yard wall of upright
// panels on rough stones, weathered green sheets closing its gaps (faded, written over, the pavement runs in front of them: they stay), pale blue hut, stained orange
// wall under a bamboo hedge, grey sheet gate, orange bins. Left out: the bright green hoarding on the north side and its rubble, banners and flags, vehicles.
// Guessed: backs and depth of the houses. No name could be read on the cream house.
import { white } from '../front.js';
import { street } from '../streetfront.js';
import { yard } from '../yardwall.js';
import { spot } from './line.js';

export default kit => {
  const T = street(kit), { box, panel, quad, stop, pack, on, roof } = T, Y = yard(kit), rubble = Y.pic.rubble(), D = 9;
  const noise = i => ((Math.sin(i * 127.1) * 43758.5453) % 1 + 1) % 1;
  // plaster of a colour with black mould running down from the top
  const mould = (base, dark, n, k = 0) => kit.paint(256, 128, g => {
    g.fillStyle = base; g.fillRect(-4, -4, 264, 136);
    for (let i = 0; i < n; i++) { const x = noise(i + k) * 256, w = 3 + noise(i + k + 40) * 16, h = 30 + noise(i + k + 80) * 98; g.globalAlpha = .12 + noise(i + k + 9) * .3; g.fillStyle = dark; g.fillRect(x, -4, w, h); g.fillRect(x + w * .25, -4, w * .4, h + 14); }
    g.globalAlpha = .5; g.fillStyle = dark; g.fillRect(-4, -4, 264, 12); g.globalAlpha = .35; g.fillRect(-4, 112, 264, 20); g.globalAlpha = 1;
  });
  const old = mould('#948d76', '#24251f', 44), orange = mould('#7d5844', '#2b2621', 40, 200), bare = mould('#b9b7ae', '#77746a', 16, 400), blue = mould('#b9c6d2', '#6c757b', 5, 600);
  const sheet = (base, light, dark, marks, rust) => kit.paint(256, 160, g => {
    g.fillStyle = base; g.fillRect(-4, -4, 264, 168); for (let x = 0; x < 256; x += 16) { g.fillStyle = dark; g.fillRect(x, -4, 3, 168); g.fillStyle = light; g.fillRect(x + 4, -4, 2, 168); }
    g.globalAlpha = .3; for (let i = 0; i < 12; i++) { g.fillStyle = rust ?? (i % 2 ? light : dark); g.fillRect(noise(i + 5) * 250, noise(i + 31) * 70, 5 + noise(i) * 24, 40 + noise(i + 60) * 90); } g.globalAlpha = .55;
    if (marks) { g.strokeStyle = '#23332e'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { const x = 40 + i * 28; g.beginPath(); g.moveTo(x, 70); g.quadraticCurveTo(x + 26, 62, x + 8, 92); g.quadraticCurveTo(x - 8, 112, x + 20, 106); g.stroke(); } } g.globalAlpha = 1;
  });
  const green = sheet('#56605a', '#69736c', '#434c47', false), signed = sheet('#66716a', '#7a857d', '#4d5751', true), rusty = sheet('#4a3029', '#66433a', '#2b1c18', false, '#7a4630'), grey = sheet('#7e8a92', '#98a3aa', '#626d75', false), dark = sheet('#50565a', '#666d71', '#393e41', false);
  // a run along the street: left end is the east one
  const along = (s0, s1, f, d = D) => { const n = Math.max(1, Math.round((s1 - s0) / 24)); for (let i = 0; i < n; i++) on(spot(s1 - (s1 - s0) * i / n, d), spot(s1 - (s1 - s0) * (i + 1) / n, d), (l, r) => f(l, r)); };
  const wall = (s0, s1, { cell = old, foot = .75, top = 2.15, cap = '#6f6a5b', post = '#8c8671' } = {}) => along(s0, s1, (l, r) => {
    quad([l, -.6, .16], [r, -.6, .16], [r, foot, .16], [l, foot, .16], white, { cell: rubble, su: 2.7, sv: 1.35 }); box(l, r, foot - .02, foot + .07, -.12, .19, '#7d786a');
    panel(l, r, foot + .07, top, .06, white, { cell, su: 3.4, sv: top }); quad([r, -.6, -.1], [l, -.6, -.1], [l, top, -.1], [r, top, -.1], '#8a8470'); box(l, r, top, top + .1, -.16, .14, cap);
    const n = Math.max(1, Math.round((r - l) / 3.2)); for (let i = 0; i <= n; i++) { const x = l + (r - l) * i / n; box(x - .13, x + .13, foot, top + .28, -.13, .13, post); }
    stop(l, -.16, r, -.16, r, .2, l, .2);
  });
  const sheets = (s0, s1, cell, h, d = D, tilt = 0) => along(s0, s1, (l, r) => { quad([l, -.4, 0], [r, -.4, 0], [r, h - tilt, 0], [l, h + tilt, 0], white, { cell, su: 3.2, sv: 9 }); quad([r, -.4, -.05], [l, -.4, -.05], [l, h + tilt, -.05], [r, h - tilt, -.05], '#4b5a52'); for (const x of [l, r]) box(x - .04, x + .04, -.4, h + .35, -.14, -.06, '#3b3a36'); stop(l, -.15, r, -.15, r, .05, l, .05); }, d);

  // the walls from west to east
  wall(456.8, 479, { foot: .3 }); wall(485.2, 489, { foot: .3 }); sheets(489, 491.5, sheet('#7a3a2c', '#93503f', '#582a20', false), 2.1); wall(491.5, 522);
  sheets(522, 528.5, green, 3, D - .5, .08); wall(528.5, 537); sheets(537, 543.4, green, 3.25, D - .3, .12); sheets(543.8, 549.5, green, 3.05, D - .7, -.06);
  wall(549.5, 557, { top: 2.3 }); sheets(557, 567.5, signed, 3.15, D - .5, .1); wall(567.5, 579, { top: 2.35 });
  wall(585.6, 601.5, { cell: orange, top: 1.95, foot: .8, post: '#6f5242', cap: '#453d36' }); sheets(601.5, 615, dark, 2.6); wall(615, 624.2, { cell: orange, top: 1.95, foot: .8, post: '#6f5242', cap: '#453d36' });

  // pale blue hut on the same stones
  on(spot(585.6, D), spot(579, D), (l, r) => {
    box(l, r, .85, 2.95, -2.6, 0, '#b9c6d2'); quad([l, -.6, .06], [r, -.6, .06], [r, .85, .06], [l, .85, .06], white, { cell: rubble, su: 2.7, sv: 1.35 }); panel(l, r, .85, 2.95, .02, white, { cell: blue, su: 6.6, sv: 3 });
    box(l - .1, r + .1, 2.95, 3.07, -2.7, .18, '#8e9698'); box(l - .05, l + .3, .4, 2.95, -.1, .08, '#7a3a2c');
    for (const x of [-.55, .05]) { box(x, x + .55, 1.1, 2.6, .02, .06, '#6b7d7c'); panel(x + .05, x + .5, 1.15, 2.55, .07, '#a9bcbb'); } stop(l, -2.6, r, -2.6, r, .1, l, .1);
  });
  // wheeled bins, orange as in the photographs
  for (const [s, d] of [[554.6, D - 1], [588.4, D - 1]]) on(spot(s + .75, d), spot(s - .75, d), (l, r) => { T.slab([[l + .1, .25], [r - .1, .25], [r, 1.2], [l, 1.2]], -.45, .4, '#c4542a'); box(l - .05, r + .05, 1.2, 1.32, -.5, .46, '#cc5f33'); for (const x of [l + .2, r - .2]) box(x - .05, x + .05, 0, .26, -.4, .3, '#2c2c2c'); stop(l, -.45, r, -.45, r, .45, l, .45); });

  // rusty shed, grey sheets towards the street
  on(spot(485, D), spot(479, D), (l, r) => {
    const b = -3.6; quad([l, -.3, 0], [r, -.3, 0], [r, 2.75, 0], [l, 3.2, 0], white, { cell: grey, su: 3, sv: 9 }); quad([l, -.3, b], [l, -.3, 0], [l, 3.2, 0], [l, 2.8, b], white, { cell: rusty, su: 3, sv: 9 }); quad([r, -.3, 0], [r, -.3, b], [r, 2.4, b], [r, 2.75, 0], white, { cell: rusty, su: 3, sv: 9 });
    panel(l + 2.1, l + 3.3, 0, 2.05, .02, '#2b2f35'); panel(l + 1.6, l + 2.6, 2.35, 2.8, .02, '#4a3029'); quad([l - .15, 3.24, .3], [r + .15, 2.79, .3], [r + .15, 2.44, b - .1], [l - .15, 2.84, b - .1], '#5a4a43'); quad([r + .15, 2.77, .3], [l - .15, 3.22, .3], [l - .15, 2.82, b - .1], [r + .15, 2.42, b - .1], '#3a302c'); stop(l, b, r, b, r, .05, l, .05);
  });

  // bare party wall of the house beside the yard, seen from the east
  on(spot(456.5, 19.6), spot(456.5, 8.4), (l, r) => {
    const m = r - 3.2; box(l, r, -.5, 5.4, -.3, -.02, '#a9a79e'); quad([l, -.5, 0], [m, -.5, 0], [m, 5.75, 0], [l, 6.35, 0], white, { cell: bare, su: 9, sv: 6.4 }); quad([m, -.5, -.3], [l, -.5, -.3], [l, 6.35, -.3], [m, 5.75, -.3], '#a9a79e');
    quad([m - 4, 6, .12], [m, 5.77, .12], [m, 5.95, -.3], [m - 4, 6.18, -.3], '#d0a04a'); panel(m, r, -.5, 5.4, 0, '#85857f');
    for (const x of [m + .5, m + 1.7]) for (const y of [1.1, 3.7]) { box(x, x + .7, y, y + 1.1, -.02, .04, '#b9b8b0'); panel(x + .06, x + .64, y + .06, y + 1.04, .05, '#39424a'); }
  });

  // cream house: closed end with a lattice on the left, white ground and first floor, open gallery on top
  on([-322.2, -3282], [-327.5, -3295], (l, r) => {
    const cream = '#f0dfae', pale = '#f2d9b0', rim = '#e9d898', end = l + 2.1, B = -14;
    box(l, r, -.5, 11, B, -1.7, cream); box(l, r, 9.9, 11, -1.7, 0, rim); box(l, r, 7.35, 7.75, -1.7, .05, rim); box(l, r, -.5, 7.35, -1.7, -.9, '#edf0ea'); box(l, end, -.5, 7.35, -1, 0, rim);
    panel(l + .3, end - .3, 4.4, 6.9, .02, white, { cell: kit.paint(96, 128, g => { g.fillStyle = '#e9e7d8'; g.fillRect(-4, -4, 104, 136); g.fillStyle = '#8d8c80'; for (let j = 0; j < 8; j++) for (let i = 0; i < 5; i++) g.fillRect(4 + i * 19, 5 + j * 16, 12, 8); }) });
    panel(l, r, 7.75, 9.9, -1.68, pale); for (const x of [l + .12, l + 4.8, l + 9.3, r - .18]) box(x - .18, x + .18, 7.75, 9.9, -.36, 0, cream);
    for (const x of [l + 1.6, l + 3.6, l + 7.6, r - 3]) { box(x, x + 1.2, 7.9, 9.5, -1.7, -1.6, white); panel(x + .1, x + .55, 8, 9.4, -1.58, '#4d5a5e'); panel(x + .65, x + 1.1, 8, 9.4, -1.58, '#4d5a5e'); }
    box(l + 8.2, r, 7.75, 8.75, -.12, .02, cream); for (const y of [8.25, 8.75]) box(l, l + 8.2, y - .03, y + .03, -.08, -.02, '#b9b4a4'); for (let x = l + .8; x < l + 8.2; x += .8) box(x - .02, x + .02, 7.75, 8.75, -.07, -.03, '#b9b4a4', { fine: true });
    for (const y of [.9, 4.5]) for (const x of [l + 3.4, l + 7, l + 10.4]) { box(x, x + 2.2, y, y + 1.6, -.92, -.84, white); for (let i = 0; i < 4; i++) panel(x + .08 + i * .53, x + .52 + i * .53, y + .08, y + 1.52, -.82, '#3f6a5c', { glow: .3 }); }
    // end towards the street, the gallery turns the corner
    T.at(r, 0, B / 2, Math.PI / 2, () => { for (const x of [-4.4, -1.6, 1.4]) for (const y of [4.5, 8]) { box(x, x + 1.1, y, y + 1.5, 0, .06, white); panel(x + .08, x + 1.02, y + .08, y + 1.42, .07, '#4d5a5e'); } box(-6.8, 7, 7.45, 7.7, 0, .9, rim); for (const y of [8.2, 8.7]) box(-6.8, 7, y - .03, y + .03, .82, .88, '#a7a292'); });
    // white block and roof tank behind
    box(l - 4.5, r - .4, -.5, 13.2, -22, B + 5, '#f1f1ee'); box(r - 6.2, r - 4.6, 13.2, 13.5, -10.6, -9.4, '#8f9294'); T.cyl(r - 5.4, 13.5, 14.7, -10, .5, .5, 10, '#b9c0c4', { kind: 'gloss' });
    stop(l, B, r, B, r, 0, l, 0);
  });

  // creeper on the yard wall, bamboo behind the orange one
  const leaf = T.pic.leaves(), bamboo = T.pic.leaves([52, 84, 34], 420), tuft = (s, d, y, a, b, n = 12, size = .8, cell = leaf) => { const [x, z] = T.local(spot(s, d)); T.crown(x, y, z, a, b, a, n, size, cell); };
  for (const s of [460, 487, 494, 501, 509, 517, 532, 552, 571, 576]) tuft(s, D + .7, 2.35, 1.5, .6);
  for (let s = 588; s < 623.5; s += 2.4) tuft(s, D + 1.7 + (s * 5 % 2) * .5, 2.9 + (s * 7 % 3) * .4, 1.9, 1.5, 26, 1.5, bamboo);
  return pack();
};
