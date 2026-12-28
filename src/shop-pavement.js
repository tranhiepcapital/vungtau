import { arrangement, frontage } from './pavement-sample.js';
import { hash } from './props-hash.js';
import { boardAt } from './props-atlas.js';
import { BIKES, GARAGE, STOCK, insideOf } from './facadeSigns.js';

const SHADE = ['#256044', '#a5293d', '#d14956', '#29669c', '#e3cba3'];

const CLUTTER = new Set(['bonsai', 'bougainvillea', 'herbs', 'shrine', 'parasol', 'cart', 'water', 'crates', 'board']);      // left out along a `plain` street

// One layout per actual facade unit, using the same space reservations as the poles.
// Work across the tile boundary too. Only the tile containing each centre emits it.
export function shopPavement(fronts, { far, road, clear, put, reserve, height, ramp, title = () => null, plain = () => false, meals = [] }) {
  const bikes = [], rows = [];
  for (const b of fronts) for (const w of b.walls) {
    if (w.shut || !w.fronts && !w.boards && !w.looks && w !== b.walls[b.front]) continue;
    const width = w.len / w.units;
    if (width < 2.6 || width > 38) continue;
    for (let i = 0; i < w.units; i++) {
      const u = (i + .5) * width, x = w.a[0] + w.tx * u, z = w.a[1] + w.tz * u;
      if (far(x, z, 20)) continue;
      const f = w.fronts?.[i], seen = w.looks?.[i], sign = seen?.board ?? f?.signs[0] ?? w.boards?.find(s => Math.floor(s.t * w.units) === i);
      // A footpath or a side lane may be closer than the street the shop
      // faces. Ignore those only for alignment, never for clearance.
      const q = road(x + w.nx, z + w.nz, -1, w), dx = q.x - x, dz = q.z - z;
      if (q.w < 3.5 || q.d < -.15 || q.d > (seen?.hand || sign ? 14 : 8) || dx * w.nx + dz * w.nz < .8 * Math.hypot(dx, dz)) continue;
      const what = seen?.hand ? seen.ground ?? f?.what : f?.what ?? seen?.ground;
      const trade = f?.signs[0] ? f.goods : sign ? insideOf(sign.text, sign.trade, !!sign.where) : f?.goods;
      if (seen?.fence) continue;
      rows.push({ street: title(q.id), bare: plain(q.id), awning: seen?.awning, x, z, w, width, what, trade, sign, deep: q.d + 1, wide: q.w >= 8 });
    }
  }
  // Tile neighbours arrive in different orders. Give signed shops first choice.
  rows.sort((a, b) => !!b.sign - !!a.sign || a.x - b.x || a.z - b.z);
  for (const { street, bare, awning, x, z, w, width, what, trade, sign, deep, wide } of rows) {
    const { nx, nz, tx, tz } = w, half = width / 2, rand = i => hash(x, z, i), h = rand(0), side = rand(1) < .5 ? -1 : 1;
    const open = what === 5 || what === 7, food = trade === 0 || trade === 1, repair = trade === BIKES || trade === GARAGE;
    const fruit = /trái cây|hoa quả/iu.test(sign?.text);
    const grocery = trade === 2 || trade === 3 || fruit;
    const rates = frontage(!open ? 'home' : food ? 'meals' : repair ? 'repair' : grocery ? 'grocery' : 'shop', street);
    const point = (a, d) => [x + tx * a + nx * d, z + tz * a + nz * d];
    const edge = r => Math.min(half - r - .06, 3.25);
    const stand = (kind, a, d, r, opt = {}, turn = 0) => {
      if (bare && CLUTTER.has(kind)) return false;
      if (d < r || Math.abs(a) < r + .52 || Math.abs(a) + r > half) return false;
      const [X, Z] = point(a, d);
      if (!clear(X, Z, r, r + .09, r + .1)) return false;
      put(kind, X, Z, nx * Math.cos(turn) + tx * Math.sin(turn), nz * Math.cos(turn) + tz * Math.sin(turn), { r, ...opt });
      return true;
    };
    if (rand(3) < (wide ? .11 : .08) && w.H > 4.5 && deep > 1.2)
      put('flag', ...point(side * edge(.35), .03), nx, nz, { y: height(x, z) + 3.2, own: false });
    if (what === 4) continue;
    if (rand(5) < (open ? .63 : .29) && deep > 1.4 && clear(...point(0, deep - .68), .54, .14, .64))
      ramp(x, z, nx, nz, deep, half);
    if (!open) {
      if (h < rates.pot) stand(h < .12 ? 'bougainvillea' : 'bonsai', side * edge(.46), .58, .46, { s: .82 }, h * 5);
      if (h < rates.pot * .5) stand('herbs', -side * edge(.54), .62, .54, { s: .83 });
      continue;
    }

    // Fit the display on one side. A second row can stand further out on a broad pavement.
    const known = arrangement(x, z, trade);
    const gasShop = /\bgas\b/i.test(sign?.text);
    if (what === 5 && !gasShop && (trade === 4 || trade === 6 || trade === STOCK) && width > 4)
      for (let a = .85; a < half; a += .45) reserve(...point(-a, .55), .49);
    if (food) {
      // Try beyond the awning. The canopy needs more room than the pole.
      const shade = (known ? known.shade : rand(6) < rates.shade * 2.8) && deep > (awning ? 4.65 : 3.1) && half > 1.75;
      const a = side * (known?.shade ? 1.82 : edge(1.14)), d = Math.min(deep - 1.25, 3.65);
      if (shade && clear(...point(a, d), 1.14, 1.23, 1.24))
        stand('parasol', a, d, .24, { tint: known?.shade ?? SHADE[rand(10) * SHADE.length | 0], s: .86 });
      const tint = rand(8) < .54 ? '#c72321' : '#1955b7';
      const cart = !known?.table && trade === 0 && rand(7) < .62 && stand('cart', side * edge(.79), .95, .79, { s: .89 });
      const table = d => stand('set', side * edge(.75), d, .75, { tint, s: .83 }, h - .5);
      const seated = table(cart ? 2.55 : .96) || table(cart ? 3.7 : 2.3);
      if (!cart && !seated) stand('stack', side * edge(.52), .65, .52, { tint, s: .8 });
      if (!cart && seated && rand(9) < .48) table(2.52);
    } else if (repair) stand('tyres', side * edge(.38), .52, .38);
    else if (grocery || gasShop) {
      const gas = gasShop || trade === 2 && h < .21;
      stand(gas ? 'gas' : 'water', side * edge(.57), .72, .57);
      stand('crates', side * edge(.68), 2.02, .68, { s: .72 }, side * .12);
      // Leave room for the canopy beyond the stack of crates, even at a tree pit.
      if (deep > 5.3 && half > 1.85 && rand(6) < rates.shade) {
        for (const a of [side * edge(1.2), -side * edge(1.2)]) {
          if (!clear(...point(a, 4.05), 1.14, 1.18, 1.24)) continue;
          stand('parasol', a, 4.05, .26, { tint: SHADE[rand(10) * SHADE.length | 0], s: .86 });
          stand('crates', a, 3.11, .55, { s: .56 }, -side * .2);
          break;
        }
      }
    } else if (w.strip && sign && trade === STOCK && deep > 2.4) {
      stand('crates', edge(.58), .78, .58, { s: .62 }, .14);
    } else if (rand(12) < .18) stand('shrine', side * edge(.32), .42, .32, { s: .85 });

    if (known?.pots || rand(25) < rates.pot)
      stand('bonsai', -side * edge(.46), .58, .46, { s: .82 }, h * 5);
    if (known?.pots) {
      stand('bougainvillea', -side * edge(.55), 1.7, .55, { s: .8 });
      stand('herbs', -side * edge(.54), 2.85, .54, { s: .8 });
    }
    if (!known && (food || repair || grocery) && rand(4) < rates.board * 2.3) {
      const data = boardAt(repair ? 1 : trade === 1 ? 2 : grocery ? fruit ? 4 : trade === 3 ? 5 : 3 : 0);
      for (const s of [side, -side])
        if (stand('board', s * edge(.43), Math.min(deep - .61, 4.2), .43, { data }, -s * .42)) break;
    }

    // Three overlapping discs along a scooter keep its ends clear, without
    // reserving the whole row (there may be a tree or a pole in the middle).
    // Aim for the observed row density before rejecting obstructed places.
    // Food counts are for daylight; allow extra seats and bikes at mealtimes.
    const expected = rates.bikes * Math.min(width, 15) / 10 * (food ? 2.1 : repair ? 1.85 : sign ? 1.48 : .55);
    const want = known?.bikes ?? Math.floor(expected + (w.strip && sign ? .85 : 0) + rand(11)), slant = rand(14) < .5 ? -1 : 1;
    // Turn straighter on a narrow frontage, keeping a metre through the middle.
    const tilt = Math.min(.14 + rand(15) * .35 + (rand(15) > .75 ? .21 : 0), Math.max(.14, (half - 1.4) / 1.25));
    let count = 0;
    for (const s of [-side, side]) for (let i = 0; i < 6 && count < want; i++) {
      const turn = slant * (tilt + (rand(16 + i) - .5) * .07);
      const span = .4 + .62 * Math.abs(Math.sin(turn));
      const a = s * (Math.min(half - span - .015, 6) - i * (.9 / Math.cos(tilt)));
      if (s * a < .52 + span) break;
      const hx = nx * Math.cos(turn) + tx * Math.sin(turn), hz = nz * Math.cos(turn) + tz * Math.sin(turn);
      // On deep plots the first rank may be occupied by a stall or shop stock.
      for (const base of [1.13, 2.65, 3.85]) {
        if (base > deep - .87) break;
        const [X, Z] = point(a, base + rand(30 + i) * .09);
        const spots = [-.62, 0, .62].map(t => [X + t * hx, Z + t * hz]);
        if (!spots.every(([u, v]) => clear(u, v, .4, .51, .49) && Math.abs(height(u, v) - height(X, Z)) < .13)) continue;
        for (const [u, v] of spots) reserve(u, v, .4);
        const dir = rand(40 + i) < .77 ? -1 : 1;
        if (!far(X, Z, 0)) {
          if (food) meals.push(bikes.length);
          bikes.push(X, Z, dir * hx, dir * hz, hash(X, Z) * 1000);
        }
        count++;
        break;
      }
    }
  }
  return bikes;
}
