// Finding a street or a known place by name, where to stand there, and links that hold a view. No page in here: scripts/test-search.mjs runs it in node.
const { hypot, abs, min, max, round, atan2, PI } = Math;

// ---- names as people type them: no marks, no capitals, dates in one form, i and y alike at the end of a word
const DATES = [[/(^| )(?:ba muoi|30) (?:thang )?(?:tu|4)(?= |$)|(^| )30\/0?4(?= |$)/g, '30 thang 4'], [/(^| )(?:ba|0?3) thang (?:hai|0?2)(?= |$)|(^| )0?3\/0?2(?= |$)/g, '3 thang 2'], [/(^| )(?:hai|0?2) thang (?:chin|0?9)(?= |$)|(^| )0?2\/0?9(?= |$)/g, '2 thang 9'], [/^(duong )?0?3 0?2$/, '3 thang 2'], [/^(duong )?0?2 0?9$/, '2 thang 9']];
export function fold(s) {
  let k = (s ?? '').replace(/[đĐ]/g, 'd').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9/]+/g, ' ').replace(/\/+(?= |$)|(^| )\/+/g, ' ').replace(/ +/g, ' ').trim();
  for (const [a, b] of DATES) k = k.replace(a, (_, p, q) => (p ?? q ?? '') + b);
  return k.replace(/\bphan chau trinh\b/, 'phan chu trinh').replace(/([bcdghklmnpqrstvx])y\b/g, '$1i');
}
// The word for "street" goes, the family name Dương stays.
const bare = s => s.replace(/(^|\s)đường(?=\s)/giu, '$1');
const tidy = s => { s = s.normalize('NFC').replace(/^name=/, '').replace(/\s+/g, ' ').trim(); return /^\p{Ll}/u.test(s) ? /^hẻm/u.test(s) ? `H${s.slice(1)}` : `Đường ${s}` : s; };
// What was typed, then the same without a leading "đường", "phố", "đ."
const forms = q => { const k = fold(q), l = [k], m = k.match(/^(?:duong|pho|d) (.+)$/); if (m) l.push(fold(m[1])); return l.filter(Boolean); };

function closeness(key, q) {                               // 0 the very name ... 5 the letters without spaces; Infinity: no
  if (key === q) return 0;
  if (key.startsWith(q)) return key[q.length] === ' ' ? 1 : 2;
  if (` ${key}`.includes(` ${q}`)) return 3;
  const words = key.split(' ');
  if (q.split(' ').every(t => words.some(w => w.startsWith(t)))) return 4;
  const tight = q.replaceAll(' ', ''), all = key.replaceAll(' ', ''); if (tight.length < 4) return Infinity;
  return all === tight ? .5 : all.startsWith(tight) ? 2.5 : all.includes(tight) ? 5 : Infinity;
}
// "highlands le loi": some words of the name, the rest from the street it stands on
const onStreet = (e, q) => { const l = q.split(' '); if (l.length < 2 || !e.on) return false; const has = (k, t) => ` ${k}`.includes(` ${t}`); return l.every(t => has(e.keys[0], t) || has(e.on, t)) && l.some(t => t.length > 1 && !has(e.on, t)); };
// With marks, each word's tone last, so that "thuỳ" and "thùy" are one
const toned = s => s.normalize('NFD').toLowerCase().split(/\s+/).map(w => w.replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '') + (w.match(/[\u0300\u0301\u0303\u0309\u0323]/)?.[0] ?? '')).join(' ').trim();
export const streetTitle = n => (n = tidy(n), /^(đường|hẻm|hem|hảm|ngõ|vòng|bùng|cầu|đê|bờ|đồi)(?![\p{L}\p{M}])/iu.test(n) ? n : `Đường ${n}`);

// ---- the list. names, of: public/data/p/streets.json; roads: world.json; file: public/data/search.json; known: [{ name, ... }] landmarks of the page
const lengthOf = p => { let l = 0; for (let i = 2; i < p.length; i += 2) l += hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]); return l; };
const APART = 1000;                                       // metres between two streets that only share their name ("Đường số 5")
export function makeIndex({ streets: names, roads: of }, roads, file, known = []) {
  const by = new Map(), all = [];
  of.forEach((n, i) => {
    if (n < 0 || !roads[i]) return;
    const name = tidy(names[n]), key = fold(bare(name)), p = roads[i][2]; let box = [1e9, 1e9, -1e9, -1e9];
    for (let k = 0; k < p.length; k += 2) box = [min(box[0], p[k]), min(box[1], p[k + 1]), max(box[2], p[k]), max(box[3], p[k + 1])];
    const l = by.get(key) ?? by.set(key, []).get(key), mine = { name, key, ids: [i], length: lengthOf(p), boxes: [box] };
    const near = l.filter(s => s.boxes.some(b => hypot(max(b[0] - box[2], box[0] - b[2], 0), max(b[1] - box[3], box[1] - b[3], 0)) < APART));
    for (const s of near) { mine.name = s.name; mine.ids.push(...s.ids); mine.boxes.push(...s.boxes); mine.length += s.length; l.splice(l.indexOf(s), 1); }
    l.push(mine);
  });
  for (const l of by.values()) for (const s of l) {
    const alley = /^h[eẻả]m/iu.test(s.name); s.ids.sort((a, b) => a - b);
    const e = { kind: 'street', name: s.name, ids: s.ids, length: s.length, keys: alley ? [s.key, s.key.replace(/^hem ?/, '')] : [s.key], add: alley ? .5 : 0, note: alley ? 'Hẻm' : 'Đường' };
    if (l.length > 1) { const n = neighbour(roads, of, s.ids); if (n >= 0) e.note += `, gần ${tidy(names[n])}`; }
    all.push(e);
  }
  for (const k of known) all.push({ kind: 'known', keys: [fold(k.name)], add: .3, length: 0, note: 'Chỗ quen', ...k });
  const f = file?.places ?? [], ours = new Set(known.map(k => fold(k.name)));
  for (let i = 0; i < f.length; i += 5) {                  // street: its number, below -1 one that is only near, -1 none
    if (ours.has(fold(f[i]))) continue;
    const s = f[i + 4], on = s === -1 ? null : streetTitle(file.streets[s < 0 ? -s - 2 : s]);
    all.push({ kind: 'place', name: f[i], x: f[i + 1] / 10, z: f[i + 2] / 10, facing: f[i + 3] * PI / 180, keys: [fold(f[i])], on: on && fold(bare(on)), add: .6, length: 0, note: !on ? 'Chỗ quen' : s < 0 ? `Gần ${on[0].toLowerCase()}${on.slice(1)}` : on });
  }
  return all;
}
function neighbour(roads, of, ids) {                       // the nearest big street of another name
  const p = roads[ids[0]][2], own = of[ids[0]]; let best = 1e9, name = -1;
  roads.forEach(([cls, , q], i) => { if (of[i] < 0 || of[i] === own || !/^(primary|secondary|tertiary|trunk)$/.test(cls)) return; for (let k = 0; k < q.length; k += 2) { const d = hypot(q[k] - p[0], q[k + 1] - p[1]); if (d < best) { best = d; name = of[i]; } } });
  return name;
}
export function find(index, text, limit = 30) {
  const qs = forms(text), typed = toned(text.trim().replace(/^đường\s+(?=\S)/iu, '')), marked = /[^\x00-\x7f]/.test(typed); if (!qs.length) return [];
  const hits = [];
  for (const e of index) {
    let s = Infinity; qs.forEach((q, n) => { if (n && e.kind !== 'street') return; for (const k of e.keys) s = min(s, closeness(k, q) + n * .1); if (onStreet(e, q)) s = min(s, 3.2); });
    if (s < Infinity) hits.push([s + e.add - (marked && s < 9 && toned(e.name).includes(typed) ? .7 : 0), e]);
  }
  return hits.sort((a, b) => a[0] - b[0] || b[1].length - a[1].length || a[1].name.length - b[1].name.length || (a[1].name < b[1].name ? -1 : a[1].name > b[1].name ? 1 : 0)).slice(0, limit).map(h => h[1]);
}

// ---- where to stand. A stop: { x, z } on the middle line of road `id`, (ex, ez) the way the line runs
function* along(roads, id, gap) {
  const p = roads[id][2];
  for (let i = 2; i < p.length; i += 2) {
    const ex = p[i] - p[i - 2], ez = p[i + 1] - p[i - 1], l = hypot(ex, ez), n = Math.ceil(l / gap); if (!l) continue;
    for (let k = 0; k < n; k++) { const t = (k + .5) / n; yield { id, x: p[i - 2] + ex * t, z: p[i - 1] + ez * t, ex: ex / l, ez: ez / l }; }
  }
}
function offLine(p, x, z) { let d = 1e9; for (let i = 2; i < p.length; i += 2) { const ex = p[i] - p[i - 2], ez = p[i + 1] - p[i - 1], t = max(0, min(1, ((x - p[i - 2]) * ex + (z - p[i - 1]) * ez) / (ex * ex + ez * ez || 1))); d = min(d, hypot(p[i - 2] + ex * t - x, p[i - 1] + ez * t - z)); } return d; }
// The middle of a street first, junctions last.
export function streetStops(roads, ids) {
  let X = 0, Z = 0, W = 0; const l = [], own = new Set(ids);
  for (const id of ids) for (const s of along(roads, id, 8)) { l.push(s); X += s.x; Z += s.z; W++; }
  const from = s => hypot(s.x - X / W, s.z - Z / W), near = l.sort((a, b) => from(a) - from(b)).slice(0, 160); if (!near.length) return near;
  const R = from(near.at(-1)) + 40, others = roads.filter(([, w, p], i) => w >= 5 && !own.has(i) && offLine(p, X / W, Z / W) < R);
  for (const s of near) s.busy = others.some(([, w, p]) => offLine(p, s.x, s.z) < w / 2 + 12);
  return [...near.filter(s => !s.busy), ...near.filter(s => s.busy)];
}
// In front of a door that looks along `facing` (0 north, clockwise): on the street before it, `back` metres short of it, door on the right where one may choose.
export function doorStops(roads, { x, z, facing = null }, { back = 9, reach = 90, least = 3 } = {}) {
  const l = [], nx = facing == null ? 0 : Math.sin(facing), nz = facing == null ? 0 : -Math.cos(facing);
  roads.forEach(([cls, w, p], id) => {
    if (w < least || /^(footway|path|steps|track|pedestrian)$/.test(cls)) return;
    for (let i = 2; i < p.length; i += 2) {
      const ex = p[i] - p[i - 2], ez = p[i + 1] - p[i - 1], L = hypot(ex, ez); if (!L) continue;
      const t = max(0, min(1, ((x - p[i - 2]) * ex + (z - p[i - 1]) * ez) / L / L)), dx = p[i - 2] + ex * t - x, dz = p[i - 1] + ez * t - z, d = hypot(dx, dz); if (d > reach) continue;
      const u = ex / L, v = ez / L, side = u * -dz + v * dx > 0 ? 1 : -1;       // 1: the door is on the right hand of the line
      l.push({ id, i, x: x + dx, z: z + dz, ex: u, ez: v, side, cost: max(0, d - w / 2) + (facing != null && dx * nx + dz * nz < d * .5 ? 25 : 0) });
    }
  });
  l.sort((a, b) => a.cost - b.cost); return l.filter(s => s.cost < l[0].cost + 12).slice(0, 12).map(s => ({ ...s, before: way => step(roads[s.id][2], s, -way * back) }));
}
function step(p, s, d) {                                   // from stop s along its own line, d metres; stays 1 m inside its ends
  let i = s.i, x = s.x, z = s.z, left = abs(d); const f = d < 0 ? -1 : 1;
  for (;;) {
    const a = f > 0 ? i : i - 2, l = hypot(p[a] - x, p[a + 1] - z);
    if (l >= left || (f > 0 ? i + 2 >= p.length : i - 4 < 0)) { const k = l ? min(left, max(0, l - 1)) / l : 0; x += (p[a] - x) * k; z += (p[a + 1] - z) * k; break; }
    left -= l; x = p[a]; z = p[a + 1]; i += 2 * f;
  }
  const ex = p[i] - p[i - 2], ez = p[i + 1] - p[i - 1], l = hypot(ex, ez) || 1; return { ...s, i, x, z, ex: ex / l, ez: ez / l };
}

// ---- a view as text: "xe" and "sau" riding, through the eyes or from behind: x, y, z, heading, looking to, looking up; "bay" flying: camera, then what it looks at.
// Metres of the city and degrees, joined by _ because messengers cut links at commas.
const DEG = 180 / PI, num = (v, k = 10) => `${round(v * k) / k || 0}`;
export function writeView(v) {
  return (v.kind === 'bay' ? ['bay', ...v.camera.map(a => num(a)), ...v.target.map(a => num(a))] : [v.kind, num(v.x), num(v.y), num(v.z), ...[v.heading, v.yaw].map(a => num(atan2(Math.sin(a), Math.cos(a)) * DEG)), num(v.pitch * DEG)]).join('_');
}
export function readView(text, { x0, z0, nx, nz, step: s }) {   // null for anything that is no place in town
  const [kind, ...raw] = (text ?? '').split('_'); if (raw.length !== 6 || !raw.every(t => /^-?\d{1,5}(\.\d{1,3})?$/.test(t))) return null;
  const n = raw.map(Number), town = (x, z) => x > x0 + 3 && z > z0 + 3 && x < x0 + (nx - 1) * s - 3 && z < z0 + (nz - 1) * s - 3;
  if (kind === 'bay') { const d = hypot(n[0] - n[3], n[1] - n[4], n[2] - n[5]); return town(n[3], n[5]) && n[1] > -5 && n[4] > -50 && n[4] < 500 && d >= 2.5 && d <= 13500 ? { kind, camera: n.slice(0, 3), target: n.slice(3) } : null; }
  if (kind !== 'xe' && kind !== 'sau' || !town(n[0], n[2]) || n[1] < -10 || n[1] > 400 || abs(n[3]) > 360 || abs(n[4]) > 360 || abs(n[5]) > 84) return null;
  return { kind, x: n[0], y: n[1], z: n[2], heading: n[3] / DEG, yaw: n[4] / DEG, pitch: n[5] / DEG };
}
