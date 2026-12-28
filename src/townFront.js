// Visual treatment only, after the survey and address passes. Tree access,
// pavement reservations, roof heights and the footprints stay as mapped.
import { VILLA, HOTEL, rn, unitSeed } from './facadePlan.js';
import { STOCK, COUNTERS, FURNITURE } from './facadeSigns.js';

// Limewash, cool greys and cream dominate. Blue, mint, ochre and
// terracotta are accents. Keep the same indices on trim and plaster.
export const TOWN_PAINT = ['#efece6', '#e6e9e6', '#d1d6d4', '#f3f1eb', '#c8c5bd', '#adbac0',
  '#e8dfca', '#f1e1be', '#dfc393', '#e1bd69', '#d59470', '#c78578',
  '#a3c8da', '#739cad', '#b4d6cc', '#79b7ac', '#e2c3bf', '#a5a69f',
  '#e0e5e4', '#91ab96', '#e8e6df', '#dbded8', '#d1cbbe', '#f2f1ee'];

// Cumulative shares for unlabelled doors: open, glass, shutter, folding,
// courtyard gate, then ordinary house. Named shops already account for
// about a quarter of main-road doors. In the hand sample 2016/3578
// main-road fronts were open or glazed. Smaller streets use the photo
// transect (9/21 residential, 1/8 lanes), with fewer signs in lanes.
const interiors = [2, COUNTERS, STOCK, 2, FURNITURE, COUNTERS];
const lanes = [.09, .11, .25, .59, .91];
const local = [.28, .40, .52, .72, .95];
const main = [.40, .49, .68, .78, .96];
const byStreet = [lanes, local, main];

export function dressHouses(plan) {
  for (const b of plan) {
    if (b.id >= 1e6 || b.type > HOTEL || b.coastal || b.walls.some(w => w.looks?.some(l => l?.hand))) continue;
    const w = b.walls[b.front];
    b.town = true;
    if (b.type >= VILLA || !w.shop || w.shut || w.len / w.units > 12) continue;
    const street = w.minor ? 0 : w.main ? 2 : 1, cut = byStreet[street];
    for (let u = 0; u < w.units; u++) {
      const f = w.fronts[u], us = unitSeed(w, u);
      if (f.signs.length || w.looks?.[u]?.ground != null) continue;
      const r = rn(us, 10);
      f.what = r < cut[0] ? 5 : r < cut[1] ? 7 : r < cut[2] ? 4 : r < cut[4] ? 6 : 0;
      const open = r < cut[1];
      if (open) f.goods = interiors[Math.floor(rn(us, 93) * interiors.length)];
      if (r >= cut[3] && r < cut[4]) f.yard = true;
      if (open && w.road > .35 && rn(us, 113) < (street ? .77 : .56))
        f.panel = 1 + Math.floor(rn(us, 114) * 8);
      f.shade = w.road > .95 && w.gf > 2.9 && rn(us, 14) < (open ? .90 : street ? .29 : .17);
    }
  }
  return plan;
}
