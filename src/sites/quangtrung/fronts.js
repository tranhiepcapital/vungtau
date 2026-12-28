// The shop row beside the inland carriageway. What stands where: fronts-plan.js; what it looks like: front-pictures.js.
// Seen in photographs: names, order, widths, heights, colours, signs, umbrellas. Guessed: depths, backs, the VOSA front behind its trees,
// what is inside the dark halls. Most scooters come from the parked rows of src/vehicles-parked.js.
import { tools } from '../commercial.js';
import { houses, lines } from './fronts-plan.js';
import { pictures } from './front-pictures.js';
import { part, soft } from './brush.js';
import { quads } from './quads.js';

export function fronts(kit) {
  const { T, grp, face } = tools(kit), L = pictures(kit), root = new T.Group(), [X, Z] = kit.site.at, fine = { fine: true }, HALF = Math.PI / 2;
  const { block, show } = quads(kit);
  const see = { mesh: { kind: 'cut' } }, lit = { mesh: { glow: .7 } }, litCut = { mesh: { kind: 'cut', glow: .7 } };
  // piece [x, y, w, h] of a front, d metres before (or behind) the wall, with edges of colour c
  const piece = (p, pic, x, y, w, h, z, mesh) => face(p, w, h, x + w / 2, y + h / 2, z, 0, '#ffffff', { cell: part(pic, x, y, w, h), ...mesh });
  const raise = (p, pic, [x, y, w, h], d, c, glow = .7, sides = 'lrtu') => { piece(p, pic, x, y, w, h, d, { glow }); block(p, w, h, d, x, y, d, c, sides); if (glow > .5) lamp(p, x + w / 2, y, d + .3, w * .55); };
  const lamp = (p, x, y, z, r) => { const v = p.localToWorld(new T.Vector3(x, y, z)); kit.lamp?.(v.x, v.y, v.z, Math.min(Math.max(r, 1.5), 4), false); };
  // the wall with openings [x, w, h, d]: from the pavement to h, the picture's piece stands d metres inside
  function wall(p, pic, holes = [], in_ = '#191716') {
    let at = 0; for (const [x, w, h, d] of holes) { if (x > at) piece(p, pic, at, 0, x - at, pic.h, 0); if (pic.h > h) piece(p, pic, x, h, w, pic.h - h, 0); piece(p, pic, x, 0, w, h, -d, { glow: .28 }); at = x + w;
      block(p, d, h, .01, 0, 0, 0, in_, 'f').applyMatrix4(new T.Matrix4().makeRotationY(HALF).setPosition(x, 0, 0)); block(p, d, h, .01, 0, 0, 0, in_, 'f').applyMatrix4(new T.Matrix4().makeRotationY(-HALF).setPosition(x + w, 0, -d)); block(p, w, .1, d, x, 0, 0, '#5a5048', 't'); block(p, w, .1, d, x, h, 0, in_, 'u'); }
    if (at < pic.w - .01) piece(p, pic, at, 0, pic.w - at, pic.h, 0);
  }
  const post = (p, x, z, h, c, w = .16, o) => block(p, w, h, w, x - w / 2, 0, z + w / 2, c, 'flr', o);
  const cone = (p, r, h, x, y, z, c, n = 4, o) => { const m = kit.mesh(new T.CylinderGeometry(.03, r, h, n, 1, true).toNonIndexed(), soft(c), o); m.geometry.computeVertexNormals(); m.position.set(x, y + h / 2, z); m.rotation.y = Math.PI / n; p.add(m); };
  // umbrella on a pole; s: width across. Table and two folding chairs under it.
  function shadeAt(p, x, z, c, s = 2.7, table = '#7a5236') {
    cone(p, s * .7, .55, x, 2.25, z, c); block(p, s * .98, .14, s * .98, x - s * .49, 2.13, z + s * .49, c, 'flr'); post(p, x, z, 2.7, '#8d8f8e', .06, fine); if (table) seat(p, x + .75, z, table);
  }
  function seat(p, x, z, c) {
    block(p, .7, .05, .7, x - .35, .7, z + .35, c, 'ft', fine); block(p, .08, .7, .08, x - .04, 0, z + .04, c, 'flr', fine);
    for (const k of [-1, 1]) { block(p, .42, .05, .42, x + k * .75 - .21, .42, z + .21, c, 'ft', fine); block(p, .05, .5, .42, x + k * .95 - .025, .42, z + .21, c, 'flr', fine); block(p, .05, .42, .3, x + k * .75 - .025, 0, z + .15, c, 'flr', fine); }
  }
  const pot = (p, x, z, h = .9) => { block(p, .4, .4, .4, x - .2, 0, z + .2, '#7d4a34', 'flrt', fine); cone(p, .42, h, x, .3, z, '#4a7a36', 5, fine); };
  // units and dishes on the low roofs
  const cooler = (p, x, y, z) => block(p, .85, .6, .35, x, y, z, '#dfe2e0', 'flrt', fine);
  const dish = (p, x, y, z) => { cone(p, .5, .16, x, y + .7, z, '#c9cccc', 6, fine); block(p, .05, .8, .05, x, y, z, '#8d8f8e', 'fr', fine); };

  const pave = '#bdb2a2', at = {}; let scooters;
  const place = (x, z, u, v) => { const y = Math.max(kit.land(x - X, z - Z), kit.land(u - X, v - Z)) + .1; return grp(root, x - X, y, z - Z, -Math.atan2(v - z, u - x)); };
  for (const { id, w: W, ring: [x, z, u, v, bx, bz], h, wall: paint, roof } of houses) {
    const p = at[id] = place(x, z, u, v), w = Math.hypot(u - x, v - z), d = Math.hypot(bx - u, bz - v); p.scale.x = w / W; p.updateMatrixWorld(true);
    // roof, ends and back of the house; foundations go below the ground
    const open = ['kemdua', 'pavilion', 'coffee', '360'].includes(id), top = { corner: 7.9, cask: 4.9, osc: 3.4, tiger: 3.8 }[id] ?? h;
    if (!open) { block(p, W, top + 2, d, 0, -2, 0, paint, id === 'ned' ? 'lr' : 'lrb'); block(p, W, .1, d, 0, top - .1, 0, roof, 't'); }
    if (!['pink', 'royal'].includes(id)) block(p, W, .4, 1.1, 0, -.3, 1.1, pave, 'ft');
  }
  const { vosa, rock, circlek, oc, cask, billionaire, candy, tiger, paddy, osc, corner, pink, ned, royal, kemdua, pavilion, coffee } = at, c360 = at['360'];

  // ---- VOSA, with The do drop inn in its north bay
  wall(vosa, L.vosa); block(vosa, 23.3, .5, .5, 0, 16.3, .25, '#e6ecee', 'flrtu'); show(vosa, L.vosaName, 9, 16.9, -.6, see);
  for (const y of [6.25, 9.55, 12.85]) for (const [x, w] of [[1.2, 3.6], [8.5, 3.4], [12.5, 3.6], [19.1, 3.6]]) block(vosa, w, .42, .5, x, y, .5, '#2f9fdc', 'flrtu');
  block(vosa, 6.4, .3, 2.2, 4.3, 3.6, 2.2, '#dfe4e2', 'flru'); block(vosa, 6.4, .75, 2.2, 4.3, 3.9, 2.2, '#5fa6cf', 'flrt'); for (const x of [5.1, 9.6]) { const m = kit.mesh(new T.CylinderGeometry(.27, .33, 3.6, 8, 1, true), soft('#a98672')); m.position.set(x, 1.8, 1.7); vosa.add(m); }
  { const s = grp(vosa, 23.3, 0, 0, HALF); show(s, L.vosaSide, 0, 0, .03); block(s, 6.5, 1, 2.2, 5.3, 3.6, 2.2, '#2f86c4', 'flrtu'); for (const x of [6, 11]) post(s, x, 1.8, 3.6, '#b08c76', .45); }
  face(vosa, 4.1, 3.5, 2.05, 1.75, .04, 0, '#ffffff', { cell: part(L.drop, 0, 0, 4.1, 3.5) }); raise(vosa, L.drop, [0, 3.5, 4.1, 1.15], .3, '#1b1a21'); block(vosa, 4.4, .08, 1.3, -.1, 3.4, 1.3, '#dfe6e4', 'flrtu');
  show(vosa, L.saigon, .1, 4.7, .35, see); show(vosa, L.carls, 2.2, 4.95, .3, lit);
  // ---- Rock n Roll, Circle K, Ốc Vũng Tàu
  wall(rock, L.rock, [[1.1, 4.2, 2.8, 1.6]]); show(rock, { ...L.rock, w: 1, h: 3, cell: part(L.rock, 0, .1, 1.05, 3.1) }, .02, .15, .28, lit);
  wall(circlek, L.store, [[2, 3.4, 2.4, 3.2]]); raise(circlek, L.store, [0, 2.72, 13.6, 1.13], .55, '#9c1a31', .75); show(circlek, L.k, 5.1, 0, 1, lit); show(circlek, L.k, 5.1, 0, .95, { turn: Math.PI, ...lit });
  face(circlek, 7, 2.2, 9.6, 1.7, .02, 0, '#ffffff', { cell: part(L.store, 6.1, .6, 7, 2.2), glow: .5 });
  wall(oc, L.oc, [[.3, 6.9, 3.15, 3.5]]); raise(oc, L.oc, [0, 4.05, 8, 1.45], .35, '#2c7f3b'); raise(oc, L.oc, [.35, 3.2, 6.6, .6], .3, '#131318', .9); raise(oc, L.oc, [7.3, .5, .55, 3.35], .35, '#2c7f3b'); show(oc, L.tigerBeer, 2.6, 5.7, -1, lit); pot(oc, 6.7, .6); pot(oc, 7.3, .7, 1.1);
  // ---- the bars
  wall(cask, L.cask, [[4.65, 3, 2.7, 1.5]]); raise(cask, L.cask, [.02, 3.2, 4.15, 1.55], .3, '#7c2f36'); raise(cask, L.cask, [4.25, 3.7, 4, 1.5], .25, '#202226'); block(cask, 8.6, .12, 5, -.15, 6.75, .9, '#3f4547', 'flrtu');
  wall(billionaire, L.billionaire); raise(billionaire, L.billionaire, [0, 3.95, 4, 1.55], .5, '#e8e8e4'); for (const x of [0, 3.52]) raise(billionaire, L.billionaire, [x, .05, .48, 2.75], .15, '#e8e8e4', .3, 'lr');
  wall(candy, L.candy, [[.6, 3.3, 3.1, .3]], '#e3e6e7'); raise(candy, L.candy, [.05, 4.1, 4.45, 1.2], .2, '#17181b');
  wall(tiger, L.tiger, [[1.35, 2.2, 2.6, 2]]); raise(tiger, L.tiger, [0, 3.75, 4.9, 4.05], .3, '#6d7658', .45); raise(tiger, L.tiger, [0, 2.92, 4.9, .7], .55, '#1a272c'); seat(tiger, 3.4, 1.4, '#c77a8c');
  wall(paddy, { ...L.paddy, h: 3.9, cell: part(L.paddy, 0, 0, 10.7, 3.9) }); block(paddy, 10.7, .6, .35, 0, 3.3, .35, '#3f719a', 'flrtu'); raise(paddy, L.paddy, [4.2, 3.9, 3.9, 1], .5, '#2f7d49'); for (const x of [.9, 8.9, 9.8]) cooler(paddy, x, 3.9, -.8); dish(paddy, 2.4, 3.9, -.6); dish(paddy, 3.7, 3.9, -.9);
  show(paddy, L.saigon, 8.4, 3.9, .1, see); pot(paddy, 4.7, .6, .8); pot(paddy, 7.1, .6, .8);
  wall(osc, L.osc, [[.85, 3.4, 3.1, .25]], '#d8c08e'); raise(osc, L.osc, [0, 3.4, 5.2, 2.8], .8, '#e4e6e3', .55);
  // ---- the corner house: terracotta, a balcony round it, grey umbrellas before it
  wall(corner, L.corner, [[.35, 7.8, 3.1, 1.6]], '#3a251c'); raise(corner, L.corner, [0, 3.2, 8.4, 1.8], .7, '#a4543a', .1, 'lru'); raise(corner, L.corner, [0, 6.3, 8.4, 1.7], .35, '#a4543a', .3); { const s = grp(corner, 0, 0, -7, -HALF); show(s, L.corner, 0, 0, .04, { w: 7 }); face(s, 4.4, .9, 3.4, 3, .3, 0, '#ffffff', { cell: L.cornerBar.cell, glow: .6 }); }
  { const [x, z] = lines.south(103.3), [u, v] = lines.south(101); const p = place(x, z, u, v); for (const [a, b] of [[-2, -.8], [-5, -.2], [-5.4, -3.4]]) shadeAt(p, a, b, a < -5.2 ? '#6d6a80' : '#a5a5a3', 2.9, '#8d6240'); }
  // ---- the pink hotel: nine bays, balconies between pillars; Ned Kelly, a hedge and Mixue before it
  function balconies(p, pic, n, y0, floors, { pillar, slab, deep, wide }) {
    for (let i = 0; i < n; i++) { show(p, pic, i * 4, y0, 0, { w: 36.2 / 9 }); for (const [y] of floors) show(p, L.rail, i * 4, y, deep - .05, see); }
    for (let i = 0; i <= n; i++) block(p, wide, pic.h, deep, i * 4 - (i === n ? wide : 0), y0, deep, pillar, 'flr'); for (const [y, h] of floors) block(p, n * 4, h, deep, 0, y - h, deep, slab, 'ftu');
  }
  balconies(pink, L.pink, 9, 0, [[4.3, .8], [8.1, .7]], { pillar: '#d79a9a', slab: '#d18672', deep: 1.3, wide: .6 }); block(pink, 36.4, .6, 1.7, -.1, 11.2, 1.7, '#d8958c', 'flrtu');
  wall(ned, L.ned, [[7.6, 2.7, 3.2, 1.8]]); raise(ned, L.ned, [0, 3.25, 17.2, .45], 1, '#35322f', .2); show(ned, L.tuborg, 6.3, 3.35, 1.08, lit); show(ned, L.miguel, 14, 3.1, 1.08, lit); show(ned, L.nedName, 10.6, .95, .12, lit); block(ned, 17.2, .3, 4.4, 0, 3.7, 0, '#3a3937', 'fb');
  for (const x of [7.5, 10.4]) post(ned, x, .8, 3.3, '#c9612f', .1); shadeAt(ned, 1.6, 1, '#f3f1ea', 3, null); shadeAt(ned, 6, 1, '#f3f1ea', 3, null);
  { const [x, z] = lines.ned(168), [u, v] = lines.ned(149), p = place(x, z, u, v), ring = (a, b, c, d) => kit.wall([[a, c], [b, c], [b, d], [a, d]].flatMap(([i, j]) => { const q = p.localToWorld(new T.Vector3(i, 0, j)); return [q.x, q.z]; })); p.updateMatrixWorld(true);
    for (let x = 6.2; x < 18.5; x += 6.4) { show(p, L.hedge, x, 0, 0, { w: 6.4 }); } block(p, 12.8, 1.5, 1.4, 6.2, 0, 0, '#3f6b30', 'lrt'); ring(6.2, 19, 0, -1.4); scooters = () => [[-.9, '#d9dad6'], [.3, '#2b2c30']].forEach(([x, c]) => scooter(p, x, 1.4, c, -1.2));
    show(p, L.mixue, .8, 3.8, 0, lit); block(p, 5.2, 1.8, .3, .8, 3.8, 0, '#7c1830', 'lrtu'); show(p, L.flag, 1.2, 3.15, .02); for (const x of [1, 5.7]) post(p, x, -.2, 3.8, '#4c4f52', .1);
    face(p, 3.4, 3, 3.1, 1.5, -2.2, 0, '#ffffff', { cell: part(L.dark, 0, 0, 3.4, 3), glow: .5 }); block(p, 3.4, 3, 1, 1.4, 0, -2.2, '#4b2027', 'lrt'); lamp(p, 3, 3.5, .5, 3);
    const m = kit.mesh(new T.CylinderGeometry(.3, .16, .8, 6, 1, true), '#d9a05a'); m.position.set(5.4, .9, .4); p.add(m); for (const [r, y] of [[.36, 1.3], [.26, 1.62], [.15, 1.9]]) cone(p, r, .42, 5.4, y, .4, '#f6f4ee', 6); post(p, 5.4, .4, .5, '#8d8f8e', .3); }
  // ---- Royal Hotel: eight bays over the porch, green letters on the roof
  balconies(royal, L.royal, 8, 3.4, [[8.6, .85]], { pillar: '#b9d3df', slab: '#7fd0e6', deep: 1.4, wide: .3 }); block(royal, 32.3, .7, 1.8, -.1, 12.1, 1.8, '#eaf0f2', 'flrtu'); block(royal, 32, .5, 1.4, 0, 7, 1.4, '#eaf0f2', 'fu'); show(royal, L.royalName, 11, 12.9, -.5, litCut); show(royal, L.lobby, 24, 0, .02, { mesh: { glow: .4 } }); piece(royal, { ...L.royal, w: 24 }, 0, 0, 24, 3.4, .01);
  block(royal, 8.4, .45, 7.6, 23.8, 3.4, 7.6, '#e6e4de', 'flrtu'); block(royal, 8, .12, 7.6, 24, -.1, 7.9, '#cfd2d2', 'ft'); show(royal, L.royalGold, 24.5, 3.95, 7.2, litCut); lamp(royal, 28, 3.2, 5, 4);
  for (const x of [25.2, 30.8]) { post(royal, x, 7, 3.4, '#dcdad4', .8); block(royal, 1, .3, 1, x - .5, 0, 7.5, '#c3bfb8', 'flrt'); block(royal, 1, .25, 1, x - .5, 3.1, 7.5, '#e9e7e1', 'flru'); const q = royal.localToWorld(new T.Vector3(x, 0, 7)); kit.post(q.x, q.z, .6); }
  // ---- open cafés: floor, dark back, posts, roof
  function cafe(p, w, d, h, roof, pics, step, c) {
    block(p, w, .1, d, 0, 0, 0, '#6d625a', 't'); block(p, w, .14, d + .4, 0, h - .14, .4, roof, 'flrtb'); block(p, w, .1, d + .4, 0, h - .14, .4, '#2c2a2a', 'u'); let x = 0; for (const [pic, k] of pics) { show(p, pic, x, 0, -d * .62, { w: k, h: h - .1, mesh: { glow: .35 } }); x += k; } for (let x = .1; x < w; x += step) post(p, x, .1, h - .1, c, .2); block(p, w, h, .1, 0, 0, -d + .1, '#3a3634', 'lrb');
  }
  cafe(coffee, 25.4, 9, 3.6, '#4a4644', [[L.sea, 6], [L.dark, 9.7], [L.dark, 9.7]], 6.3, '#6b4a42'); show(coffee, L.kem, 0, 2.85, .45, lit); block(coffee, 25.4, .8, .1, 0, 2.85, .44, '#1b1817', 'tulr'); for (const x of [3, 10, 17, 23]) seat(coffee, x, -1.6, '#6b4a3a'); lamp(coffee, 6, 2.8, 1, 4); lamp(coffee, 18, 2.8, 1, 4);
  cafe(pavilion, 7.2, 8, 3.5, '#3a93bf', [[L.dark, 7.2]], 6.9, '#7a4a42'); block(pavilion, 7.6, .25, 1.6, -.2, 3.3, 1.6, '#3a93bf', 'flrtu'); show(pavilion, L.cups, .3, 3.55, 1.2, see); shadeAt(pavilion, 2, 1.1, '#f3f1ea', 2.7, '#5a4a42'); shadeAt(pavilion, 5.2, 1.1, '#f3f1ea', 2.7, '#5a4a42');
  cafe(c360, 8.5, 9, 3.5, '#5e7480', [[L.dark, 8.5]], 9, '#d9dcdc'); show(c360, L.wave, 0, 3.5, .45); block(c360, 8.5, .8, .4, 0, 3.5, .44, '#e8eff2', 'lrtu'); block(c360, 7.6, 1, .2, 0, 0, .3, '#e3e5e2', 'flrt'); block(c360, .8, 3.5, .8, 7.8, 0, .5, '#a9a7a4', 'flr'); show(c360, L.big360, 4.8, 4.3, .5, litCut); lamp(c360, 6.5, 4, 1.2, 3); for (const x of [.2, 3.9]) post(c360, x, .2, 3.5, '#dfe2e1', .35);
  { const s = grp(c360, 8.5, 0, 0, HALF); show(s, L.dark, 0, 0, -1.4, { w: 9, h: 3.4 }); show(s, L.strip, .1, 3.45, .2, lit); show(s, L.snow, .1, 4.15, .22, litCut); block(s, 9, 1, .2, 0, 0, .1, '#e3e5e2', 'ft'); for (const x of [2.6, 5.4, 8.2]) shadeAt(s, x, 1.4, '#27407c', 2.5, null); }
  shadeAt(c360, 7, 1.7, '#f3f1ea', 2.8, null);
  cafe(kemdua, 27.3, 7.4, 3.5, '#1f4f9a', [[L.dark, 9.1], [L.dark, 9.1], [L.dark, 9.1]], 6.75, '#c9ccd0'); block(kemdua, 27.3, .1, 1.3, 0, 3.4, 1.3, '#2a64b8', 'ft'); block(kemdua, 27.3, .1, 1.3, 0, 3.4, 1.3, '#1d2f55', 'u'); for (let i = 0; i < 6; i++) show(kemdua, L.valance, i * 4.55, 3, 1.32, { w: 4.55, mesh: { kind: 'cut' } });
  show(kemdua, L.durian, 0, 3.65, 1.1, lit); block(kemdua, 5.7, 1, .3, 0, 3.65, 1.08, '#1b4384', 'lrt'); show(kemdua, L.mouse, .5, 4.65, .9, see); show(kemdua, L.dua, 6, 3.6, .9, { w: 9, ...litCut }); show(kemdua, L.dua, 21, 3.6, .9, { w: 5.8, h: .85, ...litCut }); { const m = grp(kemdua, 16.4, 4.1, .8, .55); show(m, L.kemBo, 0, 0, 0, litCut); } for (const x of [3, 11, 21]) lamp(kemdua, x, 3.4, 1.6, 4);
  for (const x of [3.4, 9.8, 14.6, 20, 24.6]) seat(kemdua, x, -1.3, '#8b8f94'); shadeAt(kemdua, 26.2, 2.2, '#e9e8df', 2.6, null);
  // the two trees of lights at the corner
  show(kemdua, L.lights, -2, 0, 1.8, litCut); show(kemdua, { ...L.lights, w: 2.5, cell: part(L.lights, 0, 0, 2.5, 3.8) }, -1.98, 0, 1.8, { turn: HALF, ...litCut });
  // ---- scooters where the photographs show them and the city's own parked rows leave a gap
  const BODY = [[-.86, .7], [-.78, .8], [-.08, .77], [0, .42], [.28, .36], [.4, .96], [.5, 1], [.66, .62], [.56, .42], [.3, .24], [-.35, .3], [-.8, .52]];
  function scooter(p, x, z, c, turn) {
    if (!kit.traffic) return; const g = grp(p, x, .02, z, turn), o = fine, dark = '#1d1f22';
    for (const v of [-.62, .62]) { const m = kit.mesh(new T.CylinderGeometry(.25, .25, .1, 8), dark, o); m.rotation.x = HALF; m.position.set(v, .25, 0); g.add(m); }
    const shape = new T.Shape(BODY.map(([u, v]) => new T.Vector2(u, v))), body = kit.mesh(new T.ExtrudeGeometry(shape, { depth: .28, bevelEnabled: false }), soft(c), o); body.position.z = -.14; g.add(body);
    block(g, .74, .1, .26, -.76, .76, .13, dark, 'flrtb', o); block(g, .06, .05, .64, .4, 1.02, .32, dark, 'flrtb', o); block(g, .12, .15, .2, .43, .94, .1, '#d5d8d8', 'flrt', o); block(g, .06, .45, .1, .6, .2, .05, '#5b5e62', 'fbr', o);
    const q = p.localToWorld(new T.Vector3(x, 0, z)); kit.post(q.x, q.z, .45);
  }
  [[1.4, '#2b2c30'], [5.3, '#a9252f'], [10.9, '#2b2c30'], [11.8, '#33373c'], [13.6, '#25272b'], [15.2, '#3a3d42']].forEach(([x, c], i) => scooter(ned, x, 1.75, c, -1.4 - i % 3 * .12));
  [[3.2, '#d9dad6'], [4.2, '#25272b'], [6, '#d9dad6'], [10.8, '#2b2c30'], [12, '#a9252f'], [19.6, '#cfc6b0'], [21, '#8d2230'], [21.9, '#d9dad6'], [23.2, '#25272b']].forEach(([x, c], i) => scooter(kemdua, x, 1.5, c, -1.35 - i % 4 * .13));
  scooters(); return root;
}
