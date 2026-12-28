// Khu 5 tầng on the page: asks khu5tang-worker.js for the geometry when the viewer comes near, shows it piece by piece, hands it back far away.
import * as THREE from 'three';
import script from './khu5tang-worker.js?worker&url';
import { load, makeWorker } from './fetch.js';
import { CENTRE, slotOf, replaced } from './khu5tang-plan.js';
import { LIT } from './khu5tang-atlas.js';
import { freed } from './facadeMesh.js';
import { Q, keyed } from './quality.js';

export function makeKhu5({ streetLife, camera, city, uniforms, small }, { world, h, collider, air }) {
  const group = new THREE.Group(), map = new THREE.Texture(), slot = slotOf(city), px = world.state.image.data, at = ((slot >> 6) * world.state.image.width + (slot & 63)) * 4; group.name = 'khu 5 tang';
  Object.assign(map, { colorSpace: THREE.SRGBColorSpace, flipY: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: small ? 2 : 8 });
  const material = fine => {
    const m = new THREE.MeshStandardMaterial({ map, roughness: .92, side: fine ? THREE.DoubleSide : THREE.FrontSide });
    m.onBeforeCompile = s => {
      s.uniforms.uNight = uniforms.uNight; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aCol; varying vec4 vTint;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTint=aCol;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vTint; uniform float uNight; float ign5(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }`)
        // fine things: sharp close by, and a scatter of pixels where bars get thinner than one
        .replace('#include <map_fragment>', `vec4 tx=texture2D(map,vMapUv);${fine ? ` vec2 dd=fwidth(vMapUv)*${small ? '1024.' : '2048.'}; float far=smoothstep(1.2,3.,max(dd.x,dd.y)); if(tx.a<mix(.42,.08+.84*ign5(gl_FragCoord.xy),far)) discard; tx.rgb/=max(tx.a,.05);` : ''} diffuseColor.rgb*=tx.rgb*vTint.rgb;`)
        .replace('#include <emissivemap_fragment>', fine ? `if(vMapUv.y>${LIT.toFixed(4)}) totalEmissiveRadiance+=tx.rgb*uNight*.9;` : 'totalEmissiveRadiance+=vec3(1.,.66,.34)*(.25+tx.rgb*1.4)*vTint.a*uNight*.8;');
    }; m.customProgramCacheKey = keyed(`khu5${fine}`); return m;
  };
  const solid = material(false), fine = material(true), parts = []; let state = 0, worker = null, queue = [], shown = 0;      // state: 0 nothing, 1 in the making, 2 there
  const mesh = (d, m) => {
    const g = new THREE.BufferGeometry(), I = new Uint32Array(d.n * 1.5); for (let i = 0, k = 0; i < d.n; i += 4) { I[k++] = i; I[k++] = i + 1; I[k++] = i + 2; I[k++] = i; I[k++] = i + 2; I[k++] = i + 3; }
    g.setAttribute('position', new THREE.BufferAttribute(d.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(d.N, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(d.T, 2, true)); g.setAttribute('aCol', new THREE.BufferAttribute(d.C, 4, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingBox(); g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
    for (const a of [...Object.values(g.attributes), g.index]) a.onUpload(freed); const o = new THREE.Mesh(g, m); o.receiveShadow = true; o.castShadow = m === solid; o.matrixAutoUpdate = false; group.add(o); return o;
  };
  let parking, generation = 0;
  async function build() {
    const turn = ++generation;
    parking = streetLife.enabled;
    state = 1; let mine; const { size, x0, z0 } = city.tile, base = import.meta.env.BASE_URL, i = Math.floor((CENTRE[0] - x0) / size), j = Math.floor((CENTRE[1] - z0) / size), keys = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (city.tiles[`${i + a}_${j + b}`]) keys.push(`${i + a}_${j + b}`);
    try { mine = await makeWorker(script); } catch (e) { if (turn === generation) { console.error('khu 5 tang', e.message); state = 0; retry = performance.now() + 8000; } return; }
    if (turn !== generation) return mine.terminate(); worker = mine;
    mine.onmessage = ({ data: m }) => { if (worker === mine) queue.push(m); }; mine.onerror = e => { console.error('khu 5 tang', e.message); state = 0; retry = performance.now() + 8000; };
    try {
      const houses = (await Promise.all(keys.map(k => load(`${base}data/t/${k}.json`, 'json')))).flatMap(t => t.buildings.map(b => b[2])).filter(r => Math.hypot(r[0] - CENTRE[0], r[1] - CENTRE[1]) < 560 && !replaced(r));
      if (worker === mine) mine.postMessage({ traffic: parking, grid: city.grid, h, houses, roads: city.roads.filter(([, , p]) => p.some((v, q) => !(q & 1) && Math.hypot(v - CENTRE[0], p[q + 1] - CENTRE[1]) < 700)), small });
    } catch (e) { if (worker !== mine) return; console.error('khu 5 tang', e); state = 0; retry = performance.now() + 8000; }
  }
  let retry = 0;
  function clear() { generation++; worker?.terminate(); worker = null; queue = []; for (const p of parts) for (const m of [p.W, p.F]) if (m) { group.remove(m); m.geometry.dispose(); } parts.length = 0; map.dispose(); map.image?.close?.(); map.image = null; collider.drop('khu5'); state = 0; }
  const tell = v => { v = Math.round(v); if (px[at] !== v) { px[at] = v; world.state.needsUpdate = true; } };
  function update(dt) {
    const p = camera.position, high = camera.fov < 50, away = Math.max(Math.hypot(p.x - CENTRE[0], p.z - CENTRE[1]) - 330, 0), d = Math.hypot(away, high ? p.y * .7 : 0), near = Q.khu5[2], R = Q.khu5[+high];
    if (state && parking !== streetLife.enabled) { shown = 0; tell(0); clear(); }
    if (!state) { if (d < R && performance.now() > retry) build(); if (!state) return; } else if (d > R * 1.25 + 60) { shown = 0; tell(0); clear(); return; }
    const m = queue.shift();                             // one piece per frame
    if (m?.map) { map.image = m.map; map.needsUpdate = true; } else if (m?.end) { const current = generation; collider.add('khu5', [], [], m.posts, m.boxes); worker.terminate(); worker = null; Promise.race([air.warm(group), new Promise(r => setTimeout(r, 2500))]).then(() => { if (state === 1 && current === generation) state = 2; }); }
    else if (m) { const e = { W: mesh(m.W, solid), F: m.F.n ? mesh(m.F, fine) : null }; e.W.visible = false; if (e.F) e.F.visible = false; e.box = e.W.geometry.boundingBox; parts.push(e); }
    if (state < 2) return;
    let k = parts.filter(e => e.W.visible).length; if (k < parts.length) { for (const e of parts) if (!e.W.visible) { e.W.visible = true; break; } k++; } else if (shown < 1) { shown = Math.min(shown + dt * 2, 1); tell(shown * 255); }
    let fresh = 0; for (const e of parts) if (e.F) { const v = e.W.visible && e.box.distanceToPoint(p) < near * (e.F.visible ? 1.12 : 1); if (v && !e.F.visible && fresh++) continue; e.F.visible = v; }
  }
  return { group, update, stats: () => ({ state, tris: parts.reduce((s, e) => s + (e.W.geometry.index.count + (e.F?.geometry.index.count ?? 0)) / 3, 0), parts: parts.length, fine: parts.reduce((s, e) => s + (e.F?.geometry.index.count ?? 0) / 3, 0) }) };
}
