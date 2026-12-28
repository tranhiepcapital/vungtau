import * as THREE from 'three';
import { makeAloft } from './aloft.js';
import { makeWorld } from './world.js';
import { makeHeight } from './height.js';
import { openRoads } from './roads.js';
import { makeWalk } from './walk.js';
import { makeCollider } from './collide.js';
import { groundUniforms } from './ground.js';
import { makeTerrain } from './terrain.js';
import { makeFarCity } from './city-far.js';
import { makeDecks } from './decks.js';
import { makeSea } from './sea.js';
import { makeBuildings } from './buildings.js';
import { makeTrees, planted } from './trees.js';
import { makeChrist, makeLighthouse } from './landmarks.js';
import { makeHonBa } from './honba.js';
import { makeBachDinh } from './bachdinh.js';
import { makeKhu5 } from './khu5tang.js';
import { makeSites } from './sites/sites.js';
import { makeBrandSigns } from './brandSigns.js';
import { SITES, cleared } from './sites/index.js';
import { parkSection } from './parkLayout.js';
import { makeSeafront } from './seafront.js';
import { makeMap } from './map.js';
import { makeRide } from './ride.js';
import { makeAtmosphere } from './atmosphere.js';
import { GRADE_UNIFORM } from './post.js';
import { makeStreets } from './streets.js';
import { makeTraffic } from './traffic.js';
import { makePedestrians } from './pedestrians.js';
import { makeFurniture, KIND_NAMES } from './furniture.js';
import { lean } from './facadeMesh.js';
import { Q, lean as gon, makeGovernor, small, touch } from './quality.js';
import { readView, streetStops, doorStops, streetTitle } from './search.js';
import { makeFinder } from './finder.js';
import { distant, farOff, merge, sortCoast } from './leaner.js';

const $ = id => document.getElementById(id);
// Kết nối bộ chọn phong cách màu sắc (0: Chân thực, 1: Điện ảnh, 2: Nguyên bản)
const gradeEl = $('grade');
if (gradeEl) {
  try { const saved = localStorage.getItem('vt3d.mau'); if (saved === '0' || saved === '1' || saved === '2') { gradeEl.value = saved; GRADE_UNIFORM.value = +saved; } } catch {}
  gradeEl.addEventListener('change', () => {
    GRADE_UNIFORM.value = +gradeEl.value;
    try { localStorage.setItem('vt3d.mau', gradeEl.value); } catch {}
  });
}
const streetLife = { enabled: true };
const lifeKey = 'vt3d.giaothong';
try { streetLife.enabled = !gon && localStorage.getItem(lifeKey) !== 'off'; } catch { /* storage unavailable */ }
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer = new THREE.WebGLRenderer({ antialias: small, powerPreference: 'high-performance' });      // the full picture is smoothed in a target of its own
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.domElement.style.background = '#000';      // leaf edges leave alpha below 1 in the canvas: over black that adds nothing, over the pale page it shone through as speckles
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#cfe4ea', 3500, 13000);        // only switches haze on: the numbers are in sky.js
const camera = new THREE.PerspectiveCamera(42, 1, 4, 40000);

const uniforms = { uTime: { value: 0 }, uNight: { value: 0 } };
const glowing = [];
let beam, hour = 9;
const air = makeAtmosphere({ scene, camera, renderer, uniforms });
function setTime(t) {
  hour = t;
  air.setTime(t);
  for (const m of glowing) m.emissiveIntensity = m.userData.night * uniforms.uNight.value;
  if (beam) beam.visible = uniforms.uNight.value > .5;
  flood.intensity = 5000 * uniforms.uNight.value;
  $('clock').textContent = `${String(Math.floor(t) % 24).padStart(2, '0')}:${String(Math.floor(t % 1 * 60 + .01)).padStart(2, '0')}`;
}
const flood = new THREE.SpotLight('#ffe2b0', 0, 160, .3, .7, 1.6);
scene.add(flood, flood.target);

const rest = () => new Promise(r => setTimeout(r));
const world = makeWorld({ renderer, camera, small }), fail = e => { again('Không tải được dữ liệu thành phố.'); throw e; };
const city = await world.open().catch(fail), M = city.marks;
const { data, h, decks, front } = await world.wait.field.catch(fail); city.seafront = front;      // as completed by parkLayout.js in the worker, ground included
const land = makeHeight(city.grid, h), roads = openRoads(data), walk = makeWalk({ roads, land, front, decks }), collider = makeCollider();
const { x0: gx, z0: gz, nx: gw, nz: gd, step: gs } = city.grid, controls = makeAloft({ camera, dom: renderer.domElement, land, still, bounds: [gx, gz, gx + (gw - 1) * gs, gz + (gd - 1) * gs], heart: [1500, -3800], tap: (p, x, y) => tapped(p, x, y) });
const parts = [], glow = g => { g.traverse(o => { for (const m of [o.material ?? []].flat()) if (m.userData.night && !glowing.includes(m)) { glowing.push(m); m.emissiveIntensity = m.userData.night * uniforms.uNight.value; } }); return g; };
const solids = [];                                       // landmarks that stop you when riding
const put = (g, [x, z], turn = 0) => {
  g.position.set(x, land(x, z), z); g.rotation.y = turn; scene.add(g); g.updateMatrixWorld(); solids.push(g);
  return glow(g);
};
// Everything shares one context; each part returns { group, update(dt)? }.
const ctx = { cleared, streetLife, scene, camera, renderer, city, land, roads, walk, height: walk.height, indoors: collider.indoors, uniforms, still, small, hour: () => hour };
const windows = groundUniforms(roads, (await world.wait.cover.catch(fail)).cover, city, world.state, renderer, small), terrain = makeTerrain(city, h); await rest();
const { blocks } = await world.wait.far.catch(fail), farCity = makeFarCity(blocks, world.state, uniforms); scene.add(terrain.group, farCity.group, makeDecks(decks, land)); await rest();
scene.add(makeSea(city, uniforms, (await world.wait.sea.catch(fail)).bed)); await rest();
const seafront = makeSeafront(city, land, renderer, uniforms);
// Animated pedestrians replace the placeholder beach crowd, even when loaded later.
seafront.group.traverse(o => {
  if (['people', 'stand', 'sit', 'standCloth', 'sitCloth'].includes(o.name)) o.visible = false;
});
scene.add(glow(seafront.group)); front.trees = planted.filter((_, i) => i % 4 !== 1); collider.add('front', [], front.trees); world.plant(planted); await rest();
solids.push(...new Set([...seafront.solids, ...seafront.group.children.filter(o => o.isMesh && !o.isInstancedMesh)]));   // plain meshes: paving and the steps to the sand
const buildings = makeBuildings(ctx, world), trees = makeTrees(ctx, world), streets = makeStreets(ctx, world, windows, h);
parts.push(buildings, trees, streets); for (const p of parts) scene.add(glow(p.group)); await rest();

// The street layer: furniture, ramps, marks on the ground, parked vehicles, people's places, and all that one can bump into.
let furniture = null, traffic = null, people = null; const loaded = new Map();
function toggleStreetLife() {
  const on = streetLife.enabled = !streetLife.enabled;
  try { localStorage.setItem(lifeKey, on ? 'on' : 'off'); } catch { /* session only */ }
  if (people) people.group.visible = on;
  if (traffic) {
    traffic.group.visible = on;
    for (const d of loaded.values()) if (d.parking) syncParking(d);
    traffic.stale();
  }
  air.touched();
}
const street = world.layer({ kind: 'street', channel: 2, weight: .6, extra: KIND_NAMES, reach: high => Q.street[+high],
  *add(t, d) {
    loaded.set(t.n, d); d.t = t; for (const r of d.green?.rings ?? []) r.soft = true; collider.add(t.n, d.buildings, d.trees, d.obstacles, d.green?.rings); windows.setStamps(t.i, t.j, d.stamps); d.stamps = null; streets.addRamps(t, d.ramps); streets.addGreen(t, d.green); d.green = null; buildings.near.addCorners(d.corners); yield;
    if (furniture) { if (d.things) { furniture.add(t, d); d.things = d.wires = d.thick = null; } yield; } people?.add(t, d.trees, d.foot); yield; if (traffic) yield* park(t, d);
  },
  drop(t) { const d = loaded.get(t.n); if (!d) return; loaded.delete(t.n); collider.drop(t.n); collider.drop(`p${t.n}`); streets.dropRamps(t); streets.dropGreen(t); buildings.near.dropCorners(d.corners); furniture?.drop(t); traffic?.drop(t); people?.drop(t, d.trees, d.foot); } });
function syncParking(d) {
  const key = `p${d.t.n}`;
  if (streetLife.enabled) collider.add(key, [], [], [], d.parking);
  else collider.drop(key);
}
function* park(t, d) {
  if (d.parking || d.parkingPending) return;
  d.parkingPending = true;
  d.parking = yield* traffic.add(t, d.bikes, d.meals);
  d.parkingPending = false;
  if (loaded.get(t.n) !== d) return;
  syncParking(d);
  traffic.stale();
}
const around = [[-1, -1], [1, -1], [-1, 1], [1, 1]], { x0: tx0, z0: tz0, size: TS, nx: TX, nz: TZ } = city.tile;
ctx.ready = (x, z, r = 0) => around.every(([a, b]) => { const i = Math.floor((x + a * r - tx0) / TS), j = Math.floor((z + b * r - tz0) / TS); return i < 0 || j < 0 || i >= TX || j >= TZ || street.state[j * TX + i] >= 2; });
const christ = put(makeChrist({ figure: 22 }), M.christ);
beam = put(makeLighthouse(), M.lighthouse, -Math.PI / 2).getObjectByName('beam');
put(makeHonBa(), M.honba, .69);
put(makeBachDinh(), M.bachdinh, -.617);
const khu5 = makeKhu5(ctx, { world, h, collider, air }); parts.push(khu5); scene.add(khu5.group);
const sites = makeSites(ctx, { world, h, collider, air }); parts.push(sites); scene.add(sites.group);
makeBrandSigns(ctx).then(b => { scene.add(b.group); air.touched(); }).catch(e => console.error('brand signs', e));
flood.position.copy(christ.position).add(new THREE.Vector3(14, 12, 52));
flood.target.position.copy(christ.position).add(new THREE.Vector3(0, 21, 0));

// name, anchor, label height, look-at height, camera offset
const PLACES = [
  ['Toàn cảnh', [-20, 800], 0, 40, [1050, 620, 1900]],
  ['Tượng Chúa Kitô', M.christ, 36, 17, [34, 0, 82]],
  ['Hải đăng', M.lighthouse, 26, 8, [-52, 14, 58]],
  ['Bãi Trước', M.baitruoc, 14, 0, [-420, 170, 330]],
  ['Tháp Tam Thắng', M.tamthang, 42, 14, [-105, 34, -78]],
  ['Bãi Sau', M.baisau, 14, 0, [262, 72, -272]],
  ['Hòn Bà', M.honba, 16, 0, [70, 24, 112]],
  ['Bạch Dinh', M.bachdinh, 24, 6, [-62, 26, 62]],
  ['Bán đảo', [2100, -2700], 0, 0, [-3300, 6900, 8300]],
  ['Sân bay', [1346, -4236], 14, 0, [-520, 420, 900]],
  ['Cầu Rạch Bà', [4259, -7155], 16, 4, [-190, 75, 170]],
  ['Khu 5 tầng', [-60, -2560], 27, 8, [-190, 120, 230]],
];
const spots = SITES.map(s => [s.name, s.at, s.up, s.look, s.off ?? [-s.r * .8, s.r * .5, s.r], s.ride ?? s.at]), marks = [...PLACES.filter(p => p[2]), ...spots];
const siteById = new Map(SITES.map((s, i) => [s.id, spots[i]]));
const closeViews = SITES.filter(s => s.cameraFloor != null);
const tags = marks.map(([name, [x, z], up], i) => {
  const el = document.createElement('div'); el.className = 'tag'; el.textContent = name; $('tags').append(el);
  return { el, half: 0, reach: i < marks.length - spots.length ? Infinity : 2200, p: new THREE.Vector3(x, Math.max(land(x, z), 0) + up, z) };
});
const FACING = { 'halong-ocap': 3, 'halong-baidua': -2.3, 'halong-mercure': -2.3, 'halong-mui': -1, tranphu: .9, baidau: .46 };
let flight = null;
const view = ([, [x, z], , up, off], isSite = false) => {
  const t = new THREE.Vector3(x, Math.max(land(x, z), 0) + up, z);
  // Keep the facade above the controls and leave room for its width on portrait screens.
  const scale = isSite ? Math.min(2.5, Math.max(1.12, .94 / camera.aspect)) : camera.aspect < 1 ? 1.45 : 1;
  if (isSite && camera.aspect < 1) t.y -= Math.min(up * .5, Math.hypot(...off) * scale * .055);
  return { t, c: t.clone().addScaledVector(new THREE.Vector3(...off), scale) };
};
const lens = camera.fov, ride = makeRide({ city, height: ctx.height, land, collider, ready: ctx.ready, scene, camera, dom: renderer.domElement, solids, uniforms, still, onExit(p, yaw) {
  rideUI(false);
  // About a kilometre off, looking down on the whole quarter, the way one was riding
  const t = new THREE.Vector3(p.x, p.y, p.z), c = new THREE.Vector3(p.x + Math.sin(yaw) * 800, p.y + 600, p.z + Math.cos(yaw) * 800); c.y = Math.max(c.y, land(c.x, c.z) + 250);
  if (still) { camera.position.copy(c); controls.target.copy(t); return; }
  const e = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ'), by = yaw - e.y;
  controls.target.copy(t); flight = { k: 0, c0: camera.position.clone(), t0: t.clone(), t, c, lift: 0, time: 2.6, up: true, pose: { yaw: e.y, pitch: e.x, by: Math.atan2(Math.sin(by), Math.cos(by)), to: -Math.atan2(c.y - t.y, 800), fov: [65, lens] } };
} });
for (const g of solids) if (g.isGroup && g.parent === scene) { merge(g, beam); distant(g); } merge(seafront.group); const shore = sortCoast(seafront.group), remote = farOff([...solids.filter(o => o.isGroup && o.parent === scene && o.visible).map(o => [o, 4500]), ...seafront.group.children.filter(o => o.isGroup && o.visible).map(o => [o, o.getObjectByName('Tam Thang') ? 4500 : 2500])]);      // the scooter knows their floors and walls by now
let descent = 0; const places = $('places');
const atlas = makeMap(city, land, marks, ride, spot => {
  rideUI(true);
  ride.enter(null, spot);
  descent = still ? 0 : 1;
});
// Streets and places by name, and links to this very spot.
const known = [...PLACES.filter(p => p[2]).map(p => ({ name: p[0], go: () => startRide(p[1]) })), { name: 'Mũi Nghinh Phong', go: () => startSiteRide('cape') },
  ...SITES.map(s => ({ name: s.name, go: () => FACING[s.id] ? startSiteRide(s.id) : comeTo(doorStops(city.roads, { x: s.ride?.[0] ?? s.at[0], z: s.ride?.[1] ?? s.at[1] }, s.ride ? { back: 0 } : { back: 14, reach: 400, least: 5 }), s.id !== 'nietban' && [...s.at, Math.max(s.look, 3)]) || startSiteRide(s.id) }))];      // Niết Bàn Tịnh Xá: its own wall fills the view from the lane, so look along the lane
const behindHill = (a, b) => { for (let k = .04; k < .97; k += .04) if (land(a.x + (b.x - a.x) * k, a.z + (b.z - a.z) * k) > a.y + (b.y - a.y) * k + 3) return true; return false; };
for (const t of tags) t.half = t.el.offsetWidth / 2;
tags.forEach((t, i) => { t.go = known[i < marks.length - spots.length ? i : i + 1].go; });      // `known` has Mũi Nghinh Phong between the two kinds
function comeTo(stops, look) {
  const spot = ride.stand(stops, look); if (!spot) return false;
  comeDown(spot); return true;
}
const finder = makeFinder({ roads: city.roads, known,
  come: e => e.go ? (e.go(), true) : e.ids ? comeTo(streetStops(city.roads, e.ids)) : comeTo(doorStops(city.roads, e), [e.x, e.z, 3]),
  here: () => ({ at: ride.on ? [ride.pos.x, ride.pos.z] : [controls.target.x, controls.target.z], hour, grid: city.grid, view: ride.on ? ride.view : { kind: 'bay', camera: camera.position.toArray(), target: controls.target.toArray() } }),
  opened: () => ride.pause(true), closed: () => ride.pause(atlas.open) });
function openView(v) {                                     // a link somebody sent; false if it leads nowhere
  if (v?.kind === 'bay') { if (land(v.camera[0], v.camera[2]) > v.camera[1] + 1) return false; camera.position.fromArray(v.camera); controls.target.fromArray(v.target); return true; }
  const spot = v && ride.stay(v); if (!spot) return false;
  rideUI(true); ride.see(v.kind === 'sau'); ride.enter(null, spot); return true;
}
const shortcuts = $('shortcuts');
const showLifeState = () => { $('lifeState').textContent = streetLife.enabled ? '(đang bật)' : '(đang tắt)'; };
$('closeShortcuts').onclick = () => shortcuts.close();
const showKeys = () => { ride.pause(true); showLifeState(); shortcuts.showModal(); };
$('keys').onclick = e => { e.currentTarget.blur(); showKeys(); };
shortcuts.onclose = () => ride.pause(atlas.open);
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing || e.defaultPrevented) return;
  if (finder.open) { if (!$('finder').contains(e.target)) e.stopImmediatePropagation(); return; }
  if (e.target.isContentEditable || e.target.matches?.('textarea, input:not([type=range])')) return;
  const help = e.key === '/' || e.key === '?';
  if (shortcuts.open) e.stopImmediatePropagation();
  if (e.code === 'KeyF' && !atlas.open && !shortcuts.open) { e.preventDefault(); if (!e.repeat) finder.show(); return; }
  if (!help && (e.code !== 'KeyT' || atlas.open)) return;
  e.preventDefault();
  if (e.repeat) return;
  if (!help) {
    toggleStreetLife();
    showLifeState();
  } else if (shortcuts.open) {
    shortcuts.close();
  } else {
    showKeys();
  }
}, true);
function rideUI(on) {
  descent = 0;
  controls.enabled = !on; controls.stop(); name.hidden = true; flight = null;
  document.body.classList.toggle('riding', on);
  $('ride').textContent = on ? 'Bay lên' : 'Đi xe';
  places.selectedIndex = 0;
}
// From above, down to a spot on a street. `soar`: fly there first; otherwise begin just over it.
let soar = false;
function comeDown(spot) {
  const enter = () => { rideUI(true); ride.enter(null, spot); descent = still ? 0 : 1; };
  if (!soar || still || ride.on) return enter();
  // Ends 55 m up looking down, where `descent` takes over; seen through the narrower lens from up here that is 94 m.
  const yaw = spot.yaw ?? spot.angle, c = new THREE.Vector3(spot.x, spot.y + 94, spot.z), e = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ'), by = yaw - e.y;
  controls.stop(); name.hidden = true;
  flight = { k: 0, c0: camera.position.clone(), t0: controls.target.clone(), c, t: new THREE.Vector3(spot.x, spot.y, spot.z), lift: 0, time: THREE.MathUtils.clamp(1.3 + camera.position.distanceTo(c) / 2500, 1.5, 3), pose: { to: -1.45, yaw: e.y, pitch: e.x, by: Math.atan2(Math.sin(by), Math.cos(by)), enter } };
}
const help = $('aloft'), helped = help.innerHTML, name = $('here'); let helpTimer, nameTimer, streetNames = null, shownTags = [];
const tagAt = (x, y) => shownTags.find(t => Math.abs(x - t.x) < t.el.offsetWidth / 2 + 3 && y > t.y - 46 && y < t.y + 2);
function streetNear(p) {                                   // where a click at p would lead: stops on the nearest street, in the direction one looks
  const f = camera.getWorldDirection(new THREE.Vector3()), l = doorStops(city.roads, { x: p.x, z: p.z }, { back: 0, reach: 350 });
  return l.map(s => ({ ...s, side: s.ex * f.x + s.ez * f.z > 0 ? 1 : -1 }));
}
function tapped(p, x, y) {
  const tag = tagAt(x, y); soar = true;
  const gone = tag ? tag.go() !== false : p && comeTo(streetNear(p)); soar = false;
  if (gone) return;
  help.textContent = 'Chỗ này không có đường. Bấm gần một con đường hoặc một tên.'; clearTimeout(helpTimer); helpTimer = setTimeout(() => { help.innerHTML = helped; }, 3500);
}
// The street under a resting mouse, by name
renderer.domElement.addEventListener('pointermove', e => {
  name.hidden = true; clearTimeout(nameTimer); if (e.pointerType !== 'mouse' || ride.on || e.buttons || flight) return;
  const x = e.clientX, y = e.clientY, tag = tagAt(x, y); renderer.domElement.style.cursor = tag ? 'pointer' : ''; if (tag) return;
  nameTimer = setTimeout(async () => {
    const mine = nameTimer; streetNames ??= fetch(`${import.meta.env.BASE_URL}data/p/streets.json`).then(r => r.ok ? r.json() : null).catch(() => null);
    const names = await streetNames; if (!names || mine !== nameTimer || ride.on || flight) return;
    const p = controls.hit(x, y), s = p && streetNear(p).find(s => names.roads[s.id] >= 0); if (!s || s.cost > 120) return;
    name.textContent = streetTitle(names.streets[names.roads[s.id]]); name.hidden = false; name.style.transform = `translate(${Math.min(x + 14, innerWidth - name.offsetWidth - 8)}px,${Math.max(y - 44, 8)}px)`;
  }, 140);
});
for (const t of ['pointerleave', 'pointerdown', 'wheel']) renderer.domElement.addEventListener(t, () => { clearTimeout(nameTimer); name.hidden = true; }, { passive: true });
function startRide(at) { if (soar && at && !ride.on) { const spot = ride.findSpot(at); if (spot) return comeDown(spot); } rideUI(true); ride.enter(at ?? [controls.target.x, controls.target.z], undefined, !at); }
// From high up one points at no street in particular: begin on the sea front everybody knows.
const rideFromHere = () => camera.position.y - land(controls.target.x, controls.target.z) > 420 ? startSiteRide('quangtrung') : startRide();
$('ride').onclick = e => { e.currentTarget.blur(); ride.on ? ride.exit() : rideFromHere(); };
{                                                         // driving with the thumbs
  const touch = () => document.body.classList.add('thumbs'); if (matchMedia('(pointer: coarse)').matches) touch(); addEventListener('pointerdown', e => { if (e.pointerType === 'touch') touch(); }, true);
  for (const b of $('pad').querySelectorAll('button')) {
    const up = () => { ride.hold(b.dataset.key, false); b.classList.remove('down'); };
    b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); ride.hold(b.dataset.key, true); b.classList.add('down'); });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, up); b.addEventListener('contextmenu', e => e.preventDefault());
  }
}
$('view').onclick = e => { e.currentTarget.blur(); ride.flipView(); };
function go(i, instant = still) {
  if (ride.on) return i === 0 || i === 8 ? startSiteRide('quangtrung') : ride.enter(PLACES[i][1]);
  places.value = `go:${i}`;
  flyTo(view(PLACES[i]), instant);
}
function flyTo(v, instant = still) {
  if (instant) { camera.position.copy(v.c); controls.target.copy(v.t); flight = null; return; }
  flight = { k: 0, c0: camera.position.clone(), t0: controls.target.clone(), ...v, lift: camera.position.distanceTo(v.c) * .16 };
}
// One list of places: the famous ones by their number in ?place=, then the coast. It shows where one is until the view is moved.
PLACES.forEach(([name], i) => $('famous').append(new Option(name, `go:${i}`)));
const cape = ['Mũi Nghinh Phong', [75, 1655], 0, 2, [-190, 155, -185]];
// Seed the direction on two-way streets before snapping to the nearest lane.
function startSiteRide(id) {
  if (Object.hasOwn(FACING, id)) ride.face(FACING[id]);
  startRide(siteById.get(id === 'cape' ? 'nghinhphong' : id)[5]);
}
function visitCoast(id) {
  const driving = id.startsWith('ride:');
  const place = id === 'cape' ? cape : siteById.get(id.replace(/^ride:/, ''));
  if (!place) return;
  if (driving) return startSiteRide(id.slice(5));
  if (ride.on) ride.exit();
  flyTo(view(place, true));
}
places.onchange = () => {
  const id = places.value; places.blur();
  if (id.startsWith('go:')) go(+id.slice(3)); else visitCoast(id);
};
controls.addEventListener('start', () => { flight = null; places.selectedIndex = 0; });

let sized = false; const governor = makeGovernor({ renderer, change: air.change, resize: () => { sized = false; } });      // takes effect right before the next picture: a canvas goes blank when its size changes
function resize() {
  sized = true; renderer.setPixelRatio(governor.ratio()); renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); air.resize(innerWidth, innerHeight);
}
addEventListener('resize', resize); resize();
$('time').oninput = e => setTime(+e.target.value);
const look = $('look'), tell = () => { look.value = governor.pick; look.title = `Đang dùng: ${{ full: 'Đẹp', middle: 'Vừa', light: 'Nhẹ' }[Q.name]}`; };
// Making the next level ready can hold the page for a moment: say so, and let the words reach the screen first. Changes the page makes by itself stay silent.
const switching = $('switching'), drawnTwice = f => requestAnimationFrame(() => requestAnimationFrame(f)), settled = () => drawnTwice(() => { if (!governor.state().busy) switching.textContent = ''; });
look.onchange = () => { const name = look.value; look.blur(); switching.textContent = 'Đang đổi hình ảnh…'; drawnTwice(() => { governor.choose(name); settled(); }); }; governor.tell = () => { tell(); settled(); }; tell();
// The graphics card can throw everything away (driver restart, memory gone, a phone's page in the background). Most arrays are not kept, so the page opens again where it was, one level lower.
let lost = false;
renderer.domElement.addEventListener('webglcontextlost', e => {
  e.preventDefault(); e.stopImmediatePropagation(); if (lost) return; lost = true; const p = ride.on ? [ride.pos.x, ride.pos.z] : null, soon = Date.now() - (+sessionStorage.getItem('vt3d.matkhung') || 0) < 45000;
  $('load').textContent = soon ? 'Máy hết bộ nhớ đồ họa. Hãy đóng bớt trang khác rồi tải lại.' : 'Đang dựng lại thành phố…'; $('load').classList.remove('done'); if (soon) return;
  try { sessionStorage.setItem('vt3d.matkhung', Date.now()); sessionStorage.setItem('vt3d.phuchoi', JSON.stringify({ c: camera.position.toArray(), t: controls.target.toArray(), p, hour })); } catch { /* starts from the beginning */ }
  if (!document.hidden) governor.lower(); const again = () => { if (!document.hidden) location.reload(); }; document.addEventListener('visibilitychange', again); setTimeout(again, 600);
}, true);
const q = new URLSearchParams(location.search);            // ?place=1&time=18 opens a given view
$('time').value = q.get('time') ?? 9;
setTime(+$('time').value);
// Direct views of the park, keeping the regular Bãi Sau shortcut unchanged.
const parkView = q.get('park'), site = q.get('site') === 'cape' ? cape : siteById.get(q.get('site'));
const parkViews = new Map([
  ['loop', [[1295,6,-568],[122,68,-155]]],
  ['rocks', [[2205,6,-1755],[-45,39,70]]],
  ['whale', [[808,8,299],[16,13,38]]],
  ['square', [[1506,4,-970],[206,160,140]]],
  ['south', [[591,4,795],[80,68,12]]],
  ['north', [[2244,4,-1806],[115,88,30]]],
  ['village', [[889,6,111],[48,25,12]]],
  ['canopy', [[1941,6,-1476],[37,26,32]]],
  ['spiral', [[1422,6,-772],[37,26,32]]],
]);
const sent = openView(readView(q.get('cho'), city.grid));       // ?cho=xe_...: a spot somebody shared (search.js)
const parkCamera = parkViews.get(parkView) ?? parkSection(city.seafront, Number(parkView));
if (sent) { /* already there */ } else if (parkCamera) {
  const [target,offset] = parkCamera;
  controls.target.set(...target);
  camera.position.copy(controls.target).addScaledVector(new THREE.Vector3(...offset), camera.aspect < 1 ? 1.45 : 1);
} else if (site) { const v = view(site, true); camera.position.copy(v.c); controls.target.copy(v.t); } else go(PLACES[+q.get('place')] ? +q.get('place') : 0, true);
if (q.has('ride') && !sent) site ? startSiteRide(q.get('site')) : startRide(PLACES[+q.get('place')]?.[1]); // ?place=5&ride=1 starts on the scooter

try {
  const b = JSON.parse(sessionStorage.getItem('vt3d.phuchoi')); sessionStorage.removeItem('vt3d.phuchoi');
  if (b) { $('time').value = b.hour; setTime(b.hour); if (b.p) startRide(b.p); else { if (ride.on) ride.exit(); flight = null; camera.position.fromArray(b.c); controls.target.fromArray(b.t); } }
} catch { /* as if opened anew */ }

// What moves is built beside the pictures, a few milliseconds per frame.
const later = (function* () {
  const { signals, skip, lamps } = yield* until(world.wait.plan); const things = makeFurniture(ctx, { signals, lamps, tiles: world.state }); yield* until(air.warm(things.group)); furniture = things; yield* lean(things.group); scene.add(glow(furniture.group)); parts.push(furniture); yield;
  for (const d of loaded.values()) if (d.things) { furniture.add(d.t, d); d.things = d.wires = d.thick = null; yield; }
  for (const k in world.wait) delete world.wait[k];
  // A saved empty scene doesn't need the lane graph, vehicle meshes or crowds.
  while (!streetLife.enabled) yield 'wait';
  while (touch && !(shown && performance.now() - shownAt > 4000)) yield 'wait';      // on a phone not on top of the peak of memory while the town opens
  const riders = yield* makeTraffic(ctx, { skip, signals }); yield* until(air.warm(riders.group)); traffic = riders; yield* lean(riders.group); traffic.group.visible = streetLife.enabled; scene.add(glow(traffic.group)); parts.push(traffic); yield; for (const d of [...loaded.values()]) if (loaded.has(d.t.n)) yield* park(d.t, d);
  const walkers = yield* makePedestrians(ctx); yield* until(air.warm(walkers.group)); people = walkers; yield* lean(walkers.group); people.group.visible = streetLife.enabled; scene.add(glow(people.group)); parts.push(people); for (const d of loaded.values()) { people.add(d.t, d.trees, d.foot); yield; }
  for (const g of new Set([seafront.group, ...solids])) yield* lean(g, true);
})();
function* until(promise) { let got = null; promise.then(v => { got = v; }); while (!got) yield 'wait'; return got; }
let busy = true;
function work(ms) { const end = performance.now() + ms; while (busy && performance.now() < end) { const s = later.next(); if (s.done) busy = false; else if (s.value === 'wait') break; } }

const v = new THREE.Vector3(), began = performance.now();
world.onShown = air.touched;
const seen = { p: new THREE.Vector3(), q: new THREE.Quaternion(), hour: -1 }; let calm = false;      // nothing but the town itself moves
let last = performance.now(), shown = false, shownAt = 0, drawn = 0; air.warm(scene);     // drawn: 0 waits for the nearest tiles, 1 for their shaders, 2 pictures
renderer.setAnimationLoop(now => {
  if (atlas.open || shortcuts.open || finder.open || lost) { last = now; return governor.pause(); }
  if (governor.skip(now, calm)) return;
  const dt = Math.min((now - last) / 1000, .1); last = now; governor.begin(now);
  uniforms.uTime.value += dt;
  if (beam) beam.rotation.y += dt * .5;
  if (flight) {
    flight.k = Math.min(flight.k + dt / (flight.time ?? 2.6), 1);
    const e = flight.k < .5 ? 4 * flight.k ** 3 : 1 - (2 - 2 * flight.k) ** 3 / 2;
    camera.position.lerpVectors(flight.c0, flight.c, e); if (flight.up) { const b = e * e; camera.position.x = flight.c0.x + (flight.c.x - flight.c0.x) * b; camera.position.z = flight.c0.z + (flight.c.z - flight.c0.z) * b; }      // up out of the street first, then back
    camera.position.y += Math.sin(e * Math.PI) * flight.lift;
    controls.target.lerpVectors(flight.t0, flight.t, e);
    if (flight.pose) { const { yaw, pitch, by, to, fov } = flight.pose; camera.rotation.set(pitch + (to - pitch) * e, yaw + by * e, 0, 'YXZ'); if (fov) { camera.fov = fov[0] + (fov[1] - fov[0]) * e; camera.updateProjectionMatrix(); } }
    if (flight.k === 1) { const f = flight; flight = null; f.pose?.enter?.(); }
  }
  if (ride.on) {
    ride.update(descent ? 0 : dt);
    if (descent) {
      if (!ride.waiting) descent = Math.max(0, descent - dt / .85);
      const ease = descent * descent * (3 - 2 * descent);
      camera.position.y += ease * 55;
      camera.rotation.x += (-1.45 - camera.rotation.x) * ease;
    }
    atlas.update(now);
    document.body.classList.toggle('dash', ride.view.kind === 'xe');      // the scooter's own screen shows the speed
    $('speed').firstChild.data = Math.round(Math.abs(ride.speed) * 3.6);
    controls.target.copy(camera.position).add(camera.getWorldDirection(v).multiplyScalar(60));  // shadows follow the view
  } else {
    if (camera.fov !== lens && !flight?.pose?.fov) { camera.fov = Math.abs(camera.fov - lens) < .1 ? lens : THREE.MathUtils.lerp(camera.fov, lens, Math.min(dt * 5, 1)); camera.updateProjectionMatrix(); }      // a rise cut short by a hand
    // A close view through the gate needs clearance for a person rather than an aerial camera.
    const focus = closeViews.find(s => Math.hypot(controls.target.x - s.at[0], controls.target.z - s.at[1]) < 20);
    const clearance = focus ? THREE.MathUtils.smoothstep(camera.position.distanceTo(controls.target), 18, 40) : 1;
    controls.minDistance = focus ? 3 : 40;
    const near = clearance < 1 || flight?.up && flight.k < .4 ? .25 : 4;
    if (near !== camera.near) { camera.near = near; camera.updateProjectionMatrix(); }
    if (!flight?.pose) controls.update(dt);
    const floor = flight?.up ? 1 : focus ? THREE.MathUtils.lerp(focus.cameraFloor, 6, clearance) : 6;
    camera.position.y = Math.max(camera.position.y, Math.max(land(camera.position.x, camera.position.z), 0) + floor);
  }
  world.update(dt); terrain.update(camera.position); work(6);
  for (const p of parts) {
    if ((p === traffic || p === people) && !p.group.visible) continue;
    p.update?.(dt);
  }
  shore(camera); remote(camera); air.follow(controls.target);
  if (!drawn && (now - began > 5000 || world.tiles.every(t => t.d > 250 || !t.houses || buildings.has(t)) && (!ride.on || !ride.waiting))) { drawn = 1; air.warm(scene).then(() => { drawn = 2; }); setTimeout(() => { drawn = 2; }, 3000); }
  if (drawn < 2) return governor.end(now, true);
  calm = !ride.on && !flight && hour === seen.hour && camera.position.distanceToSquared(seen.p) < 1e-4 && 1 - Math.abs(camera.quaternion.dot(seen.q)) < 1e-9; seen.p.copy(camera.position); seen.q.copy(camera.quaternion); seen.hour = hour;
  if (!sized) resize();
  farCity.update(camera); terrain.clip(camera); air.render(dt);
  const used = [], told = help.getBoundingClientRect(), bar = $('panel').getBoundingClientRect().top; shownTags = [];
  for (const { el, half, p, reach, go } of tags) {
    v.copy(p).project(camera); const d = camera.position.distanceTo(p);
    const x = (v.x + 1) / 2 * innerWidth, y = (1 - v.y) / 2 * innerHeight;
    const show = !ride.on && !flight?.pose && v.z < 1 && x > half + 4 && x < innerWidth - half - 4 && y > 48 && y < bar && d > 200 && d < reach && !used.some(u => Math.abs(u[0] - x) < u[2] + half + 6 && Math.abs(u[1] - y) < 44) && !(y > told.top && y - 46 < told.bottom && x - half < told.right) && !behindHill(camera.position, p);      // none behind the hint
    if (show) { used.push([x, y, half]); shownTags.push({ el, x, y, go }); }
    el.style.display = show ? '' : 'none';
    el.style.transform = `translate(${x}px,${y - 14}px) translate(-50%,-100%)`;
  }
  if (!shown) { shown = true; shownAt = performance.now(); $('load').classList.add('done'); shownOnce(); }
  governor.end(now, calm);
});
if (import.meta.env.DEV) { window.__app = { governor, Q, world, streets, buildings, land, collider, khu5, sites, loaded, scene, camera, renderer, controls, uniforms, city, ctx, parts, air, setTime, go, get furniture() { return furniture; }, get traffic() { return traffic; }, get people() { return people; } }; window.__THREE = THREE; window.__info = renderer.info; window.__ride = ride; window.__cam = ([a, b, c, d, e, f]) => { camera.position.set(a, b, c); controls.target.set(d, e, f); }; }
