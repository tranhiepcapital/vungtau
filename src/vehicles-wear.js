import * as THREE from 'three';
import { BIKES } from './vehicles-bikes.js';
import { EXTRA } from './vehicles.js';

// Who drives what in which colours. Shares follow press photos of Vũng Tàu: mostly white, silver and black cars, many
// high white vans, turquoise, green and white taxis; red, black, white and blue scooters; dark or white shirts.
export const rnd = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const c = new THREE.Color(), rgb = h => c.set(h).toArray(), pal = s => s.split(' ').map(rgb), pick = (a, r) => a[Math.min(r * a.length | 0, a.length - 1)];
const PAINT = pal('#17191c #17191c #b01d1f #b01d1f #eceded #eceded #1f3f86 #7d8287 #5a1720 #d8d3c4 #16606a #2b2e33'), CAR = pal('#eef0ef #eef0ef #eef0ef #eef0ef #f3f1ea #b6babd #b6babd #1a1c1f #1a1c1f #4b5054 #8e1a1e #a4231f #22385c #b9a88a');
// Reuse the moving fleet's bodywork, with a taller city scooter and a
// slimmer sporting underbone. No manufacturer badges or plate lettering.
const PARKED = pal('#14161b #202226 #272a2f #121319 #36383c #282337 #f3efeb #c9ccce #9a1823 #bc2529 #23396a #564044');
const TAXI = pal('#17aeb4 #17aeb4 #17aeb4 #138a4a #138a4a #f1f2ef #f1f2ef'), VAN = pal('#f0f1ef #f0f1ef #f0f1ef #b9bdbf #b9bdbf #8d9396'), BUS = pal('#4fa6cf #b3221f #e9ebe8'), TRUCK = pal('#28518f #28518f #e8e9e6 #2f6e52'), CART = pal('#2d8fce #2d8fce #2fa3a8'), HOOD = pal('#a92a22 #1f5f9a #2f7a4a');
const SHIRT = pal('#17191c #17191c #20242a #eeeeea #eeeeea #dfe3e2 #2b3f66 #8c2430 #56606a #7f9bb0 #c9b48c #3d5a48 #c46a4a'), SUN = pal('#c98aa0 #7d95b8 #8d7fae #9fb0a6 #d0b7a0 #5f6f8c #b05f6a #6f7a80'), PANTS = pal('#22262c #22262c #2f3d55 #2f3d55 #4a4d50 #8d8168 #b9b2a0 #151617'), HAT = pal('#17191c #17191c #eceeee #b42423 #254f93 #8d9296 #d98aa2 #d9b23a #2f6f5a'), RAIN = pal('#2f63a8 #6f3f8f #2f8f6a #b83a3a #d8d25a #7fa8c8'), BOX = pal('#1f8f4a #e0702a #d8b52a #b52a2a');
export const SIZE = { bike: [1.85, .7], hatch: [3.7, 1.7], sedan: [4.42, 1.76], suv: [4.4, 1.86], mpv: [4.46, 1.82], van: [5.7, 2.02], bus: [9, 2.42], truck: [5.4, 1.8], taxi: [4.42, 1.76], taxi7: [4.46, 1.82], cart: [4.7, 1.45], cyclo: [2.3, 1.05] };
const FAR = { taxi: 'sedan', taxi7: 'mpv', cart: 'van', cyclo: 'hatch' };
export const farOf = kind => FAR[kind] ?? kind;

const data = (a, b, d, plate, dark) => { const f = new Float32Array(EXTRA); f.set(a, 0); f.set(b, 3); f.set(d, 6); f[11] = dark ? -1 : 0; f[12] = plate + .999; return f; };
// A record: m matrix, parts [[model, data]...], far data for the simplest grade.
export function dressBike(seed, parked, shower = 0) {
  const r = i => rnd(seed + i * 1.37), kind = r(1) < .3 ? 'city' : r(1) < .52 ? 'sport' : r(1) < .8 ? 'underbone' : r(1) < .91 ? 'retro' : 'electric', paint = pick(parked ? PARKED : PAINT, r(2)), plate = r(3) * 18 | 0;
  const v = { car: false, kind: 'bike', m: new Float32Array(16), parts: [[kind, data(paint, rgb('#c9ccce'), paint, plate, parked)]], far: null };
  if (parked) {
    const h = r(1);
    v.parts[0][0] = h < .45 ? 'city' : h < .69 ? 'sport' : 'underbone';
    // Vision, SH, Air Blade, Wave, Exciter proportions (width, height, length).
    v.scale = h < .32 ? [.96, .97, .97] : h < .45 ? [1, 1.09, 1.02] : h < .69 ? [1, 1, 1] : h < .91 ? [.94, .98, .98] : [1, 1.04, 1.03];
  }
  let shirt = paint, hat = paint;
  if (!parked) {
    const w = r(4), wet = r(5) < shower, who = wet ? 'poncho' : w < .4 ? 'tee' : w < .68 ? 'sun' : 'shorts'; shirt = wet ? pick(RAIN, r(6)) : who === 'sun' ? pick(SUN, r(6)) : pick(SHIRT, r(6)); hat = pick(HAT, r(8));
    const one = (n, s, p, h) => v.parts.push([n, data(s, p, h, 0)]); one(who, shirt, pick(PANTS, r(7)), hat);
    const x = r(9);
    if (x < .34) { const lady = r(10) < .55; one(lady ? 'pillion' : 'mate', lady ? pick(SUN, r(11)) : pick(SHIRT, r(11)), pick(PANTS, r(12)), pick(HAT, r(13))); if (r(14) < .28) one('child', pick(SUN, r(15)), pick(PANTS, r(16)), pick(HAT, r(17))); }
    else if (x < .43) one('box', pick(BOX, r(11)), rgb('#e9ebea'), hat);
    else if (x < .56) one('bags', shirt, pick(pal('#dfe5e6 #d84a3a #f0f0ea #6fa8c8'), r(11)), hat);
  }
  v.far = data(paint, shirt, hat, 0, parked); return v;
}
export function dressCar(kind, seed, parked) {
  const r = i => rnd(seed + i * 1.93), hire = kind.startsWith('taxi') || kind === 'bus' || kind === 'truck' || kind === 'van' && r(1) < .7;
  const paint = pick(kind.startsWith('taxi') ? TAXI : kind === 'van' ? VAN : kind === 'bus' ? BUS : kind === 'truck' ? TRUCK : kind === 'cart' ? CART : kind === 'cyclo' ? HOOD : CAR, r(2)), d = data(paint, paint, paint, hire ? 18 + (r(3) * 6 | 0) : r(3) * 18 | 0, parked);
  return { car: true, kind, m: new Float32Array(16), parts: [[kind, d]], far: d };
}
// Fill matrix m from [x, y, z, heading x, heading z, slope] and a lean to the right.
export function pose(m, p, lean) {
  const l = 1 / Math.sqrt(1 + p[5] * p[5]), fx = p[3] * l, fy = p[5] * l, fz = p[4] * l, c = Math.cos(lean), s = Math.sin(lean), rx = -p[4], rz = p[3];
  const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;       // right x forward
  m[0] = rx * c - ux * s; m[1] = -uy * s; m[2] = rz * c - uz * s; m[4] = ux * c + rx * s; m[5] = uy * c; m[6] = uz * c + rz * s; m[8] = -fx; m[9] = -fy; m[10] = -fz; m[12] = p[0]; m[13] = p[1]; m[14] = p[2]; m[15] = 1;
}
