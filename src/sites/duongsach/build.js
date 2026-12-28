// Seen: the magenta columns bending over the road with orange posts, the iron frame with letters between them (seen from behind only, so no words here), Kem Tràng Tiền, Vũ Huỳnh, Mary Book and Viva under grey tiled roofs, red lanterns and rows of small flags.
// Guessed: depth, rears, the full names on the kiosks (only the part that can be read is written).
import { row } from '../bacufront.js';
const W = '#f4f2ee', S0 = 1412;
export default kit => {
  const T = row(kit, [
    { s: [1390, 1397.6], h: 3.1, d: 5, out: 1.25, by: 2.9, bh: 1.5, wall: '#1f6b46', bg: '#1f7a4c', rim: '#1c5f3e', edge: .06, g: 'dark', pier: '#1f6b46', jamb: .8, t: [['KEM TRÀNG TIỀN', .39, .42, .73, .4, W, '900'], ['ĐƯỜNG SÁCH VŨNG TÀU', .5, .8, .5, .14, '#cfe6d6']] },
    { s: [1398.4, 1407.5], h: 3.3, d: 6, by: 2.45, bh: .6, out: 1, wall: '#3f4145', bg: '#26282b', g: 'warm', t: [['VŨ HUỲNH', .5, .5, .5, .8, '#e8372c', '900']] },
    { s: [1408.5, 1419.1], h: 3.2, d: 6, by: 2.6, bh: .4, out: .6, wall: '#33363a', bg: '#2a2c30', g: 'glass', t: [] },
  ]), { box, panel, quad, slab, at, text, cyl, stop, limb, roof, face, awning, use, KIND, pack, THREE } = T, small = kit.small, X = s => s - S0;
  for (const [a, b] of [[1398.4, 1407.5], [1408.5, 1419.1]]) roof(X(a) - .4, X(b) + .4, -6.4, .8, 3.1, 1.6, '#8b8d90');
  text('MARY BOOK', X(1413.8), 3.75, .95, 6.4, .95, '#e9e9e6', { glow: .4 });
  // Viva across the street
  at(0, 0, 19.2, Math.PI, () => {
    const l = -X(1412), r = -X(1396); box(l, r, -.5, 3, -2.2, -.4, '#4a3a34'); panel(l + .2, r - .2, .1, 2.8, -.37, W, { cell: use('warm', KIND.warm), su: 4.4, sv: 9, glow: .5 }); quad([l - .4, 3, .5], [r + .4, 3, .5], [r + .1, 4.3, -1.6], [l - .1, 4.3, -1.6], '#6a6c70'); quad([r + .4, 2.97, .5], [l - .4, 2.97, .5], [l - .1, 4.2, -1.6], [r + .1, 4.2, -1.6], '#4a3f3a');
    text('Viva', r - 4.2, 3.55, .3, 3.6, 1.25, '#c8302a', { rim: W, glow: .4 }); for (let x = l + .6; x < r; x += small ? 2.4 : 1.2) cyl(x, 2.45, 2.85, .62, .15, .15, 6, '#c8261f'); for (const x of [l + 3, l + 7.6]) { quad([x - 1.6, 2.5, 2.1], [x + 1.6, 2.5, 2.1], [x + 1.6, 3, .45], [x - 1.6, 3, .45], '#ae3530'); }
  });
  // gate: columns on both pavements leaning over the road, orange posts, the frame between
  const g = X(1388), P = '#87343e', O = '#9b4834';
  for (const s of [-1, 1]) { const z = 9.6 + s * -1 * 6.5, o = s; limb([[g, 0, z, .5], [g, 2.6, z + o * .25, .42], [g, 4.6, z + o * .1, .34], [g, 6.3, z + o * -.0 + o * .9, .28], [g, 7.4, z + o * 2, .2]], 6, P); box(g - .5, g + .5, 0, 3.6, z - o * 1.1 - .3, z - o * 1.1 + .3, O); for (const y of [.8, 1.7, 2.6]) for (const k of [-.52, .53]) at(g + k, 0, z - o * 1.1, k > 0 ? Math.PI / 2 : -Math.PI / 2, () => panel(-.2, .2, y, y + .4, 0, y === 1.7 ? '#f0d9a0' : '#7a3a6a')); stop(g - .5, z - 1.3, g + .5, z - 1.3, g + .5, z + 1.3, g - .5, z + 1.3); }
  for (const y of [6.4, 7.3]) box(g - .04, g + .04, y, y + .07, 4.6, 14.6, '#55595d'); for (let z = 4.6; z <= 14.7; z += small ? 2.5 : 1.25) box(g - .03, g + .03, 6.4, 7.35, z - .03, z + .03, '#55595d');
  // strings of small red flags from the gate to the ice cream kiosk
  const n = small ? 12 : 26; for (let i = 0; i < n; i++) for (const k of [0, 1]) { const t = (i + .5) / n, x = g + 1 + t * 9.5, z = 2.6 - t * (1.6 + k * 1.6), y = 3.9 + k * .5 - Math.sin(t * Math.PI) * .7; quad([x, y - .3, z], [x + .24, y - .3, z], [x + .24, y, z], [x, y, z], '#d0281f'); quad([x + .24, y - .3, z - .01], [x, y - .3, z - .01], [x, y, z - .01], [x + .24, y, z - .01], '#d0281f'); }
  return pack();
};
