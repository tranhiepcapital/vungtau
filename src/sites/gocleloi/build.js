// Corner of Lê Lợi and Lê Hồng Phong as it was in November 2024: open café with green awning and umbrellas, motorbike shops under awnings with a green and a red board,
// yellow-green wall with a red gate on Lê Lợi, and the building wrapped in green netting across the street. It may be finished by now.
import { tools } from '../nhathovungtau/build.js';
import plan, { WALL } from './plan.js';

export default kit => {
  const T = tools(kit, plan.turn), { box, panel, text, quad, beam, cyl } = T, small = kit.small;
  const tin = kit.paint(32, 32, g => { g.fillStyle = '#7fa593'; g.fillRect(0, 0, 32, 32); g.fillStyle = '#5b7f70'; g.fillRect(0, 0, 9, 32); g.fillStyle = '#a4c0b2'; g.fillRect(16, 0, 6, 32); });
  const net = kit.paint(64, 64, g => { g.fillStyle = '#7fb8a8'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#6ba696'; g.fillRect(0, 0, 20, 64); g.fillStyle = '#93c7b8'; g.fillRect(36, 0, 9, 64); g.fillStyle = '#55877b'; g.fillRect(0, 58, 64, 6); });
  // café and shops share one low roof
  box(-21, 14, -.5, 3.9, -9, -4.5, '#4a4c45'); panel(-20.8, -8.2, 0, 3.2, -4.45, '#1d211c', { glow: .15 }); box(-21.15, -21, -.5, 3.9, -9, -4.5, '#8fa89b');
  quad([-21, 3, 1.8], [-8, 3, 1.8], [-8, 3.9, -4.6], [-21, 3.9, -4.6], '#ffffff', { cell: tin, su: 1 }); quad([-21, 2.6, 1.82], [-8, 2.6, 1.82], [-8, 3, 1.82], [-21, 3, 1.82], '#6f9483'); quad([-8, 2.98, 1.8], [-21, 2.98, 1.8], [-21, 3.85, -4.6], [-8, 3.85, -4.6], '#3f4a44');
  for (let x = -20.8; x < -8; x += 4.2) cyl(x, 0, 3, 1.7, .05, .05, 5, '#c9cfcb');
  const seat = (x, z) => { box(x - .35, x + .35, .68, .73, z - .35, z + .35, '#dfe3df'); box(x - .04, x + .04, 0, .68, z - .04, z + .04, '#aab0ac'); if (small) return; for (const s of [-1, 1]) { box(x + s * .75 - .2, x + s * .75 + .2, .4, .45, z - .2, z + .2, '#e8ebe7'); box(x + s * .93 - .02, x + s * .93 + .02, 0, .9, z - .2, z + .2, '#e8ebe7'); } };
  for (const x of [-19, -15.6, -12.4, -9.4]) for (const z of [-2.6, .3]) seat(x, z);
  for (const [x, z] of [[-23.4, 1.6], [-23.8, -2.2], [-20.2, 3.2], [-25.6, -.4]]) { cyl(x, 0, 2.6, z, .04, .04, 5, '#d5dad6'); cyl(x, 2.25, 2.85, z, 1.7, .05, 4, '#a9d3b4', { open: true, from: .78 }); cyl(x, 2.24, 2.26, z, 1.7, 1.7, 4, '#7fae8c', { from: .78 }); seat(x + .1, z + .5); }
  // motorbike shops: one awning each
  [['#3d5f94', '#8a2430', 'BÁN XE'], ['#a62a30', '#a62a30', ''], ['#3c6f4c', '#1f3f2c', 'BÁN XE'], ['#8b8f8c', '#2a2c2c', ''], ['#c9b07a', '#6b4c2e', '']].forEach(([cloth, band, t], i) => {
    const a = -8 + i * 4.4, b = a + 4.4; panel(a + .2, b - .2, 0, 2.9, -4.44, i % 2 ? '#23211f' : '#2e2a24', { glow: .3 }); box(a, a + .2, 0, 3.6, -4.5, -1.6, '#b9b2a2');
    quad([a, 2.7, 1.2], [b, 2.7, 1.2], [b, 3.6, -2.2], [a, 3.6, -2.2], cloth); quad([b, 2.68, 1.2], [a, 2.68, 1.2], [a, 3.58, -2.2], [b, 3.58, -2.2], '#55564f'); panel(a + .1, b - .1, 2.25, 2.75, 1.23, band); if (t) text(t, (a + b) / 2, 2.5, 1.26, 2.6, .36, '#ffffff', { glow: .5 });
  });
  box(-8.1, -4.9, 3.9, 6, -2.4, -2.2, '#2f8f4e'); panel(-7.8, -5.2, 5, 5.5, -2.18, '#f0d94a'); panel(-7.8, -5.7, 4.3, 4.7, -2.18, '#eef3ea'); box(-4.7, -1.3, 3.9, 6.4, -2.4, -2.2, '#8f1f2b'); panel(-4.4, -1.6, 5.1, 5.7, -2.18, '#e9c14a'); panel(-4.4, -2.2, 4.3, 4.8, -2.18, '#f0e6e2'); box(.2, 3.8, 3.9, 5.6, -2.4, -2.2, '#26372b'); panel(.5, 3.5, 4.5, 5.1, -2.18, '#c9b23c');
  // building under the net: slabs and columns show where it is open
  T.at(14.8, 0, 34, Math.PI, () => {
    const y0 = T.land(0, 0) - .3; for (let k = 0; k < 5; k++) box(-8.6, 8.6, 3.2 + k * 3.1, 3.5 + k * 3.1, -13.8, -.3, '#9b9a94'); box(-8.4, 8.4, y0, 15.8, -13.6, -5, '#4b504d');
    for (const x of [-8.4, -4.2, 0, 4.2, 8.4]) box(x - .2, x + .2, y0, 15.9, -.75, -.35, '#a8a69f');
    for (const [a, b, u, v] of [[-8.8, -.6, 3.8, 16.6], [3.6, 8.8, 3.8, 16.6], [-.6, 3.6, 9.8, 16.6]]) quad([a, u, 0], [b, u, 0], [b, v, 0], [a, v, 0], '#ffffff', { cell: net, su: 2.1, sv: 3.1 });
    quad([8.8, 3.8, 0], [8.8, 3.8, -14], [8.8, 16.6, -14], [8.8, 16.6, 0], '#ffffff', { cell: net, su: 2.1, sv: 3.1 }); quad([-8.8, 3.8, -14], [-8.8, 3.8, 0], [-8.8, 16.6, 0], [-8.8, 16.6, -14], '#ffffff', { cell: net, su: 2.1, sv: 3.1 });
    for (const x of [-2, 2.6]) beam([x, 16, -4], [x, 19, -4], .1, .1, '#5a6a72'); beam([-3, 19, -4], [3.6, 19, -4], .1, .1, '#5a6a72');
    box(-9, 3, y0, 2.5, .3, .42, '#e9ecec'); box(3, 9, y0, 2.4, .3, .4, '#5f8f8c');
    for (let i = 0; i < 4; i++) box(-6.2 + i * 1.75, -4.6 + i * 1.75, y0, 1.35, 1.6, 3, i % 2 ? '#d9654a' : '#e07a5c'); T.stop(-6.3, 1.5, .8, 1.5, .8, 3.1, -6.3, 3.1);
    box(9.6, 11.4, .6, 3.8, 2, 2.15, '#2c72b8'); panel(9.75, 11.25, 1.5, 3, 2.17, '#e8f1f6'); for (const x of [9.7, 11.3]) beam([x, y0, 2.07], [x, .7, 2.07], .08, .08, '#8a9296');
  });
  // wall on Lê Lợi, seen from the road in the west: local x runs south along it
  const [X, Z0, , Z1] = WALL, dx = X - plan.at[0], dz = (Z0 + Z1) / 2 - plan.at[1], half = (Z0 - Z1) / 2;
  T.at(.8 * dx + .6 * dz, 0, -.6 * dx + .8 * dz, -plan.turn - Math.PI / 2, () => {
    const y0 = T.land(0, 0) - .4, n = 7, step = (2 * half) / n; box(-half, half, y0, 2.3, -.12, .12, '#cfd86a'); box(-half, half, 2.3, 2.45, -.18, .18, '#e3e79a');
    for (let i = 0; i <= n; i++) box(-half + i * step - .22, -half + i * step + .22, y0, 2.75, -.24, .24, '#7fa3ad'); for (let i = 0; i < n; i++) panel(-half + i * step + .5, -half + (i + 1) * step - .5, 0, .55, .14, '#a8382f');
    T.stop(-half, -.2, half, -.2, half, .2, -half, .2);
    for (let x = half + .3; x < half + 3; x += .3) box(x, x + .06, 0, 2.7, -.03, .03, '#c62f36'); box(half + .2, half + 3, 2.6, 2.75, -.05, .05, '#c62f36'); box(half + 3, half + 5.4, y0, 2.4, -.12, .12, '#d9dd7c');
    for (const x of [-9.6, -5.4, -1.2]) beam([x, 0, -.6], [x, 7.4, -.6], .12, .12, '#6d7678'); box(-10, -.8, 3.5, 7.4, -.5, -.35, '#1f7fc4'); text('THIẾT KẾ - THI CÔNG', -5.4, 6, -.32, 8.2, .85, '#ffffff', { glow: .5 }); text('TRỌN GÓI', -5.4, 4.9, -.32, 4, .75, '#f2dc4c', { glow: .5 });
    box(half - 1.4, half + 3, 3.4, 5, -.6, -.5, '#dfe8c9'); panel(half - 1.2, half + 2.8, 3.6, 4.1, -.48, '#4f9a3c'); beam([half - 1.2, 0, -.55], [half - 1.2, 5, -.55], .1, .1, '#6d7678'); beam([half + 2.8, 0, -.55], [half + 2.8, 5, -.55], .1, .1, '#6d7678');
  });
  // tiles run up to the wall, as in the photo
  const tile = kit.paint(64, 64, g => { g.fillStyle = '#b3a283'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#4a4f5a'; g.fillRect(8, 8, 30, 30); g.strokeStyle = '#998a6e'; g.strokeRect(0, 0, 64, 64); }), at = (x, z) => { const u = x - plan.at[0], v = z - plan.at[1], a = .8 * u + .6 * v, b = -.6 * u + .8 * v; return [a, T.land(a, b) + .06, b]; };
  for (let z = -2786; z < -2746; z += 5) quad(at(-799, z + 5), at(-789, z + 5), at(-789, z), at(-799, z), '#ffffff', { cell: tile, su: 1.3 });
  kit.lamp(-14, 2.9, 0, 7); return T.root;
};
