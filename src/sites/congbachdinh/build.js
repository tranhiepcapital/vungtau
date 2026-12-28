// Seen: white gate with pediment on two pylons with green capitals, both lines of lettering (partly blurred), a white booth on each side, potted trees; garden wall of rubble, cream piers, green balusters and red tiles; towards the museum a high rubble wall with blind arches.
// Measured to about .5 m. Guessed: wall between stations 126 and 153, everything behind the gate.
import { front, white } from '../front.js';
import { spot, gate, walls } from './plan.js';

const { atan2, hypot, sin, cos, PI, round } = Math;
export default kit => {
  const T = front(kit), { root, box, panel, slab, at, r, cyl, ball, tris, V } = T, [X, Z] = kit.site.at, cream = '#ead9a8', green = '#1f5145', tile = '#b0412f';
  // Frame between two stations: +x towards Bãi Trước, +z to the road, y = 0 on the ground there.
  const bay = (a, b, f) => { const p = spot(a), q = spot(b), dx = q[0] - p[0], dz = q[1] - p[1], w = hypot(dx, dz), m = spot((a + b) / 2, -1.5); at(p[0] - X, kit.land(m[0] - X, m[1] - Z), p[1] - Z, atan2(-dz, dx), () => f(w)); };
  // Long members in light quality: only the face to the road and the top
  const bar = (l, e, y0, y1, z0, z1, col, o) => { if (!kit.small) return box(l, e, y0, y1, z0, z1, col, o); panel(l, e, y0, y1, z1, col, o); T.floor(l, e, z0, z1, y1, col, o); };
  const rubble = (g, w, h, tones) => { g.fillStyle = '#5b5347'; g.fillRect(-3, -3, w + 6, h + 6); for (let y = -4; y < h; y += 11) for (let x = -6 + (y % 2) * 5; x < w; x += 15) { g.fillStyle = tones[kit.random() * tones.length | 0]; g.beginPath(); g.ellipse(x + r(4, 9), y + r(4, 7), r(6, 8.5), r(4.4, 6), r(-.5, .5), 0, 7); g.fill(); } };
  const base = kit.paint(256, 48, g => rubble(g, 256, 48, ['#9b8866', '#857456', '#ab9a78', '#73674f', '#8f7a58']));
  const arched = kit.paint(200, 120, g => { rubble(g, 200, 120, ['#958b78', '#7f7565', '#a89e8a', '#6d6557', '#8d7f68']); g.fillStyle = '#3a3228a0'; g.beginPath(); g.arc(100, 122, 74, PI, 0); g.fill(); for (const [R, l, c] of [[80, 16, '#4e4437'], [80, 11, '#b5aa94']]) { g.lineWidth = l; g.strokeStyle = c; g.beginPath(); g.arc(100, 122, R, PI, 0); g.stroke(); } g.strokeStyle = '#4e4437'; g.lineWidth = 2; for (let a = .15; a < PI; a += .21) { g.beginPath(); g.moveTo(100 - 74 * cos(a), 122 - 74 * sin(a)); g.lineTo(100 - 86 * cos(a), 122 - 86 * sin(a)); g.stroke(); } });
  const balusters = kit.paint(192, 48, g => { g.fillStyle = '#16261f'; g.fillRect(-3, -3, 198, 54); for (let x = 6; x < 192; x += 15) { g.fillStyle = '#2b6a58'; g.beginPath(); g.ellipse(x + 3, 26, 5.5, 15, 0, 0, 7); g.fill(); g.fillRect(x, -3, 6, 54); g.fillStyle = '#63a08c'; g.fillRect(x + 1, 0, 1.6, 48); } });
  const cap = (x, y, h, col, y1 = .36) => { box(x - h, x + h, y, y + .1, -h, h, col); T.put(new kit.THREE.ConeGeometry(h * 1.25, y1, 4, 1, true).rotateY(PI / 4).translate(x, y + .1 + y1 / 2, 0), col); };
  const each = ([a, b], w, f) => { const n = round((b - a) / w); for (let i = 0; i < n; i++) bay(b - (b - a) * i / n, b - (b - a) * (i + 1) / n, l => { f(l, i, n); T.stop(0, -.3, l, -.3, l, .3, 0, .3); }); };
  for (const run of walls.cream) each(run, 3.9, (w, i, n) => {
    if (!kit.small) box(0, w, -.8, .72, -.22, .24, '#8d7c5d'); panel(0, w, kit.small ? -.3 : 0, .72, .26, white, { cell: base }); bar(0, w, .72, .92, -.2, .26, cream);
    panel(.3, w - .3, .92, 1.6, .06, white, { cell: balusters }); if (!kit.small) box(0, w, .92, 1.6, -.1, .02, '#22382f'); bar(0, w, 1.6, 1.74, -.2, .22, cream); bar(0, w, 1.74, 1.88, -.26, .28, tile);
    for (const x of i === n - 1 ? [.34, w - .34] : [.34]) { box(x - .34, x + .34, .72, 2, -.34, .34, cream); cap(x, 2, .42, '#f0e2b8'); }
  });
  for (const run of walls.stone) each(run, 3.65, (w, i, n) => {
    if (!kit.small) box(0, w, -.8, 2.1, -.35, .24, '#8d7c5d'); panel(0, w, 0, 2.1, .26, white, { cell: arched }); bar(0, w, 2.1, 2.3, -.3, .34, '#cbbd97');
    panel(.3, w - .3, 2.3, 3, .06, white, { cell: balusters }); if (!kit.small) box(0, w, 2.3, 3, -.1, .02, '#22382f'); bar(0, w, 3, 3.24, -.24, .26, '#d9cba4');
    for (const x of i === n - 1 ? [.3, w - .3] : [.3]) { box(x - .24, x + .24, 0, 3.3, -.32, .34, '#8c826f'); cap(x, 3.3, .36, '#d9cba4', .16); }
  });
  bay(171.6, 169, w => { panel(.1, w - .1, .1, 1.9, 0, '#2f5e4f', { cell: balusters }); T.stop(0, -.1, w, -.1, w, .1, 0, .1); });
  bay(gate + .5, gate - .5, () => at(.5, 0, -4.2, 0, () => {
    at(0, 0, 0, 0, () => {
    for (const s of [-1, 1]) {
      const x = s * 3.5; box(x - .66, x + .66, -.3, .3, -.66, .66, white); box(x - .54, x + .54, .3, 3.42, -.54, .54, white); for (const [e, y] of [[.6, 3.42], [.7, 3.6], [.8, 3.86]]) box(x - e, x + e, y, y + .26, -e, e, green);
      for (let i = 0; i < 5; i++) { box(x - .2, x + .2, 1.1 + i * .43, 1.48 + i * .43, .5, .56, '#35685c'); if (!kit.small) box(x - .05, x + .05, 1.24 + i * .43, 1.34 + i * .43, .55, .59, '#cfdcd6'); }
      for (let i = 0; i < 3; i++) box(x - .28 + i * .22, x - .16 + i * .22, 4.35, 5.3, .44, .5, '#dfe5e6');
      T.stop(x - .66, -.66, x + .66, -.66, x + .66, .66, x - .66, .66);
    }
    const arc = Array.from({ length: 13 }, (_, i) => [2.5 * cos(i * PI / 12), 4.12 + .66 * sin(i * PI / 12)]);
    slab([[-3.95, 4.12], ...[...arc].reverse(), [3.95, 4.12], [3.95, 5.85], [-3.95, 5.85]], -.45, .45, white);
    box(-4.5, 4.5, 5.82, 6.04, -.75, .75, '#f0f1ee'); slab([[-4.35, 6.04], [4.35, 6.04], [0, 7.05]], -.5, .5, '#e3ebea'); for (const s of [-1, 1]) T.beam([s * 4.55, 6.06, 0], [0, 7.14, 0], 1.5, .2, '#f6f7f4');
    T.put(new kit.THREE.TorusGeometry(.2, .05, 5, 10).translate(0, 6.5, .52), '#cdd8d8');
    // Lettering on the red band over the arch and the English line that hangs in it.
    const band = kit.paint(640, 152, g => { g.clearRect(-3, -3, 646, 158); const cx = 320, R = 470, cy = 494; g.strokeStyle = '#b5583f'; g.lineWidth = 46; g.beginPath(); g.arc(cx, cy, R - 24, -PI / 2 - .69, -PI / 2 + .69); g.stroke(); const t = 'DI TÍCH LỊCH SỬ VĂN HÓA BẠCH DINH'; g.font = '900 33px "Helvetica Neue", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      [...t].forEach((c, i) => { const a = (i - (t.length - 1) / 2) * .0365; g.save(); g.translate(cx + sin(a) * (R - 22), cy - cos(a) * (R - 22)); g.rotate(a); g.lineWidth = 6; g.strokeStyle = '#e9e4f4'; g.strokeText(c, 0, 0); g.fillStyle = '#4b48a8'; g.fillText(c, 0, 0); g.restore(); }); });
    panel(-2.75, 2.75, 4.1, 5.1, .5, white, { cell: band, kind: 'cut', glow: .5 });
    const line = kit.paint(512, 36, g => { g.clearRect(-3, -3, 518, 42); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 27px "Arial Narrow", Arial, sans-serif'; const t = 'WHITE PALACE HISTORICAL CULTURAL RELIC'; g.translate(256, 19); g.scale(Math.min(1, 500 / g.measureText(t).width), 1); g.lineWidth = 4; g.strokeStyle = '#eef0fa'; g.strokeText(t, 0, 0); g.fillStyle = '#4a5cb8'; g.fillText(t, 0, 0); });
    panel(-2.2, 2.2, 4.14, 4.46, .3, white, { cell: line, kind: 'cut', glow: .5 }); box(-2.8, 2.8, 4.08, 4.14, .2, .28, '#c9cdd0'); }).scale.y = 1.3;
    // Potted trees, folded leaves of the wooden gate and the drive behind.
    for (const x of [-3.5, 3.5]) {
      cyl(x, 0, .55, 1.25, .34, .48, 8, '#5f6b4c'); cyl(x, .5, 1.3, 1.25, .06, .05, 5, '#5a4632'); for (const [dx, y, e] of [[0, 1.95, .42], [-.36, 1.4, .3], [.36, 1.3, .32], [.1, .95, .3]]) ball(x + dx, y, 1.25, e, e * .55, e, '#31602f', kit.small ? { n: 5, m: 4 } : { n: 7, m: 5 }); T.post(x, 1.25, .45);
    }
    box(-2.9, -1.9, .05, 2.05, -.75, -.65, '#6d5a34'); box(2.6, 2.9, .05, 1.9, -1.6, -.6, '#5d4c2e'); kit.lamp(...((p, y) => [p[0], y + 3.9, p[1]])(T.world([0, .2]), T.land(0, .2)), 6);
    // Booths under tiled hip roofs.
    for (const [l, e, front] of [[4.7, 9.4, -.6], [-10.4, -4.9, -.6]]) {
      const m = (l + e) / 2, B = -5.2; box(l, e, -.5, 2.75, B, front, white); box(l - .5, e + .5, 2.75, 3, B - .4, front + .7, '#f3f2ec'); T.loft([[l - .4, 3, front + .6], [e + .4, 3, front + .6], [e + .4, 3, B - .3], [l - .4, 3, B - .3]], [[m - .8, 4.05, -3.3], [m + .8, 4.05, -3.3], [m + .8, 4.05, -3.32], [m - .8, 4.05, -3.32]], tile);
      slab([[m - .85, 1], [m + .85, 1], [m + .85, 2.2], ...Array.from({ length: 5 }, (_, i) => [m + .85 * cos((i + 1) * PI / 6), 2.2 + .22 * sin((i + 1) * PI / 6)]), [m - .85, 2.2]], front, front + .05, '#4a2521'); box(m - 1.05, m + 1.05, .88, 1, front, front + .2, '#e7e5de');
      for (let i = 0; i < 4; i++) box(m - .85 + i * .47, m - .55 + i * .47, .35, .72, front, front + .03, '#5a231f');
    }
  }));
  return root;
};
