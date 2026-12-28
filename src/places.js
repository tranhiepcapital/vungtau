// Real names on real houses: hands the entries of data/p/i_j.json to the walls of a plan.
import { ih, rn, TUBE, LOW, HOTEL, FRONT, unitSeed } from './facadePlan.js';
import { HOME, STOCK, LIVING, insideOf, colorsOf, SIGN_COLORS } from './facadeSigns.js';

export const HOTELIER = 7, BOARD_ONLY = 12;                 // trades: see scripts/place_names.mjs; from 12 on (schools, offices, pagodas) no shop front
export const houseKey = b => `${Math.round(b.cx * 10)},${Math.round(b.cz * 10)}`;
export const hasHotel = (data, key) => data?.houses?.[key]?.p?.some(p => p[2] === HOTELIER && /khách sạn|hotel|resort/i.test(p[4]));
// What the ground floor is: 5 open shop, 7 glazed shop, 6 lattice gate, 4 roller shutter, 0 an ordinary house
const OPEN = [.85, .5, .7, .9, .1, .1, .8, 0, .05, 0, .6, .1];
const front = (trade, us) => trade >= BOARD_ONLY ? 6 : rn(us, 10) < OPEN[trade] ? 5 : 7;
const shut = us => { const r = rn(us, 10); return r < .45 ? 0 : r < .8 ? 4 : 6; };      // nothing known here: no business is made up

// Distant sign silhouettes share the existing palette. The close view
// keeps the two measured colours on the sign itself.
function boardColor(s) {
  const diff = (a, b) => a ? [1, 3, 5].reduce((d, i) => d + (parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)) ** 2, 0) : 0;
  const d = SIGN_COLORS.map(([bg, fg]) => diff(s.bg, bg) + diff(s.fg, fg));
  return d.indexOf(Math.min(...d));
}

// Sets w.fronts[unit] = { what, goods, colors, signs: [{ text, trade, colors }] }, w.boards for large buildings, w.plates[] and b.hotel.
export function applyPlaces(plan, data) {
  for (const b of plan) {
    const h = data?.houses?.[houseKey(b)], W = b.walls[b.front];
    const house = b.type === TUBE || b.type === LOW;
    if (house && W.looks?.some(l => l?.ground) && W.road < 14 && W.len / W.units > 2.6) W.shop = true;      // a shop front was seen
    for (const [i, t, trade, , text] of h?.p ?? []) {
      const w = b.walls[i]; if (!w) continue; const sign = { text, trade, colors: colorsOf(text, trade) };
      if (w.strip) sign.colors = ({ 2: 12, 6: 3, 14: 13, 15: 16, 17: 11, 19: 10 })[sign.colors] ?? sign.colors;
      if (house) {
        if (w.kind !== FRONT) { w.kind = FRONT; w.units = Math.max(1, Math.round(w.len / 5)); } w.shop = true;
        const at = Math.min(w.units - 1, Math.floor(t * w.units)), F = w.fronts ??= [], u = [at, at + 1, at - 1].find(k => k >= 0 && k < w.units && !F[k]) ?? at;
        const f = F[F[at] && t * w.units % 1 === .5 ? at : u] ??= { signs: [] }; if (f.signs.length < 2) f.signs.push(sign);
      } else { sign.t = t; (w.boards ??= []).push(sign); }
      if (trade === HOTELIER) b.hotel ??= sign;
    }
    for (const wall of b.walls) wall.looks?.forEach((l, u) => {
      if (!l?.hand) return;
      if (house && (l.awning || l.board || l.fence)) wall.shop = true;
      if (!l.board) return;
      const q = { ...l.board, colors: boardColor(l.board), t: (u + .5) / wall.units };
      if (house) (wall.fronts ??= [])[u] = { signs: [q] };
      else (wall.boards ??= []).push(q);
    });
    for (const [i, t, text] of h?.n ?? []) { const w = b.walls[i]; if (w) (w.plates ??= []).push([t, text]); }
    for (const w of b.walls) {
      if (house && w.shop) { w.fronts ??= []; for (let u = 0; u < w.units; u++) { const us = unitSeed(w, u), f = w.fronts[u] ??= { signs: [] }, s = f.signs[0]; const seen = w.looks?.[u]; f.what = seen?.hand && seen.ground != null ? seen.ground : seen?.ground || (s ? front(s.trade, us) : seen?.ground ?? shut(us)); if (seen?.sign >= 0) for (const q of f.signs) q.colors = seen.sign; f.goods = s ? insideOf(s.text, s.trade, !!s.where) : [HOME, LIVING, STOCK][Math.floor(rn(us, 93) * 3)]; f.colors = s?.colors ?? -1; } }
      else if (!house && w.kind === FRONT && (b.type === HOTEL || w.looks?.some(l => l?.board && [5, 7].includes(l.ground)))) {
        // A street-level tenant can differ from the hotel or tower above it.
        // Leave its lettering on w.boards so it is still drawn only once.
        const common = w.boards?.every(q => q.trade === w.boards[0].trade && q.trade < BOARD_ONLY) ? w.boards[0].trade : HOTELIER;
        w.fronts = Array.from({ length: w.units }, (_, u) => {
          const l = w.looks?.[u], s = l?.board;
          if (s && [5, 7].includes(l.ground)) return { signs: [], what: l.ground, goods: insideOf(s.text, s.trade, true), colors: -1 };
          const what = b.type !== HOTEL ? 0 : w.boards || b.hotel ? 7 : w === b.walls[b.front] ? 4 : 1;
          return { signs: [], what, goods: b.type === HOTEL ? common : HOTELIER, colors: -1 };
        });
      }
    }
  }
  shadeBetweenShops(plan);
}

// Borrow a cloth or trim colour only between aligned readings on the same
// pavement. No tenant, trade, address or opening is inferred from a neighbour.
function shadeBetweenShops(plan) {
  const shops = [], gaps = [];
  for (const b of plan) for (const w of b.walls) {
    if (!w.strip || w.kind !== FRONT || w.road < 1.3) continue;
    for (let u = 0; u < w.units; u++) {
      const seen = w.looks?.[u], s = (u + .5) * w.len / w.units;
      const p = { w, u, x: w.a[0] + w.tx * s, z: w.a[1] + w.tz * s };
      if (seen?.hand && (seen.awning || seen.board)) shops.push({ ...p, shade: seen.awning || seen.trim || seen.board.bg });
      else if (w.shop && !seen?.hand && !w.fronts?.[u]?.signs.length) gaps.push(p);
    }
  }
  for (const { w, u, x, z } of gaps) {
    let left, right;
    for (const p of shops) {
      if (p.w.strip !== w.strip || p.w.nx * w.nx + p.w.nz * w.nz < .86) continue;
      const dx = p.x - x, dz = p.z - z, d = dx * w.tx + dz * w.tz;
      if (Math.abs(d) > 26 || Math.abs(dx * w.nx + dz * w.nz) > 5) continue;
      if (d < 0 && (!left || d > left.d)) left = { d, shade: p.shade };
      if (d > 0 && (!right || d < right.d)) right = { d, shade: p.shade };
    }
    if (left && right) (w.shade ??= [])[u] = (-left.d < right.d ? left : right).shade;
  }
}
