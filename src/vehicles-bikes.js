import { Kit, S, cone, blob, soft, net } from './vehicles-kit.js';

// Two-wheelers and their riders. Forward is -z, origin on the ground between the wheels. All seats and grips sit in the
// same place, so any rider fits any bike: grips (±.3, 1, -.4), seat (0, .8, .1), pillion (0, .85, .45).
export const BIKES = ['city', 'retro', 'sport', 'underbone', 'electric'];
export const AXLE = { city: [.25, -.64, .6], retro: [.24, -.62, .58], sport: [.26, -.66, .61], underbone: [.285, -.65, .6], electric: [.225, -.6, .56] };
const both = f => { f(-1); f(1); };

export function wheel(k, z, R, spokes, front, wide = .05, x = 0) {
  const hub = [R, z, front ? 2 : 1], st = s => ({ ...s, hub }), r = R - wide * 1.05, w = wide;
  if (!k.near) {                                         // tyre, dark disc and a bright rim are enough from 28 m on
    k.rev([[-w * .9, r], [-w * .6, R - .008], [w * .6, R - .008], [w * .9, r]], st(S.rubber), [x, R, z], 36);
    k.rev([[-w * .75, r], [-w * .3, r - .03]].reverse().map(([a, b]) => [a, b]).reverse(), st(spokes ? S.chrome : S.alloy), [x, R, z], 36); k.rev([[w * .3, r - .03], [w * .75, r]], st(spokes ? S.chrome : S.alloy), [x, R, z], 36);
    for (let i = 0; i < (spokes ? 6 : 5); i++) { const a = i / (spokes ? 6 : 5) * 6.283, t = spokes ? .006 : .017; k.sweep([[x, R, z, t, t], [x, R + Math.cos(a) * r, z + Math.sin(a) * r, t, t]], st(spokes ? S.chrome : S.alloy), { ring: 4, steps: 1, cap: 0 }); }
    return;
  }
  k.rev([[-w * .55, r], [-w * .95, r + w * .3], [-w * .95, r + w * .6], [-w * .55, R - w * .08], [-w * .12, R], [w * .12, R], [w * .55, R - w * .08], [w * .95, r + w * .6], [w * .95, r + w * .3], [w * .55, r]], st(S.rubber), [x, R, z], 36);
  k.rev([[w * .6, r + w * .12], [w * .62, r - .012], [w * .25, r - .026], [-w * .25, r - .026], [-w * .62, r - .012], [-w * .6, r + w * .12]].reverse(), st(spokes ? S.chrome : S.alloy), [x, R, z], 32);
  k.rev([[w * .25, r - .026], [-w * .25, r - .026]], st(S.alloy), [x, R, z], 24);
  k.rev([[-w * .9, 0], [-w * .9, .035], [w * .9, .035], [w * .9, 0]], st(S.steel), [x, R, z], 12);
  if (spokes) {
    const n = k.near ? spokes : 9;
    for (let i = 0; i < n; i++) { const a = i / n * 6.283, b = a + (i % 2 ? .5 : -.5), e = i % 4 < 2 ? 1 : -1; k.sweep([[x + e * w * .7, R + Math.cos(b) * .032, z + Math.sin(b) * .032, .0022, .0022], [x, R + Math.cos(a) * (r - .02), z + Math.sin(a) * (r - .02), .0022, .0022]], st(S.chrome), { ring: 3, steps: 1, cap: 0 }); }
  } else for (let i = 0; i < 5; i++) {
    const a = i / 5 * 6.283, p = d => [x, R + Math.cos(a + d * .9) * (d * (r - .05) + .028), z + Math.sin(a + d * .9) * (d * (r - .05) + .028)];
    k.sweep([[...p(0), .02, .016, 3], [...p(.5), .013, .011, 3], [...p(1), .02, .015, 3]], st(S.alloy), { ring: 6, steps: 2, cap: 0 });
  }
  if (front && k.near) {                                 // brake disc and caliper
    k.rev([[-.004, .055], [-.004, .1], [.004, .1], [.004, .055], [-.004, .055]], st(S.steel), [x + .062, R, z], 28);
    k.box(.03, .06, .045, [x + .066, R + .07, z + .07], S.black, .008);
  }
}
export const fender = (k, z, R, st, a0, a1, w = .07) => k.sweep(Array.from({ length: 6 }, (_, i) => { const a = a0 + (a1 - a0) * i / 5; return [0, R + Math.cos(a) * (R + .035), z + Math.sin(a) * (R + .035), w * (i === 0 || i === 5 ? .75 : 1), .014, 2.6]; }), st, { ring: 12, steps: 2, cap: .5 });

function bars(k, kind) {
  const naked = kind === 'underbone';
  both(s => {
    k.rev([[-.065, 0], [-.065, .019], [-.055, .02], [.055, .02], [.065, .023], [.068, .018], [.07, 0]].map(([x, r]) => [x * s, r]).sort((a, b) => a[0] - b[0]), S.rubber, [s * .3, 1, -.4], 12);
    k.sweep([[s * .2, 1.0, -.405, .03, .024], [s * .235, 1, -.4, .026, .024]], S.black, { ring: 10, steps: 1, side: [0, 0, 1] });
    if (k.near) k.pipe([[s * .21, 1, -.44], [s * .26, .995, -.462], [s * .37, .985, -.455]], .006, S.steel, 6, 2);
    k.pipe([[s * .17, 1.02, -.43], [s * .2, 1.12, -.445], [s * .265, 1.2, -.43]], .0055, S.black, 6, 3);
    const oval = kind !== 'retro';                       // mirrors, tilted a little outwards
    k.ball(.058, [s * .28, 1.225, -.428], kind === 'retro' ? S.chrome : S.black, [oval ? 1.2 : 1, oval ? .74 : 1, .3]);
    if (k.near) k.geo(new Kit(.6).ball(.053, [s * .28, 1.225, -.421], S.mirror, [oval ? 1.2 : 1, oval ? .74 : 1, .22]).build(), S.mirror);
  });
  if (naked) k.pipe([[-.2, 1, -.4], [-.08, .97, -.42], [.08, .97, -.42], [.2, 1, -.4]], .012, S.black, 8, 2);
}

// part 'frame' leaves out all that turns with the handlebar.
export function bike(kind, q, part) {
  const k = new Kit(q), [R, zf, zr] = AXLE[kind], paint = S.paint, sport = kind === 'sport', retro = kind === 'retro', under = kind === 'underbone', elec = kind === 'electric';
  const whole = part !== 'frame'; if (whole) wheel(k, zf, R, under ? 36 : 0, true, under ? .036 : .048); wheel(k, zr, R, under ? 36 : 0, false, under ? .04 : .054);
  if (whole) both(s => k.sweep([[s * .062, R, zf, .014, .017], [s * .062, R + .2, zf + .06, .014, .017], [s * .058, R + .4, zf + .13, .02, .022]], under ? S.steel : S.black, { ring: 8, steps: 1 }));
  if (whole) bars(k, kind);
  const e = sport ? 3.2 : 2.3;
  if (under) {
    fender(k, zf, R, paint, -1.1, .9, .055);
    k.sweep([[0, .92, -.38, .035, .04], [0, .74, -.44, .05, .07], [0, .56, -.27, .055, .075], [0, .53, -.06, .06, .08], [0, .62, .1, .08, .09]], paint, { ring: 12, steps: 3 });
    both(s => {                                          // leg shields curve back at the edges
      k.sweep([[s * .12, .84, -.42, .05, .014], [s * .15, .68, -.455, .075, .016], [s * .155, .5, -.4, .075, .016], [s * .14, .36, -.3, .05, .012]], paint, { ring: 10, steps: 3, side: [1, 0, s * .45] });
      k.sweep([[s * .12, .82, -.4, .045, .01], [s * .15, .68, -.435, .068, .01], [s * .15, .5, -.38, .068, .01], [s * .135, .38, -.285, .045, .01]], S.black, { ring: 8, steps: 2, side: [1, 0, s * .45] });
      k.pipe([[s * .13, .33, .6], [s * .13, .48, .52], [s * .12, .66, .47]], .022, S.chrome, 8, 2);
      if (k.near) for (let i = 0; i < 7; i++) k.rev([[-.03, .02], [0, .032], [.03, .02]], S.steel, [s * .13, .42 + i * .03, .555 - i * .012], 10);
      k.pipe([[s * .08, .29, -.1], [s * .24, .29, -.1]], .013, S.rubber, 6, 1);
      k.pipe([[s * .09, R, zr], [s * .09, .34, .1]], .018, S.black, 6, 1);
    });
    k.sweep([[0, .64, .02, .09, .1], [0, .65, .24, .115, .1], [0, .69, .5, .1, .08], [0, .75, .74, .07, .045], [0, .78, .86, .035, .02]], paint, { ring: 16, steps: 3, cap: .6 });
    k.sweep([[0, .59, .04, .096, .04], [0, .59, .26, .12, .04], [0, .63, .52, .105, .035], [0, .7, .74, .07, .02]], S.black, { ring: 12, steps: 2 });
    k.sweep([[0, .35, -.3, .075, .075, 3], [0, .36, -.16, .085, .085, 3], [0, .33, -.04, .1, .1, 3], [0, .32, .12, .1, .09, 3]], S.engine, { ring: 12, steps: 2, cap: .3 });
    if (k.near) for (let i = 0; i < 6; i++) k.box(.18, .17, .007, [0, .36, -.31 + i * .025], S.engine, .003);
    k.rev([[-.13, 0], [-.13, .07], [-.11, .085], [.11, .085], [.135, .07], [.135, 0]], S.alloy, [0, .32, .02], 20);
    k.sweep([[-.095, .32, .06, .02, .05, 3], [-.095, .295, .6, .02, .055, 3]], S.black, { ring: 8, steps: 1 });
    k.sweep([[.08, .24, -.2, .018, .018], [.12, .2, .05, .02, .02], [.14, .24, .3, .034, .036], [.15, .33, .82, .036, .04], [.15, .335, .85, .025, .028]], S.chrome, { ring: 12, steps: 3, cap: .2 });
    k.sweep([[0, 1.03, -.36, .1, .03], [0, 1.02, -.44, .115, .065], [0, 1, -.52, .085, .055]], paint, { ring: 16, steps: 3 });
    k.ball(.075, [0, .995, -.55], S.lens, [1.1, .72, .55]); k.ball(.082, [0, .995, -.54], S.chrome, [1.1, .74, .5]);
    k.sweep([[0, .95, -.44, .09, .05], [0, .78, -.5, .075, .035], [0, .66, -.5, .05, .02]], paint, { ring: 12, steps: 3 });
  } else {
    if (retro) { k.sweep([[0, R + .02, zf - R - .03, .055, .03], [0, R + .2, zf - R + .03, .085, .05], [0, R + .29, zf - .03, .09, .055], [0, R + .24, zf + .2, .08, .04]], paint, { ring: 16, steps: 3 }); if (k.near) k.pipe([[0, R + .12, zf - R - .055], [0, R + .27, zf - .16], [0, R + .345, zf]], .006, S.chrome, 6, 3); }
    else if (whole) fender(k, zf, R, sport ? S.black : paint, -1.25, 1.05);
    // apron and the dark inner leg shield
    const top = retro ? .95 : .93, wide = elec ? .16 : retro ? .215 : .195;
    k.sweep([[0, .3, -.33, wide * .62, .035, e], [0, .42, -.42, wide * .9, .05, e], [0, .6, -.475, wide * (sport ? 1.08 : 1), sport ? .085 : .06, e], [0, .78, -.465, wide * .95, .07, e], [0, top, -.42, wide * .55, .05, e]], paint, { ring: 24, steps: 4, cap: .8 });
    k.sweep([[0, .32, -.29, wide * .6, .03, 3], [0, .45, -.37, wide * .86, .04, 3], [0, .62, -.415, wide * .92, .045, 3], [0, .8, -.41, wide * .86, .045, 3], [0, top - .02, -.385, wide * .48, .035, 3]], elec ? S.grey : S.black, { ring: 16, steps: 3 });
    if (k.near) { k.box(.13, .1, .012, [0, .7, -.366], S.gloss, .02, .1); k.rev([[-.006, 0], [-.006, .014], [.006, .014], [.006, 0]], S.steel, [.1, .82, -.365], 10); k.pipe([[-.02, .6, -.36], [0, .585, -.34], [.02, .6, -.36]], .005, S.steel, 5, 2); }
    if (sport) both(s => {                               // sharp two-piece nose
      k.sweep([[s * .03, .62, -.565, .05, .012, 3], [s * .1, .72, -.55, .06, .014, 3], [s * .165, .86, -.48, .03, .012, 3]], S.lens, { ring: 10, steps: 3, side: [0, 1, .3] });
      k.sweep([[s * .05, .53, -.55, .03, .012, 3], [s * .14, .6, -.525, .03, .012, 3], [s * .19, .72, -.47, .014, .01, 3]], S.gloss, { ring: 8, steps: 2, side: [0, 1, .3] });
    });
    else if (!retro) {
      k.sweep([[-.135, .8, -.5, .03, .02], [-.07, .765, -.535, .05, .024], [0, .75, -.545, .055, .024], [.07, .765, -.535, .05, .024], [.135, .8, -.5, .03, .02]], S.lens, { ring: 12, steps: 3, side: [0, 1, 0] });
      k.sweep([[0, .69, -.545, .08, .008], [0, .56, -.545, .05, .008]], S.gloss, { ring: 8, steps: 2 });
    } else { k.sweep([[0, .86, -.488, .024, .01], [0, .6, -.542, .03, .01], [0, .46, -.49, .02, .01]], S.paint2, { ring: 8, steps: 3 }); if (k.near) k.pipe([[-.215, .44, -.4], [-.225, .62, -.44], [-.2, .8, -.43], [-.12, .95, -.4], [0, .985, -.39], [.12, .95, -.4], [.2, .8, -.43], [.225, .62, -.44], [.215, .44, -.4]], .006, S.chrome, 6, 3); }
    both(s => k.ball(.03, [s * wide * .86, retro ? .74 : .7, -.525], S.amber, [1.3, .55, .5]));
    // floorboard, sills
    k.box(.29, .035, .42, [0, .355, -.15], S.black, .012);
    if (k.near) for (let i = 0; i < 6; i++) k.box(.22, .006, .016, [0, .375, -.28 + i * .05], S.rubber, 0);
    k.sweep([[0, .3, -.34, .13, .03, 3], [0, .29, -.15, .15, .045, 3], [0, .31, .08, .14, .06, 3]], elec ? S.grey : paint, { ring: 14, steps: 2 });
    // rear body, two-tone below, seat
    const f = retro ? 1.18 : elec ? .86 : 1;
    k.sweep([[0, .52, .0, .1, .16, e], [0, .56, .16, .145 * f, .185, e], [0, .6, .38, .165 * f, .15, e], [0, .66, .62, .135 * f, .09, e], [0, sport ? .76 : .7, .84, sport ? .045 : .07, .03, e]], paint, { ring: 24, steps: 4, cap: .8 });
    if (!retro) k.sweep([[0, .42, .05, .12, .07, 3], [0, .47, .3, .15, .06, 3], [0, .56, .6, .115, .045, 3]], S.black, { ring: 14, steps: 2 });
    if (sport) both(s => k.sweep([[s * .1, .62, .02, .035, .012, 3], [s * .165, .64, .3, .035, .014, 3], [s * .13, .74, .7, .012, .01, 3]], S.gloss, { ring: 8, steps: 3, side: [0, 1, 0] }));
    // power unit, exhaust, shocks
    if (elec) k.rev([[-.045, 0], [-.045, .1], [.045, .1], [.045, 0]], { ...S.gloss, hub: [R, zr, 1] }, [0, R, zr], 20);
    else {
      k.sweep([[-.105, .3, .12, .045, .07, 3], [-.115, .28, .34, .05, .075, 3], [-.11, .255, .62, .04, .06, 3]], S.engine, { ring: 14, steps: 2 });
      if (k.near) { k.rev([[-.012, 0], [-.012, .045], [0, .05]], S.black, [-.158, .28, .24], 16); k.rev([[-.01, 0], [-.01, .04], [0, .044]], S.black, [-.158, .265, .55], 16); }
      k.sweep([[.06, .24, .1, .018, .018], [.13, .22, .25, .024, .024], [.155, .28, .42, .048, .052], [.165, .34, .76, .046, .05], [.165, .345, .8, .02, .02]], S.black, { ring: 12, steps: 3, cap: .3 });
      k.sweep([[.208, .295, .46, .03, .006], [.216, .335, .72, .028, .006]], retro ? S.chrome : S.steel, { ring: 8, steps: 1, side: [0, 1, 0] });
    }
    both(s => k.pipe([[s * .1, .28, .62], [s * .1, .5, .56]], .018, S.steel, 8, 1));
    if (retro) {
      k.sweep([[-.17, 1, -.41, .032, .03], [-.09, 1.02, -.43, .045, .045], [0, 1.025, -.445, .055, .055], [.09, 1.02, -.43, .045, .045], [.17, 1, -.41, .032, .03]], paint, { ring: 14, steps: 3, side: [0, 0, 1] });
      k.ball(.068, [0, 1.01, -.49], S.chrome, [1, 1, .4]); k.ball(.06, [0, 1.01, -.502], S.lens, [1, 1, .4]);
    } else if (whole) k.sweep([[-.17, 1, -.41, .03, .028], [-.08, 1.015, -.43, .05, .036], [0, 1.02, -.44, .062, .04], [.08, 1.015, -.43, .05, .036], [.17, 1, -.41, .03, .028]], sport ? S.black : paint, { ring: 12, steps: 3, side: [0, 0, 1] });
  }
  if (k.near && whole) k.sweep([[0, 1.063, -.44, .06, .012, 3], [0, 1.045, -.375, .066, .012, 3]], S.gloss, { ring: 10, steps: 1 });
  k.sweep([[0, .765, -.05, .06, .026, 2.6], [0, .775, .08, .125, .042, 2.6], [0, .775, .26, .135, .042, 2.6], [0, .815, .4, .125, .05, 2.6], [0, .825, .6, .11, .045, 2.6], [0, .82, .74, .07, .025, 2.6]], retro ? { ...S.seat, c: '#4a3226' } : S.seat, { ring: 16, steps: 3 });
  // tail: lamp, rail, mudguard with the number plate
  k.sweep([[-.09, .705, .8, .022, .02], [0, .71, .855, .03, .025], [.09, .705, .8, .022, .02]], S.tail, { ring: 10, steps: 3, side: [0, 1, 0] });
  both(s => k.ball(.026, [s * .105, .665, .8], S.amber, [1.2, .8, .9]));
  k.pipe([[-.1, .79, .52], [-.125, .815, .7], [-.06, .825, .86], [.06, .825, .86], [.125, .815, .7], [.1, .79, .52]], .011, retro || under ? S.chrome : S.alloy, 8, 3);
  k.sweep([[0, .64, .78, .06, .012, 3], [0, .5, .895, .07, .01, 3], [0, .34, .95, .06, .008, 3]], S.black, { ring: 8, steps: 2 });
  k.box(.2, .15, .008, [0, .5, .905], S.black, .003, -.22); k.quad(.19, .14, [0, .501, .912], S.plate, -.22);
  if (k.near) { k.box(.05, .03, .012, [0, .4, .945], S.tail, .004, -.2); k.pipe([[-.1, .3, .1], [-.16, .1, .16], [-.2, .02, .2]], .009, S.black, 6, 1); }
  if (elec) for (let j = 0; j < (k.near ? 5 : 1); j++) k.sweep([[-.13, .8 + j * .045, -.52, .004, .004], [-.13, .8 + j * .045, -.76, .004, .004], [.13, .8 + j * .045, -.76, .004, .004], [.13, .8 + j * .045, -.52, .004, .004]], S.black, { ring: 4, steps: 1, cap: 0 });
  if (elec) { if (k.near) for (let i = 0; i < 9; i++) k.pipe([[-.13 + i * .0325, .8, -.76], [-.13 + i * .0325, .99, -.77]], .003, S.black, 3, 1); k.box(.26, .006, .24, [0, .8, -.64], S.black, 0); }
  return k.build();
}

// Bike and rider in a few boxes, for the distance: paint, shirt, helmet.
export function farBike(empty, dot) {
  if (dot) {                                             // for thousands seen from the air
    const k = new Kit(.1), c = n => ({ c: '#ffffff', k: n, r: .7, m: 0 }); k.box(.1, .46, 1.7, [0, .24, 0], S.rubber, 0); k.box(.32, .5, 1.25, [0, .62, .08], c(1), 0); k.box(.42, .56, .3, [0, 1.13, .08], c(2), 0); k.box(.6, .1, .36, [0, 1.06, -.22], c(2), 0); k.box(.26, .27, .3, [0, 1.55, 0], c(3), 0); return k.build();
  }
  const k = new Kit(.1), c = n => ({ c: '#ffffff', k: n, r: .7, m: 0 }), t = (rows, st, n = 5) => k.sweep(rows, st, { ring: n * 2.6, steps: 1, cap: 0 });
  for (const z of [-.64, .6]) k.box(.09, .5, .46, [0, .25, z], S.rubber, 0);
  t([[0, .34, -.42, .17, .07], [0, 1, -.44, .13, .07]], c(1)); t([[0, .5, 0, .13, .16], [0, .72, .8, .08, .06]], c(1)); k.box(.24, .06, .7, [0, .8, .3], S.seat, 0); k.box(.28, .06, .42, [0, .36, -.15], S.black, 0);
  k.box(.16, .08, .03, [0, .8, -.53], S.lens, 0); k.box(.16, .07, .03, [0, .7, .84], S.tail, 0); k.box(.7, .05, .05, [0, 1, -.42], S.black, 0);
  if (empty) return k.build();
  t([[0, .85, .14, .17, .12], [0, 1.36, .02, .19, .1]], c(2)); k.box(.62, .08, .3, [0, 1.12, -.16], c(2), 0); k.box(.36, .13, .42, [0, .8, -.12], { ...S.black, c: '#2b3038' }, 0); k.box(.34, .4, .13, [0, .62, -.3], { ...S.black, c: '#2b3038' }, 0);
  k.box(.17, .12, .17, [0, 1.47, 0], S.skin, 0); k.ball(.135, [0, 1.56, 0], c(3));
  return k.build();
}

// ---- people
const SK = S.skin, HAIR = { c: '#171310', r: .6, m: 0 }, cloth = (k, r = .88) => ({ c: '#ffffff', k, r, m: 0 });
const lerp3 = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f), add3 = (a, b) => a.map((v, i) => v + b[i]);
const folds = (a, f = 34) => (x, y, z) => a * (Math.sin(x * f + y * f * 1.7 + 3 * Math.sin(z * 19)) * Math.sin(y * f * 1.3 - z * f * .8) );

// J: joints { hip, neck, head, elbow, wrist, knee, ankle } for the right side, mirrored; o: { jacket, mask, helmet, nonla, hair, skirt, shorts, scale }
export function person(k, J, o = {}) {
  const z = o.scale ?? 1, h = (k.near ? .028 : .062) * (o.fine ?? 1), M = p => [-p[0], p[1], p[2]], sides = [J, J.left ?? { elbow: M(J.elbow), wrist: M(J.wrist), knee: M(J.knee), ankle: M(J.ankle) }], R = v => v * z;
  const hip = J.hip, neck = J.neck, head = J.head, up = lerp3(hip, neck, .84), pad = o.jacket ? .012 : .004, sh = s => add3(up, [s * R(.165), 0, 0]), sg = i => i ? -1 : 1;
  const fat = o.fat ?? 1, sleeve = o.jacket ? 1 : .42, belly = lerp3(hip, neck, .33);
  if (o.top !== false) net(k, soft([cone(add3(hip, [0, R(.03), 0]), lerp3(hip, neck, .7), R(.125 * fat + pad), R(.135 + pad), [.82, 1, 1.12]), blob(add3(up, [0, -R(.02), 0]), [R(.19), R(.09), R(.105)]), blob(belly, [R(.15 * fat), R(.13), R(.115 * fat)]), cone(lerp3(up, neck, .4), lerp3(up, neck, .85), R(.07), R(.055)),
    ...sides.flatMap((a, i) => { const S0 = sh(sg(i)); if (o.arms === false) return [blob(S0, [R(.075), R(.075), R(.075)])]; return sleeve === 1 ? [cone(S0, a.elbow, R(.066 + pad), R(.052 + pad)), cone(a.elbow, a.wrist, R(.052 + pad), R(.036 + pad))] : [cone(S0, lerp3(S0, a.elbow, .72), R(.066), R(.062))]; })], R(.055), { bump: k.near ? folds(.0019 * z, 27) : null }), h, cloth(1));
  const bare = o.shorts ? .55 : .93;                     // trousers or shorts
  if (o.legs !== false) net(k, soft([blob(hip, [R(.165 * fat), R(.1), R(.14)]), ...sides.flatMap((a, i) => { const H0 = add3(hip, [sg(i) * R(.085), -R(.01), -R(.02)]); return [cone(H0, a.knee, R(.085), R(.062)), ...o.shorts ? [] : [cone(a.knee, lerp3(a.knee, a.ankle, bare), R(.062), R(.052))]]; }),
    ...o.skirt ? [cone(add3(hip, [0, -.02, -.1]), lerp3(sides[0].knee, sides[1].knee, .5), R(.12), R(.13), [.75, 1, 1]), cone(lerp3(sides[0].knee, sides[1].knee, .5), lerp3(sides[0].ankle, sides[1].ankle, .5), R(.13), R(.1), [.7, 1, 1])] : []], R(.04), { bump: k.near ? folds(.002 * z, 22) : null }), h, o.skirt ? cloth(1) : cloth(2));
  const skin = o.tone ? { ...SK, c: o.tone } : SK;
  // head: skull, jaw, nose, ears
  const H = (x, y, w) => [head[0] + R(x), head[1] + R(y), head[2] + R(w)];
  if (o.top !== false) net(k, soft([blob(H(0, .02, .012), [R(.076), R(.092), R(.092)]), blob(H(0, -.035, -.022), [R(.058), R(.07), R(.068)]), blob(H(0, -.01, -.092), [R(.013), R(.02), R(.016)]), ...[1, -1].map(s => blob(H(s * .077, -.008, .012), [R(.012), R(.026), R(.017)])), cone(neck, H(0, -.05, .015), R(.05), R(.045))], R(.025)), h * (k.near ? .56 : .72), skin);
  for (const [i, a] of sides.entries()) {
    const S0 = sh(sg(i)), glove = o.jacket ? cloth(1) : skin;
    if (!o.jacket && o.arms !== false) net(k, soft([cone(lerp3(S0, a.elbow, .6), a.elbow, R(.045), R(.04)), cone(a.elbow, a.wrist, R(.042), R(.028))], R(.02)), h, skin);
    if (o.shorts) net(k, soft([cone(lerp3(hip, a.knee, .6), a.knee, R(.06), R(.052)), cone(a.knee, a.ankle, R(.054), R(.035))], R(.02)), h, skin);
    // hand closed round a grip, or resting
    if (o.arms !== false) {
    const w = a.wrist, d = o.grip ? [sg(i) * .012, -.006, -.05] : [0, -.03, -.05], p = add3(w, d.map(v => v * z));
    k.sweep([[...w, R(.024), R(.022)], [...lerp3(w, p, .7), R(.036), R(.02)], [...p, R(.038), R(.02)]], glove, { ring: 8, steps: 2 });
    if (k.near) for (let f = 0; f < 4; f++) { const x = p[0] + sg(i) * (f - 1.5) * R(.019); k.sweep([[x, p[1] + .004, p[2] - .008, .0095, .0095], [x, p[1] - .004, p[2] - R(.032), .009, .009], [x, p[1] - R(.034), p[2] - R(.024), .008, .008]], glove, { ring: 6, steps: 2 }); }
    }
    if (o.legs === false) continue;
    // foot: sandal or shoe
    const n = a.ankle, shoe = o.shoe ?? { c: '#2a2624', r: .7, m: 0 };
    k.sweep([[n[0], n[1] - R(.045), n[2] + R(.05), R(.03), R(.03)], [n[0], n[1] - R(.04), n[2] - R(.04), R(.038), R(.034)], [n[0], n[1] - R(.058), n[2] - R(.15), R(.04), R(.02)]], o.sandal ? skin : shoe, { ring: 10, steps: 2 });
    k.box(R(.086), R(.016), R(.25), [n[0], n[1] - R(.078), n[2] - R(.052)], shoe, .008);
    if (o.sandal && k.near) k.sweep([[n[0] - R(.042), n[1] - R(.06), n[2] - R(.085), .01, .004], [n[0], n[1] - R(.018), n[2] - R(.075), .013, .004], [n[0] + R(.042), n[1] - R(.06), n[2] - R(.085), .01, .004]], shoe, { ring: 5, steps: 2, side: [0, 0, 1] });
  }
  if (o.top === false) return k;
  if (o.helmet) k.ball(R(.1), H(0, .03, .022), HAIR, [.86, 1.02, 1], .5, 1.75);
  else net(k, soft([blob(H(0, .034, .02), [R(.09), R(.09), R(.104)]), blob(H(0, .07, -.04), [R(.06), R(.036), R(.056)])], R(.03), { bump: folds(.003 * z, 60), cut: (x, y, w) => head[1] + R(.012) - .75 * (w - head[2]) - y - R(.03) * Math.min(Math.abs(x - head[0]) / R(.08), 1) }), h * (k.near ? .5 : .72), HAIR);
  if (o.long) k.sweep([[...H(0, -.02, .09), R(.05), R(.03)], [...H(0, -.12, .115), R(.05), R(.026)], [...H(0, -.27, .13), R(.022), R(.014)]], HAIR, { ring: 9, steps: 3 });
  if (o.helmet) {                                        // half helmet with a small peak and chin strap
    k.ball(R(.128), H(0, .038, .012), { c: '#ffffff', k: 3, r: .22, m: 0 }, [.94, .98, 1.08], -.12, 1.62);
    k.sweep([[...H(-.09, .045, -.075), R(.014), .004], [...H(0, .05, -.165), R(.034), .005], [...H(.09, .045, -.075), R(.014), .004]], { c: '#ffffff', k: 3, r: .3, m: 0 }, { ring: 8, steps: 4, side: [0, 0, 1] });
    if (k.near) { for (const s of [1, -1]) k.pipe([H(s * .088, .02, .005), H(s * .07, -.05, -.02), H(0, -.112, -.035)], .004, S.black, 4, 3); }
  }
  if (o.nonla) k.geo(cone3(R(.215), R(.15)), { c: '#e2d3a2', r: .85, m: 0 }, at4(H(0, .115, .01)));
  if (o.mask) net(k, soft([blob(H(0, -.048, -.035), [R(.066), R(.062), R(.07)]), blob(H(0, -.03, -.08), [R(.026), R(.036), R(.026)])], R(.02)), h * .72, { c: o.mask, r: .9, m: 0 });
  if (o.shades && k.near) for (const s of [1, -1]) k.ball(R(.024), H(s * .032, .008, -.082), S.gloss, [1.15, .8, .4]);
  if (o.jacket && !o.nohood) k.sweep([[...H(-.07, -.1, .05), R(.02), R(.03)], [...H(0, -.09, .1), R(.035), R(.05)], [...H(.07, -.1, .05), R(.02), R(.03)]], cloth(1), { ring: 9, steps: 3, side: [0, 0, 1] });
  return k;
}
import { ConeGeometry, Matrix4 } from 'three';
const cone3 = (r, h) => new ConeGeometry(r, h, 28, 1, true), at4 = p => new Matrix4().setPosition(...p);

const DRIVE = { hip: [0, .87, .14], neck: [0, 1.37, .02], head: [0, 1.52, -.02], elbow: [.27, 1.12, -.1], wrist: [.295, 1.03, -.34], knee: [.17, .8, -.3], ankle: [.15, .46, -.22] };
const BACK = { hip: [0, .91, .5], neck: [0, 1.42, .43], head: [0, 1.57, .39], elbow: [.25, 1.12, .38], wrist: [.17, 1, .22], knee: [.25, .83, .1], ankle: [.21, .42, .2] };
const RIDERS = {
  tee: k => person(k, DRIVE, { helmet: 1, grip: 1, sandal: 1, fat: 1.08 }),
  sun: k => person(k, DRIVE, { helmet: 1, grip: 1, jacket: 1, mask: '#d9c6cf', shades: 1, long: 1, scale: .96, tone: '#c99a74' }),
  shorts: k => person(k, DRIVE, { helmet: 1, grip: 1, shorts: 1, sandal: 1, shades: 1 }),
  poncho: k => {                                         // raincoat over rider and handlebar
    person(k, DRIVE, { helmet: 1, grip: 1, jacket: 1, nohood: 1 });
    const pleat = (x, y, z) => .011 * Math.min(Math.max(1.3 - y, 0) * 2.2, 1) * Math.sin(Math.atan2(x, z) * 13 + y * 5);
    return net(k, soft([cone([0, 1.36, .03], [0, 1.0, .0], .13, .25, [.8, 1, .95]), cone([.12, 1.32, 0], [.29, 1.03, -.36], .085, .075), cone([-.12, 1.32, 0], [-.29, 1.03, -.36], .085, .075), cone([0, 1.05, -.1], [0, .97, -.36], .2, .1, [.6, 1, 1]), cone([0, .98, .1], [0, .66, .22], .26, .33, [.85, 1, .8]), cone([.1, .98, -.15], [.17, .68, -.32], .17, .12), cone([-.1, .98, -.15], [-.17, .68, -.32], .17, .12)], .16, { bump: pleat, cut: (x, y) => .55 + .02 * Math.sin(x * 21) - y }), k.near ? .032 : .07, { c: '#ffffff', k: 1, r: .4, m: 0 });
  },
  pillion: k => person(k, BACK, { helmet: 1, long: 1, jacket: 1, mask: '#a9bfcc', scale: .95, tone: '#c99a74' }),
  mate: k => person(k, BACK, { helmet: 1, fat: 1.05 }),
  child: k => person(k, { hip: [0, .84, -.16], neck: [0, 1.13, -.2], head: [0, 1.235, -.22], elbow: [.15, .98, -.27], wrist: [.12, 1.03, -.36], knee: [.09, .8, -.33], ankle: [.08, .56, -.31] }, { helmet: 1, scale: .68, shorts: 1, sandal: 1, fine: .8 }),
  box: k => {                                            // delivery box on the rack
    k.box(.44, .42, .44, [0, 1.09, .72], { ...S.paint, r: .7 }, .025); k.box(.455, .05, .455, [0, 1.28, .72], { ...S.paint2, r: .7 }, .015);
    k.box(.3, .1, .006, [0, 1.11, .943], { ...S.paint2, r: .6 }, 0); k.box(.38, .012, .012, [0, .93, .943], { c: '#e8e8e8', r: .4, m: 0 }, 0); return k;
  },
  bags: k => {                                           // market shopping on the floorboard and a hook
    k.sweep([[-.02, .39, -.2, .11, .09, 3], [0, .5, -.21, .13, .1, 2.6], [.01, .6, -.22, .1, .07, 2.4], [0, .68, -.25, .03, .02]], { ...S.paint2, r: .35 }, { ring: 12, steps: 3 });
    k.sweep([[.05, .5, -.33, .07, .05], [.05, .57, -.34, .06, .04], [.02, .7, -.36, .012, .01]], { c: '#d84a3a', r: .4, m: 0 }, { ring: 9, steps: 2 }); return k;
  },
};
export const rider = (name, q) => RIDERS[name](new Kit(q)).build();
export const RIDER_NAMES = Object.keys(RIDERS);
