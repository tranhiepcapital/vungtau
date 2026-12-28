// Movement: every pose is worked out here once and stored as bone matrices in one float texture.
// A row is one moment, three texels per bone (the rows of a 3 x 4 matrix). Each clip repeats its first row at the end.
import * as THREE from 'three';
import { JOINT as J, BONE as B, BONES, clamp, lerp } from './people-body.js';

const { sin, cos, PI, max, min, hypot, acos, sqrt } = Math, TAU = PI * 2;
const V = (x, y, z) => new THREE.Vector3(x, y, z), L1 = hypot(.41, .008), L2 = hypot(.38, .018), U = .275, F = .235;
const mir = ([x, y, z], s) => V(x * s, y, z), smooth = t => t * t * (3 - 2 * t), wave = (t, k = 1, p = 0) => sin((t * k + p) * TAU);
const X = V(), Y = V(), Z = V();

function frame(at, dir, hint) {                          // y against the limb, z towards the hint
  Y.copy(dir).normalize().negate(); Z.copy(hint).addScaledVector(Y, -hint.dot(Y)).normalize(); X.crossVectors(Y, Z);
  return new THREE.Matrix4().makeBasis(X, Y, Z).setPosition(at);
}
const euler = (r, p) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...r, 'YXZ')).premultiply(new THREE.Matrix4().makeTranslation(...p)).multiply(new THREE.Matrix4().makeTranslation(-p[0], -p[1], -p[2]));
const rest = {};                                         // inverse rest frames of the limbs
for (const s of [1, -1]) {
  const sh = mir(J.shoulder, s), el = mir(J.elbow, s), wr = mir(J.wrist, s), d = el.clone().sub(sh), th = mir(J.thigh, s), kn = mir(J.knee, s), an = mir(J.ankle, s);
  rest[s] = { upper: frame(sh, d, V(0, 0, -1)).invert(), fore: frame(el, d, V(0, 0, -1)).invert(), hand: frame(wr, d, V(-s, 0, 0)).invert(), thigh: frame(th, kn.clone().sub(th), V(0, 0, 1)).invert(), shin: frame(kn, an.clone().sub(kn), V(0, 0, 1)).invert() };
}
function bend(a, b, l1, l2, pole) {                      // middle joint of a two-part limb
  const d = b.clone().sub(a), l = min(d.length(), (l1 + l2) * .9995), n = d.normalize(), c = (l1 * l1 + l * l - l2 * l2) / (2 * l1 * l);
  const p = pole.clone().addScaledVector(n, -pole.dot(n)).normalize(), m = a.clone().addScaledVector(n, l1 * c).addScaledVector(p, l1 * sqrt(max(1 - c * c, 0)));
  return [m, a.clone().addScaledVector(n, l)];
}

// pose: { at: [x,y,z] shift of the hips, hip/spine/chest/head: [pitch, yaw, roll], l/r: legs { foot: [x,y,z] ankle, pitch, yaw, pole }, la/ra: arms }
// arm: { sw: forward swing, ab: outward, fl: elbow, tw } or { to: hand place in body space, pole, dir, palm }
function solve(p, out, o) {
  const M = Array(BONES), hip = euler(p.hip ?? [0, 0, 0], J.hip).premultiply(new THREE.Matrix4().makeTranslation(...(p.at ?? [0, 0, 0])));
  M[B.hip] = hip; M[B.spine] = hip.clone().multiply(euler(p.spine ?? [0, 0, 0], J.spine)); M[B.chest] = M[B.spine].clone().multiply(euler(p.chest ?? [0, 0, 0], J.chest));
  M[B.head] = M[B.chest].clone().multiply(euler(p.head ?? [0, 0, 0], J.head));
  const swing = [];
  for (const s of [1, -1]) {
    const q = rest[s], leg = s > 0 ? p.l : p.r, t = mir(J.thigh, s).applyMatrix4(hip), an = V(...(leg?.foot ?? [J.ankle[0] * s, .08, -.01])), pole = leg?.pole ? V(...leg.pole) : V(.08 * s, .12, 1);
    const [kn, end] = bend(t, an, L1, L2, pole), k = s > 0 ? B.thighL : B.thighR, d = kn.clone().sub(t);
    swing.push(Math.atan2(d.z, -d.y));
    M[k] = frame(t, d, pole).multiply(q.thigh); M[k + 1] = frame(kn, end.clone().sub(kn), pole).multiply(q.shin);
    const a = mir(J.ankle, s); M[k + 2] = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(-(leg?.pitch ?? 0), leg?.yaw ?? s * .1, 0, 'YXZ')).setPosition(end).multiply(new THREE.Matrix4().makeTranslation(-a.x, -a.y, -a.z));
    const arm = (s > 0 ? p.la : p.ra) ?? {}, C = M[B.chest], sh = mir(J.shoulder, s).applyMatrix4(C), h = s > 0 ? B.armL : B.armR;
    let el, wr, back;
    if (arm.to) { back = V(...(arm.pole ?? [.5 * s, -.8, -.5])); [el, wr] = bend(sh, V(...arm.to), U, F, back); }
    else {
      const sw = arm.sw ?? 0, ab = arm.ab ?? .1, fl = arm.fl ?? .25, u = V(s * sin(ab), -cos(ab) * cos(sw), cos(ab) * sin(sw)), f = V(-.3 * s, .2, 1);
      f.addScaledVector(u, -f.dot(u)).normalize(); back = f.clone().negate().transformDirection(C);
      const w = u.clone().multiplyScalar(cos(fl)).addScaledVector(f, sin(fl)).transformDirection(C); u.transformDirection(C);
      el = sh.clone().addScaledVector(u, U); wr = el.clone().addScaledVector(w, F);
    }
    const fd = wr.clone().sub(el), hd = arm.dir ? V(...arm.dir) : fd, palm = arm.palm ? V(...arm.palm) : V(-s, 0, .15).transformDirection(C);
    M[h] = frame(sh, el.clone().sub(sh), back).multiply(q.upper); M[h + 1] = frame(el, fd, back).multiply(q.fore); M[h + 2] = frame(wr, hd, palm).multiply(q.hand);
  }
  const cloth = a => hip.clone().multiply(euler([-a, 0, 0], [0, .9, 0]));   // front and back of a skirt go with the legs
  const up = max(...swing), sat = min(...swing) > 1;
  M[B.front] = cloth(sat ? min(up, 1.75) : up * .82 + .02); M[B.back] = cloth(sat ? .45 : min(...swing) * .82 - .03);
  M.forEach((m, i) => { const e = m.elements; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) out[o + i * 12 + r * 4 + c] = e[c * 4 + r]; });
}

// Feet on the ground: during the first `duty` of the cycle the foot stays put on the pavement, so in body space it slides back evenly.
function step(t, stride, duty, lift, side, wide = .075, reach = .5) {
  const heel = -.055, ball = .105, ank = .08, span = stride * duty;
  const plant = u => {                                   // u = 0..1 through the time on the ground
    const z = span * (reach - u), up = u < .16 ? .32 * (1 - u / .16) : u > .62 ? -.95 * smooth((u - .62) / .38) * lift : 0, piv = up > 0 ? heel : ball;
    return [z + piv + (-piv) * cos(up) - ank * sin(up), ank * cos(up) - piv * sin(up), up];   // ankle, turning on the heel or on the ball of the foot
  };
  let z, y, pitch; t = ((t % 1) + 1) % 1;
  if (t < duty) [z, y, pitch] = plant(t / duty);
  else {
    const u = (t - duty) / (1 - duty), a = plant(1), b = plant(0), k = 1 - duty, v = -stride * k, h = u * u * (3 - 2 * u);
    z = lerp(a[0], b[0], h) + (u - 3 * u * u / 1 + 2 * u ** 3) * v * .9 + (u ** 3 - u * u) * v * .4;
    y = lerp(a[1], b[1], h) + .055 * lift * sin(PI * u) ** 1.5; pitch = lerp(a[2], b[2], smooth(clamp(u * 1.25)));
  }
  return { foot: [side * wide, y, z], pitch, yaw: side * .1 };
}
function hipHeight(feet, z) {                            // as high as the straighter leg allows
  let y = 0; for (const f of feet) { const d = f.foot[2] - z, dx = .015; y = min(y, sqrt(max((L1 + L2) ** 2 * .991 - d * d - dx * dx, .1)) + f.foot[1] - J.thigh[1]); }
  return y;
}
const gait = (stride, duty, lift, more) => t => {
  const l = step(t, stride, duty, lift, 1), r = step(t + .5, stride, duty, lift, -1), a = cos((t - .02) * TAU);
  const p = { l, r, at: [.018 * cos((t - duty / 2) * TAU), 0, 0], hip: [.03, -.09 * a, -.035 * cos((t - duty / 2) * TAU)], spine: [.02, .06 * a, .02 * cos((t - duty / 2) * TAU)], chest: [.02, .1 * a, .015 * cos((t - duty / 2) * TAU)], head: [-.03, -.07 * a, 0],
    la: { sw: -.05 - .42 * a, ab: .12, fl: .32 - .18 * a }, ra: { sw: -.05 + .42 * a, ab: .12, fl: .32 + .18 * a } };
  p.at[1] = hipHeight([l, r], 0); return more ? more(p, t, a) ?? p : p;
};
const stance = (t, w = 1) => ({ at: [.018 * wave(t) * w, -.012, 0], hip: [.02, 0, .03 * wave(t) * w], spine: [.01 + .01 * wave(t, 2), 0, -.02 * wave(t) * w], chest: [.02, 0, -.012 * wave(t) * w], head: [0, .12 * wave(t, 1, .2), 0], l: { foot: [.105, .08, .03], yaw: .2 }, r: { foot: [-.1, .08, -.03], yaw: -.25 }, la: { sw: .05, ab: .13, fl: .3 }, ra: { sw: .02, ab: .13, fl: .22 } });
// low plastic stool: hips 0.36 m up, knees higher than the hips
const stool = (t, lean = .2) => ({ at: [0, -.545, -.05], hip: [-.12 + lean, 0, 0], spine: [.14 + .01 * wave(t), 0, 0], chest: [.1, 0, 0], head: [-.12, .2 * wave(t, 1, .1), 0], l: { foot: [.17, .08, .3], yaw: .25, pole: [.35, .5, 1] }, r: { foot: [-.17, .08, .24], yaw: -.25, pole: [-.35, .5, 1] }, la: { to: [.17, .5, .28], dir: [-.1, -.35, 1], palm: [0, -1, -.3] }, ra: { to: [-.17, .52, .25], dir: [.1, -.35, 1], palm: [0, -1, -.3] } });

export const STRIDE = { walk: 1.2, stroll: 1.0, jog: 1.75, carry: 1.05, bag: 1.2, wade: .9 };
const CLIPS = {
  walk: [32, gait(STRIDE.walk, .61, 1)],
  bag: [32, gait(STRIDE.bag, .61, 1, (p, t, a) => { p.ra = { sw: .02 + .1 * a, ab: .16, fl: .1 }; })],
  stroll: [32, gait(STRIDE.stroll, .64, .85, (p, t) => { p.at[2] = -.02; p.spine[0] = .08; for (const [k, s] of [['la', 1], ['ra', -1]]) p[k] = { to: [s * .17, 1.02, .31], pole: [s * .7, -.6, -.5], dir: [-s * .2, -.15, 1], palm: [0, -1, 0] }; })],
  carry: [32, gait(STRIDE.carry, .63, .9, (p, t, a) => { p.at[1] -= .012 + .012 * wave(t, 2); p.chest[2] -= .05; p.ra = { to: [-.14, 1.4 + p.at[1], .2], pole: [-1, -.6, .1], dir: [.2, .75, .5], palm: [.6, -.2, -.3] }; p.la.sw *= 1.2; })],
  wade: [32, gait(STRIDE.wade, .64, .8, (p, t, a) => { p.la = { sw: .1 - .2 * a, ab: .55, fl: .6 }; p.ra = { sw: .1 + .2 * a, ab: .55, fl: .6 }; })],
  jog: [28, gait(STRIDE.jog, .36, 1, (p, t, a) => { p.at[1] = -.035 + .03 * cos((t - .18) * TAU * 2 + PI); p.spine[0] = .12; p.la = { sw: -.15 - .6 * a, ab: .16, fl: 1.6 }; p.ra = { sw: -.15 + .6 * a, ab: .16, fl: 1.6 }; for (const f of [p.l, p.r]) if (f.pitch < -.2 || f.foot[1] > .11) f.foot[1] += .13 * max(0, -f.foot[2] + .1); })],
  stand: [48, t => stance(t)],
  hips: [48, t => ({ ...stance(t), la: { to: [.185, 1.0, -.01], pole: [1, .1, -.4], dir: [-.6, -.7, .2], palm: [-1, 0, 0] }, ra: { to: [-.185, 1.0, -.01], pole: [-1, .1, -.4], dir: [.6, -.7, .2], palm: [1, 0, 0] } })],
  talk: [72, t => { const p = stance(t), g = max(0, wave(t, 1, .1)), h = max(0, wave(t, 1, .6)); p.head = [.05 * wave(t, 5), .15 * wave(t, 1), 0]; p.ra = { to: [-.2 - .06 * g * wave(t, 3), lerp(.98, 1.18 + .05 * wave(t, 4), smooth(g)), lerp(.12, .28, g)], pole: [-.6, -.8, -.3], palm: [.5, .5, -.3] }; p.la = { to: [.2 + .05 * h, lerp(.98, 1.12 + .04 * wave(t, 5), smooth(h)), lerp(.14, .28, h)], pole: [.6, -.8, -.3], palm: [-.5, .5, -.3] }; return p; }],
  phone: [48, t => { const p = stance(t, .7); p.head = [.42 + .02 * wave(t, 2), .03 * wave(t), 0]; p.chest[0] = .08; p.la = { to: [.06, 1.13, .27], pole: [.5, -1, -.1], dir: [-.25, .75, .5], palm: [0, .35, -1] }; p.ra = { to: [-.045 + .008 * wave(t, 6), 1.145 + .012 * wave(t, 4), .275], pole: [-.6, -.9, 0], dir: [.5, .6, .35], palm: [.3, .2, -1] }; return p; }],
  sell: [56, t => { const p = stance(t, .8); p.spine[0] = .1; p.head = [.3 + .1 * wave(t, 1, .3), .25 * wave(t), 0]; p.ra = { to: [-.14 + .1 * wave(t, 2), 1.03 + .05 * wave(t, 3), .36 + .05 * wave(t, 2, .25)], pole: [-.7, -.6, -.4], palm: [0, -1, -.2] }; p.la = { to: [.15 + .06 * wave(t, 2, .4), 1.02 + .03 * wave(t, 3, .5), .34], pole: [.7, -.6, -.4], palm: [0, -1, -.2] }; return p; }],
  sit: [56, t => stool(t)],
  sitphone: [48, t => { const p = stool(t, .25); p.head = [.32, .04 * wave(t), 0]; p.la = { to: [.06, .7, .3], pole: [.6, -.9, -.1], dir: [-.2, .7, .5], palm: [0, .35, -1] }; p.ra = { to: [-.05 + .008 * wave(t, 5), .72 + .01 * wave(t, 3), .3], pole: [-.6, -.9, 0], dir: [.4, .6, .4], palm: [.3, .2, -1] }; return p; }],
  sittalk: [72, t => { const p = stool(t, .16), g = smooth(max(0, wave(t, 1, .1))); p.head = [-.08 + .05 * wave(t, 4), .3 * wave(t), 0]; p.ra = { to: [-.2, lerp(.53, .8 + .04 * wave(t, 4), g), lerp(.27, .32, g)], pole: [-.7, -.7, -.3], palm: [.4, .3, -.4] }; return p; }],
  drink: [72, t => { const p = stool(t, .16), g = smooth(clamp(1.6 * wave(t, 1, .2) - .4)); p.head = [-.1 - .12 * g, .2 * wave(t, 1, .5) * (1 - g), 0]; p.ra = { to: [lerp(-.15, -.045, g), lerp(.56, .86, g), lerp(.33, .2, g)], pole: [-.9, -.5, 0], dir: [.3, .35 * g, 1], palm: [1, 0, 0] }; return p; }],
  squat: [56, t => ({ at: [0, -.67, -.09], hip: [.12, 0, 0], spine: [.3, 0, 0], chest: [.12, .08 * wave(t), 0], head: [-.22, .3 * wave(t, 1, .2), 0], l: { foot: [.14, .08, .07], yaw: .3, pole: [.4, .7, 1] }, r: { foot: [-.14, .08, .05], yaw: -.3, pole: [-.4, .7, 1] }, la: { to: [.16 + .05 * wave(t, 2), .42 + .03 * wave(t, 3), .46], pole: [.8, -.1, -.3], palm: [0, -1, -.2] }, ra: { to: [-.15 + .06 * wave(t, 2, .3), .42 + .03 * wave(t, 3, .4), .45], pole: [-.8, -.1, -.3], palm: [0, -1, -.2] } })],
  sand: [56, t => ({ at: [0, -.80, -.1], hip: [-.16, 0, 0], spine: [.12, 0, 0], chest: [.16, 0, 0], head: [-.02, .35 * wave(t), 0], l: { foot: [.14, .075, .47], pitch: .25, yaw: .3, pole: [.3, 1, .4] }, r: { foot: [-.12, .075, .55], pitch: .5, yaw: -.3, pole: [-.3, 1, .4] }, la: { to: [.17, .42 + .01 * wave(t), .28], pole: [1, -.2, -.2], dir: [-.6, -.3, .6], palm: [0, -1, 0] }, ra: { to: [-.12, .4 + .01 * wave(t), .33], pole: [-1, -.2, -.2], dir: [.7, -.3, .5], palm: [0, -1, 0] } })],
  lean: [56, t => ({ at: [0, -.80, -.05], hip: [-.4, 0, 0], spine: [.06, 0, 0], chest: [.1, 0, 0], head: [.12, .3 * wave(t), 0], l: { foot: [.1, .075, .72], pitch: .7, yaw: .25, pole: [.2, 1, .1] }, r: { foot: [-.09, .075, .66], pitch: .6, yaw: -.25, pole: [-.2, 1, .1] }, la: { to: [.24, .06, -.46], pole: [.3, .2, -1], dir: [.4, -.3, -.7], palm: [0, -1, 0] }, ra: { to: [-.24, .06, -.46], pole: [-.3, .2, -1], dir: [-.4, -.3, -.7], palm: [0, -1, 0] } })],
  sweep: [44, t => { const p = stance(t, .5), s = wave(t); p.spine = [.24, .16 * s, 0]; p.chest = [.1, .12 * s, 0]; p.head = [.2, -.1 * s, 0]; p.l.foot = [.12, .08, .16]; p.r.foot = [-.12, .08, -.12]; const x = .12 + .13 * s, d = V(-.45 * s, .82, -.38).normalize(); p.ra = { to: [-.06 + .16 * s, .98, .32], pole: [-1, -.5, -.3], dir: [.55, -.35, .6], palm: [d.y * .3, -.5, -.6] }; p.la = { to: [x, 1.16, .26], pole: [1, -.4, -.2], dir: [-.6, -.1, .6], palm: [0, -.5, -1] }; return p; }],
  racquet: [56, t => { const p = stance(t, 1.5), u = clamp((t - .35) / .3), hit = u > 0 && u < 1, k = hit ? sin(u * PI) : 0, a = hit ? lerp(-.9, 1.4, smooth(u)) : 0; p.at = [.05 * wave(t, 2) * (1 - k), -.06 + .07 * k, .04 * k]; p.l.foot = [.17, .08 + .02 * k, .16]; p.r.foot = [-.19, .08 + .05 * k, -.14 + .1 * k]; p.r.pitch = -.4 * k; p.spine = [.1 - .12 * k, .25 * a * k, 0]; p.head = [-.35 * k - .1, 0, 0];
    const y = lerp(1.12, 1.72, smooth(k)); p.ra = { to: [-.28, y, lerp(.32, .05 + .3 * a, k)], pole: [-1, -.4, -.4], dir: [-.1, lerp(.3, .8, k), lerp(.9, .3 + .7 * a, k)] }; p.la = { to: [.3, lerp(1.15, 1.45, k), .3], pole: [1, -.4, -.2] }; return p; }],
  kick: [40, t => { const p = stance(t, .5), u = clamp((t - .3) / .4), k = sin(u * PI) ** 1.5; p.at = [.05 * k, -.03 + .01 * k, 0]; p.spine = [.08 + .12 * k, 0, .1 * k]; p.head = [.25, 0, 0]; p.r = { foot: [lerp(-.12, -.0, k), lerp(.08, .52, k), lerp(-.05, .3, k)], pitch: .1 * k, yaw: lerp(-.25, -1.2, k), pole: [lerp(-.1, -1.2, k), .3, 1] }; p.la = { sw: .2, ab: .5 + .4 * k, fl: .7 }; p.ra = { sw: .1, ab: .5 + .5 * k, fl: .7 }; return p; }],
  fish: [64, t => { const p = stance(t, .7); p.ra = { to: [-.13, 1.08 + .015 * wave(t), .3], pole: [-.8, -.7, -.3], dir: [.1, .1, 1], palm: [1, 0, 0] }; p.la = { to: [.02, 1.04 + .015 * wave(t), .24], pole: [.8, -.7, -.2], dir: [-.6, .1, .6], palm: [-.2, .4, -.6] }; return p; }],
  float: [56, t => ({ at: [0, -.03 + .03 * wave(t), 0], hip: [.05 * wave(t, 1, .2), 0, .04 * wave(t)], spine: [-.05, 0, 0], head: [-.12, .4 * wave(t), 0], l: { foot: [.12, .22 + .04 * wave(t, 2), .3 + .06 * wave(t, 2)], pitch: -.4, pole: [.2, .4, 1] }, r: { foot: [-.12, .22 - .04 * wave(t, 2), .3 - .06 * wave(t, 2)], pitch: -.4, pole: [-.2, .4, 1] }, la: { to: [.4, 1.18, .12 + .04 * wave(t)], pole: [1, .3, -.4], palm: [0, -1, 0] }, ra: { to: [-.4, 1.18, .12 - .04 * wave(t)], pole: [-1, .3, -.4], palm: [0, -1, 0] } })],
  splash: [48, t => { const p = stance(t, 1.5), a = max(0, wave(t, 2)), b = max(0, wave(t, 2, .5)); p.at[1] = -.05; p.l.foot[0] = .17; p.r.foot[0] = -.17; p.la = { to: [.33 + .1 * a, lerp(.95, 1.4, a), .28], pole: [.8, -.6, -.3] }; p.ra = { to: [-.33 - .1 * b, lerp(.95, 1.4, b), .28], pole: [-.8, -.6, -.3] }; p.head = [-.1, .3 * wave(t), 0]; return p; }],
  crawl: [44, t => { const a = t * TAU, arm = (s, q) => ({ to: [s * (.2 + .05 * cos(q)), .97 + .18 * cos(q) + (cos(q) < 0 ? -.1 : 0), .62 + .42 * sin(q)], pole: [s, .8, -.2], dir: [0, -.2, 1], palm: [0, -1, 0] }); return { at: [0, .02 + .012 * wave(t, 2), 0], hip: [1.45, 0, .18 * sin(a)], spine: [-.06, 0, 0], head: [-.55, 0, 0], l: { foot: [.09, .87 + .06 * wave(t, 3), -.7], pitch: -1.2, pole: [0, -1, .2] }, r: { foot: [-.09, .87 - .06 * wave(t, 3), -.7], pitch: -1.2, pole: [0, -1, .2] }, la: arm(1, a), ra: arm(-1, a + PI) }; }],
  photo: [48, t => { const p = stance(t, .8); p.head = [-.02, .02, 0]; p.la = { to: [.05, 1.46 + .008 * wave(t, 2), .4], pole: [.7, -.9, 0], dir: [-.4, .8, .1], palm: [0, .05, -1] }; p.ra = { to: [-.07, 1.45 + .008 * wave(t, 2), .39], pole: [-.7, -.9, 0], dir: [.4, .8, .1], palm: [.2, .05, -1] }; return p; }],
  pose: [48, t => { const p = stance(t); p.head = [-.04, 0, .1]; p.hip[2] = .06; p.ra = { to: [-.17, 1.42, .2], pole: [-.8, -.8, -.1], dir: [.05, 1, .1], palm: [0, 0, 1] }; return p; }],
};

export function makeMoves() {
  const clips = {}, rows = Object.values(CLIPS).reduce((n, [f]) => n + f + 1, 0), data = new Float32Array(BONES * 12 * rows);
  let r = 0;
  for (const [name, [n, f]] of Object.entries(CLIPS)) {
    clips[name] = { row: r, frames: n, stride: STRIDE[name] ?? 0 };
    for (let i = 0; i <= n; i++) solve(f((i % n) / n), data, (r + i) * BONES * 12);
    r += n + 1;
  }
  const texture = new THREE.DataTexture(data, BONES * 3, rows, THREE.RGBAFormat, THREE.FloatType);
  texture.needsUpdate = true;
  return { clips, texture };
}
