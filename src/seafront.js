import * as THREE from 'three';
import { plantTrees as makeTrees } from './trees.js';
import { beachAccess, inForecourt } from './parkLayout.js';
import * as B from './beachpark.js';
import { makeTamThang } from './tamthang.js';
import { small } from './quality.js';

const MAKERS = { village: B.makeVillage, canopy: B.makeCanopy, spiral: B.makeSpiral, loop: B.makeRedLoop, shell: B.makeShell, arbor: B.makeArbor, wave: B.makeWave, skate: B.makeSkate, whale: B.makeWhale };
const CHUNK = 40;                                        // stations (8 m each) per ground texture

// The park ground is painted unrolled: along the seawall (s) by inland from it (d).
function paint(r, k, front, i0, i1, wide, scale) {
  const s0 = r[i0][5], len = r[i1][5] - s0, c = document.createElement('canvas');
  c.width = Math.round(len * scale); c.height = Math.round(wide * scale);
  const g = c.getContext('2d'), fx = c.width / len, fy = c.height / wide;
  g.setTransform(fx, 0, 0, fy, -s0 * fx, 0);
  const rnd = n => Math.abs(Math.sin(n * 12.9898 + i0) * 43758.5453) % 1;
  const edge = (off, from = i0, to = i1) => { for (let i = from; i <= to; i++) g.lineTo(r[i][5], Math.max(r[i][4] - off, 0)); };
  const band = (a, b, col) => { g.beginPath(); edge(a); for (let i = i1; i >= i0; i--) g.lineTo(r[i][5], Math.max(r[i][4] - b, 0)); g.fillStyle = col; g.fill(); };
  const trace = p => { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); };
  g.fillStyle = '#c9c8c2'; g.fillRect(s0, 0, len, wide);
  const setts = (y0, y1, size, cols) => {                // staggered granite setts
    for (let y = y0, j = 0; y < y1; y += size, j++) for (let x = Math.floor(s0 / size) * size, i = 0; x < s0 + len; x += size, i++) {
      const v = rnd(i * 7.3 + j * 31.7); if (v < .45) { g.fillStyle = cols[v * 60 % cols.length | 0]; g.fillRect(x, y, size * 1.02, size * .5); }
    }
  };
  setts(2, 13, 1, ['#b3b4b2', '#d8d7d1', '#a5a8a9']);
  g.save(); g.beginPath();                               // lawns fill the wide part between promenade and pavement
  for (let i = i0; i <= i1; i++) g.lineTo(r[i][5], 13 + 1.6 * Math.sin(r[i][5] * .07));
  for (let i = i1; i >= i0; i--) g.lineTo(r[i][5], Math.max(r[i][4] - 11, 13 + 1.6 * Math.sin(r[i][5] * .07)));
  g.clip();
  g.fillStyle = '#788342'; g.fillRect(s0, 0, len, wide);
  // Fine turf variation, without the large painted ellipses crossing paths.
  for (let n = 0; n < len * wide * .42; n++) {
    g.fillStyle = n % 2 ? 'rgba(188,162,97,.19)' : 'rgba(66,99,46,.16)';
    g.fillRect(s0 + rnd(n) * len, 13 + rnd(n + .5) * (wide - 13), 1.15, .72);
  }
  g.restore();
  g.lineCap = g.lineJoin = 'round';
  const mine = a => a[0] === k;
  for (const [, p] of front.plazas.filter(mine)) { trace(p); g.closePath(); g.fillStyle = '#cfcdc6'; g.fill(); g.lineWidth = .5; g.strokeStyle = '#f1efe9'; g.stroke(); }
  for (const [, p, w] of front.walks.filter(mine)) { trace(p); g.lineWidth = w + .7; g.strokeStyle = '#efede6'; g.stroke(); }
  for (const [, p, w] of front.walks.filter(mine)) { trace(p); g.lineWidth = w; g.strokeStyle = w < 3 ? '#dfd9ca' : w < 4 ? '#939490' : '#bdbdb8'; g.stroke(); }
  // Large round granite inlays at either end of the two paved parking courts.
  const [cx,cy]=k ? [109,46] : [1748,46];
  if (cx+19>=s0 && cx-19<=s0+len) {
    for(const [radius,colour] of [[18,'#868c90'],[13.5,'#b6babc']]) {
      g.beginPath(); g.arc(cx,cy,radius,0,Math.PI*2); g.fillStyle=colour; g.fill();
    }
    g.fillStyle='#f4f3e9';
    const direction=k?-1:1;
    for(let i=19;i<56;i+=2.65) for(const offset of [-4,11]) g.fillRect(cx+i*direction,cy+offset,.22,4.7);
  }
  band(11, 2.4, '#d6c3aa');                              // terracotta pavement, then the hedge next to the road
  for (let x = Math.ceil(s0), n = 0; x < s0 + len; x++, n++) {
    const i = Math.min(i0 + Math.floor((x - s0) / 8), i1 - 1), f = (x - r[i][5]) / (r[i + 1][5] - r[i][5]), w = r[i][4] + (r[i + 1][4] - r[i][4]) * f;
    for (let j = 0; j < 8; j++) if ((x + j) % 2 === 0) { g.fillStyle = (x - j) % 4 === 0 ? '#a09382' : '#ead8bd'; g.fillRect(x, w - 10.8 + j, 1, 1); }
  }
  band(2.4, .5, '#557f39'); band(.5, 0, '#dedbd2');
  g.fillStyle = '#e4e2da'; g.fillRect(s0, 0, len, 1.2);  // coping
  // Cột Cờ's checkerboard forecourt aligned with the sea wall.
  if(k===0 && s0<507 && s0+len>454) {
    g.beginPath();g.ellipse(480,22,26,22,0,0,2*Math.PI);g.clip();
    g.fillStyle='#ddd4c2';g.fillRect(454,0,52,44);
    g.fillStyle='#717e88';
    for(let x=454;x<507;x+=2) for(let y=0;y<44;y+=2) g.fillRect(x,y,.99,.99);
  }
  return c;
}

// warm pools of lamp light, same unrolled layout; lamp spots every 24 m on the promenade and the pavement
const lampsOf = r => r.flatMap((v, i) => i % 3 ? [] : v[4] > 24 ? [[i, 12.2], [i, v[4] - 11.4]] : [[i, 12.2]]);
function pools(r, i0, i1, wide) {
  const s0 = r[i0][5], len = r[i1][5] - s0, c = document.createElement('canvas');
  c.width = Math.round(len); c.height = Math.round(wide);
  const g = c.getContext('2d'); g.fillStyle = '#0a0805'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'lighter';
  for (const [i, d] of lampsOf(r)) {
    const x = r[i][5] - s0, q = g.createRadialGradient(x, d, 0, x, d, 13);
    q.addColorStop(0, 'rgba(255,196,120,.9)'); q.addColorStop(.35, 'rgba(255,176,96,.35)'); q.addColorStop(1, 'rgba(255,160,80,0)');
    g.fillStyle = q; g.fillRect(x - 13, d - 13, 26, 26);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function makeLamps(front, top) {
  const at = front.ribbons.flatMap(r => lampsOf(r).map(([i, d]) => [r[i][0] + r[i][2] * d, r[i][1] + r[i][3] * d])).filter(([x,z])=>!inForecourt(front.features,x,z));
  const head = new THREE.MeshStandardMaterial({ color: '#f4ead2', emissive: '#ffd08a', emissiveIntensity: 0 }); head.userData.night = 3;
  const o = new THREE.Object3D();
  return [[new THREE.CylinderGeometry(.07, .11, 5, 5).translate(0, 2.5, 0), new THREE.MeshStandardMaterial({ color: '#4a5055', roughness: .7 })],
    [new THREE.CylinderGeometry(.42, .3, .22, 8).translate(0, 5.1, 0), head]].map(([g, m]) => {
    const mesh = new THREE.InstancedMesh(g, m, at.length);
    at.forEach(([x, z], i) => { o.position.set(x, top, z); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); });
    mesh.castShadow = true; mesh.computeBoundingSphere(); return mesh;
  });
}

export function makeSeafront(city, height, renderer, uniforms) {
  const front = { ...city.seafront, ...B.parkPlan(city.seafront) }, top = front.top, group = new THREE.Group(), solids = [];
  const scale = small ? 3.2 : 6.3;
  const steps = [], stepIdx = [];
  front.ribbons.forEach((r, k) => {
    for (let i0 = 0; i0 < r.length - 1; i0 += CHUNK) {
      const i1 = Math.min(i0 + CHUNK, r.length - 1), wide = Math.max(...r.slice(i0, i1 + 1).map(v => v[4])), s0 = r[i0][5], len = r[i1][5] - s0;
      const pos = [], uv = [], idx = [];
      for (let i = i0; i <= i1; i++) {
        const [x, z, nx, nz, w, s] = r[i], n = pos.length / 3;
        pos.push(x, top, z, x + nx * w, top, z + nz * w, x + nx * w, top - 1.5, z + nz * w);
        uv.push((s - s0) / len, 1, (s - s0) / len, 1 - w / wide, (s - s0) / len, 1 - w / wide);
        if (i < i1) idx.push(n, n + 3, n + 1, n + 1, n + 3, n + 4, n + 1, n + 4, n + 2, n + 2, n + 4, n + 5);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => +(i % 3 === 1)), 3));
      const map = new THREE.CanvasTexture(paint(r, k, front, i0, i1, wide, scale));
      map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map, roughness: 1, side: THREE.DoubleSide, emissive: '#fff', emissiveMap: pools(r, i0, i1, wide), emissiveIntensity: 0 }));
      m.material.userData.night = .75;
      m.receiveShadow = true; group.add(m);
    }
    // The old revetment has separate flights, unlike the long stepped
    // promenade. Split at each opening so the sides remain vertical.
    const stairs=[[0,0]];
    for(let j=0;j<9;j++) stairs.push([-.62*j,-.42*(j+1)],[-.62*(j+1),-.42*(j+1)]);
    const wall=[[0,0],[-.28,-.12],[-.54,-3.78]];
    function strip(a,b,profile) {
      const base=steps.length/3, n=profile.length;
      for(const [x,z,nx,nz] of [a,b]) for(const [d,y] of profile) steps.push(x+nx*d,top+y,z+nz*d);
      for(let j=1;j<n;j++) {
        const i=base+j;
        stepIdx.push(i,i+n,i-1,i-1,i+n,i+n-1);
      }
    }
    const openings=beachAccess.flatMap(s=>[s-3,s+3]);
    for(let i=1;i<r.length;i++) {
      const a=r[i-1],b=r[i];
      if(k || a[5]>=820) { strip(a,b,stairs); continue; }
      const cuts=[a[5],...[...openings,820].filter(s=>s>a[5] && s<b[5]),b[5]];
      const sample=s=>a.map((v,j)=>v+(b[j]-v)*(s-a[5])/(b[5]-a[5]));
      for(let j=1;j<cuts.length;j++){
        const mid=(cuts[j-1]+cuts[j])/2, left=sample(cuts[j-1]), right=sample(cuts[j]);
        const flight=mid>=820 || beachAccess.some(s=>Math.abs(mid-s)<3);
        strip(left,right,flight?stairs:wall);
        if(!flight) continue;
        for(const p of [left,right]) {
          if(!openings.includes(p[5]) && p[5]!==820) continue;
          const base=steps.length/3;
          steps.push(p[0],top-3.78,p[1]);
          for(const [d,y] of stairs) steps.push(p[0]+p[2]*d,top+y,p[1]+p[3]*d);
          for(let t=2;t<stairs.length;t++) stepIdx.push(base,base+t,base+t+1);
        }
      }
    }
  });
  const sg = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(steps, 3));
  sg.setIndex(stepIdx);
  const flat = sg.toNonIndexed(); flat.computeVertexNormals();
  const st = new THREE.Mesh(flat, new THREE.MeshStandardMaterial({ color: '#c9c7c0', roughness: 1, side: THREE.DoubleSide }));
  st.receiveShadow = st.castShadow = true; group.add(st);

  const at = (g, x, z, turn, y = top) => { g.position.set(x, y, z); g.rotation.y = turn; g.updateMatrixWorld(true); group.add(g); solids.push(g); return g; };
  group.add(makeInlandSquare(city,height));
  at(front.garden, 0, 0, 0);
  const [ox, oz, turn] = front.square;
  at(makeTamThang(uniforms), ox, oz, turn, top + .06);
  for (const [name, x, z, a] of front.features) at(MAKERS[name](), x, z, a);

  const seed = n => Math.abs(Math.sin(n * 78.233) * 43758.5453) % 1, spots = [], people = [];
  // The inventory lists 11 towers. Positions along the wall are estimates.
  const towers = [[24,284,553,803,1082,1380,1660],[110,370,650,910]].map((stations,k) =>
    new Set(stations.map(s => front.ribbons[k].reduce((a,b)=>Math.abs(a[5]-s)<Math.abs(b[5]-s)?a:b))));
  front.ribbons.forEach((r, k) => r.forEach(([x, z, nx, nz, w], i) => {
    const a = Math.atan2(-nx, -nz), p = d => [x + nx * d, z + nz * d], n = i + k * 500;
    const onSand = d => { const [u, v] = p(-d), y = height(u, v); if (y > .25) return [u, y, v]; };
    if (i % 13 === 6 && onSand(24)) spots.push([...onSand(24), a]);
    if (i % 29 === 14) at(B.makeTent(), ...p(-17), a + seed(n), height(...p(-17)));
    if (towers[k].has(r[i])) {
      // onSand returns Three.js order (x, elevation, z), while at takes x,z,turn,y.
      const [fx,fz] = p(-8);
      const [u,y,v] = onSand(34) ?? onSand(23) ?? onSand(12) ?? [fx,height(fx,fz),fz];
      at(B.makeLifeguard(),u,v,a,y);
    }
    if (i % 14 === 9 && !inForecourt(front.features,...p(3))) at(B.makeMast(), ...p(3), a);
    for (let j = 0; j < 2; j++) {
      const s = onSand(8 + seed(n + j * .37) * 85); if (s) people.push([...s, seed(n + j) * 6.28]);
      const [u, v] = p(3 + seed(n * 1.7 + j) * 9); if(!inForecourt(front.features,u,v)) people.push([u, top, v, a + Math.PI / 2 + (seed(n + j * 3) > .5 ? Math.PI : 0)]);
    }
  }));
  const trees=[];
  for (let i=0;i<front.trees.length;i+=3) {
    const [x,z,kind]=front.trees.slice(i,i+3);
    if(!inForecourt(front.features,x,z)) trees.push(x,z,kind);
  }
  group.add(B.makeBeachLife(spots), B.makePeople(people), ...makeLamps(front, top), makeTrees(trees, () => top + .3));

  // paving level inside the park and square, for anything that stands on the ground
  const inside = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z !== p[j][1] > z && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
  const ca = Math.cos(turn), sa = Math.sin(turn);
  const areas = [...front.ribbons.map(r => [...r.map(v => [v[0], v[1]]), ...r.map(v => [v[0] + v[2] * v[4], v[1] + v[3] * v[4]]).reverse()]),
    [[-109, -50], [109, -50], [109, 31], [25, 32], [8, 47], [-8, 47], [-25, 32], [-109, 31]].map(([a, b]) => [ox + a * ca + b * sa, oz - a * sa + b * ca])];
  const ground = (x, z) => areas.some(p => inside(p, x, z)) ? top : height(x, z);
  return { group, solids, ground };
}

// 165 and 165A are two separate parcels. Drape the granite pattern on the
// existing DEM triangles so Lê Hồng Phong between them stays open to traffic.
function makeInlandSquare(city,height) {
  const { lots, square:[ox,oz,a] }=city.seafront;
  const { x0,z0,step }=city.grid, ca=Math.cos(a), sa=Math.sin(a);
  const group=new THREE.Group(), palms=[];
  group.name='165-165A';
  const local=(x,z)=>[(x-ox)*ca-(z-oz)*sa,(x-ox)*sa+(z-oz)*ca];
  const world=(u,v)=>[ox+u*ca+v*sa,oz-u*sa+v*ca];
  const canvas=document.createElement('canvas');
  canvas.width=1664; canvas.height=640;
  const g=canvas.getContext('2d');
  g.setTransform(6,0,0,6,900,960);
  g.beginPath();
  for (const p of lots) {
    g.moveTo(...local(p[0],p[1]));
    for(let i=2;i<p.length;i+=2) g.lineTo(...local(p[i],p[i+1]));
    g.closePath();
  }
  g.clip();
  g.fillStyle='#dedbd4'; g.fillRect(-150,-160,278,107);
  const granite = ['#c9c8c3','#d4d3cd','#dedad1','#d9d9d4'];
  for(let u=-150;u<128;u+=2) for(let v=-160;v<-54;v+=1) {
    g.fillStyle=granite[(Math.abs(Math.sin(u*3.1+v*7.5)*7654)|0) & 3];
    g.fillRect(u,v,1.96,.97);
  }
  for(let u=-144;u<125;u+=8) {
    g.fillStyle='#93989b'; g.fillRect(u,-153,.54,83);
    g.fillStyle='#f7f4e9'; g.fillRect(u+.54,-153,.35,83);
  }
  for(const side of [-1,1]) {
    for(const v of [-145,-136,-87]) for(const u of [43,52,61,70,79,88,97]) {
      const x=side*u;
      g.fillStyle='#667c40';g.fillRect(x-2,v-2,4,4);
      palms.push(...world(x,v),1);
    }
    g.fillStyle='#778c48';g.fillRect(side>0?39:-101,-148,62,15);
  }
  const pos=[],uv=[],idx=[];
  const sx=x0+Math.floor((ox-235-x0)/step)*step, sz=z0+Math.floor((oz-205-z0)/step)*step;
  const n=Math.ceil(310/step)+1;
  for(let j=0;j<n;j++) for(let i=0;i<n;i++) {
    const x=sx+i*step,z=sz+j*step,[u,v]=local(x,z),k=j*n+i;
    pos.push(x,height(x,z)+.035,z); uv.push((900+6*u)/1664,1-(960+6*v)/640);
    if(i&&j) idx.push(k-n-1,k-1,k-n,k-n,k-1,k);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setIndex(idx); geo.computeVertexNormals();
  const map=new THREE.CanvasTexture(canvas); map.colorSpace=THREE.SRGBColorSpace; map.anisotropy=4;
  const mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map,alphaTest:.5,roughness:.94,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
  mesh.receiveShadow=true;
  group.add(mesh,makeTrees(palms,(x,z)=>height(x,z)+.33));
  return group;
}
