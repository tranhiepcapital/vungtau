// The crossing of Lê Hồng Phong with Nguyễn Kim, Vũng Tàu Plaza, the shop at 205A and the provincial post office.
// Seen: 469129856008446, 498756539403601 (Aug 2024), 616131560995013, 460571336907127 (Jan 2025), 1784520812086487, 3903641863184285, 638743305271631 (Jan 2025):
// Saigon Res tower, yellow bays between white strips of balconies over the red and white shop with a rounded corner; beige Plaza tower with a ledge on every storey, blue band on
// round white columns, black lattice of TPBank; white grid block with open frames on the roof behind the red brick shop; unfinished white block with bare bars on the roof; post office.
// Guessed: sizes of windows and bays, all backs, how far each shop sign runs, the wings of the post office.
import { logoBoard } from '../logo.js';
import { tools } from '../nhathovungtau/build.js';
import { towers } from '../towers.js';
import { RINGS } from './plan.js';

export const logos = ['viettel-word-c'];
export default kit => {
  const T = tools(kit, 0), { box, panel, plan, cyl, at, beam } = T, { local, walls, out, shaft, sign } = towers(T, kit), fine = { fine: true };
  const p = kit.paint, white = '#eceae6', yellow = '#e2c564', beige = '#e2d2ac', red = '#b0262c', blue = '#46659a', brick = '#77392f', cream = '#e9e1c8';
  const pane = (g, x, y, w, h, c = '#5c7486') => { g.fillStyle = '#f6f5f0'; g.fillRect(x - 2, y - 2, w + 4, h + 4); g.fillStyle = c; g.fillRect(x, y, w, h); g.fillStyle = '#8fa5b3'; g.fillRect(x, y, w, h * .4); g.fillStyle = '#f6f5f0'; g.fillRect(x + w / 2 - 1, y, 2, h); };

  { // Saigon Res Tower over Nguyễn Kim
    const ring = local(RINGS.RES), shop = ring, base = local([596.6, -1637.6, 578.6, -1604.4, 551.8, -1622.2, 578.6, -1663.6, 593.4, -1652.4]);
    const bay = p(120, 52, g => { g.fillStyle = yellow; g.fillRect(-2, -2, 124, 56); pane(g, 14, 13, 36, 24); pane(g, 70, 13, 36, 24); g.fillStyle = '#cfb152'; g.fillRect(0, 49, 120, 3); });
    const gap = p(72, 52, g => { g.fillStyle = white; g.fillRect(-2, -2, 76, 56); g.fillStyle = '#54585c'; g.fillRect(22, 6, 30, 42); g.fillStyle = '#c9ccce'; g.fillRect(22, 30, 30, 18); g.fillStyle = '#6d8191'; g.fillRect(6, 14, 10, 20); g.fillRect(58, 14, 10, 20); });
    plan(base, 19, 80, white); plan(out(base, .5), 80, 81, '#d8c79a'); plan(out(base, -5), 81, 84, white);
    for (const e of walls(base)) e.on(w => {
      const n = Math.max(1, Math.round(w / 12.6)), s = w / n;
      panel(-w / 2, w / 2, 19, 80, .05, '#ffffff', { cell: gap, su: s / 2, sv: 3.2, glow: .22 });
      for (let i = 0; i < n; i++) { const c = (i + .5) * s - w / 2, h = s * .29; box(c - h, c + h, 19.5, 82.3, -.2, 1.3, yellow); panel(c - h, c + h, 19.5, 80, 1.34, '#ffffff', { cell: bay, su: 2 * h, sv: 3.2, glow: .25 }); box(c - h - .5, c + h + .5, 82.3, 82.9, -.4, 1.9, '#d9cda6'); }
    });
    plan(out(shop, -1.6), -.5, 5.2, '#7d2024'); plan(shop, 5.2, 14.2, white); plan(out(shop, .5), 5, 5.9, red); plan(out(shop, .5), 13.2, 14.4, red); plan(out(shop, -1.5), 14.4, 18.2, '#d9d6cf'); plan(out(shop, .35), 18.2, 19.3, '#d8c26a');
    const terrace = p(64, 48, g => { g.fillStyle = white; g.fillRect(-2, -2, 68, 52); g.fillStyle = '#3e4a53'; g.fillRect(6, 8, 52, 26); g.fillStyle = white; g.fillRect(30, 8, 3, 26); });
    const goods = p(128, 64, g => { g.fillStyle = '#4e1a1d'; g.fillRect(-2, -2, 132, 68); g.fillStyle = '#d8d3c9'; g.fillRect(8, 20, 34, 40); g.fillRect(48, 20, 34, 40); g.fillStyle = '#c8202a'; g.fillRect(0, 0, 128, 14); g.fillRect(88, 18, 36, 42); g.fillStyle = '#f2e6da'; g.fillRect(94, 26, 24, 8); g.fillRect(94, 40, 24, 5); });
    for (const e of walls(shop)) e.on(w => {
      if (w < 4) return;
      panel(-w / 2 + 1.6, w / 2 - 1.6, 0, 5, -1.5, '#ffffff', { cell: goods, su: 8, sv: 5, glow: .5 }); panel(-w / 2 + 1.5, w / 2 - 1.5, 14.6, 18.1, -1.42, '#ffffff', { cell: terrace, su: 4, sv: 3.5, glow: .3 });
      for (let x = -w / 2 + 2; x < w / 2; x += 8) box(x - .35, x + .35, 0, 5, -1.2, -.5, red);
      const m = Math.min(7.6, w / 2 - .5), sg = () => { box(-m - .4, m + .4, 6.6, 12.6, 0, .25, red); panel(-m, m, 7, 12.2, .28, '#ffffff', fine); sign('NGUYỄN KIM', -m + .5, m - .5, 8.2, 2.7, .32, '#ffffff', red); };
      if (w < 12) { panel(-w / 2 + .3, w / 2 - .3, 7.6, 11.6, .1, '#ffffff', { cell: kit.sign('NGUYỄN KIM', { w: 220, h: 90, bg: '#ffffff', fg: red, fit: .94 }), glow: .85 }); return; }
      sg(); for (const s of [-1, 1]) if (w > 30) { const c = s * (w / 2 - 6); box(c - 2.6, c + 2.6, 7, 12.2, 0, .3, red); panel(c - 2.2, c + 2.2, 7.4, 11.8, .33, '#f4f2ee', fine); }
    });
  }

  { // Vũng Tàu Plaza
    const pod = local(RINGS.PLAZA), tw = local(RINGS.TOWER), body = out(tw, -1.3);
    const cell = p(160, 64, g => { g.fillStyle = beige; g.fillRect(-2, -2, 164, 68); for (const [x, w] of [[8, 38], [62, 22], [100, 48]]) { g.fillStyle = '#4c5358'; g.fillRect(x, 10, w, 46); g.fillStyle = '#7f8f98'; g.fillRect(x + 3, 12, w * .4, 40); } g.fillStyle = '#ded9cc'; g.fillRect(88, 30, 8, 12); });
    shaft(body, 17, 84, beige, cell, 8, 3.35, { glow: .22 });
    for (let y = 20.3; y < 85; y += 3.35) plan(tw, y - .16, y + (kit.small ? .5 : .16), '#efe2c0');
    for (const e of walls(tw)) e.on(w => { for (let i = 0; i <= Math.round(w / 8); i++) { const x = -w / 2 + .3 + i * (w - .6) / Math.round(w / 8); box(x - .3, x + .3, 17, 85, -1.6, .02, beige); } });
    plan(out(tw, -4), 84, 89, beige); plan(out(tw, .5), 85, 85.6, '#d3c08f');
    const inner = out(pod, -4); plan(inner, -.5, 14, '#cdb98f');
    plan(pod, 14, 17, '#e9e3d2');
    const shopfront = p(128, 64, g => { g.fillStyle = '#2a3036'; g.fillRect(-2, -2, 132, 68); for (let i = 0; i < 4; i++) { g.fillStyle = ['#6d7f8a', '#4c5a64', '#7b8a92', '#56646d'][i]; g.fillRect(3 + i * 32, 6, 26, 54); } });
    for (const e of walls(inner)) if (e.w > 5) e.on(w => panel(-w / 2, w / 2, 0, 4.4, .05, '#ffffff', { cell: shopfront, su: 8, sv: 4.4, glow: .4 }));
    const [, , front, side] = [0, 1, ...[walls(pod)[2], walls(pod)[3]]];
    for (const [e, main] of [[front, 1], [side, 0]]) e.on(w => {
      panel(-w / 2, w / 2, 14, 17.2, .12, blue, { glow: .25 });
      for (let i = 0; i <= Math.round(w / 9); i++) { const x = -w / 2 + 1 + i * (w - 2) / Math.round(w / 9); cyl(x, -.5, 14, -1.1, .85, .85, kit.small ? 8 : 14, white); }
      T.text('VUNG TAU PLAZA', main ? -9 : 0, 15.6, .2, main ? 33 : 26, 2.2, '#c98a6d', { glow: .6 });
      if (!main) return;
      sign('Sky Coffee', -w / 2, -w / 2 + 5.5, 17.3, 1.6, .1, '#1d1b17', '#f2c230');
      const lattice = p(128, 128, g => { g.fillStyle = '#1b1a20'; g.fillRect(-2, -2, 132, 132); g.fillStyle = '#b79c62'; for (let i = 0; i < 11; i++) for (let j = 0; j < 4; j++) { const k = (i * 7 + j * 5) % 9; g.fillRect(4 + i * 12, 4 + j * 32 + k, 6, 26 - k); } });
      box(5, 25.5, 4.4, 14, -3.6, -.4, '#211f27'); panel(5, 25.5, 6.8, 13.9, -.34, '#ffffff', { cell: lattice, su: 5, sv: 3.6, glow: .12 }); box(4.6, 26, 4.2, 6.8, -3.5, 0, '#51287d');
      for (const c of [8.4, 21]) sign('TPBank', c - 2.8, c + 2.8, 4.7, 1.6, .05, '#51287d', '#ffffff', .95); panel(12.6, 17.2, 4.3, 6.7, .05, '#ef7f1a', { glow: .7 });
      T.text('TPBank', 17.6, 11.9, -.24, 9.5, 2.3, '#ffffff', { glow: .95 }); sign('TPBank', 24, 25.8, 9.4, 1, -.2, '#51287d', '#ffffff', .95);
      T.stop(-w / 2, -5, w / 2, -5, w / 2, -4, -w / 2, -4);
    });
  }

  { // white grid block and the red brick shop, 205 Lê Hồng Phong
    const r = local(RINGS.GRID), cell = p(64, 80, g => { g.fillStyle = '#eef0ef'; g.fillRect(-2, -2, 68, 84); g.fillStyle = '#3d4a55'; g.fillRect(12, 12, 42, 58); g.fillStyle = '#61727f'; g.fillRect(12, 12, 20, 58); g.fillStyle = '#c5cacb'; g.fillRect(54, 12, 4, 58); });
    const [a, b, c, d] = r, mix = (u, v, t) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t], hi = [a, b, mix(b, c, .62), mix(a, d, .62)], lo = [mix(a, d, .62), mix(b, c, .62), c, d];
    shaft(hi, 0, 29.6, '#eef0ef', cell, 2.9, 3.7); shaft(lo, 0, 22.2, '#eef0ef', cell, 2.9, 3.7);
    for (const [q, y, t] of [[hi, 29.6, 3.5], [lo, 22.2, 3.4]]) for (const e of walls(q)) e.on(w => { const n = Math.round(w / 2.9); box(-w / 2, w / 2, y + t - .5, y + t, -.5, .1, white); if (!kit.small) for (let i = 0; i <= n; i++) { const x = -w / 2 + i * w / n; box(x - .2, x + .2, y, y + t, -.4, .08, white); } });
    for (let i = 1; i < 6; i++) { const u = mix(hi[0], hi[3], i / 6), v = mix(hi[1], hi[2], i / 6); beam([u[0], 32.8, u[1]], [v[0], 32.8, v[1]], .35, .45, white); }
    const q = local(RINGS.BRICK); plan(q, -.5, 14.4, brick); plan(out(q, .15), 14.4, 15, '#a2503f');
    const win = p(96, 64, g => { g.fillStyle = brick; g.fillRect(-2, -2, 100, 68); g.fillStyle = '#efe9d9'; g.fillRect(30, 16, 36, 28); g.fillStyle = '#5a5f62'; g.fillRect(34, 20, 28, 20); g.fillStyle = '#efe9d9'; g.fillRect(47, 20, 2, 20); });
    for (const [i, e] of walls(q).entries()) e.on(w => {
      if (w > 15) { panel(-w / 2 + 3, w / 2, 5, 14, .06, '#ffffff', { cell: win, su: 4.6, sv: 4.5, glow: .15 }); return; }
      if (i) return; // the narrow wall on the street
      box(-w / 2 - .2, w / 2 + .2, 14.6, 18.2, -4, .35, '#d9c08c'); panel(-w / 2 + .2, w / 2 - .2, 15.1, 17.7, .4, '#2b2622', fine);
      panel(-w / 2 + .8, w / 2 - .8, 5, 13.6, .1, '#4b5a64', { glow: .35 }); box(-w / 2 - .4, w / 2 + .4, 3.7, 4.9, 0, 1.6, '#6b2f26'); logoBoard({ panel }, kit, 'viettel-word-c', 'viettel store', -w / 2, w / 2, 3.75, 1.1, 1.65, '#e9e6e1', '#e4002b', [.9, .72]);
      panel(-w / 2 + .6, w / 2 - .6, 0, 3.6, .08, '#3a3f43', { glow: .6 });
    });
  }

  { // the unfinished white block, name not read
    const r = local(RINGS.BLOCK), cell = p(120, 56, g => { g.fillStyle = '#e6e9ec'; g.fillRect(-2, -2, 124, 60); for (const [x, w, c] of [[8, 14, '#59636b'], [36, 14, '#59636b'], [62, 24, '#8b9399'], [98, 12, '#59636b']]) { g.fillStyle = c; g.fillRect(x, 14, w, 26); } g.fillStyle = '#c4cacf'; g.fillRect(62, 32, 24, 14); g.fillRect(0, 54, 120, 2); });
    shaft(r, 0, 54.4, '#dfe3e6', cell, 8, 3.2, { glow: .02 });
    for (const e of walls(r)) if (e.w > 20) e.on(w => { const n = Math.round(w / 8); for (let i = 0; i <= n; i++) { const x = -w / 2 + .4 + i * (w - .8) / n; box(x - .5, x + .5, 54.4, 55.6, -1.2, -.2, '#a9aaa8'); for (const s of [-.3, 0, .3]) box(x + s - .035, x + s + .035, 55.6, 58.2 + s * 2, -.75 + s, -.68 + s, '#6d5b50'); } });
  }

  { // post office: the tall glazed porch stands on the corner, two wings behind the trees
    const cell = p(96, 88, g => { g.fillStyle = cream; g.fillRect(-2, -2, 100, 92); g.fillStyle = '#5b6b74'; g.fillRect(12, 20, 30, 42); g.fillRect(54, 20, 30, 42); g.fillStyle = '#efe9d6'; g.fillRect(26, 20, 2, 42); g.fillRect(68, 20, 2, 42); g.fillStyle = '#d4c9a8'; g.fillRect(0, 80, 96, 6); });
    for (const w of RINGS.WINGS) { const r = local(w); shaft(r, -.5, 10, cream, cell, 4.2, 3.5, { least: 5, glow: .25 }); plan(out(r, .7), 9.9, 10.6, '#f3eedd'); }
    const r = local(RINGS.POST); plan(out(r, -1.4), -.5, 5.2, '#c9bd9c'); plan(r, 5.2, 14, cream); plan(out(r, .5), 13.8, 14.4, '#f5f1e4');
    const glass = p(96, 96, g => { g.fillStyle = '#eef0ee'; g.fillRect(-2, -2, 100, 100); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 3 ? '#2f7fa8' : '#4797bd'; g.fillRect(2 + i * 24, 2 + j * 24, 21, 21); } });
    for (const [i, e] of walls(r).entries()) if (i === 0 || i === 3) e.on(w => {
      for (const s of [-1, 1]) box(s * (w / 2 - .6) - .5, s * (w / 2 - .6) + .5, 0, 5.2, -1.2, 0, cream);
      panel(-w / 2 + .9, w / 2 - .9, 7.4, 13, .08, '#ffffff', { cell: glass, su: 5, sv: 5.6, glow: .3 }); box(-w / 2 - .3, w / 2 + .3, 5.1, 6.6, 0, .7, '#f0a01e');
      sign('BƯU ĐIỆN VIỆT NAM', -w / 2 + .3, w / 2 - .3, 5.35, 1, .75, '#f0a01e', '#1f4f9a'); T.text('BƯU ĐIỆN TỈNH BÀ RỊA VŨNG TÀU', 0, 15.2, .2, w * 1.25, 1.2, '#24489c', { glow: .5 });
      panel(-w / 2 + 1.4, w / 2 - 1.4, 0, 4.6, -1.3, '#46525a', { glow: .4 });
    });
  }
  return T.root;
};
