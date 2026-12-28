import * as THREE from 'three';
import * as P from './props.js';
import { box, soft, cyl, lathe, ball, tube, card, taper, rnd, Shape } from './props.js';

// All shapes stand at y = 0 with +z towards the road (or away from the wall they lean on), x along it.
const PI = Math.PI;
const CON = { c: '#a9a498', m: P.CONCRETE, r: .92 }, GALV = { c: '#9aa0a3', m: P.STEEL, r: .48, k: .75 }, DARK = { c: '#3c4043', m: P.STEEL, r: .6, k: .5 };
const RUBBER = { c: '#141517', r: .62 }, GREYBOX = { c: '#b9bcba', r: .55 }, GLASSY = { c: '#1b2529', r: .12, k: .1 }, INOX = { c: '#c4c8ca', r: .28, k: .9 };
const paint = (c, r = .5) => ({ c, m: P.STEEL, r, k: .12 }), plastic = (c, t = 0) => ({ c, r: .42, t });
import { POLE, TALL, LAMP } from './props-clock.js';
export { POLE, TALL, LAMP };

// Square concrete pole with slots right through it, steel bands and a number plate.
function poleH() {
  const s = new Shape(150);
  for (const x of [-.115, .115]) s.add(taper(box(.075, POLE, .25).translate(x, POLE / 2, 0), .42, POLE), CON);
  s.add(taper(box(.16, 1.3, .12).translate(0, .65, 0), .42, POLE), CON);
  for (let y = 1.62; y < POLE; y += .78) s.add(taper(box(.16, .4, .12).translate(0, y + .1, 0), .42, POLE), CON);
  s.add(taper(box(.16, .3, .12).translate(0, POLE - .15, 0), .42, POLE), CON); s.add(cyl(.27, .24, .16, 10), CON, 0, -.04);
  bands(s, y => .15 * (1 - .42 * y / POLE), [5.25, 5.9, 6.5, 7.1, 7.9]);
  rack(s, .2);
  s.add(box(.17, .1, .004), { c: '#e8c91e', r: .6 }, 0, 2.05, .128); s.add(box(.12, .02, .003), { c: '#222' }, 0, 2.05, .131);
  for (let i = 0; i < 5; i++) s.add(box(.11, .15, .002), { c: ['#e9e5d8', '#d9d2bd', '#cfe0ea', '#efe3a0', '#e7e7e2'][i], r: .9 }, (rnd(i) - .5) * .1, 1.2 + i * .15, .127, 0, 0, (rnd(i * 3) - .5) * .2);
  return s.done();
}
const bands = (s, r, ys) => { for (const y of ys) { const q = r(y) + .018; s.add(box(q * 2 + .02, .05, q * 2), GALV, 0, y); s.add(box(.03, .07, .07), GALV, q + .02, y, .02); } };
// Bracket with clevis spools that carries the low-voltage lines on the road side
function rack(s, z) {
  for (const y of [5.6, 5.95, 6.3, 6.65]) { s.add(lathe([[0, -.05], [.045, -.05], [.03, -.015], [.03, .015], [.045, .05], [0, .05]], 8), { c: '#7a4a35', r: .25 }, 0, y, z); s.add(box(.05, .012, z), GALV, 0, y + .06, z / 2); s.add(box(.05, .012, z), GALV, 0, y - .06, z / 2); }
  s.add(box(.05, 1.35, .012), GALV, 0, 6.12, z - .07);
}
// Round spun-concrete pole carrying 22 kV on pin insulators
function poleR(add) {
  const s = add ?? new Shape(170);
  s.add(cyl(.19, .105, TALL, 14), CON); s.add(cyl(.3, .27, .14, 12), CON, 0, -.03);
  for (const y of [5.25, 6, 6.8, 9.2, 11.1, 11.5]) s.add(cyl(.198 - .007 * y, .197 - .007 * y, .05, 12, true), GALV, 0, y);
  rack(s, .24);
  s.add(box(.09, .09, 2), GALV, 0, 11.3, .35); s.add(box(.012, .1, 2), GALV, .05, 11.33, .35);
  for (const q of [1, -.3]) s.bar([0, 10.6, .1], [0, 11.28, .35 + q * .72], .018, GALV, 5);
  for (const z of [-.42, .35, 1.22]) { s.add(cyl(.012, .012, .2, 5), GALV, 0, 11.33, z); s.add(lathe([[0, 0], [.075, .01], [.085, .035], [.045, .05], [.07, .075], [.072, .1], [.035, .12], [.05, .17], [.03, .21], [0, .215]], 10), { c: '#6d2f1c', r: .16 }, 0, 11.46, z); }
  s.add(box(.2, .2, .004), { m: P.SHEET, uv: [12, 15, 1, 1], r: .6 }, 0, 2.7, .185);
  return add ? s : s.done();
}

// The famous tangle: hoops of spare cable, splice closures and grey boxes round the pole.
function tangle(v) {
  const s = new Shape(105), z0 = .27, n = i => rnd(v * 37.7 + i);
  for (let c = 0; c < 4 + v; c++) {
    const y = 5 + n(c) * 1.7, x = (n(c + 9) - .5) * .5, r = .2 + n(c + 3) * .17, turns = 3 + (n(c + 5) * 3 | 0), pts = [];
    for (let i = 0; i <= turns * 9; i++) { const a = i / 9 * 6.283, q = r * (.86 + .26 * rnd(c * 71 + i + v)); pts.push([x + Math.cos(a) * q * .86, y - r + Math.sin(a) * q * 1.12, z0 + .03 + (rnd(i * 3 + c) - .3) * .09]); }
    s.add(tube(pts, .0085 + n(c + 2) * .005, turns * 13, 4), RUBBER);
  }
  for (let c = 0; c < 9; c++) {                          // loose loops out to the first metre of the span
    const y = 5.35 + n(c + 20) * 1.35, d = c % 2 ? 1 : -1, l = .5 + n(c + 30) * 1.2, h = .15 + n(c + 40) * .55, z = z0 - .08 + n(c + 50) * .2;
    s.add(tube([[-.1 * d, y, z], [l * .3 * d, y - h * .7, z + .05], [l * .7 * d, y - h, z + .02], [l * d, y - .1, z - .03], [l * .5 * d, y + .06, z], [-.08 * d, y - .2, z + .05]], .009 + n(c) * .006, 18, 4), RUBBER);
  }
  for (let c = 0; c < 6; c++) s.add(tube([[(c - 2.5) * .035, 5.2, .15], [(c - 2.5) * .03 + .02 * n(c), 4.2, .15 + .02 * n(c + 1)], [(c - 2.5) * .032, 3.2 - c * .3, .15], [(c - 2.5) * .03, 2 - c * .25, .14]], .011, 10, 4), c % 3 ? RUBBER : { c: '#5b5e60', r: .6 });
  for (let c = 0; c < 2 + v; c++) {                      // splice closures hang in line with the cables
    const x = (c % 2 ? 1 : -1) * (.45 + n(c + 60) * .5), y = 5.45 + n(c + 70) * .8;
    s.add(cyl(.075, .075, .46, 10).rotateZ(PI / 2), RUBBER, x + .23, y, z0 + .06); for (const q of [-.2, 0, .2]) s.add(cyl(.085, .085, .03, 10).rotateZ(PI / 2), { c: '#24272a', r: .5 }, x + .015 + q, y, z0 + .06);
  }
  for (let c = 0; c < 2 + v % 2; c++) { const y = 3.5 + c * .62, x = c % 2 ? .06 : -.04; s.add(soft(.34, .44, .17, .025), c % 2 ? { c: '#d4d6d2', r: .5 } : GREYBOX, x, y, .24); s.add(box(.3, .012, .005), { c: '#6b6e6d' }, x, y + .1, .327); s.add(box(.03, .05, .02), DARK, x + .12, y - .02, .33); s.add(box(.12, .07, .003), { c: ['#c23a22', '#1f5fae', '#e08a1e'][(v + c) % 3], r: .5 }, x - .06, y - .1, .327); }
  return s.done();
}
// Electricity meters behind little windows, banded to the pole
function meters() {
  const s = new Shape(85);
  s.add(box(.74, .03, .05), GALV, 0, 2.42, .15); s.add(box(.74, .03, .05), GALV, 0, 3.12, .15);
  for (let i = 0; i < 6; i++) {
    const x = (i % 3 - 1) * .245, y = 2.6 + (i / 3 | 0) * .37;
    s.add(soft(.225, .34, .15, .02), { c: i % 4 ? '#c9cbc4' : '#aeb2ae', r: .5 }, x, y, .25); s.add(box(.13, .12, .006), GLASSY, x, y + .06, .327); s.add(cyl(.03, .03, .004, 8).rotateX(PI / 2), { c: '#d8d8d2' }, x, y + .06, .33); s.add(box(.09, .035, .004), { c: '#e6c62a' }, x, y - .08, .327);
    s.add(tube([[x, y - .17, .2], [x * .8, y - .3, .19], [x * .3, 2.2 - (i % 2) * .2, .16], [x * .1, 1.6, .14]], .009, 9, 4), RUBBER);
  }
  return s.done();
}
function transformer() {
  const s = new Shape(210);
  for (const x of [-1.25, 1.25]) { s.add(cyl(.19, .105, TALL, 14), CON, x); s.add(cyl(.3, .27, .14, 12), CON, x, -.03); for (const y of [3.3, 5.6, 9.3, 11.2]) s.add(cyl(.205 - .007 * y, .204 - .007 * y, .07, 12, true), GALV, x, y); }
  for (const z of [-.24, .24]) { s.add(box(3, .16, .07), GALV, 0, 3.3, z); s.add(box(2.9, .09, .06), GALV, 0, 9.3, z); }
  s.add(box(2.2, .03, .56), { ...GALV, c: '#7d8284' }, 0, 3.4);
  const tank = { c: '#8f9a97', m: P.STEEL, r: .5, k: .2 };
  s.add(soft(1.1, 1.15, .7, .05), tank, 0, 4.05); s.add(box(1.24, .06, .84), tank, 0, 4.65);
  for (let i = 0; i < 9; i++) for (const z of [-.46, .46]) s.add(box(.022, .86, .24), tank, -.48 + i * .12, 4.02, z);
  s.add(cyl(.15, .15, .8, 12).rotateZ(PI / 2), tank, .4, 5.02, 0); s.add(cyl(.02, .02, .3, 6), tank, .1, 4.7);
  for (const x of [-.36, 0, .36]) { s.add(lathe([[0, 0], [.07, 0], [.05, .05], [.09, .08], [.045, .11], [.08, .15], [.04, .18], [.07, .22], [.03, .26], [.02, .36], [0, .36]], 9), { c: '#6d2f1c', r: .18 }, x, 4.68, .22); s.add(tube([[x, 5.03, .22], [x * 1.6, 6.6, .4], [x * 2.1, 8.2, .3], [x * 2.2, 9.35, .28]], .011, 12, 4), RUBBER); s.add(cyl(.045, .045, .42, 8), { c: '#6d2f1c', r: .2 }, x * 2.2, 9.35, .28); s.add(tube([[x * 2.2, 9.77, .28], [x * 2.3, 10.6, .3], [x * 2.4, 11.45, .3]], .009, 6, 4), RUBBER); }
  s.add(box(3.1, .09, .09), GALV, 0, 11.3, 0); for (const x of [-.86, 0, .86]) s.add(lathe([[0, 0], [.075, .01], [.085, .035], [.045, .05], [.07, .075], [.035, .12], [.05, .17], [0, .215]], 10), { c: '#6d2f1c', r: .16 }, x, 11.35);
  s.add(soft(.8, 1.15, .42, .02), { c: '#c3c7c4', m: P.STEEL, r: .5, k: .2 }, 0, 2.2, .1); s.add(box(.01, 1.05, .004), DARK, 0, 2.2, .312); s.add(box(.24, .24, .004), { m: P.SHEET, uv: [12, 15, 1, 1], r: .6 }, .2, 2.4, .314);
  for (const x of [-.2, -.07, .07, .2]) s.add(tube([[x, 2.75, .1], [x * 1.5, 3.1, .34], [x * 1.2, 3.9, .5], [x, 4.6, .3]], .022, 9, 5), RUBBER);
  s.add(box(2.3, .1, .06), GALV, 0, 1.65, 0);
  return s.done();
}

// Lamp heads and masts follow photos of the city: blue masts with a boat-shaped arm on the seafront and main roads,
// taupe swan necks in the old town, plain cobra heads on power poles in the lanes, low twin lanterns on medians.
const SEA = paint('#5d7c8c', .42), GREY = paint('#a7aeb0', .45), BLUE = paint('#5aa6d6', .45), PINE = paint('#23483c', .5);
const cobra = (s, x, y, z, tilt, c = '#8f9698') => {     // oval head, light side down, pointing along +z and up by tilt
  const g = ball(1, 12, 7).scale(.155, .085, .36), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < -.03) p.setY(i, -.03); g.computeVertexNormals();
  const at = (u, v) => [x, y + v * Math.cos(tilt) + u * Math.sin(tilt), z + u * Math.cos(tilt) - v * Math.sin(tilt)];
  s.add(g, { c, m: P.STEEL, r: .4, k: .4 }, ...at(.3, 0), -tilt); s.add(ball(1, 10, 5).scale(.12, .05, .25), { c: '#f2ecd8', r: .15, e: P.LAMP }, ...at(.33, -.028), -tilt);
  s.bar(at(-.12, 0), at(.05, 0), .04, { c, m: P.STEEL, r: .4, k: .4 }, 7);
};
function lampSea() {
  const s = new Shape(230), y = LAMP - .9, bow = (dx, dy) => [-1.05, -.7, 0, .8, 1.5, 2.05, 2.5].map((z, i) => [dx, y + dy + [.2, .06, 0, .08, .3, .62, 1.02][i], z]);
  s.add(box(.44, .03, .44), GALV, 0, .015); for (const x of [-.17, .17]) for (const z of [-.17, .17]) s.add(cyl(.018, .018, .08, 6), DARK, x, .02, z);
  s.add(cyl(.1, .055, LAMP + .55, 10), SEA); s.add(box(.1, .32, .012), DARK, 0, .85, .092); s.add(cyl(.085, .085, .3, 10), SEA, 0, y - .16); s.add(ball(.06, 8, 5), SEA, 0, LAMP + .57);
  for (const q of [bow(-.07, 0), bow(.07, .16)]) s.add(tube(q, .024, 14, 6), SEA);
  for (const [z, h] of [[-1, .2], [-.4, .03], [1.1, .18], [1.75, .43], [2.45, 1]]) s.bar([-.07, y + h, z], [.07, y + h + .16, z], .014, SEA, 5);
  for (const [z, h] of [[-1.05, .25], [2.5, 1.1]]) s.bar([0, LAMP + .5, 0], [0, y + h, z], .008, SEA, 4);
  cobra(s, 0, y + .2, 1.05, .32, '#7d929c'); return s.done();
}
function lampTown(TAUPE = GREY) {
  const s = new Shape(210), h = 8.2;
  s.add(lathe([[0, 0], [.2, 0], [.2, .1], [.15, .16], [.17, .5], [.13, .58], [.11, .72], [.13, .76], [.085, .86], [0, .86]], 12), TAUPE); s.add(cyl(.075, .042, h + .5, 10), TAUPE); s.add(cyl(.085, .085, .07, 10), TAUPE, 0, 2.3); s.add(cyl(.07, .07, .07, 10), TAUPE, 0, h - .8);
  s.add(tube([[0, h - .8, 0], [0, h - .72, .32], [0, h - .4, .72], [0, h - .05, 1.15], [0, h + .06, 1.55]], .036, 12, 7), TAUPE); s.bar([0, h - .1, 0], [0, h - .2, .95], .014, TAUPE, 5); cobra(s, 0, h + .07, 1.6, .08); return s.done();
}
function lampDual() {                                    // tall mast between the halves of an avenue, an arm to each side
  const s = new Shape(260), h = 9.6; s.add(box(.4, .03, .4), GALV, 0, .015); s.add(cyl(.1, .055, h, 8), GREY); s.add(cyl(.07, .07, .1, 8), GREY, 0, h - .05);
  for (const q of [1, -1]) { s.add(tube([[0, h - .1, 0], [0, h + .12, q * .45], [0, h + .34, q * 1.15], [0, h + .42, q * 1.7]], .032, 6, 5), GREY); const g = ball(1, 8, 5).scale(.15, .07, .36); s.add(g, { c: '#a7aeb0', m: P.STEEL, r: .4, k: .3 }, 0, h + .46, q * 1.95, -q * .16); s.add(ball(1, 8, 4).scale(.11, .05, .25), { c: '#f2ecd8', r: .15, e: P.LAMP }, 0, h + .42, q * 1.97, -q * .16); }
  return s.done();
}
function lampGlobe() {                                   // the green cast post with white globes of the old centre
  const s = new Shape(170); s.add(lathe([[0, 0], [.22, 0], [.22, .12], [.14, .2], [.15, .55], [.09, .66], [.07, .8], [0, .8]], 10), PINE); s.add(cyl(.06, .045, 3.7, 8), PINE); s.bar([-.42, 3.5, 0], [.42, 3.5, 0], .025, PINE, 5); s.bar([0, 3.5, -.42], [0, 3.5, .42], .025, PINE, 5);
  for (const [x, y, z] of [[.42, 3.72, 0], [-.42, 3.72, 0], [0, 3.72, .42], [0, 3.72, -.42], [0, 4.05, 0]]) s.add(ball(.18, 9, 6), { c: '#f4f1e6', r: .25, e: P.LAMP }, x, y, z); return s.done();
}
function lampTwin() {                                    // cream post with two globes, on the median of Nguyễn Thái Học
  const s = new Shape(170), CREAM = '#d9d4c4'; s.add(lathe([[0, 0], [.2, 0], [.2, .12], [.12, .22], [.1, .7], [.07, .8], [0, .8]], 10), CREAM); s.add(cyl(.06, .045, 3.7, 8), CREAM); s.bar([0, 3.45, -.5], [0, 3.45, .5], .028, CREAM, 5);
  for (const z of [-.5, .5]) { s.bar([0, 3.45, z], [0, 3.62, z], .05, CREAM, 6); s.add(ball(.2, 9, 6), { c: '#f4f1e6', r: .25, e: P.LAMP }, 0, 3.8, z); } return s.done();
}
function armLamp() {
  const s = new Shape(150); for (const y of [6.7, 7.05]) s.add(box(.25, .04, .27), GALV, 0, y);
  s.bar([0, 6.68, .1], [0, 7.62, 1.55], .026, GALV, 6); cobra(s, 0, 7.68, 1.62, .42); return s.done();
}
function lantern() {
  const s = new Shape(170); s.add(cyl(.17, .15, .3, 12), CON); s.add(cyl(.07, .045, 4.7, 10), SEA); s.bar([-.55, 4.25, 0], [.55, 4.25, 0], .025, SEA, 6);
  for (const x of [-.55, .55]) { s.add(cyl(.02, .02, .2, 6), SEA, x, 4.2); s.add(cyl(.1, .15, .24, 10), { c: '#f3ead0', r: .2, e: P.LAMP }, x, 4.38); s.add(cyl(.3, .05, .15, 12), { c: '#3b4448', m: P.STEEL, r: .4, k: .4 }, x, 4.61); s.add(ball(.035, 6, 4), SEA, x, 4.78); }
  return s.done();
}

// Signal mast: x along the road, traffic comes from -x; the arm reaches over the carriageway (+z).
function signal() { // +x along traffic, -z over the road from the right kerb
  const s = new Shape(260), g = { ...GALV, c: '#9ba1a3' };
  s.add(box(.46, .03, .46), GALV, 0, .015); s.add(cyl(.12, .085, 6.3, 10), g); s.add(cyl(.124, .112, 2.3, 10, true), { c: '#17191b', m: P.STEEL, r: .5 }); s.add(cyl(.09, .09, .05, 10), g, 0, 6.3);
  s.bar([0, 5.75, 0], [0, 6.15, -4.6], .075, g, 8, .045); s.bar([0, 6.25, 0], [0, 6.08, -1.8], .012, g, 4);
  const head = (y, z, k) => {
    const X = -.11, cap = { c: '#15181a', r: .5 };
    s.add(box(.17 * k, .98 * k, .34 * k), cap, X, y, z); s.add(box(.012, 1.12 * k, .48 * k), cap, X + .02, y, z);
    [P.RED, P.YELLOW, P.GREEN].forEach((e, i) => { const h = y + (1 - i) * .31 * k; const d = new THREE.CircleGeometry(.118 * k, 16).rotateY(-PI / 2); s.add(d, { e, r: .3 }, X - .087 * k - .004, h, z);
      s.add(new THREE.CylinderGeometry(.13 * k, .13 * k, .17 * k, 8, 1, true, PI / 2 - 1.9, 3.8).rotateZ(PI / 2), cap, X - .165 * k, h, z); });
  };
  const count = (y, z, w) => { const c = card(w, w * .84).rotateY(-PI / 2); c.userData.metres = true; s.add(box(.14, w * .95, w * 1.12), { c: '#15181a', r: .5 }, -.11, y, z); s.add(c, { e: P.COUNT, r: .4 }, -.186, y, z); };
  head(5.55, -3.9, 1.12); count(5.58, -3.2, .62); head(3, -.02, .92); count(3.8, -.02, .5);
  s.add(box(.32, .5, .2), { c: '#c5c8c4', m: P.STEEL, r: .5, k: .2 }, 0, 1.35, -.2);
  return s.done();
}
function sign() {                                        // faces -x, the traffic that drives along +x; striped post, as all over the city
  const s = new Shape(150), h = 3.05; s.add(cyl(.09, .07, .05, 8), CON); for (let i = 0; i < 8; i++) s.add(cyl(.041, .041, h / 8, 9, i < 7), { c: i % 2 ? '#e9e8e2' : '#c5221f', r: .45 }, 0, i * h / 8);
  s.add(card(.74, .74).rotateY(-PI / 2), { m: P.SHEET_W, uv: [0, 0, 2, 2], r: .42 }, -.056, 2.66); s.add(card(.72, .72).rotateY(PI / 2), { c: '#777c7e', m: P.SHEET_W, uv: [2, 0, -2, 2], r: .5, k: .3 }, -.05, 2.66);
  for (const y of [2.46, 2.86]) s.add(box(.03, .04, .3), GALV, -.036, y); return s.done();
}
function plates() {                                      // light blue plates on a turquoise post
  const s = new Shape(130), t = paint('#4fa79c', .5); s.add(cyl(.09, .07, .05, 8), CON); s.add(cyl(.036, .036, 3, 9), t); s.add(ball(.042, 8, 5), t, 0, 3);
  const plate = (m, y, a) => { const c = Math.cos(a), n = Math.sin(a);
    s.add(box(1, .29, .014), { c: '#d5dde2', r: .5, k: .2 }, c * .56, y, -n * .56, 0, a); s.add(card(.97, .2425), { m, uv: [0, 0, 4, 1], r: .35 }, c * .56 + n * .009, y, -n * .56 + c * .009, 0, a); s.add(card(.97, .2425), { m, uv: [0, 0, 4, 1], r: .35 }, c * .56 - n * .009, y, -n * .56 - c * .009, 0, a + PI);
    for (const q of [-.13, .13]) s.add(box(.12, .025, .03), t, c * .05, y + q, -n * .05, 0, a); };
  plate(P.SHEET_W, 2.76, 0); plate(P.SHEET_X, 2.42, PI / 2); return s.done();
}
function shelter() {                                     // open towards the road
  const s = new Shape(240), st = paint('#2f6f8f', .4), w = 3.6;
  for (const x of [-w / 2, 0, w / 2]) { s.bar([x, 0, -.5], [x, 2.45, -.5], .045, st, 8); s.add(tube([[x, 2.3, -.5], [x, 2.55, -.35], [x, 2.62, .3], [x, 2.56, .85]], .035, 8, 6), st); s.add(box(.2, .02, .2), GALV, x, .01, -.5); }
  const roof = new THREE.CylinderGeometry(3.2, 3.2, w + .5, 10, 1, true, -.24, .48).rotateX(0).rotateZ(PI / 2);
  roof.rotateX(-PI / 2); roof.computeBoundingBox(); const b = roof.boundingBox; roof.translate(0, -b.max.y, -(b.min.z + b.max.z) / 2); s.add(roof, { c: '#c9dbe0', r: .25 }, 0, 2.76, .16);
  s.add(box(w + .5, .12, .05), st, 0, 2.58, .93); s.add(box(w + .5, .1, .05), st, 0, 2.55, -.6);
  for (const x of [-w / 4, w / 4]) s.add(box(w / 2 - .12, 1.5, .012), { c: '#9fb9bd', r: .1, k: .3 }, x, 1.35, -.5);
  s.add(box(1.15, 1.5, .06), { c: '#d6d9d8', r: .4, k: .3 }, w / 4, 1.35, -.44); s.add(card(.84, 1.4), { m: P.SHEET, uv: [6, 11, 2, 3.33], r: .3, e: P.BOX }, w / 4, 1.35, -.405);
  for (const z of [-.3, -.17, -.04]) s.add(soft(w - .5, .035, .11, .012), INOX, 0, .46, z); for (const x of [-1.2, 0, 1.2]) s.bar([x, 0, -.2], [x, .45, -.2], .025, GALV);
  s.add(card(1.5, .3), { m: P.SHEET, uv: [14, 15, 2, 1], r: .4, e: P.BOX }, 0, 2.62, .962); s.add(box(1.56, .36, .03), st, 0, 2.62, .945); return s.done();
}
function bin() {                                         // 240 l wheelie bin, tinted green or orange
  const s = new Shape(110), t = plastic('#ffffff', 1), g = soft(.56, .92, .66, .04), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = .84 + .16 * (p.getY(i) / .92 + .5); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
  s.add(g, t, 0, .56, 0); s.add(soft(.6, .05, .72, .02), t, 0, 1.04, .01); s.add(soft(.54, .05, .56, .02), t, 0, 1.075, .0); s.add(cyl(.018, .018, .5, 6).rotateZ(PI / 2), t, .25, 1.02, -.42);
  for (const x of [-.24, .24]) { s.add(cyl(.1, .1, .05, 12).rotateZ(PI / 2), RUBBER, x + .025, .1, -.27); s.add(box(.04, .12, .12), t, x, .99, -.38); s.add(box(.03, .6, .02), t, x * .7, .55, .305); }
  s.add(card(.26, .13), { c: '#f1f1ea', r: .5 }, 0, .72, .322); s.add(box(.12, .05, .002), { c: '#2a6c3c' }, 0, .72, .324); return s.done();
}
function hydrant() {
  const s = new Shape(75), r = { c: '#b51f1a', m: P.STEEL, r: .4, k: .1 };
  s.add(lathe([[0, 0], [.17, 0], [.17, .05], [.1, .06], [.095, .55], [.13, .56], [.13, .6], [.115, .61], [.11, .7], [.07, .78], [.025, .8], [.025, .85], [0, .85]], 14), r);
  for (const a of [0, 1]) { const d = a ? -1 : 1; s.bar([0, .47, 0], [.17 * d, .47, 0], .05, r, 10); s.bar([.15 * d, .47, 0], [.2 * d, .47, 0], .062, INOX, 8); } s.bar([0, .42, 0], [0, .42, .19], .066, r, 12); s.bar([0, .42, .17], [0, .42, .225], .08, INOX, 8);
  for (let i = 0; i < 6; i++) s.add(cyl(.012, .012, .03, 5), DARK, Math.cos(i * 1.047) * .14, .04, Math.sin(i * 1.047) * .14); return s.done();
}
function bench() {                                       // cast stone, as in every seaside park
  const s = new Shape(110), t = { c: '#c2bbab', m: P.GRAVEL, r: .6 };
  s.add(soft(1.5, .08, .42, .02), t, 0, .44, .05); s.add(soft(1.5, .44, .07, .02), t, 0, .74, -.2, -.18); for (const x of [-.55, .55]) { s.add(soft(.12, .42, .4, .02), t, x, .2, .03); s.add(soft(.1, .5, .08, .02), t, x, .6, -.21, -.18); }
  s.add(box(.7, .09, .003), { c: '#a02a20' }, 0, .77, -.158, -.18); return s.done();
}
function planter() {
  const s = new Shape(130), t = { c: '#b9b3a6', m: P.CONCRETE, r: .85 };
  s.add(taper(box(.92, .5, .92).rotateX(PI).translate(0, .25, 0), 0, 1), t); s.add(soft(1.02, .1, 1.02, .02), t, 0, .5); s.add(box(.84, .02, .84), { c: '#3b2c1f', m: P.CLOTH, r: 1 }, 0, .555);
  s.bush(.5, 22, [8.04, 13.04, 1.92, 1.92], 0, .95, 0, 3); return s.done();
}
const bollard = () => { const s = new Shape(90), t = { c: '#b5b0a4', m: P.CONCRETE, r: .85 }; s.add(lathe([[0, 0], [.15, 0], [.15, .08], [.11, .1], [.1, .6], [.125, .62], [.125, .68], [.09, .74], [.05, .79], [0, .8]], 12), t); s.add(cyl(.104, .103, .1, 12, true), { c: '#c9252a', r: .4 }, 0, .44); s.add(cyl(.1035, .1025, .06, 12, true), { c: '#eee', r: .4 }, 0, .54); return s.done(); };
function manhole() {                                     // cover in a concrete surround, set flush in the pavement
  const s = new Shape(60), f = { c: '#57524b', m: P.STEEL, r: .65, k: .3 }; s.add(box(1, .03, 1), CON, 0, 0); s.add(box(.74, .034, .74), f, 0, .002);
  for (let i = -4; i <= 4; i++) s.add(box(.036, .006, .57), RUBBER, i * .071, .02);
  s.add(box(.66, .008, .04), f, 0, .024); return s.done();
}
function cabinet() {
  const s = new Shape(140), t = { c: '#ffffff', m: P.STEEL, r: .5, k: .15, t: 1 };
  s.add(box(1.22, .16, .52), CON, 0, .06); s.add(soft(1.14, 1.32, .44, .02), t, 0, .8); s.add(box(1.24, .05, .54), t, 0, 1.485); s.add(box(.012, 1.2, .006), DARK, 0, .8, .222);
  for (const x of [-.06, .06]) s.add(box(.025, .16, .03), DARK, x, .85, .23); for (let i = 0; i < 7; i++) for (const x of [-.3, .3]) s.add(box(.3, .012, .012), DARK, x, 1.2 + i * .028, .223); s.add(box(.2, .2, .003), { m: P.SHEET, uv: [12, 15, 1, 1], r: .5 }, -.3, .85, .222);
  s.add(box(.24, .16, .003), { c: '#e8e6dc', r: .7 }, .33, .62, .2225, 0, 0, .04); return s.done();
}
function banner() {                                      // unit: 6.4 m of cloth along x, top at y = 0
  const s = new Shape(260);
  for (const f of [0, PI]) { const g = new THREE.PlaneGeometry(6.4, .8, 12, 2), p = g.attributes.position; s.add(g, { m: P.SHEET_W, uv: [0, 0, 8, 1], r: .8 }, 0, -.4, f ? -.006 : .006, 0, f); const q = s.list.at(-1).attributes.position; for (let i = 0; i < p.count; i++) q.setZ(i, q.getZ(i) + Math.sin(q.getX(i) * 1.9) * .05 + Math.sin(q.getX(i) * 4.3 + q.getY(i)) * .02); }
  for (const y of [0, -.8]) s.add(cyl(.01, .01, 6.5, 4).translate(0, -3.25, 0).rotateZ(PI / 2), { c: '#d8d4c8' }, 0, y); return s.done();
}
function pennant() {                                     // hangs from a lamp mast, along the road
  const s = new Shape(230); for (const y of [6.35, 4.3]) s.add(cyl(.014, .014, .82, 6).translate(0, -.0, 0).rotateZ(-PI / 2), GALV, .06, y);
  for (const f of [0, PI]) s.add(card(.7, 1.95), { m: P.SHEET_W, uv: [0, 0, 2, 5], r: .75 }, .47, 5.32, f ? -.004 : .004, 0, f); return s.done();
}
function flag() {                                        // leaning out from a wall (origin on the wall), cloth hangs along the staff
  const s = new Shape(230), a = .62, L = 2.1; s.bar([0, 0, 0], [0, Math.cos(a) * L, Math.sin(a) * L], .017, INOX, 6); s.add(ball(.032, 7, 5), { c: '#d9a92c', r: .3, k: .8 }, 0, Math.cos(a) * L, Math.sin(a) * L); s.add(box(.05, .14, .03), DARK, 0, .03, .01);
  const g = new THREE.PlaneGeometry(1.05, .7, 12, 5); s.add(g, { m: P.SHEET, uv: [8, 11, 3, 2], r: .7, e: P.WAVE });
  const q = s.list.at(-1), p = q.attributes.position, n = q.attributes.normal, c = q.attributes.color, d = new THREE.Vector3(0, Math.cos(a), Math.sin(a));
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) / 1.05 + .5, h = L - .06 - (.35 - p.getY(i)); p.setXYZ(i, u * .96, d.y * h - u * .22, d.z * h + u * .16); n.setXYZ(i, .15, -.2, 1); c.setXYZ(i, u, 0, 0); } return s.done();
}
function shrine() {                                      // Thần Tài and Ông Địa altar: red lacquer box on the ground, lights, fruit, incense
  const s = new Shape(70), r = { c: '#9c1a12', r: .28 }, g = { c: '#d9a63a', r: .3, k: .6 };
  s.add(box(.5, .05, .4), r, 0, .03); for (const x of [-.235, .235]) { s.add(box(.03, .5, .38), r, x, .3); s.add(cyl(.018, .018, .48, 7), g, x * .92, .06, .17); } s.add(box(.44, .5, .02), { m: P.SHEET, uv: [14, 13, 2, 2], r: .4, e: P.BOX }, 0, .3, -.17);
  for (let i = 0; i < 3; i++) s.add(box(.56 - i * .13, .05, .44 - i * .11), i % 2 ? g : r, 0, .575 + i * .05); s.add(ball(.04, 7, 5), g, 0, .74);
  for (const x of [-.11, .11]) { s.add(ball(.06, 8, 6), { c: x > 0 ? '#e9c79c' : '#d8b13a', r: .4 }, x, .12, -.05); s.add(ball(.04, 7, 5), { c: '#e9c79c', r: .4 }, x, .205, -.05); s.add(cyl(.012, .01, .1, 5), { c: '#ff5030', e: P.SHRINE }, x * 1.7, .06, .12); }
  s.add(cyl(.04, .05, .06, 8), g, 0, .055, .06); for (const x of [-.012, 0, .012]) s.add(cyl(.002, .002, .16, 3), { c: '#a33' }, x, .1, .06); for (let i = 0; i < 4; i++) s.add(ball(.03, 7, 5), { c: ['#e4891d', '#d8c32c', '#c2341f', '#6d9a2e'][i], r: .4 }, -.05 + i * .035, .085 + (i % 2) * .02, .13); return s.done();
}
const stoolAt = (s, x, y, z, a, h = .3, w = .29, st = plastic('#ffffff', 1)) => {
  const c = Math.cos(a), n = Math.sin(a), p = (u, v) => [x + u * c + v * n, z - u * n + v * c];
  s.add(box(w, .035, w), st, x, y + h - .018, z, 0, a); s.add(box(w * .94, .05, w * .94), st, x, y + h - .05, z, 0, a);
  for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const [X, Z] = p(u * w * .42, v * w * .42); s.add(box(w * .2, h - .05, w * .13), st, X, y + (h - .05) / 2, Z, v * -.07 * c, a, u * .07); }
};
function set() {
  const s = new Shape(70); s.add(box(.62, .035, .62), plastic('#ffffff', 1), 0, .515); for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) s.bar([x * .27, 0, z * .27], [x * -.2, .5, z * .27], .012, INOX, 5);
  [[-.62, .08, .2], [.6, -.06, -.3], [.05, .62, .1], [-.1, -.6, .5]].forEach(([x, z, a]) => stoolAt(s, x, 0, z, a));
  s.add(cyl(.045, .05, .11, 8), { c: '#e8e4d8', r: .3 }, -.12, .53, .1); s.add(cyl(.03, .03, .15, 8), { c: '#b3231b', r: .3 }, -.2, .53, .02); s.add(cyl(.028, .028, .17, 8), { c: '#2c1a10', r: .2 }, -.21, .53, .1); s.add(box(.12, .07, .1), { c: '#2f7fbf', r: .4 }, .18, .56, -.16); s.add(cyl(.09, .06, .06, 10), { c: '#f4f1ea', r: .25 }, .12, .53, .14); return s.done();
}
function stack() { const s = new Shape(95); for (let i = 0; i < 9; i++) stoolAt(s, 0, i * .062, 0, i * .05 - .2); for (let i = 0; i < 5; i++) stoolAt(s, .4, i * .062, .05, .4 + i * .04, .3, .29, plastic('#1d56b0')); return s.done(); }
function parasol() {
  const s = new Shape(135), n = 8, R = 1.32, g = new THREE.BufferGeometry(), v = [], uv = [], ix = [];
  for (let i = 0; i < n; i++) for (const [r, y] of [[.03, 2.5], [R * .5, 2.33], [R, 2.02], [R, 1.86]]) for (const j of [0, .5, 1]) { const a = (i + j) / n * 2 * PI, q = r * (j === .5 ? .955 : 1), dy = j === .5 ? -.02 * r : 0; v.push(Math.cos(a) * q, y + dy, Math.sin(a) * q); uv.push(a * r, y); }
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) { const a = i * 12 + k * 3 + j; ix.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); g.userData.metres = true;
  s.add(g, { c: '#ffffff', m: P.CLOTH, r: .85, t: 1 }); s.bar([0, 0, 0], [0, 2.55, 0], .02, INOX, 7); s.add(cyl(.24, .2, .12, 10), CON);
  for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; s.bar([0, 2.42, 0], [Math.cos(a) * R, 2, Math.sin(a) * R], .006, INOX, 3); s.bar([0, 1.85, 0], [Math.cos(a) * R * .5, 2.29, Math.sin(a) * R * .5], .005, INOX, 3); } return s.done();
}
function cart() {                                        // glass-case food cart on bicycle wheels
  const s = new Shape(90), t = { c: '#c9ced0', m: P.STEEL, r: .3, k: .7 };
  s.add(soft(1.4, .5, .62, .02), t, 0, .68); s.add(box(1.5, .03, .72), INOX, 0, .945); s.add(card(1.2, .3), { m: P.SHEET, uv: [8, 15, 4, 1], r: .4, e: P.BOX }, 0, .7, .314);
  for (const x of [-.66, .66]) for (const z of [-.28, .28]) s.bar([x, .95, z], [x, 1.5, z], .012, INOX, 5); s.add(box(1.36, .025, .6), INOX, 0, 1.5); s.add(box(1.32, .012, .56), INOX, 0, 1.2);
  s.add(card(1.3, .24), { m: P.SHEET, uv: [13, 15, 1, 1], r: .5, e: P.BOX }, 0, 1.08, .1); s.add(card(1.3, .24), { m: P.SHEET, uv: [13, 15, 1, 1], r: .5, e: P.BOX }, 0, 1.34, .08); s.add(box(1.34, .54, .01), { c: '#8a8f8f', r: .4, k: .3 }, 0, 1.22, -.28); s.add(box(.9, .02, .03), { c: '#fff4d8', e: P.LAMP, r: .4 }, 0, 1.475, .1);
  s.add(card(1.4, .26), { m: P.SHEET, uv: [8, 15, 4, 1], r: .4, e: P.BOX }, 0, 1.65, .28); s.add(box(1.42, .28, .02), t, 0, 1.65, .266);
  for (const x of [-.5, .5]) for (const z of [-.33, .33]) { s.add(new THREE.TorusGeometry(.24, .024, 6, 18), RUBBER, x, .265, z); for (let i = 0; i < 4; i++) s.add(box(.45, .006, .006), INOX, x, .265, z, 0, 0, i * .785); s.add(cyl(.03, .03, .05, 7).rotateX(PI / 2), DARK, x, .265, z - .025); }
  s.add(tube([[-.7, .9, -.24], [-1, .98, -.24], [-1, .98, .24], [-.7, .9, .24]], .016, 10, 6), INOX); s.add(cyl(.16, .17, .3, 12), INOX, .42, .96, .02); s.add(cyl(.17, .17, .02, 12), INOX, .42, 1.26, .02); return s.done();
}
const bottle = (s, x, z, c, k = 1) => { const st = { c, m: P.STEEL, r: .45, k: .1 }; s.add(lathe([[0, .02], [.14, .02], [.155, .07], [.155, .42], [.13, .5], [.05, .55], [0, .555]].map(([a, b]) => [a * k, b * k]), 14), st, x, 0, z); s.add(cyl(.13 * k, .13 * k, .05, 12, true), st, x, 0, z); s.add(cyl(.12 * k, .12 * k, .13 * k, 10, true), st, x, .53 * k, z); s.add(cyl(.02, .02, .07, 6), { c: '#c69a3c', r: .3, k: .8 }, x, .55 * k, z); };
function water() {
  const s = new Shape(68), blue = plastic('#2859a2'), jug = plastic('#4596bb');
  s.add(cyl(.24, .24, .72, 12), blue, -.29);
  for (const y of [.16, .54, .71]) s.add(cyl(.253, .253, .026, 12, true), blue, -.29, y);
  s.add(cyl(.245, .245, .045, 12), DARK, -.29, .737);
  for (const [x, z] of [[.13, -.15], [.4, .03], [.12, .16]]) {
    s.add(lathe([[.13, 0], [.14, .03], [.14, .31], [.13, .36], [.04, .42], [.04, .46]], 8), jug, x, 0, z);
    s.add(cyl(.045, .045, .04, 8), blue, x, .46, z);
    s.add(cyl(.141, .141, .09, 8, true), plastic('#c8e6ec'), x, .13, z);
  }
  return s.done();
}
function tyres() {
  const s = new Shape(78);
  for (let i = 0; i < 5; i++) s.add(lathe([[.19, 0], [.29, 0], [.32, .03], [.32, .13], [.29, .16], [.19, .16], [.19, 0]], 12),
    i % 2 ? RUBBER : { c: '#28282a', r: .8 }, Math.sin(i * 7) * .035, .16 * i);
  return s.done();
}
function gas() { const s = new Shape(80); [['#b9bfc2', 0, 0], ['#c42a20', .36, .03], ['#2a67b5', .72, -.02], ['#b9bfc2', .2, .33]].forEach(([c, x, z]) => bottle(s, x - .36, z - .1, c)); return s.done(); }
function jar() { const s = new Shape(85), t = { c: '#6e4527', m: P.CONCRETE, r: .34 }; s.add(lathe([[0, 0], [.2, 0], [.3, .16], [.36, .4], [.35, .58], [.26, .74], [.23, .77], [.26, .81], [.24, .82], [.21, .78], [.21, .7], [0, .69]], 18), t); for (const y of [.5, .62]) s.add(cyl(.362, .352, .012, 18, true), { c: '#8c5c33', r: .4 }, 0, y - .01); s.add(cyl(.27, .27, .02, 16), { c: '#8f9396', m: P.STEEL, r: .4, k: .7 }, .03, .815, .02, .05); return s.done(); }
const pot = (s, r, h, c = '#a4583a', x = 0, z = 0) => { s.add(lathe([[0, 0], [r * .68, 0], [r * .95, h * .84], [r * 1.08, h * .85], [r * 1.08, h], [r * .92, h], [r * .9, h * .88], [0, h * .88]], 14), { c, m: P.CONCRETE, r: .8, t: 0 }, x, 0, z); };
function bonsai() {
  const s = new Shape(95), t = { c: '#6b5a48', m: P.WOOD, r: .95 }; s.add(soft(.72, .22, .5, .03), { c: '#2c5a72', r: .25 }, 0, .4); s.add(box(.64, .02, .42), { c: '#3f3020', r: 1 }, 0, .515); for (const x of [-.25, .25]) s.add(box(.14, .3, .4), CON, x, .15);
  s.add(tube([[0, .5, 0], [.08, .66, .02], [-.04, .84, .03], [.06, 1.02, -.02], [.16, 1.12, 0]], .04, 12, 7), t); s.bar([-.02, .8, .02], [-.27, .93, .05], .022, t, 5, .01); s.bar([.03, .95, 0], [.26, .98, .08], .02, t, 5, .01);
  [[.15, 1.2, 0, .24], [-.3, .98, .05, .18], [.31, 1.02, .08, .17], [0, 1.02, -.12, .17]].forEach(([x, y, z, r], i) => s.bush(r, 10, [8.04, 13.04, 1.92, 1.92], x, y, z, i * 40 + 5, .5)); return s.done();
}
function bougainvillea() {
  const s = new Shape(130), t = { c: '#6b5a48', m: P.WOOD, r: .95 }; pot(s, .3, .42, '#b0522f'); s.add(tube([[0, .36, 0], [.03, .7, .03], [-.03, 1, 0], [.02, 1.3, .02]], .028, 8, 6), t); s.add(tube([[0, .5, 0], [.12, .8, .06], [.25, 1.15, .1]], .018, 6, 5), t);
  s.bush(.52, 30, [10.04, 13.04, 1.92, 1.92], 0, 1.38, 0, 9, .85); s.bush(.34, 14, [10.04, 13.04, 1.92, 1.92], .32, 1.12, .14, 77, .8); s.bush(.3, 12, [8.04, 13.04, 1.92, 1.92], -.22, 1.02, .08, 51, .8); return s.done();
}
function herbs() {                                       // a pot of sword leaves and a foam box of herbs
  const s = new Shape(85); pot(s, .19, .32, '#8a8b86', -.32); for (let i = 0; i < 7; i++) { const g = card(.6, .74).translate(0, .37, 0).rotateX((rnd(i) - .5) * .5).rotateY(i * .45); const N = g.attributes.normal; for (let j = 0; j < 4; j++) N.setXYZ(j, 0, 1, .35); s.add(g, { m: P.SHEET, uv: [12.04, 13.04, 1.92, 1.92], r: .6, e: P.LEAFY }, -.32, .26); }
  s.add(soft(.62, .28, .38, .02), { c: '#e6e6e0', r: .8 }, .26, .14); s.add(box(.54, .02, .3), { c: '#3f3020', r: 1 }, .26, .275); for (let i = 0; i < 3; i++) s.bush(.17, 9, [8.04, 13.04, 1.92, 1.92], .08 + i * .18, .37, 0, i * 30 + 2, .75); return s.done();
}
function cone() { const s = new Shape(90), o = { c: '#e8501c', r: .5 }; s.add(soft(.38, .035, .38, .012), o, 0, .02); s.add(cyl(.135, .03, .68, 14), o, 0, .035); for (const [y, h] of [[.3, .12], [.5, .08]]) s.add(cyl(.137 - .153 * y, .137 - .153 * (y + h), h, 14, true), { c: '#f1f1ee', r: .3 }, 0, y + .035); return s.done(); }
function rubble() {                                      // sand heap, brick stack and cement bags against a wall
  const s = new Shape(140), g = new THREE.SphereGeometry(1, 18, 8, 0, 2 * PI, 0, PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getZ(i), r = Math.hypot(a, b), k = 1 + .1 * Math.sin(a * 7 + b * 5); p.setXYZ(i, a * .95 * k, .55 * Math.pow(Math.max(1 - r, 0), .85) * k - .02, b * .6 * k); } g.computeVertexNormals(); g.userData.metres = false;
  s.add(g, { c: '#c2a071', m: P.GRAVEL, r: 1 }, -.7, 0, .1);
  for (let y = 0; y < 6; y++) for (let x = 0; x < 5; x++) for (let z = 0; z < 2; z++) if (y < 5 || x < 3) s.add(box(.17, .075, .078), { c: rnd(x + y * 7 + z) > .5 ? '#a6502f' : '#95452a', m: P.CONCRETE, r: .95 }, .55 + x * .176 + (y % 2) * .02, .04 + y * .079, z * .085 - .1, 0, (rnd(x * 3 + y + z) - .5) * .08);
  for (let i = 0; i < 3; i++) s.add(soft(.6, .13, .38, .055, 2), { c: '#b8ab8d', m: P.CLOTH, r: .95 }, .78, .56 + i * .12 - .02, -.05, 0, i * .12 - .1); return s.done();
}
function postbox() { const s = new Shape(120), y = { c: '#e3b316', m: P.STEEL, r: .4, k: .1 }; s.bar([0, 0, 0], [0, .75, 0], .05, DARK, 8); s.add(box(.36, .03, .3), DARK, 0, .015); s.add(soft(.46, .72, .36, .05, 2), y, 0, 1.08); s.add(box(.5, .05, .4), { c: '#1c3f86', m: P.STEEL, r: .4 }, 0, 1.46); s.add(box(.28, .025, .01), DARK, 0, 1.3, .181); s.add(box(.34, .05, .06), y, 0, 1.335, .19, .4); s.add(card(.3, .2), { c: '#1c3f86', r: .4 }, 0, 1.08, .184); s.add(card(.2, .03), { c: '#f4f1de', r: .4 }, 0, 1.12, .186); s.add(card(.14, .03), { c: '#f4f1de', r: .4 }, 0, 1.05, .186); return s.done(); }
function barrier() {                                     // red and white pipe barrier
  const s = new Shape(130), pts = [[-.9, .02, 0], [-.9, .85, 0], [-.8, 1, 0], [.8, 1, 0], [.9, .85, 0], [.9, .02, 0]]; s.add(tube(pts, .022, 26, 6), { c: '#e9e7e0', m: P.STEEL, r: .4 }); for (const y of [.28, .84]) s.bar([-.9, y, 0], [.9, y, 0], .014, { c: '#c4231c', m: P.STEEL, r: .4 }); for (let i = -5; i < 6; i++) s.bar([i * .15, .28, 0], [i * .15, .84, 0], .009, i % 2 ? { c: '#c4231c', r: .4 } : { c: '#e9e7e0', r: .4 }, 4);
  for (const x of [-.9, .9]) s.bar([x, .03, -.28], [x, .03, .28], .022, { c: '#c4231c', m: P.STEEL, r: .4 }); s.add(box(1, .24, .012), { c: '#f2c318', r: .4 }, 0, .62, .018); for (let i = 0; i < 4; i++) s.add(box(.09, .235, .002), { c: '#1a1a1a', r: .4 }, -.36 + i * .24, .62, .026, 0, 0, 0); return s.done();
}
function board() { const s = new Shape(120); for (const d of [1, -1]) { s.add(soft(.62, .98, .03, .01), DARK, 0, .52, d * .13, -d * .22); s.add(card(.56, .56).rotateY(d > 0 ? 0 : PI), { m: P.SHEET_W, uv: [0, 0, 2, 2], r: .45, e: P.BOX }, 0, .64, d * .122, -d * .22); s.add(card(.56, .28).rotateY(d > 0 ? 0 : PI), { c: '#f0ead8', r: .5 }, 0, .21, d * .215, -d * .22); } return s.done(); }
function crates() {
  const s = new Shape(85); for (let i = 0; i < 3; i++) { const c = ['#c5261d', '#d9a215', '#c5261d'][i], y = .15 + i * .3; for (const z of [-.15, .15]) { s.add(box(.44, .27, .014), plastic(c), 0, y, z); s.add(box(.3, .07, .018), { c: '#1c1713' }, 0, y + .05, z); } for (const x of [-.21, .21]) s.add(box(.014, .27, .3), plastic(c), x, y); s.add(box(.42, .015, .3), plastic(c), 0, y - .12); if (i === 2) for (let k = 0; k < 12; k++) s.add(cyl(.028, .012, .1, 6), { c: '#2f5a33', r: .15 }, -.15 + k % 4 * .1, y + .06, -.09 + (k / 4 | 0) * .09); }
  s.add(soft(.6, .34, .42, .025), { c: '#ecece6', r: .85 }, .58, .18, .02, 0, .1); s.add(soft(.62, .06, .44, .02), { c: '#f3f3ee', r: .85 }, .58, .38, .02, 0, .14); return s.done();
}

// Service lanes on smaller devices: keep the pole and rack, omit the spools.
function feeder() {
  const s = new Shape(150);
  s.add(taper(box(.29, POLE, .25).translate(0, POLE / 2, 0), .42, POLE), CON);
  for (const y of [5.6, 5.95, 6.3, 6.65]) s.add(box(.25, .07, .32), DARK, 0, y, .07);
  return s.done();
}

// Three blue panels. Only the lane pictograms, no inferred destinations.
function laneFrame() {
  const s = new Shape(340), white = { c: '#e8e9db' };
  for (const x of [-12, 12]) s.add(cyl(.16, .13, 7.8, 7), GALV, x, -.75);
  for (const y of [6.2, 7]) s.add(box(24, .12, .16), GALV, 0, y);
  for (let i = -12; i < 12; i++) s.add(box(.08, 1.3, .08), GALV, i + .5, 6.6, 0, 0, 0, i % 2 ? .9 : -.9);
  for (const x of [-6.5, -2.5, 6.5]) {
    s.add(box(1.74, 1.54, .12), white, x, 6.6, .15);
    s.add(card(1.66, 1.46), { c: '#174789' }, x, 6.6, .22);
    s.add(card(.11, .62), white, x, 6.42, .24);
    for (const d of [-1, 1]) s.add(card(.11, .39), white, x + d * .12, 6.77, .24, 0, 0, d * .75);
  }
  return s.done();
}

// name: [maker, casts a shadow]
export const KINDS = {
  poleH: [poleH, 1], poleR: [() => poleR(), 1], tangle0: [() => tangle(0), 0], tangle1: [() => tangle(1), 0], tangle2: [() => tangle(2), 0], meters: [meters, 0], transformer: [transformer, 1], lampSea: [lampSea, 1], lampTown: [() => lampTown(), 1], lantern: [lantern, 0], armLamp: [armLamp, 1],
  signal: [signal, 1], sign: [sign, 0], plates: [plates, 0], shelter: [shelter, 1], bin: [bin, 1], hydrant: [hydrant, 0], bench: [bench, 0], planter: [planter, 1], bollard: [bollard, 0], manhole: [manhole, 0], cabinet: [cabinet, 1], banner: [banner, 1], pennant: [pennant, 0], flag: [flag, 0],
  shrine: [shrine, 0], set: [set, 1], stack: [stack, 0], parasol: [parasol, 1], cart: [cart, 1], gas: [gas, 0], jar: [jar, 0], bonsai: [bonsai, 0], bougainvillea: [bougainvillea, 1], herbs: [herbs, 0], cone: [cone, 0], rubble: [rubble, 0], postbox: [postbox, 0], barrier: [barrier, 0], board: [board, 0], crates: [crates, 0],
  water: [water, 0], tyres: [tyres, 0], lampBlue: [() => lampTown(BLUE), 1], lampDual: [lampDual, 1], lampGlobe: [lampGlobe, 0], lampTwin: [lampTwin, 0], laneFrame: [laneFrame, 1], feeder: [feeder, 1],
};
