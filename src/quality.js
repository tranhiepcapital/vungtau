// How much picture this machine can carry: three levels, and a finer lever inside each of them, the number of pixels.
// `Q` holds the numbers of the level in use and is read every time they are needed, so a change reaches every part within a second.
// What is made once (texture sizes, room for instances) follows `BORN`, the level the page was opened with.
import * as THREE from 'three';

export const LEVELS = {                                  // pairs [riding, from the air]
  full: { n: 0, name: 'full', ratio: 1.75, least: .8, shadows: 3, map: [3072, 3072, 3072], taps: 12, soft: [2.2, 1.7, 1.4], rings: [1.15, 7], due: [1, 3, 90], post: true, idle: 0, workers: 2,
    shell: [1300, 3000], near: 150, tops: 500, boxes: null, trees: [3600, 15000], leaf: [38, 150], plants: 50, street: [800, 700], kerbs: 300, props: 1, wires: [210, 900], posts: [100, 150, 2200, 3400], cables: true,
    cars: 250, carsNear: 290, carsParked: 250, carsAir: 750, carGrade: [28, 92], carsFar: 1, people: 560, walkers: 230, crowd: 165, crowdAir: .9, body: [13, 42], land: [1100, 2600], khu5: [800, 1700, 300], site: [700, 1500, 220], coast: null },
  middle: { n: 1, name: 'middle', ratio: 1.45, least: .75, shadows: 3, map: [2048, 2048, 2048], taps: 8, soft: [2.0, 1.6, 1.3], rings: [1.25, 6.5], due: [2, 4, 90], post: true, idle: 30, workers: 2,
    shell: [600, 1100], near: 90, tops: 260, boxes: [1600, 3800], few: .15, trees: [1400, 6000], leaf: [24, 95], plants: 26, street: [420, 420], kerbs: 130, props: .6, wires: [130, 380], posts: [60, 95, 600, 900], cables: false,
    cars: 110, carsNear: 170, carsParked: 130, carsAir: 400, carGrade: [14, 55], carsFar: .4, people: 190, walkers: 80, crowd: 110, crowdAir: .5, body: [7, 26], land: [500, 1500], khu5: [450, 1100, 170], site: [400, 900, 120], coast: [700, 2200] },
  light: { n: 2, name: 'light', ratio: 1, least: .6, shadows: 2, map: [1024, 1536], taps: 1, soft: [1, 1], rings: [1.5], due: [10, 0], post: false, idle: 30, workers: 1,
    shell: [260, 420], near: 55, tops: 130, boxes: [560, 1400], few: .08, trees: [700, 2200], leaf: [6, 32], plants: 0, street: [320, 300], kerbs: 70, props: .42, wires: [90, 230], posts: [45, 70, 300, 420], cables: false,
    cars: 50, carsNear: 120, carsParked: 90, carsAir: 0, carGrade: [0, 26], carsFar: .16, people: 80, walkers: 34, crowd: 75, crowdAir: .25, body: [0, 14], land: [40, 450], khu5: [350, 700, 90], site: [300, 650, 50], coast: [260, 1100] },
};
export const changed = [];                              // called after every change of level
const NAMES = ['full', 'middle', 'light'], KEY = 'vt3d.hinh', q = new URLSearchParams(location.search);
export const touch = matchMedia('(pointer: coarse)').matches;

function card() {                                        // name of the graphics chip, as far as the browser tells it
  try { const gl = document.createElement('canvas').getContext('webgl2'); if (!gl) return ''; const x = gl.getExtension('WEBGL_debug_renderer_info'), s = String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); gl.getExtension('WEBGL_lose_context')?.loseContext(); return s; } catch { return ''; }
}
// Only a first guess: the measured frames decide afterwards. When in doubt it guesses low, for a poor picture that moves beats a fine one that stands still.
export function guess(s = card(), cores = navigator.hardwareConcurrency || 4, memory = navigator.deviceMemory || 0, pixels = innerWidth * innerHeight * Math.min(devicePixelRatio, 1.75) ** 2, finger = touch) {
  if (/swiftshader|llvmpipe|software|basic render/i.test(s)) return 'light';
  if (finger) return /adreno.*\b(7[3-9]\d|8\d\d)\b/i.test(s) && (!memory || memory >= 8) ? 'middle' : 'light';      // iPhones too: fast, but iOS closes a page that takes much memory
  if (memory && memory <= 4 || cores <= 4) return 'light';
  if (/apple m\d+ (pro|max|ultra)/i.test(s)) return 'full';
  if (/apple/i.test(s)) return 'middle';                 // Safari says no more than "Apple GPU"
  if (/intel/i.test(s)) return /\barc\b/i.test(s) ? 'middle' : 'light';
  if (/nvidia|geforce|quadro|rtx|radeon.*\b(rx|pro)\b/i.test(s)) return /\b(mx ?\d+|gt ?\d{3}m?|gtx (7|8|9)\d\d|gtx 10[56]0|[4-9]\d\dm)\b/i.test(s) || pixels > 6e6 && !/rtx/i.test(s) ? 'middle' : 'full';
  if (/radeon|amd/i.test(s)) return /[789]\d0m\b/i.test(s) ? 'middle' : 'light';
  return 'light';
}
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } }, keep = () => { try { localStorage.setItem(KEY, JSON.stringify(memo)); } catch { /* private window */ } };
const stored = read(), memo = typeof stored === 'object' ? stored : {};
const asked = NAMES.includes(q.get('quality')) ? q.get('quality') : null;
// A phone closes a page that takes too much memory without telling it, and the browser opens it again just the same. So a page in sight leaves a mark, taken away when it goes
// out of sight; a fresh mark found at the start means the last page was killed. For a week the town is then opened `lean`: the light level, without people and traffic until asked for.
const MARK = 'vt3d.dangmo', LEAN = 'vt3d.gon', store = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private window */ } }, age = k => { try { return Date.now() - (+localStorage.getItem(k) || 0); } catch { return Infinity; } };
export const killed = touch && age(MARK) < 600000, lean = killed || touch && age(LEAN) < 7 * 864e5;
if (killed) store(LEAN, Date.now());
if (touch) {
  const mark = () => store(MARK, document.hidden ? null : Date.now()); mark(); setInterval(() => { if (!document.hidden) mark(); }, 20000);
  document.addEventListener('visibilitychange', mark); addEventListener('pagehide', () => store(MARK, null)); addEventListener('pageshow', mark);
}
let pick = lean ? 'auto' : asked ?? (NAMES.includes(memo.pick) ? memo.pick : 'auto');         // what the visitor chose
const start = () => { const m = NAMES.includes(memo.level) ? memo.level : null; if (m && !touch) return m; const g = guess(); return m && LEVELS[m].n > LEVELS[g].n ? m : g; };      // a phone never starts above the guess
export const BORN = LEVELS[lean ? 'light' : pick !== 'auto' ? pick : start()];
export const Q = { ...BORN }, small = BORN.n > 0;
// Shaders are written for a level: `S.at` is the one they are being compiled for, which runs ahead of Q while the next level is made ready.
export const S = { at: BORN };

// Every shader starts with the number of its level, and its programs are kept apart by it.
const C = THREE.ShaderChunk, common = C.common;
export function shadersFor(level) { S.at = level; C.common = `#define LEVEL ${level.n}\n#define TAPS ${level.taps}\n${common}`; }
shadersFor(BORN);
const own = THREE.Material.prototype.customProgramCacheKey; THREE.Material.prototype.customProgramCacheKey = function () { return `${own.call(this)}|${S.at.n}`; };
export const keyed = k => () => `${k}|${S.at.n}`;        // for materials that name their programs themselves

// Half as wide and high, for the lightest level: a quarter of the memory on the card.
export function halved(t) { if (BORN.n < 2) return t; const c = t.image, o = document.createElement('canvas'); o.width = c.width >> 1; o.height = c.height >> 1; const g = o.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, o.width, o.height); t.image = o; t.needsUpdate = true; return t; }

// ---------- the governor ----------
// Watches real frames. Too slow: fewer pixels, step by step, then the next level down. Plenty of room for a long while: the same way back.
// A step up that had to be taken back is not tried again for a while, each time longer.
const GOAL = 1000 / 60;
export function makeGovernor({ renderer, change, resize }) {
  let scale = pick === 'auto' && memo.level === Q.name && Number.isFinite(memo.scale) ? Math.min(Math.max(memo.scale ?? 1, Q.least), 1) : 1, busy = false, calm = 0, since = 0, tries = 0, wait = 6000, last = 0, idleAt = 0;
  const gl = renderer.getContext(), timer = gl.getExtension('EXT_disjoint_timer_query_webgl2'), open = [], gaps = [], work = [], gpu = []; let query = null, t0 = 0;
  const mid = (a, k = .5) => { if (!a.length) return 0; const b = [...a].sort((x, y) => x - y); return b[Math.min(b.length * k | 0, b.length - 1)]; };
  const clear = () => { gaps.length = work.length = gpu.length = 0; since = performance.now(); };
  const save = () => { memo.pick = pick; if (pick === 'auto') { memo.level = Q.name; memo.scale = scale; } if (!asked) keep(); };
  const setScale = s => { scale = Math.min(Math.max(s, Q.least), 1); resize(); clear(); save(); };
  async function setLevel(name, s = 1) {
    if (busy || name === Q.name) return; busy = true;
    try {
      await change(LEVELS[name]);
      // A manual selection can arrive while the GPU is compiling another level.
      // Finish one switch at a time and always apply the latest selection.
      while (pick !== 'auto' && pick !== Q.name) await change(LEVELS[pick]);
      scale = pick === 'auto' ? s : 1;
      resize();
    } finally { busy = false; G.tell?.(); }
    clear(); since += 2500; save();
  }
  function judge(now) {
    const gap = mid(gaps), cpu = mid(work, .75), card = mid(gpu, .75), i = NAMES.indexOf(Q.name);
    const slow = gap > GOAL * 1.3 && !(gpu.length > 3 && card + cpu < 11), heavy = Math.max(card, gap);
    if (slow) {
      if (now - last < 20000 && tries) { wait = Math.min(wait * 2, 600000); } tries = 0; calm = now;
      const pixels = cpu < gap * .6 && scale > Q.least + .01;                      // fewer pixels do not help a busy processor
      if (pixels) setScale(scale * Math.max(Math.sqrt(GOAL * .9 / heavy), .8)); else if (i < 2) setLevel(NAMES[i + 1], Q.n + 1 === 2 ? .85 : 1); else clear();
      return;
    }
    const room = gap < GOAL * 1.12 && cpu < 7 && (!gpu.length || card < (scale < 1 ? 9 : 4.5));
    if (!room) calm = now; else if (now - calm > (scale < 1 ? wait : wait * 3)) { calm = last = now; tries = 1; if (scale < 1) setScale(scale + .1); else if (i > 0 && !touch) setLevel(NAMES[i - 1], LEVELS[NAMES[i - 1]].least); }
    gaps.length = work.length = gpu.length = 0; since = now;
  }
  const G = {
    get scale() { return scale; }, get pick() { return pick; }, get level() { return Q.name; }, tell: null, state: () => ({ scale, pick, level: Q.name, born: BORN.name, gap: mid(gaps), cpu: mid(work), gpu: mid(gpu), wait, busy }),
    // A phone has few points and small ones: it may be sharper and still draw fewer pixels than a laptop.
    ratio: () => Math.min(devicePixelRatio, Math.max(Q.ratio, Math.min(1.5, Math.sqrt(1e6 / (innerWidth * innerHeight))))) * scale,
    choose(name) { pick = name; tries = 0; wait = 6000; calm = performance.now(); if (name !== 'auto') { if (name === Q.name) { scale = 1; resize(); } else setLevel(name); } save(); },
    // Is this picture worth drawing? A still view from the air needs only every other one.
    skip(now, still) { if (!still || !Q.idle) { idleAt = now; return false; } return now - idleAt > 3000 && now - t0 < 1000 / Q.idle - 6; },
    begin(now) {
      if (t0 && !busy) gaps.push(Math.min(now - t0, 250)); t0 = now; G.at = performance.now(); if (pick !== 'auto' || !timer) return;
      if (open.length && gl.getQueryParameter(open[0], gl.QUERY_RESULT_AVAILABLE)) { const o = open.shift(); if (!gl.getParameter(timer.GPU_DISJOINT_EXT)) gpu.push(gl.getQueryParameter(o, gl.QUERY_RESULT) / 1e6); gl.deleteQuery(o); }
      if (open.length < 4 && gaps.length % 4 === 0) { query = gl.createQuery(); gl.beginQuery(timer.TIME_ELAPSED_EXT, query); }
    },
    end(now, still) {
      if (query) { gl.endQuery(timer.TIME_ELAPSED_EXT); open.push(query); query = null; } work.push(performance.now() - G.at);
      if (pick !== 'auto' || busy || document.hidden || still && Q.idle && now - idleAt > 2500) { gaps.length = work.length = gpu.length = 0; since = Math.max(since, now); return; }
      if (now - since > 1800 && gaps.length >= 6) judge(now);
    },
    lower() { const i = NAMES.indexOf(Q.name); memo.pick = 'auto'; memo.level = NAMES[Math.min(i + 1, 2)]; memo.scale = i > 1 ? Q.least : 1; if (!asked) keep(); },      // after a lost context
    pause() { t0 = 0; clear(); },
  };
  calm = performance.now(); clear(); since += 4000; document.addEventListener('visibilitychange', () => { clear(); since += 1500; }); return G;
}
