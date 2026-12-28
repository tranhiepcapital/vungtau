// Seen: grey stone gate of three bays under two tiers of dark tiles, gold pierced leaves with lotuses and a round medallion, gold couplets, dharma wheel between two dragons, slate walls with key-pattern grilles; behind it a grey hall of open galleries with gold brackets, tiled roofs and a gold spire.
// Guessed: depth, rears, the characters on the pillars (strokes only).
import { temple } from '../templegate.js';
export default kit => {
  const T = temple(kit, { tile: ['#4a5058', '#5d646d', '#2d3237'], roll: '#4d535b', gold: '#d9a92c', under: '#8d949b' }), { box, panel, roof, at, words, cyl, slab, stop, limb, pack } = T;
  const G = '#7b828a', D = '#565d65', gold = '#dcae2e', small = kit.small, ink = words('#3a3324', '#d9ab35');
  const leaf = kit.paint(256, 288, g => {
    g.fillStyle = '#6d5212'; g.fillRect(-3, -3, 262, 294); g.fillStyle = '#e0b63a'; g.strokeStyle = '#e6c04a'; g.lineWidth = 3; g.fillRect(-3, 214, 262, 6); g.fillRect(125, -3, 6, 294); g.fillRect(-3, 280, 262, 10);
    for (const [x, y, s] of [[60, 60, 20], [196, 60, 20], [40, 120, 17], [216, 120, 17], [92, 100, 15], [164, 100, 15], [60, 178, 18], [196, 178, 18], [100, 30, 13], [156, 30, 13]]) for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse?.(x + i * s * .42, y, s * .3, s * .85, i * .42, 0, 7); g.fill(); }
    for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(20 + i * 20, 200 - (i % 3) * 26, 13, 0, 4.4); g.stroke(); } g.beginPath(); g.arc(128, 142, 34, 0, 7); g.fill(); g.strokeStyle = '#7a5a14'; for (const r of [28, 17]) { g.beginPath(); g.arc(128, 142, r, 0, 7); g.stroke(); } for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(128, 142); g.lineTo(128 + 28 * Math.cos(i * .785), 142 + 28 * Math.sin(i * .785)); g.stroke(); }
    g.strokeStyle = '#e0b63a'; for (const x of [16, 144]) g.strokeRect(x, 230, 96, 40); for (const x of [64, 192]) for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse?.(x + i * 9, 250, 6, 13, i * .5, 0, 7); g.fill(); }
  });
  const key = kit.paint(96, 96, g => { g.fillStyle = '#3f464c'; g.fillRect(-3, -3, 102, 102); g.strokeStyle = '#b9c0c4'; g.lineWidth = 5; for (let i = -96; i < 192; i += 24) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 48, 48); g.lineTo(i, 96); g.stroke(); } g.strokeRect(2, 2, 92, 92); });
  const slate = kit.paint(128, 96, g => { const c = ['#4b5a58', '#566664', '#414f4f', '#5f6d6a']; for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { g.fillStyle = c[(i * 7 + j * 5 + (i * j) % 3) % 4]; g.fillRect(i * 16, j * 12, 15.2, 11.2); } });
  const fret = kit.paint(128, 24, g => { g.strokeStyle = gold; g.lineWidth = 3; for (let x = 2; x < 128; x += 21) { g.strokeRect(x, 3, 15, 18); g.strokeRect(x + 5, 8, 5, 8); } });
  // pillars, couplets, leaves
  for (const [x, w, h] of [[-3.55, .55, 4.35], [-1.95, .62, 5.6], [1.95, .62, 5.6], [3.55, .55, 4.35]]) { box(x - w / 2, x + w / 2, -.5, h, -.45, .45, G); box(x - w / 2 - .08, x + w / 2 + .08, -.5, .5, -.52, .52, D); panel(x - .2, x + .2, .8, 4, .47, '#ffffff', { cell: ink }); stop(x - .4, -.5, x + .4, -.5, x + .4, .5, x - .4, .5); }
  panel(-1.62, 1.62, .06, 3.95, 0, '#ffffff', { cell: leaf, glow: .22 }); if (!small) panel(-1.62, 1.62, 3.95, 4.5, 0, '#ffffff', { cell: fret, kind: 'cut' });
  for (const s of [-1, 1]) { const a = Math.min(s * 2.28, s * 3.25), b = Math.max(s * 2.28, s * 3.25); panel(a, b, .06, 3.2, 0, '#ffffff', { cell: [leaf[0], leaf[1], (leaf[0] + leaf[2]) / 2, leaf[3]], glow: .2 }); box(a, b, 3.5, 4.3, -.35, .3, D); roof(s * 3.05, 0, 1.75, 1.15, 4.35, .85, { lift: .4 }); }
  stop(-1.6, -.15, 1.6, -.15, 1.6, .15, -1.6, .15);
  box(-2.3, 2.3, 4.5, 6, -.42, .42, D); box(-1.45, 1.45, 4.62, 5.75, .42, .5, gold); { const name = kit.paint(330, 120, (g, w, h) => { g.fillStyle = '#2f2a24'; g.fillRect(-3, -3, w + 6, h + 6); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#dfe2e4'; g.font = 'bold 40px Georgia, "Times New Roman", serif'; g.fillText('CHÙA VẠN PHƯỚC', w / 2, h * .44, w * .94); g.font = 'bold 15px Georgia, serif'; g.fillText('223 BA CU', w / 2, h * .8); }); panel(-1.38, 1.38, 4.68, 5.69, .52, '#ffffff', { cell: name, glow: .35 }); }
  roof(0, 0, 3.05, 1.45, 6.05, .75, { lift: .45 }); box(-1.35, 1.35, 6.5, 7.5, -.4, .4, D); panel(-.75, .75, 6.7, 7.3, .42, '#3a3128'); roof(0, 0, 2.2, 1.15, 7.5, .85, { lift: .42 });
  { const y = 8.75; T.put(new kit.THREE.TorusGeometry(.3, .06, 5, small ? 10 : 16).translate(0, y, 0), gold, {}); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; T.beam([-.3 * Math.cos(a), y - .3 * Math.sin(a), 0], [.3 * Math.cos(a), y + .3 * Math.sin(a), 0], .05, .05, gold); } }
  // dragons along the ridges
  for (const [x, y, k] of [[1.05, 8.1, 1], [2.1, 6.75, .9], [3.2, 5.2, .9]]) for (const s of [-1, 1]) limb([[s * (x + .5 * k), y - .12, 0, .1], [s * (x + .2 * k), y + .1, 0, .12], [s * x, y + .02, 0, .11], [s * (x - .2 * k), y + .3, 0, .13], [s * (x - .32 * k), y + .42, 0, .05]], 5, gold);
  // slate walls with grilles
  for (const [l, r] of [[-7.9, -3.8], [3.8, 7.9]]) { box(l, r, -.5, 2.9, -.2, .15, '#4f5c5b'); panel(l, r, 0, 2.9, .16, '#ffffff', { cell: slate, su: 2.6, sv: 2 }); const m = (l + r) / 2; panel(m - .8, m + .8, .95, 2.4, .19, '#ffffff', { cell: key }); T.wall(l, r, -.02, 2.75, '#4f5c5b'); }
  // hall: three open galleries, tiled eaves, gold brackets, spire
  const z0 = -33, z1 = -10, hall = kit.paint(128, 96, g => { g.fillStyle = '#6f777f'; g.fillRect(-3, -3, 134, 102); g.fillStyle = '#353b42'; g.fillRect(12, 18, 104, 60); g.fillStyle = '#8d959c'; for (const x of [0, 58, 116]) g.fillRect(x, 0, 12, 96); g.fillStyle = gold; for (const x of [12, 52, 70, 110]) g.fillRect(x, 16, 5, 16); g.fillStyle = '#9aa1a8'; g.fillRect(-3, 76, 134, 22); g.strokeStyle = '#5a626a'; g.lineWidth = 3; for (let x = 4; x < 128; x += 20) g.strokeRect(x, 81, 13, 9); });
  box(-7.2, 7.2, -.5, 17.4, z0, z1, G); for (const [y, h] of [[1, 4], [5, 4.2], [9.2, 4.1], [13.3, 4.1]]) { panel(-7.2, 7.2, y, y + h, z1 + .04, '#ffffff', { cell: hall, su: 4.8, sv: 4.2 }); for (const s of [-1, 1]) at(s * 7.24, 0, (z0 + z1) / 2, s * Math.PI / 2, () => panel(-11.5, 11.5, y, y + h, 0, '#ffffff', { cell: hall, su: 4.8, sv: 4.2 })); }
  box(-8, 8, 13, 13.35, z0 - .4, z1 + 1.3, '#8d959c'); panel(-8, 8, 13.35, 14.2, z1 + 1.3, '#ffffff', { cell: key, su: .9, sv: .9 });
  roof(0, (z0 + z1) / 2, 8.6, 12.6, 17.3, 2.6, { lift: .7, cove: 1.2 }); box(-3.2, 3.2, 18.5, 20.6, -23.5, -15.5, G); panel(-3.2, 3.2, 19, 20.6, -15.46, '#ffffff', { cell: hall, su: 3.2, sv: 1.6 }); roof(0, -19.5, 4.4, 5.2, 20.6, 1.7, { lift: .6 });
  T.turned([[.75, 0], [.8, .25], [.55, .5], [.6, .8], [.42, 1.1], [.46, 1.35], [.3, 1.7], [.33, 1.95], [.16, 2.6], [0, 3.3]], 0, 22, -19.5, small ? 8 : 12, gold, {});
  return pack();
};
