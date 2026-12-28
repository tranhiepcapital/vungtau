// Toà nhà Giao Châu, 102A Lê Hồng Phong, and the light-blue corner house on the other side of Nguyễn Văn Trỗi.
// plan, heights and window rows of both street fronts, glass drum with its pink cap, porch, columns, banners, pink roof house, balconies, louvres, signs.
// Letters as read there: GIAO CHÂU, Chứng Khoán Mirae Asset, MIRAE ASSET, TÜV NORD, CHO THUÊ VĂN PHÒNG, BAZAN CAFE, UY MINH, MJ, CÔNG TY TNHH, THIỆN TÂM (shop also in OSM), Building.
// Signs that cannot be read are strokes. Guessed: all backs, the depth of both houses, the roof houses' far sides, ground-floor doors, the low houses behind the blue one, which windows are lit.
import { tools } from '../nhathovungtau/build.js';
import { BLUE, BACK, SHOP } from './plan.js';
const { hypot, atan2, min, max, ceil, floor, sin, PI } = Math;

export default kit => {
  const T = tools(kit), small = kit.small, [X, Z] = kit.site.at, near = small ? {} : { fine: true }, shine = small ? 'matt' : 'gloss', white = '#e6eaec', sky = '#9ed3ea', blue = '#76cff0', navy = '#3a6693';
  // ---- pictures
  const fill = (g, w, h, c) => { g.fillStyle = c; g.fillRect(-4, -4, w + 8, h + 8); };
  const strokes = (g, x, y, w, h, c) => { g.fillStyle = c; let a = x; while (a < x + w - 3) { const l = min(h * (.8 + kit.random() * 1.8), x + w - a); g.fillRect(a, y, l, h); a += l + h * .5; } };
  const write = (g, t, x, y, w, h, c, font = 'bold', align = 'center') => { g.fillStyle = c; g.textAlign = align; g.textBaseline = 'middle'; let s = h; const f = () => { g.font = `${font} ${s}px "Helvetica Neue", Arial, sans-serif`; }; f(); s *= min(1, w / g.measureText(t).width); f(); g.fillText(t, x, y); };
  const panes = lit => kit.paint(192, 128, (g, w, h) => {
    fill(g, w, h, '#39424d'); for (let i = 0; i < 3; i++) { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, lit && i !== 1 ? '#8d98a0' : '#59656f'); q.addColorStop(1, lit ? '#59636b' : '#343d48'); g.fillStyle = q; g.fillRect(i * 64 + 5, 4, 56, h); }
    g.fillStyle = '#c9ced2'; g.fillRect(-4, 30, w + 8, 4); for (let i = 0; i <= 3; i++) g.fillRect(i * 64 - (i % 3 ? 2 : 6), -4, i % 3 ? 4 : 12, h + 8);
  });
  const dark = panes(false), lit = panes(true);
  const drum = kit.paint(64, 128, (g, w, h) => { fill(g, w, h, '#343b45'); g.fillStyle = '#59636f'; g.fillRect(8, 6, 20, h - 12); g.fillStyle = '#aab2b8'; g.fillRect(-4, -4, 7, h + 8); g.fillRect(61, -4, 8, h + 8); g.fillRect(-4, 0, w + 8, 4); g.fillRect(-4, 62, w + 8, 2); });
  const hall = kit.paint(192, 128, (g, w, h) => { fill(g, w, h, '#2f434b'); g.fillStyle = '#18242a'; g.fillRect(6, 40, 84, 90); g.fillStyle = '#4d6871'; g.fillRect(102, 8, 80, 60); g.fillStyle = '#aeb8bc'; for (const x of [0, 94, 188]) g.fillRect(x - 3, -4, 6, h + 8); g.fillRect(-4, 34, w + 8, 4); });
  const curtain = kit.paint(256, 128, (g, w, h) => { fill(g, w, h, '#c4dcd8'); for (let x = 0; x < w; x += 6) { g.fillStyle = `rgba(110,140,140,${.08 + .12 * (x % 4 / 2)})`; g.fillRect(x, 0, 2, h); } g.fillStyle = '#5b767c'; for (let x = 0; x <= w; x += 64) g.fillRect(x - 2, -4, 4, h + 8); g.fillRect(-4, -4, w + 8, 9); });
  const slats = kit.paint(128, 128, (g, w, h) => { fill(g, w, h, '#1f3654'); g.fillStyle = navy; for (let x = 0; x < w; x += 16) g.fillRect(x, -4, 7, h + 8); g.fillStyle = '#6d8ca8'; g.fillRect(-4, 0, w + 8, 34); g.fillStyle = '#4d6f92'; for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 5, 34); });
  const small3 = kit.paint(96, 80, (g, w, h) => { fill(g, w, h, '#dfe4e2'); g.fillStyle = '#a9b8b6'; for (let i = 0; i < 3; i++) g.fillRect(7 + i * 29, 8, 24, 64); });
  const rear = kit.paint(128, 128, (g, w, h) => { fill(g, w, h, '#ffffff'); g.fillStyle = '#8b979d'; g.fillRect(38, 40, 52, 50); g.fillStyle = '#39454f'; g.fillRect(42, 44, 21, 42); g.fillRect(66, 44, 20, 42); });      // guessed: plain windows on the backs
  const door = kit.paint(48, 96, (g, w, h) => { fill(g, w, h, '#d8e6ea'); g.fillStyle = '#4c5a64'; g.fillRect(9, 8, 30, 88); });
  const leaf = kit.paint(256, 96, (g, w, h) => { for (let i = 0; i < 260; i++) { const y = 10 + kit.random() * 80; g.fillStyle = ['#2f5a24', '#477a30', '#5f9140', '#274c20'][i % 4]; g.beginPath(); g.ellipse(kit.random() * w, y, 5 + kit.random() * 6, 3 + kit.random() * 4, kit.random() * 3, 0, 7); g.fill(); } });
  // the front banner: letters left, the firm's mark right, as on the photo
  const mirae = kit.paint(1536, 128, (g, w, h) => { fill(g, w, h, '#cf4551'); write(g, 'Chứng Khoán Mirae Asset', 26, 68, 900, 76, '#ffffff', 'bold', 'left'); write(g, 'MIRAE ASSET', 1040, 60, 410, 66, '#ffffff', 'italic bold', 'left'); strokes(g, 1040, 102, 150, 7, '#ffdcdc'); g.fillStyle = '#f39a3c'; g.beginPath(); g.moveTo(1452, 44); g.lineTo(1500, 12); g.lineTo(1470, 50); g.fill(); });
  const cut = (w, h, f) => kit.paint(w, h, f), ink = (t, c, w, h, font, bg) => cut(w, h, g => { if (bg) fill(g, w, h, bg); write(g, t, w / 2, h * .55, w * .94, h * .84, c, font); });
  const giao = ink('GIAO CHÂU', '#5b6066', 512, 112, 'bold'), tuv = cut(384, 80, g => { fill(g, 384, 80, white); write(g, 'TÜV', 10, 44, 150, 62, '#2c3e78', 'bold', 'left'); write(g, 'NORD', 158, 44, 216, 62, '#2c3e78', '500', 'left'); g.fillStyle = '#2c3e78'; g.fillRect(158, 73, 200, 4); }), side = ink('MIRAE ASSET', '#2c3f8f', 512, 72, 'italic bold', white);
  const lost1 = cut(256, 64, g => { fill(g, 256, 64, white); strokes(g, 6, 8, 230, 24, '#7fa9bd'); strokes(g, 6, 42, 230, 9, '#8fb3c2'); }), lost2 = cut(256, 48, g => { fill(g, 256, 48, white); strokes(g, 6, 12, 240, 24, '#7d878d'); });
  const board = kit.paint(256, 96, (g, w, h) => { fill(g, w, h, '#f3f1f0'); g.strokeStyle = '#a65a5a'; g.lineWidth = 5; g.beginPath(); g.arc(48, 44, 24, 3.3, 6.1); g.stroke(); g.fillStyle = '#a65a5a'; g.fillRect(28, 50, 40, 12); for (let i = 0; i < 4; i++) strokes(g, 96, 12 + i * 21, 146 - i * 14, 9, '#6e6a78'); });
  const red1 = kit.paint(384, 80, (g, w, h) => { fill(g, w, h, '#b01f45'); strokes(g, 22, 22, 340, 30, '#f6e6ea'); strokes(g, 22, 62, 200, 7, '#dfa9b8'); }), red2 = kit.paint(256, 80, (g, w, h) => { fill(g, w, h, '#eceff0'); g.fillStyle = '#b8203e'; g.beginPath(); g.moveTo(20, h + 4); g.quadraticCurveTo(66, 50, 60, -4); g.lineTo(w + 4, -4); g.lineTo(w + 4, h + 4); g.fill(); strokes(g, 84, 12, 120, 9, '#f2cdd3'); strokes(g, 78, 32, 166, 26, '#ffffff'); });
  const rent = kit.paint(512, 96, (g, w, h) => { fill(g, w, h, '#9c1d3c'); write(g, 'CHO THUÊ VĂN PHÒNG', 14, 36, 376, 48, '#ffffff', 'bold', 'left'); strokes(g, 402, 18, 98, 32, '#f0d6dc'); strokes(g, 14, 70, 480, 14, '#eec9d2'); });
  const ad = kit.paint(256, 144, (g, w, h) => { fill(g, w, h, '#f4f2ee'); g.fillStyle = '#b8472f'; g.fillRect(-4, -4, w + 8, 24); g.fillStyle = '#7e2a24'; g.fillRect(120, 66, 136, 26); g.fillStyle = '#23272b'; g.beginPath(); g.ellipse(70, 88, 48, 26, 0, 0, 7); g.fill(); g.fillStyle = '#e8b93a'; g.fillRect(120, 94, 136, 8); strokes(g, 20, 122, 210, 9, '#555'); });
  const yellow = kit.paint(256, 96, (g, w, h) => { fill(g, w, h, '#f0cf3c'); strokes(g, 14, 16, 200, 18, '#8a4a22'); strokes(g, 14, 46, 170, 12, '#7a5a2a'); g.fillStyle = '#f7f7f2'; g.fillRect(-4, 72, w + 8, 30); }), pale = kit.paint(256, 96, (g, w, h) => { fill(g, w, h, '#eef1f2'); g.fillStyle = '#2f9a78'; g.beginPath(); g.moveTo(180, 100); g.quadraticCurveTo(200, 40, 260, 40); g.lineTo(260, 100); g.fill(); strokes(g, 16, 18, 180, 14, '#3a4a54'); strokes(g, 16, 48, 120, 10, '#6a7a84'); });
  const bazan = ink('BAZAN CAFE', '#e8a92c', 384, 64, '900', '#2c4a50');
  const uy = ink('UY MINH', '#33306e', 384, 80, 'bold', blue), mj = cut(512, 80, g => { fill(g, 512, 80, blue); write(g, 'MJ', 10, 44, 150, 78, '#1f63a8', 'bold', 'left'); strokes(g, 176, 10, 150, 22, '#4b3b7a'); strokes(g, 206, 46, 230, 20, '#2a75b5'); });
  const firm = kit.paint(512, 88, (g, w, h) => { fill(g, w, h, '#f2f4f7'); g.fillStyle = '#2b78c2'; g.beginPath(); g.moveTo(40, 40); g.lineTo(78, 14); g.lineTo(116, 40); g.lineTo(78, 62); g.fill(); g.fillRect(56, 68, 44, 6); write(g, 'CÔNG TY TNHH', 156, 36, 236, 36, '#2f6fae', 'bold', 'left'); strokes(g, 404, 22, 90, 27, '#2f6fae'); strokes(g, 180, 66, 280, 8, '#8fa6bd'); });
  const tam = kit.paint(1024, 96, (g, w, h) => { fill(g, w, h, '#e3a92c'); write(g, 'THIỆN TÂM', 470, 42, 260, 70, '#c0332c'); strokes(g, 300, 82, 340, 6, '#c98a3a'); for (const x of [110, 660]) { strokes(g, x, 18, 170, 18, '#6f87a6'); strokes(g, x + 20, 54, 140, 18, '#6f87a6'); } g.fillStyle = '#eef6e2'; g.beginPath(); g.arc(930, 48, 27, 0, 7); g.fill(); g.fillStyle = '#4e9a4a'; g.beginPath(); g.arc(930, 44, 12, 0, 7); g.fill(); });
  const roof = kit.paint(768, 96, (g, w, h) => { fill(g, w, h, '#26313c'); write(g, 'THIỆN TÂM', 30, 50, 330, 68, '#e2324c', 'bold', 'left'); write(g, 'Building', 400, 50, 260, 70, '#27b56c', 'bold', 'left'); });
  const shop = (n, sign) => kit.paint(256, 224, (g, w, h) => {
    fill(g, w, h, '#1c2422'); g.fillStyle = '#3f473a'; g.fillRect(8, 6, w - 16, 92); if (sign) write(g, 'Thiện Tâm', w / 2, 60, 210, 58, '#b7bf2c', 'italic bold'); else for (let i = 0; i < 26; i++) { g.fillStyle = ['#4f9a5a', '#b9a24a', '#b0605a', '#d8d2b8', '#3c6b45'][(i + n) % 5]; g.beginPath(); g.ellipse(24 + kit.random() * 208, 30 + kit.random() * 58, 8 + kit.random() * 14, 6 + kit.random() * 10, 0, 0, 7); g.fill(); }
    for (let i = 0; i < 34; i++) { g.fillStyle = ['#c9b88a', '#7a3b2c', '#5c7f4a', '#b98a3a', '#e6ddc6'][i % 5]; g.fillRect(14 + kit.random() * 220, 116 + floor(kit.random() * 4) * 26, 8 + kit.random() * 12, 16); } g.fillStyle = '#8d9698'; g.fillRect(-4, 100, w + 8, 5); g.fillRect(-4, -4, 9, h + 8); g.fillRect(w - 5, -4, 9, h + 8);
  });
  const shops = [shop(0, true), shop(1), shop(2)], neon = kit.paint(24, 160, (g, w, h) => { fill(g, w, h, '#15161c'); for (let y = 6; y < h; y += 14) { g.fillStyle = ['#8a3bd0', '#35c06a', '#4aa0e0', '#e04a6a', '#d8d050'][y / 14 % 5 | 0]; g.fillRect(5, y, 14, 9); } }), shutter = kit.paint(64, 96, (g, w, h) => { fill(g, w, h, '#4a5348'); g.fillStyle = '#6b7565'; for (let y = 0; y < h; y += 9) g.fillRect(-4, y, w + 8, 5); });
  const poster = kit.paint(64, 96, (g, w, h) => { fill(g, w, h, '#e2502c'); g.fillStyle = '#4c55b5'; g.fillRect(-4, 40, w + 8, 34); strokes(g, 8, 14, 46, 12, '#f8d9a0'); strokes(g, 8, 52, 46, 8, '#e6e6ff'); }), led = kit.paint(128, 64, (g, w, h) => { fill(g, w, h, '#5a1f33'); strokes(g, 10, 12, 108, 14, '#c0324a'); strokes(g, 10, 38, 90, 12, '#c0324a'); }), med = kit.paint(128, 48, (g, w, h) => { fill(g, w, h, '#1b2322'); g.fillStyle = '#4fe07c'; g.fillRect(54, 10, 20, 20); g.fillStyle = '#9ad8b0'; g.fillRect(-4, 36, w + 8, 16); });
  const flag = kit.paint(48, 32, (g, w, h) => { fill(g, w, h, '#d8232a'); g.fillStyle = '#ffd500'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, r = i & 1 ? 4 : 10; g.lineTo(24 + Math.cos(a) * r, 16 + sin(a) * r); } g.fill(); });

  // ---- walls along a line of points [x, z], left to right as seen from outside
  const push = (l, o) => l.map((p, i) => { const a = l[max(i - 1, 0)], b = l[min(i + 1, l.length - 1)], u = i ? [p[0] - a[0], p[1] - a[1]] : [b[0] - p[0], b[1] - p[1]], v = i < l.length - 1 ? [b[0] - p[0], b[1] - p[1]] : u, m = hypot(...u), n = hypot(...v), s = [-u[1] / m, u[0] / m], t = [-v[1] / n, v[0] / n], k = o / max(.35, 1 + s[0] * t[0] + s[1] * t[1]); return [p[0] + (s[0] + t[0]) * k, p[1] + (s[1] + t[1]) * k]; });
  // o.bay: metres per picture, cut and repeated along the line; o.whole: one picture over the full length
  function ribbon(l, y0, y1, col, o = {}) {
    const P = [], U = [], len = l.slice(1).reduce((s, p, i) => s + hypot(p[0] - l[i][0], p[1] - l[i][1]), 0), n = o.bay ? max(1, Math.round(len / o.bay)) : 1, step = len / n; let s = 0;
    for (let i = 0; i + 1 < l.length; i++) { const [a, b] = [l[i], l[i + 1]], L = hypot(b[0] - a[0], b[1] - a[1]); let t = 0;
      while (t < L - 1e-4) { const k = floor((s + t) / step + 1e-5), e = o.bay ? min(L, (k + 1) * step - s) : L, p = [t, e].map(q => [a[0] + (b[0] - a[0]) * q / L, a[1] + (b[1] - a[1]) * q / L]), u0 = (s + t) / step - k, u1 = (s + e) / step - k; for (const [c, h] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { P.push(T.V(p[c][0], h ? y1 : y0, p[c][1])); U.push(c ? min(1, u1) : max(0, u0), h); } t = e; }
      s += L; }
    return T.tris(P, col, o, U);
  }
  const behind = (l, y0, y1, n, col, bay = 4.4) => { for (let i = 0; i < n; i++) ribbon(l, y0 + (y1 - y0) * i / n, y0 + (y1 - y0) * (i + 1) / n, col, { cell: rear, bay }); };
  // level strip between two lines; seen from below when `under`
  const ledge = (a, b, y, col, under, o) => { const P = []; for (let i = 0; i + 1 < a.length; i++) { const q = [a[i], a[i + 1], b[i + 1], b[i]].map(p => T.V(p[0], y, p[1])); under ? P.push(q[0], q[2], q[1], q[0], q[3], q[2]) : P.push(q[0], q[1], q[2], q[0], q[2], q[3]); } T.tris(P, col, o); };
  const band = (l, y0, y1, col, out = .22, o) => { const p = push(l, out); ribbon(p, y0, y1, col, o); if (small) return; ledge(p, l, y0, '#9aa5ad', true); ledge(p, l, y1, col, false); };
  const lid = (l, y, col) => T.plan(l, y - .25, y, col);
  const arc = (c, r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * PI / 180; return [c[0] + r * sin(t), c[1] + r * Math.cos(t)]; });
  const glass = (c, bay, glow) => ({ cell: c, bay, kind: shine, glow }), rows = [11.1, 15, 18.8, 22.65, 26.5], TOP = 30.7;

  // ==== Giao Châu. Frame: x along the front to the north, z towards the crossing
  const giaochau = () => {
    const left = arc([.4, -3], 2.8, -90, 0, small ? 3 : 5), right = arc([19.4, -3.1], 2.9, 5, 83, small ? 3 : 5), bow = [.25, .5, .75].map(t => [.4 + 19 * t, -.2 + .45 * sin(PI * t)]);
    const front = [...left, ...bow, ...right], end = [24.4, -12.2], north = [right.at(-1), end], flank = [[-2.4, -12], left[0]], back = [end, [22, -15], [10, -15]];
    // tower: core, five rows of windows, white bands; pale blue bands on the side to Lê Hồng Phong
    for (const [l, col] of [[flank, white], [front, white], [north, sky]]) {
      rows.forEach((y, i) => { ribbon(l, y, y + 2.3, '#ffffff', glass(i === 1 || i === 3 ? lit : dark, 3.7, i === 1 || i === 3 ? .34 : .07)); band(l, i ? rows[i - 1] + 2.3 : 9.5, y, i ? col : white); });
      band(l, rows[4] + 2.3, TOP, white);
    }
    ribbon(back, 0, TOP, '#b8dbea'); lid([...flank, ...front.slice(1), end, [22, -15], [-2.4, -15]], TOP - .7, '#a9aaa7');
    T.plan([...flank, ...front.slice(1), end, [22, -15], [-2.4, -15]], 9.2, 9.5, '#cfd5d8');                                         // soffit over the open storeys
    ribbon(push([[-.1, 0], ...bow.map(([x, z]) => [x, z]), [20, -.15]], .42), 28.8, 30.75, '#ffffff', { cell: mirae, glow: .5 });
    T.panel(1.4, 6.6, 21.25, 22.35, .62, '#ffffff', { cell: tuv }); T.panel(1.6, 4.9, 25.2, 26.1, .62, '#ffffff', { cell: lost1 }); T.panel(1.4, 4.3, 17.6, 18.2, .62, '#ffffff', { cell: lost2 }); T.panel(5.4, 9.3, 9.65, 11.05, .72, '#ffffff', { cell: board });
    if (!small) for (let i = 0; i < 8; i++) { const x = .8 + i * 2.6; T.beam([x, TOP - .1, .2], [x, TOP + .55, 1.3], .05, .05, '#5a5f63', near); T.box(x - .16, x + .16, TOP + .45, TOP + .62, 1.15, 1.5, '#33383c', near); }
    { const [a, b] = north, L = hypot(b[0] - a[0], b[1] - a[1]); T.at(a[0], 0, a[1], atan2(-(b[1] - a[1]), b[0] - a[0]), () => T.panel(L * .3, L * .67, 29.25, 30.2, .26, '#ffffff', { cell: side })); }
    // open lower storeys: columns, set-back glass, middle slab, plinth
    const inner = [[-2.4, -2.4], [21.3, -2.4], [24, -12.4]]; ribbon(inner, 6, 9.3, '#ffffff', glass(dark, 3.7, .07)); ribbon(inner, 1.2, 5.3, '#ffffff', glass(hall, 4.8, .5)); T.plan([[-2.4, -12.5], [-2.4, -.9], [21.6, -.9], [24.3, -12.4]], 5.2, 6, white);
    T.plan([[-2.4, -12.5], [-2.4, .2], [21.7, .2], [24.5, -12.4]], -1, 1.2, '#c4d6de'); T.box(15.2, 21.9, 1.2, 2, 0, .22, '#d3e3ea');
    for (const x of [.4, 5.8, 11, 16.2, 21]) T.cyl(x, 1.2, 9.5, -.75, .52, .52, small ? 6 : 12, '#c3d5e0', { open: true }); T.cyl(23.3, 1.2, 9.5, -10.6, .5, .5, small ? 6 : 10, '#c3d5e0', { open: true });
    // porch and steps
    T.plan([[-1.1, 5.4], [6.6, 4.7], [9.4, -1], [-1.1, -1]], 5.8, 6.65, '#f0f2f3'); for (const x of [1.1, 5]) T.cyl(x, 0, 5.8, 3.9, .38, .38, small ? 6 : 10, '#b9ccd8', { open: true });
    T.plan([[.2, 5.2], [5.6, 4.7], [5.6, .1], [.2, .1]], -1, 1.2, '#b9a49e'); for (let i = 0; i < (small ? 2 : 4); i++) { const k = small ? 2 : 4; T.box(.9, 4.9, -1, 1.2 - (i + 1) * 1.2 / (k + 1), 4.8 + i * 1.6 / k, 4.8 + (i + 1) * 1.6 / k, '#a8827c'); }
    // wing set back behind the drum
    const wing = [[-16.4, -23.7], ...arc([-14.6, -13.8], 1.8, -90, 0, 3), [-2.3, -12]];
    rows.forEach((y, i) => { if (i || !small) ribbon(wing, y, y + 2.3, '#ffffff', glass(i === 2 ? lit : dark, 3.7, i === 2 ? .34 : .07)); band(wing, i ? rows[i - 1] + 2.3 : 9.8, y, white); }); band(wing, rows[4] + 2.3, TOP, white);
    lid([...wing, [10.9, -14.5], [10.9, -23.7]], TOP - .7, '#a9aaa7'); ribbon([[10.9, -15], [10.9, -23.7]], 0, TOP, '#b8dbea'); behind([[10.9, -23.7], [-16.4, -23.7]], 0, TOP, 8, '#d5dadd'); ribbon([[-16.4, -23.7], [-16.4, -13.6]], 0, 10, '#d5dadd');
    // glass drum with its pink cap and pink fin
    const ring = arc([-11.7, -9.7], 1.7, -125, 125, small ? 6 : 12), pink = '#e58f96';
    for (let y = 10.2, k = 0; y < 32.2; y += small ? 7.4 : 3.7, k++) ribbon(ring, y, min(32.4, y + (small ? 7.4 : 3.7)), '#ffffff', { cell: drum, bay: .9, kind: shine, glow: .1 });
    T.cyl(-11.7, 32.4, 33.6, -9.7, 1.82, 1.82, small ? 8 : 16, pink); T.tris([[-10.2, 10], [-9.2, 10], [-9.2, 30.9], [-10.2, 10], [-9.2, 30.9], [-10.2, 33.2]].map(([x, y]) => T.V(x, y, x < -10 ? -10 : -12)), pink); T.box(-10.25, -9.2, 10, 30.9, -12, -11.2, pink);
    // two-storey podium
    const pod = [[-16.4, -12], ...arc([-15.6, -3.1], .8, -90, 0, 2), [-1.6, -2.3]], deep = [[-16.1, -12], [-16.1, -3.2], [-1.6, -3.2]]; band(pod, 9.3, 10.5, white); ribbon(pod, 6.7, 9.3, '#ffffff', glass(dark, 3.7, .16)); band(pod, 5.1, 6.7, white); ribbon(deep, 0, 5.1, '#ffffff', glass(hall, 4.8, .3));
    lid([...pod, [-1.6, -12]], 10.1, '#a9aaa7'); T.plan([...pod, [-1.6, -12]], 5, 5.15, '#c9cfd2'); T.box(-16.4, -1.6, -1, .5, -3.4, -1.9, '#bcc6ca');
    T.panel(-12, -5.3, 9, 10.75, -1.95, '#ffffff', { cell: red1, glow: .4 }); T.panel(-12.6, -9.4, 4.9, 6.75, -2, '#ffffff', { cell: red2, glow: .3 }); T.panel(-6.4, -2.4, 5.3, 6.75, -2, '#ffffff', { cell: red2, glow: .3 });
    // pink roof house with the name of the building
    T.box(-1, 8.4, TOP - .7, 38.3, -16, -12.4, '#e39a9c'); T.box(-1.3, 8.7, 38.3, 38.6, -16.3, -12.1, '#eeb3b3'); T.panel(-.8, 8.2, 38.8, 41.2, -12.3, '#ffffff', { cell: giao, kind: 'cut', glow: .5 }); if (!small) for (const x of [0, 3.7, 7.4]) T.beam([x, 38.5, -13.4], [x, 40.9, -12.4], .07, .07, '#7a7d80', near);
    // along the pavement: low wall, hedge, banners
    const fence = u => 6.8 - .17 * u, along = (u0, u1, f) => T.at(u0, T.land((u0 + u1) / 2, fence((u0 + u1) / 2)), fence(u0), atan2(.17, 1), () => f((u1 - u0) * 1.014));
    along(-14.9, -9.9, l => T.box(0, l, -.6, 1.5, -.1, .1, '#cfe2e8')); T.stop(-14.9, fence(-14.9), .2, fence(.2), .2, fence(.2) - .3, -14.9, fence(-14.9) - .3); T.stop(5.2, fence(5.2), 21.4, fence(21.4), 21.4, fence(21.4) - .3, 5.2, fence(5.2) - .3);
    const hang = (u0, u1, y0, y1, cell) => along(u0, u1, l => T.box(0, l, y0, y1, 0, .06, '#ffffff', { cell, glow: .12 }));
    along(-9.9, .2, l => T.box(0, l, -.6, .9, -.5, -.1, '#5b7340')); along(8.3, 15.4, l => T.box(0, l, -.6, 1.1, -.5, -.1, '#5b7340')); hang(-5.6, -2.3, .1, 1.45, yellow); hang(-2.2, .2, .1, 1.4, pale); hang(5.2, 8.1, 0, 1.75, ad); hang(10.8, 15.4, .6, 1.6, rent);
    along(8.5, 10.4, l => { T.box(0, l, -.3, 1, -.3, .5, '#c21f2a'); T.box(.2, l - .2, 1, 1.9, -.2, .1, '#8f1d25'); T.panel(.2, l - .2, .55, .85, .52, '#ffffff', { cell: lost2 }); });
    along(15.4, 21.4, l => { for (const y of small ? [1.1] : [.5, 1.1]) T.box(0, l, y - .03, y + .03, -.03, .03, '#8d989d', near); });
    if (!small) kit.lamp(...at0(3, 5.4, 2), 7);
  };
  const O = [-461.3 - X, -2443.7 - Z], RY = atan2(.9704, -.2414), at0 = (u, y, v) => [O[0] - .2414 * u + .9704 * v, y, O[1] - .9704 * u - .2414 * v];
  T.at(O[0], 0, O[1], RY, giaochau);

  // ==== the light-blue house, in map directions
  const R = l => l.map(([x, z]) => [x - X, z - Z]), [P0, P1, P2, P3, P4, P5, P6, P7] = R(BLUE), g0 = T.land(-416 + 466, -2426 + 2443), n0 = small ? 5 : 9;
  const curve = Array.from({ length: n0 + 1 }, (_, i) => { const t = i / n0, b = 1.15 * sin(PI * t); return [P2[0] + (P3[0] - P2[0]) * t + .101 * b, P2[1] + (P3[1] - P2[1]) * t - .995 * b]; }), mid = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], facing = (a, b, f) => T.at(a[0], 0, a[1], atan2(-(b[1] - a[1]), b[0] - a[0]), () => f(hypot(b[0] - a[0], b[1] - a[1])));
  T.at(0, g0, 0, 0, () => {
    const sill = [6, 9.55, 13.2, 16.6, 20.4], head = [8.45, 12, 15.45, 18.95, 22.9], H = 24.3, nook = [P3, P4, P5], bal = [P3, P4, P5];
    behind([P6, P7], 0, H, 7, '#b9c6ca', 4); ribbon([P7, P0], 0, H, '#b9c6ca'); lid([P0, P1, ...curve, P4, P5, P6, P7], 23.4, '#8d9290');
    ribbon(push([P0, P1], -.25), 5.9, 9.55, '#ffffff', { cell: slats, bay: 1.6 }); for (let i = 1; i < 5; i++) ribbon(push([P0, P1], -.25), sill[i], i < 4 ? sill[i + 1] : H + .3, '#ffffff', { cell: slats, bay: 1.6 });
    ribbon([P1, P2], 5.9, H, blue); facing(P1, P2, l => sill.forEach((y, i) => T.panel(l * .33, l * .84, y + .45, y + 2.05, .05, '#ffffff', { cell: small3, glow: i % 2 ? .3 : .05 })));
    const street = [P5, P6]; for (const [l, bay] of [[curve, 5.2], [street, 4]]) { sill.forEach((y, i) => { ribbon(push(l, -.12), y, head[i], ['#ffffff', '#e9f4f0', '#aebcbe', '#c3cdcd', '#f4f8f6'][i], { cell: curtain, bay, glow: [.3, .1, .35, .08, .25][i] }); if (i) band(l, head[i - 1], y, blue, .06); }); band(l, head[4], H, blue, .06); }
    // corner balconies: parapets, dark undersides, back wall with doors
    ribbon([P3, P5], 5.9, 23, '#8ccbe0'); sill.forEach((y, i) => { const y0 = i ? head[i - 1] : 5.6; if (i) { ribbon(bal, y0, y, blue); T.plan(nook, y0 - .02, y0 + .12, '#44707f'); ribbon([P5, P4, P3], y - .02, y, blue); } facing(P3, P5, l => T.panel(l * .55, l * .85, y0 + .15, y0 + 2.3, .05, '#ffffff', { cell: door, glow: .08 })); });
    ribbon(bal, 20.4, 22.9, '#d5d3c4', { cell: curtain, bay: 3, glow: .2 }); ribbon(bal, 22.9, H, blue); T.plan(nook, 5.5, 5.62, '#4a5256');
    if (!small) facing(P3, P4, l => { for (const y of [6.1, 6.5, 6.9]) T.box(0, l, y - .02, y + .02, 0, .04, '#2b2f33', near); });
    // signs on the bands
    const on = (a, b, y0, y1, cell, o) => { const p = curve.map((q, i) => [i / n0, q]).filter(([t]) => t >= a - 1e-6 && t <= b + 1e-6).map(q => q[1]); ribbon(push(p, .12), y0, y1, '#ffffff', { cell, ...o }); };
    on(.2, .9, 23.05, 24.1, uy); on(.2, .9, 15.5, 16.55, mj); on(0, 1, 11.98, 13.22, firm, { glow: .4 });
    facing(P3, P4, l => T.panel(.3, l + .5, 9.0, 10.5, .12, '#ffffff', { cell: led, glow: .8 })); { const [x, z] = P5; T.beam([x, 6.6, z], [x - 1.5, 7.7, z - .5], .04, .04, '#cfcfcf', near); T.at(x - .4, 6.55, z - .3, atan2(-.5, -1) + PI, () => T.put(new kit.THREE.PlaneGeometry(1.1, .75).translate(.6, .4, 0), '#ffffff', { cell: flag, kind: 'cut', ...near })); }
    // yellow board, white canopy, shop windows between dark posts
    const line = [P0, P1, ...curve], out = push([...curve.slice(floor(n0 / 3)), P4, P5, P6], 1.5), base = push([...curve.slice(floor(n0 / 3)), P4, P5, P6], -.2);
    ribbon(push(line, .35), 4.85, 5.95, '#ffffff', { cell: tam, glow: .7 }); ledge(push(line, .35), line, 4.85, '#30363a', true); ledge(push(line, .35), push(line, -.3), 5.95, '#c9a040', false); ribbon(push([P3, P4, P5], .3), 4.95, 5.7, '#ffffff', { cell: med, glow: .7 }); ribbon(push([P5, P6], .3), 4.95, 5.9, '#d8c9ae'); facing(P5, P6, l => T.panel(l * .55, l * .9, 5.05, 5.8, .36, '#ffffff', { cell: red1, glow: .4 }));
    ribbon(out, 4.6, 4.78, '#eef0f0'); ledge(out, base, 4.6, '#b9bfc0', true, { glow: .35 }); ledge(out, base, 4.78, '#e2e5e5', false);
    const step = [P0, P1, P2, ...curve.slice(1, -1), P3, P4, P5, P6]; ribbon(push(step, -.3), 4.4, 5, '#22282a'); ribbon(push([P0, P1], -.4), -.6, 4.4, '#ffffff', { cell: shutter, bay: 2.2 }); ribbon(push([P1, P2], -.4), -.3, 4.4, '#ffffff', { cell: shops[0], glow: .55, kind: shine }); const m = ceil(n0 / 2); ribbon(push(curve.slice(0, m + 1), -.4), -.3, 4.4, '#ffffff', { cell: shops[1], glow: .55, kind: shine }); ribbon(push([...curve.slice(m), P4], -.4), -.3, 4.4, '#ffffff', { cell: shops[2], glow: .55, kind: shine });
    ribbon(push([P4, P5, P6], -.4), -.6, 4.4, '#8f9696'); facing(P5, P6, l => T.panel(l * .25, l * .7, 1, 3.4, -.3, '#ffffff', { cell: poster, glow: .3 }));
    for (const [i, p] of [P0, P1, P2, curve[m], P4, P5].entries()) { T.box(p[0] - .22, p[0] + .22, -.6, 4.6, p[1] - .02, p[1] + .42, '#23272a'); if (i > 1 && i < 5) T.box(p[0] - .13, p[0] + .13, 1, 4, p[1] - .06, p[1], '#ffffff', { cell: neon, glow: 1 }); }
    ledge(push(step, 1.3), push(step, -.4), .12, '#a9a59d', false);
    // plants in tubs in front of the shop
    if (!small) for (const [t, s] of [[.12, .8], [.3, .6], [.5, .75], [.68, .6], [.86, .85]]) { const [x, z] = mid(P2, P3, t), y = 0; T.cyl(x, y, y + .4, z - 2, .22, .28, 7, '#8a5a40', near); T.crown(x, y + .4 + s * .5, z - 2, s * .45, s * .5, s * .45, 5, s, leaf, '#ffffff', near); }
    // roof bar: planter with hanging green, name on a dark board, tilted dark roofs on posts, navy lattice
    const rim = [P0, P1, ...curve, P4, P5]; ribbon(push(rim, .55), 24.75, 25.05, '#d9dcd6'); ledge(push(rim, .55), push(rim, -.6), 24.75, '#7f8a84', true); ledge(push(rim, .55), push(rim, -.6), 25.05, '#5d7a48', false); ribbon(push(rim, .5), 24.95, 25.85, '#ffffff', { cell: leaf, bay: 2.4, kind: 'cut' }); ribbon(push(rim, .62), 24.05, 25, '#d6e4c0', { cell: leaf, bay: 2.9, kind: 'cut' });
    ribbon(push([P0, P1, ...curve.slice(0, -2)], .1), 25.7, 27.2, '#ffffff', { cell: roof, glow: .9 }); ribbon(push([P0, P1, ...curve.slice(0, -2)], .06).reverse(), 25.7, 27.2, '#2b3338'); ribbon([P3, P4, P5, P6], H, 26.7, '#ffffff', { cell: slats, bay: 1.6 }); ribbon([P6, P5, P4, P3], H, 26.7, navy);
    const f0 = push([P0, P1, P2, curve[m], P3, P4], .5); for (let i = 0; i + 1 < f0.length; i++) { const [a, b] = [f0[i], f0[i + 1]], [c, d] = [i / 5, (i + 1) / 5].map(t => mid(P7, P6, t)), y = 27.3 + (i % 2) * .28, q = [[a[0], y, a[1]], [b[0], y, b[1]], [d[0], y + 1.3, d[1]], [c[0], y + 1.3, c[1]]]; T.quad(...q, '#39434d', { kind: shine }); T.quad(q[1], q[0], q[3], q[2], '#4a5259'); T.beam([a[0], 23.4, a[1] + .4], [a[0], y, a[1] + .4], .09, .09, '#c9cdcd', near); }
    for (const t of [0, .5, 1]) { const p = mid(P7, P6, t); T.beam([p[0], 23.4, p[1]], [p[0], 28.5, p[1]], .1, .1, '#c9cdcd'); }
    // plain houses behind
    const plain = (l, h, col) => { const p = R(l); ribbon([...p, p[0]], -.6, h, col); lid(p, h, '#9a9a96'); }; plain(BACK, 12.4, '#c9c8bd'); plain(SHOP, 6.6, '#c9c8c2'); const [a, b, c] = R(SHOP); facing(a, b, l => { T.panel(.4, l - .3, .1, 3, .05, '#ffffff', { cell: shutter }); T.panel(.8, l - .8, 4, 5.8, .05, '#ffffff', { cell: small3, su: 2.4 }); }); facing(b, c, l => T.panel(.4, l - .4, .1, 3, .05, '#ffffff', { cell: shutter }));
    { const [p, q] = R(BACK); facing(p, q, l => { for (const y of [7.4, 9.9]) T.panel(.8, l - .8, y, y + 1.6, .05, '#ffffff', { cell: small3, glow: .2 }); }); }
  });
  if (!small) for (const t of [.1, .55, 1]) { const p = mid(P2, P4, t); kit.lamp(p[0] + .2, g0 + 4.4, p[1] - 1.6, 5); }

  // ==== Bazan Café: the little pavilion at the alley behind Giao Châu
  T.at(-476.8 - X, T.land(-476.8 - X, -2469.8 - Z), -2469.8 - Z, 2.85, () => {
    const teal = '#3f6f78', pale = '#a9d0dc'; T.box(-1.8, 1.8, -.3, 2, -1.3, .4, '#26343a'); T.box(-1.8, 1.8, -.3, .45, 1.2, 1.3, '#6fa6bd'); for (const x of [-1.8, 0, 1.8]) T.box(x - .15, x + .15, -.3, 2, 1.15, 1.42, pale);
    for (const y of small ? [] : [.75, 1.05]) T.box(-1.8, 1.8, y - .025, y + .025, 1.23, 1.27, '#3b7fa8', near);
    T.cyl(0, 2, 2.9, 0, 2.75, .3, 4, teal, { from: PI / 4 }); T.panel(-1.45, 1.45, 2.05, 2.5, 1.98, '#ffffff', { cell: bazan, glow: .8 }); T.stop(-1.9, -1.3, 1.9, -1.3, 1.9, 1.4, -1.9, 1.4);
  });
  return T.pack();
};
