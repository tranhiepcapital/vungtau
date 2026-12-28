// Shop fronts of Ba Cu as few triangles: a body, a board with its lettering painted on one picture, a painted shop window, sometimes an awning and the house behind.
import { street } from './streetfront.js';
import { white } from './front.js';
import { drawLogo } from './logo.js';

export function row(kit, shops) {
  const T = street(kit), { box, panel, quad, slab, window } = T, { side, mid } = kit.site;
  const span = ([a, b]) => side > 0 ? [mid - b, mid - a] : [a - mid, b - mid];
  const goods = (back, frame, seed, cloth) => kit.paint(256, 128, g => {
    g.fillStyle = back; g.fillRect(-3, -3, 262, 134); g.fillStyle = 'rgba(255,250,235,.85)'; for (let x = 14; x < 250; x += 40) g.fillRect(x, 12, 22, 3);
    let n = seed; const r = () => (n = n * 16807 % 2147483647) / 2147483647, c = cloth ?? ['#d9d4cb', '#8d3f3a', '#3f5f80', '#e3c67b', '#5f7a5a', '#ffffff'];
    if (cloth) for (let x = 14; x < 246; x += 19) { g.fillStyle = c[r() * c.length | 0]; const h = 40 + r() * 16; g.beginPath(); g.moveTo(x - 4, 42); g.lineTo(x + 4, 42); g.lineTo(x + 8, 42 + h); g.lineTo(x - 8, 42 + h); g.fill(); }
    else for (let y = 44; y < 116; y += 18) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(6, y + 12, 244, 2); for (let x = 8; x < 246; x += 9) { g.fillStyle = c[r() * c.length | 0]; const h = 5 + r() * 7; g.fillRect(x, y + 12 - h, 7, h); } }
    g.fillStyle = '#ffffff1c'; g.beginPath(); g.moveTo(20, 128); g.lineTo(80, 0); g.lineTo(120, 0); g.lineTo(60, 128); g.fill(); g.fillStyle = frame; g.fillRect(-3, -3, 262, 7); g.fillRect(-3, 122, 262, 9); for (const x of [-3, 82, 168, 252]) g.fillRect(x, -3, 6, 134);
  });
  const made = {}, use = (k, f) => made[k] ??= f(), KIND = {
    glass: () => goods('#59646b', '#3b3f44', 7), warm: () => goods('#8a6a48', '#2b2724', 11), cloth: () => goods('#5d5a58', '#dcdcda', 5, ['#b3202f', '#e9e4da', '#27303f', '#d98aa0', '#3f7a5c', '#e2b64a', '#7a4d86']),
    dark: () => goods('#26282b', '#191a1c', 13, ['#2f3438', '#3a332c', '#34383c', '#40382f']), shut: () => T.slats('#ffffff', '#00000040', 6),
    grille: () => kit.paint(128, 96, g => { g.fillStyle = '#ffffff'; g.fillRect(-3, -3, 134, 102); g.strokeStyle = '#00000070'; g.lineWidth = 2; for (let x = 0; x <= 128; x += 11) { g.strokeRect(x, -3, .5, 102); g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 11, 24); g.moveTo(x, 72); g.lineTo(x + 11, 96); g.stroke(); } }),
  };
  // lines: [text, middle x, middle y, width, height (shares of the board), colour, font, outline]; also { logo, name, box }
  const face = (w, h, bg, lines, extra) => kit.paint(Math.round(Math.min(900, Math.max(96, w * 62))), Math.round(Math.min(400, Math.max(40, h * 62))), (g, W, H) => {
    g.fillStyle = bg; g.fillRect(-4, -4, W + 8, H + 8); extra?.(g, W, H); g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const q of lines) {
      if (q.logo) { const [x, y, a, b] = q.box; if (drawLogo(kit, g, q.logo, [x * W, y * H, a * W, b * H])) continue; g.fillStyle = q.fg ?? '#ffffff'; g.font = `bold ${b * H * .7}px Arial, sans-serif`; g.fillText(q.name, (x + a / 2) * W, (y + b / 2) * H); continue; }
      const [t, x, y, a, b, col, font = 'bold', rim] = q, fam = font.includes('script') ? '"Snell Roundhand", "Segoe Script", cursive' : font.includes('serif') ? 'Georgia, "Times New Roman", serif' : '"Helvetica Neue", Arial, sans-serif', st = font.replace(/script|serif/, '').trim() || 'bold';
      let s = b * H; g.font = `${st} ${s}px ${fam}`; s *= Math.min(1, a * W / g.measureText(t).width); g.font = `${st} ${s}px ${fam}`; if (rim) { g.strokeStyle = rim; g.lineWidth = s * .12; g.lineJoin = 'round'; g.strokeText(t, x * W, y * H); } g.fillStyle = col; g.fillText(t, x * W, y * H);
    }
  });
  const awning = (l, r, y, z, c, out = 1.5, drop = .55) => {
    const cell = c[1] ? use('awn' + c, () => kit.paint(64, 32, g => { g.fillStyle = c[0]; g.fillRect(-3, -3, 70, 38); g.fillStyle = c[1]; for (const x of [0, 32]) g.fillRect(x, -3, 16, 38); })) : undefined, o = cell ? { cell, su: 1.2, sv: 3 } : {}, col = cell ? white : c[0];
    quad([l, y - drop, z + out], [r, y - drop, z + out], [r, y, z], [l, y, z], col, o); quad([r, y - drop - .02, z + out], [l, y - drop - .02, z + out], [l, y - .02, z], [r, y - .02, z], '#8b8882'); panel(l, r, y - drop - .28, y - drop, z + out + .01, col, o);
  };
  for (const q of shops) {
    const [l, r] = span(q.s), w = r - l, z = q.z ?? 0, d = q.d ?? 12, { h } = q; if (!h) { q.make?.({ ...T, l, r, w, z, face, awning, use, KIND, side, small: kit.small }); continue; }
    const by = q.by ?? 3.1, bh = q.bh ?? h - by, out = q.out ?? .35;
    box(l + .02, r - .02, -.6, q.body ?? h - .05, z - d, z, q.wall);
    if (q.g !== false) { const k = q.g ?? 'glass', side = q.jamb ?? .3; panel(l + side, r - side, .12, by - .05, z + .03, q.gc ?? white, { cell: use(k, KIND[k]), su: k === 'shut' || k === 'grille' ? 3.2 : 4.4, sv: 9, glow: k === 'shut' || k === 'grille' ? 0 : k === 'dark' ? .2 : .55 }); if (q.pier) for (const x of [l, r - side]) box(x, x + side, -.5, by, z - .1, z + .28, q.pier); }
    if (q.bg) { box(l, r, by, by + bh, z - .1, z + out, q.rim ?? q.bg); const e = q.edge ?? 0; panel(l + e, r - e, by + e, by + bh - e, z + out + .015, white, { cell: face(w - 2 * e, bh - 2 * e, q.bg, q.t ?? [], q.art), glow: .5 }); }
    for (const [y, H, col, t, o2 = out + .06, bg2 = col] of q.bands ?? []) { box(l + .04, r - .04, y, y + H, z - .1, z + o2, bg2); panel(l + .04, r - .04, y, y + H, z + o2 + .015, white, { cell: face(w, H, col, t), glow: .45 }); }
    if (q.awn) awning(l - .1, r + .1, q.ay ?? by, z + .1, q.awn, q.ao);
    // the house that rises behind the board
    if (q.up) { const u = q.up, zu = z - (u.z ?? 1.5), a = l + (u.l ?? 0), b = r - (u.r ?? 0), y0 = u.y ?? h - .1; box(a, b, y0 - 1, u.h, z - d, zu, u.wall);
      if (u.win !== null) panel(a + .1, b - .1, y0, u.h - .3, zu + .03, white, { cell: use(u.wall + (u.rail ?? ''), () => window(u.wall, { rail: u.rail, w: .62, h: .5, glass: u.glass ?? '#6f8f9c', frame: u.frame ?? white, bars: 1 })), su: u.su ?? 2.4, sv: u.sv ?? 3.2 });
      box(a - .12, b + .12, u.h, u.h + .22, z - d, zu + .2, u.cap ?? u.wall);
    }
    q.make?.({ ...T, l, r, w, z, face, awning, use, KIND, side, small: kit.small });
  }
  return { ...T, face, awning, use, KIND, span };
}
