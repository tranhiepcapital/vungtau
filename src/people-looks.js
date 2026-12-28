// Who somebody is: wardrobe, colours, prints, build. Clothing was matched in general to press photographs of the city:
// loose T-shirts and shorts, dark trousers, matching patterned sets, sun jackets with masks, rented blue sets on the beach.
import { OPT, TOOL } from './people-body.js';

export const hash = (n, k = 0) => { const v = Math.sin(n * 12.9898 + k * 78.233 + 1.7) * 43758.5453; return v - Math.floor(v); };
const hex = s => parseInt(s, 16), list = s => s.split(' ').map(hex), pick = (a, r) => a[Math.min(a.length - 1, r * a.length | 0)];
const bit = (...n) => n.reduce((v, k) => v + 2 ** OPT[k], 0);
export const tool = n => 2 ** TOOL[n];
const SKIN = list('d9a883 cf9b75 c48e68 b98260 a87251 e2b793 96633f'), HAIR = list('17120f 1c1512 241812 120e0d 33211a 4a2e20'), GREY = list('8d8984 a8a49e 6a6662 c2beb8');
const PLAIN = list('ece9e2 ece9e2 1e2024 1e2024 2a3550 7d8a94 b8443c d9cbb0 4f7a5c e0a13a 5d8fb5 c98a9c 6b4a3a 35616b 8f3340 e7d9d2 44505c');
const SHIRTS = list('eef0f0 eef0f0 dfe8f0 b9d0e4 c9d4dc 2c3a55 e9dfd0 7fa3bd 3a3f46'), PANTS = list('22262e 2b303a 3a3a3c 4a4338 1d2a44 5b5245'), DENIM = list('2f4763 47668a 1f2c40 6d8aa6'), SHORTS = list('22262e 4a5058 6a6048 8c7a5a 2a3a58 1e1e20 97938a');
const BRIGHT = list('b23a6b 7a3f8f 2f7f8c c4543f 3b5fa3 4f8a57 d08a9e 8a2f3d 1f5a5e c9a04a 5a4a8a'), SOFT = list('f2e8dc f0d5dc fbe9b8 e2ecf4 ffffff f4c9b0 d8ead8'), AODAI = list('f1f0ec f1f0ec c23a3f 6c86c8 d7859c e0b84c 7a4c9c 2f8f8a'), JACKET = list('d58aa2 8fa9c4 7c8f7c b7a6c9 5a6472 c7b8a2 44689a e2dcd2'), BAGS = list('1f2126 7a4a2c b23a3a e0d6c4 2f4f7f c98a4a d4582f f0c23c'), CAPS = list('1d1f24 ece8e0 a8322e 2c3f66 d9772b');
const TRUNK = list('16181c 1b2238 23303f 7a2020 1f4a5a 2b2b30'), SUIT = list('1a1c22 27345c 8f2f4a 2b6a78 5a3f7a'), BIKINI = list('1a1c22 27345c a8322e f0ede6 e0b030 2b7a80 d8705a'), RING = list('f0c828 e85a8a 3a9ad8 f07830 52b86a');

// kinds: man, woman, boy, girl, grandpa, grandma, pupil, seller, office, jogger, bather
export function dress(p, kind, seed) {
  const r = k => hash(seed, k), kid = kind === 'boy' || kind === 'girl' || kind === 'pupil', old = kind === 'grandpa' || kind === 'grandma', small = p.age === 'child' || kid;
  const fem = kind === 'woman' || kind === 'girl' || kind === 'grandma' || kind === 'seller' || (['pupil', 'office', 'jogger', 'bather'].includes(kind) && r(1) < .5);
  p.kind = kind; p.seed = r(30); p.fem = fem ? .85 + r(2) * .3 : 0; p.child = small;
  p.size = small ? .62 + r(3) * .22 : (fem ? 1.555 + r(3) * .085 : 1.63 + r(3) * .1) / 1.66 * (old ? .97 : 1);
  p.head = small ? 1.48 - (p.size - .62) * 1.35 : 1.02 + r(4) * .05;
  p.girth = small ? .004 : Math.max(-.004, (r(5) ** 2) * .032 - .005 + (old ? .006 : 0));
  p.skin = pick(SKIN, r(6)); p.hair = old ? pick(GREY, r(7)) : pick(HAIR, r(7) ** 1.6);
  const face = small ? (fem ? 6 : 7) : old ? (fem ? 2 : 5) : fem ? +(r(8) < .5) : 3 + +(r(8) < .5);
  let body = 'tee', opt = 0, top = pick(PLAIN, r(10)), pr = pick(SOFT, r(11)), bot = pick(SHORTS, r(12)), acc = pick(BAGS, r(13)), a = 0, b = 0;
  const q = r(9), h = r(14), hair = (...l) => { const o = l[Math.min(l.length - 1, h * l.length | 0)]; if (o) opt += bit(o); };
  if (kind === 'seller' || kind === 'grandma') {
    body = 'dobo'; top = bot = pick(BRIGHT, r(10)); a = b = [3, 6, 4, 3, 2][r(15) * 5 | 0]; hair('bun', 'tail', 'short'); if (r(16) < (kind === 'seller' ? .6 : .3)) opt += bit('nonla'); else if (r(16) > .85 && kind === 'grandma') opt += bit('sack');
  } else if (kind === 'pupil') {
    body = 'shirt'; top = 0xf1f2f2; bot = 0x1c2742; acc = 0xb81d1d; opt = bit('scarf', 'pack'); hair(...(fem ? ['tail', 'bob'] : ['short'])); a = 0;
  } else if (kind === 'office') {
    body = 'shirt'; top = pick(SHIRTS, r(10)); bot = pick(PANTS, r(12)); a = r(15) < .25 ? 5 : r(15) < .35 ? 2 : 0; hair(...(fem ? ['tail', 'bob'] : ['short'])); if (r(16) < .3) opt += bit('glasses');
  } else if (kind === 'grandpa') {
    body = q < .5 ? 'shirt' : 'tee'; top = pick(SHIRTS, r(10)); bot = pick(PANTS, r(12)); a = r(15) < .4 ? 2 : 0; hair('short'); if (r(16) < .3) opt += bit('cap');
  } else if (kind === 'jogger') {
    body = 'tee'; top = pick(BRIGHT, r(10)); bot = 0x1c1f26; a = r(15) < .4 ? 7 : 0; hair(fem ? 'tail' : 'short'); if (r(16) < .3) opt += bit('cap');
  } else if (kind === 'bather') {
    if (q < .3) { body = 'dobo'; top = bot = 0x2f62ae; pr = 0xe6eef6; a = b = 9; acc = 0xe88a1c; hair(fem ? 'tail' : 'short'); if (r(16) < .5) opt += bit('cap'); }   // rented matching sets
    else if (q < .5) { body = 'tee'; a = r(15) < .4 ? 7 : 0; hair(fem ? 'tail' : 'short'); }
    else if (fem && !small && r(21) < .35) { body = 'bikini'; top = bot = pick(BIKINI, r(10)); a = b = [0, 0, 3, 4][r(15) * 4 | 0]; hair('long', 'tail', 'bun', 'bob'); }
    else if (fem) { body = 'swim'; top = bot = pick(SUIT, r(10)); a = [0, 3, 6][r(15) * 3 | 0]; b = 0; hair('tail', 'bun', 'bob'); }
    else { body = 'trunks'; bot = pick(TRUNK, r(10)); b = r(15) < .25 ? 6 : 0; hair('short'); }
    acc = body === 'dobo' ? acc : pick(RING, r(13));
  } else if (fem) {
    if (small) { body = q < .45 ? 'dress' : 'tee'; top = pick(body === 'dress' ? BRIGHT : PLAIN, r(10)); a = body === 'dress' ? [3, 4, 0][r(15) * 3 | 0] : r(15) < .5 ? 7 : 1; hair('tail', 'bob'); }
    else if (q < .2) { body = 'dress'; top = r(17) < .5 ? pick(PLAIN, r(10)) : pick(BRIGHT, r(10)); a = [0, 3, 6, 4, 1][r(15) * 5 | 0]; hair('long', 'bob', 'tail'); if (r(16) < .5) opt += bit('tote'); }
    else if (q < .37) { body = 'jacket'; top = pick(JACKET, r(10)); bot = r(17) < .6 ? pick(DENIM, r(12)) : pick(PANTS, r(12)); b = r(17) < .6 ? 8 : 0; a = r(15) < .3 ? 4 : 0; hair('tail', 'long'); if (r(16) < .65) opt += bit('mask'); if (r(18) < .35) opt += bit('nonla'); }
    else if (q < .55) { body = 'dobo'; top = bot = pick(BRIGHT, r(10)); a = b = [3, 6, 4, 2][r(15) * 4 | 0]; hair('tail', 'bun'); if (r(16) < .35) opt += bit('sack'); }
    else if (q < .585) { body = 'aodai'; top = pick(AODAI, r(10)); a = r(15) < .4 ? 6 : 0; hair('long', 'bun'); if (r(16) < .35) opt += bit('nonla'); }
    else if (q < .74) { body = 'shirt'; top = pick(SHIRTS, r(10)); bot = r(17) < .5 ? pick(DENIM, r(12)) : pick(PANTS, r(12)); b = r(17) < .5 ? 8 : 0; a = r(15) < .3 ? 5 : 0; hair('tail', 'bob'); }
    else { a = [0, 0, 7, 1][r(15) * 4 | 0]; hair('tail', 'bob'); if (r(16) < .35) opt += bit('tote'); }
  } else {
    if (q < .26 && !small) { body = 'shirt'; top = pick(SHIRTS, r(10)); bot = r(17) < .5 ? pick(DENIM, r(12)) : pick(PANTS, r(12)); b = r(17) < .5 ? 8 : 0; a = [0, 0, 2, 5][r(15) * 4 | 0]; if (r(18) < .2) opt += bit('glasses'); }
    else if (q < .33 && !small) { body = 'jacket'; top = pick(PANTS, r(10)); bot = pick(DENIM, r(12)); b = 8; }
    else { a = [0, 0, 7, 7, 1, 2][r(15) * 6 | 0]; if (r(16) < .12) opt += bit('pack'); }
    hair('short'); if (r(19) < .18) { opt += bit('cap'); acc = pick(CAPS, r(13)); }
  }
  if (body !== 'dobo' && body !== 'aodai' && body !== 'jacket' && kind !== 'bather' && small && r(20) < .15) { opt += bit('cap'); acc = pick(CAPS, r(13)); }
  p.body = body; p.opt = opt; p.c0 = top; p.c1 = pr; p.c2 = bot; p.c3 = acc; p.print = a + b * 16 + face * 256; p.tool = 0;
  return p;
}
