// 690898143663380, 665199826338415, 1412075396728318, 1172682204609577, 735446762252965, 675018145438695, 1597203300899261, 1337194573955606, 1141192664302499, 9347315218646784:
// Malibu, a slab with a blank white end crossed by grey lines and one column of windows, grey ribbed long side, round louvred podium with a blue glass box; Cát Linh, white ribs under a wide
// cornice; the blue-grey tower with white ribs bending over its crown and the white hotel in front of it (names not read); Phúc Đạt; villa La Vita; seafood sheds Cây Si, Cô Thy 2, Cô Thu Thái Bình.
// Guessed: bay widths, backs, the split of the sheds along the row, inside of the podiums.
import { tools } from '../nhathovungtau/build.js';
import { towers } from '../towers.js';
import { OLD_WALL, RINGS } from './plan.js';

export default kit => {
  const T = tools(kit, 0), { box, panel, plan, beam, at, tris, V } = T, { local, walls, out, shaft, sign } = towers(T, kit), p = kit.paint;
  const white = '#edeeed', grey = '#8a9099', ribs = '#eef0f1', few = kit.small ? 2 : 1;
  const rects = (g, c, l) => { g.fillStyle = c; for (const r of l) g.fillRect(...r); };

  { // Malibu
    const pod = local(RINGS.MALIBU), slab = local(RINGS.SLAB), Y = 63;
    const louvre = p(64, 96, g => { g.fillStyle = '#56616d'; g.fillRect(-2, -2, 68, 100); for (let i = 0; i < 6; i++) { rects(g, '#a3abb3', [[0, i * 16, 64, 5]]); rects(g, '#39434d', [[0, i * 16 + 5, 64, 4]]); } rects(g, '#78828c', [[0, 0, 2, 96]]); });
    const base = p(96, 48, g => { g.fillStyle = '#20262b'; g.fillRect(-2, -2, 100, 52); rects(g, '#4a565f', [[4, 6, 26, 40], [34, 6, 26, 40], [64, 6, 26, 40]]); });
    plan(out(pod, -1.5), -.5, 6, '#2b3136'); shaft(out(pod, -1.5), 0, 6, '#2b3136', base, 8, 6, { glow: .4 }); shaft(pod, 6, 18, '#6b757f', louvre, 5, 6, { glow: .12 }); plan(out(pod, .4), 17.8, 18.5, '#b6bcc1');
    const blueGlass = p(96, 96, g => { g.fillStyle = '#2d62a0'; g.fillRect(-2, -2, 100, 100); rects(g, '#4b86c4', [[4, 0, 10, 96], [36, 0, 20, 96], [76, 0, 8, 96]]); rects(g, '#1d4777', [[24, 0, 3, 96], [66, 0, 3, 96]]); });
    walls(pod)[5].on(w => { box(-w / 2 + 3, w / 2, 6, 19.6, -2, .5, '#2d62a0'); panel(-w / 2 + 3, w / 2, 6, 19.6, .55, '#ffffff', { cell: blueGlass, su: 7, sv: 14, glow: .25 }); });
    const long = p(96, 64, g => { g.fillStyle = grey; g.fillRect(-2, -2, 100, 68); rects(g, '#c4c9cd', [[4, 0, 5, 64], [88, 0, 4, 64]]); rects(g, '#5c646d', [[14, 0, 3, 64]]); rects(g, '#dfe3e5', [[26, 14, 52, 38]]); rects(g, '#465a6c', [[29, 17, 46, 32]]); rects(g, '#7d95a8', [[29, 17, 46, 12]]); });
    const blank = p(128, 64, g => { g.fillStyle = '#e9e7e2'; g.fillRect(-2, -2, 132, 68); rects(g, '#8d9196', [[0, 58, 128, 5]]); });
    const eye = p(64, 64, g => { g.fillStyle = '#e9e7e2'; g.fillRect(-2, -2, 68, 68); rects(g, '#8d9196', [[0, 58, 64, 5]]); rects(g, '#3f474e', [[16, 8, 34, 40]]); rects(g, '#76838d', [[18, 10, 14, 36]]); });
    plan(slab, 17, Y, '#dcdcd9');
    for (const [i, e] of walls(slab).entries()) e.on(w => {
      const l = -w / 2, r = w / 2;
      if (i === 0 || i === 4) { panel(l, r, 18, Y - 4, .05, '#ffffff', { cell: blank, su: 9, sv: 3.4, glow: .04 }); panel(-2.6, 2.6, 18, Y - 4, .1, '#ffffff', { cell: eye, su: 5.2, sv: 3.4, glow: .2 }); }
      else { panel(l, r - (i === 2 ? 3.4 : 0), 18, Y - 4, .05, '#ffffff', { cell: long, su: 3.9, sv: 3.4, glow: .22 }); if (i === 2) { box(r - 3.4, r + .3, 18, Y + 3, -2, .5, '#e9e7e2'); for (let y = 21; y < Y; y += 3.4 * few) box(r - 3.4, r + .32, y, y + .3, -.5, .55, grey); }
        for (let x = l + 3.9; x < r - 4; x += 3.9 * 2 * few) box(x - .16, x + .16, 18, Y, 0, .5, '#b9bfc4'); }
      box(l, r, Y - 4, Y + (i === 0 ? 1.8 : .8), -.6, .3, '#8f8c86'); if (i === 0) T.text('MALIBU', 0, Y - 1.4, .4, Math.min(w * .7, 13), 2.7, '#e2cfa0', { glow: .9 }); if (i === 4) T.text('MALIBU', 0, Y - 1.6, .4, Math.min(w * .7, 13), 2.7, '#e2cfa0', { glow: .9 });
    });
  }

  { // Cát Linh Group, Hometel Mermaid at its foot
    const r = local(RINGS.CATLINH);
    const cell = p(128, 60, g => { g.fillStyle = white; g.fillRect(-2, -2, 132, 64); rects(g, '#49545e', [[10, 6, 14, 46], [32, 12, 26, 34], [68, 6, 14, 46], [92, 12, 26, 34]]); rects(g, '#8b9aa6', [[10, 6, 14, 14], [34, 14, 10, 30], [68, 6, 14, 14], [94, 14, 10, 30]]); rects(g, '#cdd1d3', [[32, 46, 26, 6], [92, 46, 26, 6]]); });
    const low = p(128, 60, g => { g.fillStyle = '#7d8086'; g.fillRect(-2, -2, 132, 64); rects(g, '#2e363d', [[8, 6, 48, 40], [70, 6, 48, 40]]); rects(g, '#5f7484', [[8, 34, 48, 14], [70, 34, 48, 14]]); });
    shaft(r, 17, 61, white, cell, 6.4, 3, { glow: .22 }); shaft(r, 0, 17, '#7d8086', low, 6.4, 3.4, { glow: .3 }); for (let y = 4.4; y < 18; y += 3.4 * few) plan(out(r, 1), y, y + .25, '#a8abb0');
    for (const e of walls(r)) e.on(w => { const n = Math.round(w / 3.2); for (let i = 0; i <= n; i += few) { const x = -w / 2 + .3 + i * (w - .6) / n; box(x - .22, x + .22, 17, 61, -.1, .5, '#fafafa'); } });
    plan(out(r, 1.9), 60.6, 61.5, '#f4f5f4'); shaft(out(r, .2), 61.5, 65, white, cell, 6.4, 3.4); plan(out(r, 1.4), 65, 65.7, '#f4f5f4');
    const top = out(r, -6); plan(top, 65.7, 69.5, white); for (const e of walls(top)) if (e.w > 5) e.on(w => { T.text(['CAT LINH', 'GROUP'], 0, 72.6, .1, Math.max(w, 12), 6, '#76838f', { glow: .9, px: 420, py: 200 }); });
    walls(r)[3].on(w => T.text('MERMAID', w * .2, 9.6, 1.4, 9, 1.3, '#e9eaea', { glow: .9 })); walls(r)[0].on(w => T.text('MERMAID', 0, 9.6, 1.4, 9, 1.3, '#e9eaea', { glow: .9 }));
  }

  { // 701656519485774. Kính xanh xám, nẹp trắng cong ôm mái.
    const r = local(RINGS.RIBS), Y = 94, H = 108;
    const cell = p(128, 60, g => { g.fillStyle = '#64788a'; g.fillRect(-2, -2, 132, 64); rects(g, '#eef1f2', [[4, 7, 50, 46]]); rects(g, '#345470', [[6, 9, 46, 42]]); rects(g, '#54707d', [[6, 37, 46, 14], [21, 9, 2, 42]]); rects(g, '#658aa5', [[8, 11, 12, 24], [24, 11, 26, 12]]); rects(g, '#5b7886', [[72, 18, 18, 9], [102, 9, 14, 42]]); rects(g, '#a9c2ca', [[104, 11, 10, 20]]); rects(g, '#6f829a', [[-2, 54, 132, 8], [57, 0, 6, 60], [121, 0, 7, 60]]); });
    shaft(r, 16, Y, '#53677c', cell, 7, 3.1, { glow: .1 });
    // foot, 625675676789913: dark open ground floor with a thin round canopy at the seaward corner, grey storey with small windows, two storeys behind glass on jutting blue-grey slabs
    const band = '#6f829a', foot = p(128, 56, g => { g.fillStyle = '#858d92'; g.fillRect(-2, -2, 132, 60); rects(g, '#e8ecec', [[16, 14, 24, 26], [84, 14, 24, 26]]); rects(g, '#4c5c66', [[18, 16, 20, 22], [86, 16, 20, 22]]); rects(g, '#6d757b', [[62, 0, 5, 56]]); });
    const glazed = p(128, 56, g => { g.fillStyle = '#dfe4e6'; g.fillRect(-2, -2, 132, 60); rects(g, '#4f6670', [[4, 6, 74, 46]]); rects(g, '#8fb0b8', [[6, 8, 16, 42], [42, 8, 16, 42]]); rects(g, '#5b7886', [[96, 10, 16, 30]]); });
    plan(out(r, -2.6), -.5, 5.2, '#1f2529'); shaft(out(r, -.4), 5.2, 9, '#858d92', foot, 7, 3.8, { glow: .25 }); for (const [y, d] of [[9, 2.2], [12.6, 1.6]]) { plan(out(r, d), y, y + .6, band); shaft(out(r, -.5), y + .6, y + 3.4, '#dfe4e6', glazed, 7, 2.8, { glow: .35 }); for (const e of walls(out(r, d - .1))) if (e.w > 8) e.on(w => { panel(-w / 2, w / 2, y + .6, y + 1.65, 0, '#a9cdd0'); T.box(-w / 2, w / 2, y + 1.62, y + 1.7, -.03, .03, '#dfe8e8', { fine: true }); }); } plan(out(r, .9), 15.7, 16.3, band);
    for (const e of walls(out(r, -.6))) if (e.w > 8) e.on(w => { const n = Math.round(w / 7); for (let i = 0; i <= n; i++) { const x = -w / 2 + i * w / n; box(x - .5, x + .5, -.5, 5.2, -1, 0, '#7d858a'); } });
    { const [cx, cz] = r[3]; T.cyl(cx, 4.7, 5.15, cz, 6.4, 6.8, 20, '#24292d'); } plan(out(r, -4), Y, H - 1.6, '#55626e'); plan(out(r, -5), H - 1.6, H, '#79868f');
    for (const y of [Y + 1, Y + 4.5, Y + 7.5]) plan(out(r, y > Y + 7 ? -2.6 : -.8), y, y + .4, '#aeb8c0');
    for (const e of walls(r)) e.on(w => { const n = Math.round(w / 5.2); for (let i = 0; i <= n; i++) { const x = -w / 2 + .5 + i * (w - 1) / n; box(x - .34, x + .34, i % 2 ? 60 : 16.3, i % 2 ? Y : 60, 0, .5, i % 2 ? ribs : '#7d8fa5'); if (!(i % 2)) box(x - .34, x + .34, 60, Y, 0, .5, ribs); let a = [x, Y, .25]; for (const [y, z] of [[Y + 5, -.1], [Y + 10, -1.6], [H, -5.6]]) { const b = [x, y, z]; beam(a, b, .7, .6, ribs); a = b; } } });
  }

  { // white hotel before it
    const r = local(RINGS.WHITE), cell = p(96, 80, g => { g.fillStyle = '#f3f5f5'; g.fillRect(-2, -2, 100, 84); rects(g, '#5d6e7c', [[14, 22, 34, 30]]); rects(g, '#a9bac7', [[14, 22, 34, 9]]); rects(g, '#d3d7d9', [[60, 40, 16, 13]]); rects(g, '#8c979f', [[63, 43, 9, 8]]); });
    shaft(r, 0, 34.5, '#f3f5f5', cell, 4.2, 3.45, { glow: .22 }); plan(out(r, .3), 34.5, 35.2, '#ffffff');
    for (const [i, e] of walls(r).entries()) if (i < 2) e.on(w => { beam([-w / 2, 37.6, 0], [w / 2, 37.6, 0], .35, .35, '#fbfbfa'); beam([-w / 2, 36.6, 3], [w / 2, 36.6, 3], .35, .35, '#fbfbfa'); for (let i = 0, n = Math.round(w / 1.6); i <= n; i += few) { const x = -w / 2 + i * w / n; beam([x, 38, -1.5], [x, 36.5, 3.2], .16, .28, '#fbfbfa'); } for (const x of [-w / 2 + .5, 0, w / 2 - .5]) box(x - .2, x + .2, 35, 37.6, -.3, .1, '#fbfbfa'); });
  }

  { // old cream wall behind the almond trees, 662702766649193
    const [a, b, c, d] = OLD_WALL, L = Math.hypot(c - a, d - b), n = Math.round(L / 3.4), q = i => { const x = a + (c - a) * i / n - 1340, z = b + (d - b) * i / n + 1100; return [x, T.land(x, z), z]; };
    for (let i = 0; i < n; i++) { const u = q(i), v = q(i + 1); beam([u[0], u[1] + .55, u[2]], [v[0], v[1] + .55, v[2]], .24, 1.5, '#b9a888'); beam([u[0], u[1] + 1.4, u[2]], [v[0], v[1] + 1.4, v[2]], .4, .2, '#d8c79f'); box(u[0] - .2, u[0] + .2, u[1] - .5, u[1] + 1.8, u[2] - .2, u[2] + .2, '#cdbb93'); }
  }

  { // Phúc Đạt
    const r = local(RINGS.PHUCDAT), cell = p(112, 80, g => { g.fillStyle = '#ede5cf'; g.fillRect(-2, -2, 116, 84); rects(g, '#3b4a45', [[12, 16, 38, 38]]); rects(g, '#5f8a74', [[8, 50, 46, 12]]); rects(g, '#54646a', [[74, 20, 22, 30]]); rects(g, '#d6cbab', [[0, 74, 112, 4]]); });
    shaft(r, 0, 22.4, '#ede5cf', cell, 5.4, 3.2, { glow: .25 }); plan(out(r, .6), 22.4, 23.2, '#f7f2e2'); plan(out(r, -3), 23.2, 25.6, '#ede5cf');
    for (const [i, e] of walls(r).entries()) if (i !== 2) e.on(w => { sign('PHÚC ĐẠT HOTEL', -w * .38, w * .38, 23.3, 1.5, .5, '#ede5cf', '#b8262c'); box(-w / 2, w / 2, 3.4, 3.9, 0, 2.2, '#cfd3d3'); });
  }

  // a pitched or lean-to shed open to the street
  const shed = (ring, f) => { const r = local(ring), e = walls(r)[0]; e.on(w => { box(-w / 2, w / 2, -.5, 3.2, -8.6, -8.3, '#5a5852'); box(-w / 2, w / 2, 3.6, 3.8, -8.6, .8, '#6f7374'); for (let x = -w / 2 + .3; x <= w / 2; x += (w - .6) / 5) box(x - .08, x + .08, -.3, 3.6, -.1, .06, '#4d5154'); f(w, -w / 2, w / 2); }); };
  const goods = p(160, 64, g => { g.fillStyle = '#26231f'; g.fillRect(-2, -2, 164, 68); rects(g, '#5d5142', [[4, 36, 48, 20], [62, 40, 40, 16], [112, 34, 40, 22]]); rects(g, '#bfc4c2', [[8, 30, 30, 8], [66, 34, 30, 7]]); rects(g, '#9c3a2c', [[60, 8, 36, 14]]); rects(g, '#c79a34', [[8, 6, 36, 14], [112, 8, 36, 14]]); });
  const inside = (l, r) => panel(l, r, 0, 3.5, -5, '#ffffff', { cell: goods, su: 8, sv: 3.5, glow: .5 });
  const [a, b, c] = RINGS.SHEDS;
  shed(a, (w, l, r) => { inside(l, r); // Cây Si
    at(0, 0, 0, 0, () => { sign('CÂY SI', l + 6, l + 15, 3.9, 2.3, .85, '#c9a02c', '#5a1f1a', .9); T.text('SEAFOOD', l + 10.5, 6.9, .8, 5, 1, '#2f5fae', { glow: .7 }); sign('CÂY SI QUÁN', l + 16, l + 22, 3.9, 1.1, .85, '#e8d34a', '#7a1c1c'); sign('BÃI ĐỖ XE Ô TÔ', l + 16, l + 22, 5.1, 1.1, .85, '#ecdc78', '#a5201f'); sign('CÂY SI QUÁN', l + 23, r - .6, 3.9, 2, .85, '#2f62ad', '#ffffff'); }); });
  shed(b, (w, l, r) => { inside(l, r); sign('HẢI SẢN CÔ THY 2', l + .3, r - 7, 3.8, 2.4, .85, '#1d1a18', '#d62a24', .95); sign('CÔ THY 2', r - 6.6, r - .3, 3.8, 1.8, .85, '#d8b72e', '#a81f1c'); box(l + 9, l + 9.15, 0, 6, 1.2, 1.35, '#777777'); sign(['CÔ', 'THY', '2'], l + 8.2, l + 10, 3, 3.6, 1.4, '#ecd52e', '#c0261f'); });
  shed(c, (w, l, r) => { inside(l, r); sign('CÔ THU THÁI BÌNH', l + .3, l + 11, 3.8, 2.2, .85, '#2f8a4e', '#ffffff'); sign('HẢI SẢN CÔ THU', l + 11.4, r - .4, 3.8, 1.9, .85, '#7d1c22', '#f0cf2f', .95); });

  { // La Vita: white villa, blue tiled gable towards the street
    const r = local(RINGS.VILLA); plan(r, -.5, 5.6, '#eeece6');
    walls(r)[1].on(w => { const h = w / 2 + .5, tile = p(48, 48, g => { g.fillStyle = '#37588f'; g.fillRect(-2, -2, 52, 52); for (let i = 0; i < 6; i++) rects(g, i % 2 ? '#2c4a7c' : '#45689f', [[i * 8, 0, 4, 48]]); });
      T.slab([[-w / 2, 5.6], [w / 2, 5.6], [0, 9.4]], -13, 0, '#eeece6');
      T.quad([-h, 5.3, .8], [0, 9.8, .8], [0, 9.8, -13.6], [-h, 5.3, -13.6], '#ffffff', { cell: tile, su: 2 }); T.quad([0, 9.8, .8], [h, 5.3, .8], [h, 5.3, -13.6], [0, 9.8, -13.6], '#ffffff', { cell: tile, su: 2 });
      T.text('La Vita', 0, 7.7, .1, 4, 1, '#c0392f', { face: 'Georgia, serif', glow: .6 }); T.text('CAFÉ - RESTAURANT', 0, 6.7, .1, 4.6, .6, '#2f5fae', { glow: .6 });
      box(-w / 2, w / 2, 3.2, 5, 0, .7, '#f4f3ee'); T.text('LA VITA', 2, 4.1, .8, 6.4, 1.3, '#1f8a5a', { glow: .8 }); for (const x of [-5.4, -2.2, 1, 4.2]) panel(x, x + 2.2, .6, 3, .06, '#3b2f28', { glow: .5 }); box(-w / 2, w / 2, 3, 3.2, 0, 2.6, '#3f62a0'); });
  }
  return T.root;
};
