import './map.css';

const $ = id => document.getElementById(id);
const sea = '#b2dfdf', ink = '#14323d', red = '#c8472f';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Coast and main roads beyond the modelled city (scripts/fetch_around.py), so that the land does not end in a straight cut.
// Baked once into an offscreen canvas so panning/zooming never re-tessellates 16k+ evenodd vertices.
let around = null, asked = false;
function askAround(done) {
  if (asked) return; asked = true;
  fetch(`${import.meta.env.BASE_URL}data/around.json`).then(q => { if (!q.ok) throw new Error(q.status); return q.json(); }).then(({ land, roads }) => {
    let minX = Infinity, minZ = Infinity, maxX = -Infinity, maxZ = -Infinity;
    const grow = pts => {
      for (let i = 0; i < pts.length; i += 2) {
        const x = pts[i], z = pts[i + 1];
        if (x < minX) minX = x; if (x > maxX) maxX = x;
        if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
      }
    };
    const line = (path, points, close) => { for (let i = 0; i < points.length; i += 2) i ? path.lineTo(points[i], points[i+1]) : path.moveTo(points[0], points[1]); if (close) path.closePath(); };
    const landPath = new Path2D(), roadPath = new Path2D();
    for (const polygon of land) for (const ring of polygon) { grow(ring); line(landPath, ring, true); }
    for (const road of roads) { grow(road); line(roadPath, road); }
    const aw = maxX - minX, ah = maxZ - minZ, s = 2048 / Math.max(aw, ah);
    const img = document.createElement('canvas');
    img.width = Math.ceil(aw * s); img.height = Math.ceil(ah * s);
    const g = img.getContext('2d');
    g.scale(s, s); g.translate(-minX, -minZ);
    g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#ebe7d8'; g.fill(landPath, 'evenodd');
    g.strokeStyle = '#fbf9f2'; g.lineWidth = Math.max(13, 1.8 / s); g.stroke(roadPath);
    around = { img, x: minX, z: minZ, w: aw, h: ah };
    done();
  }).catch(e => console.warn('Map surroundings:', e));
}

// Cache land cover, relief, an overview bitmap for low zoom, and spatially bucketed street paths for sharp close-ups.
function basemap({ grid, cover, roads }, height) {
  const { x0, z0, nx, nz, step } = grid;
  const w = (nx - 1) * step, h = (nz - 1) * step;
  const land = document.createElement('canvas');
  const spacing = Math.max(3, Math.max(w, h) / 2048);
  land.width = Math.ceil(w / spacing); land.height = Math.ceil(h / spacing);
  const dx = w / land.width, dz = h / land.height;
  const g = land.getContext('2d');
  const pixels = g.createImageData(land.width, land.height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const y = height(x0 + (i / 4 % land.width) * dx, z0 + Math.floor(i / 4 / land.width) * dz);
    const t = clamp((y - 12) / 95, 0, 1);
    pixels.data[i] = 243 - 80 * t; pixels.data[i+1] = 235 - 31 * t;
    pixels.data[i+2] = 215 - 48 * t; pixels.data[i+3] = y >= 0 ? 255 : 0;
  }
  g.putImageData(pixels, 0, 0);
  g.setTransform(1/dx, 0, 0, 1/dz, -x0/dx, -z0/dz);
  g.globalCompositeOperation = 'source-atop';
  const paths = (path, points) => {
    path.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) path.lineTo(points[i], points[i+1]);
  };
  for (const [key, color] of Object.entries({ mangrove:'#93c4a9', grass:'#c7dfb3', wood:'#a1cda6', scrub:'#b2d5aa', pitch:'#badba9', sand:'#ffe0a4', water:sea })) {
    g.fillStyle = color;
    for (const polygon of cover[key] ?? []) { g.beginPath(); paths(g, polygon); g.fill(); }
  }
  const CELL = 800, cellMap = new Map();
  for (const [, width, points] of roads) {
    if (width < 5) continue;
    let rMinX = Infinity, rMinZ = Infinity, rMaxX = -Infinity, rMaxZ = -Infinity;
    for (let i = 0; i < points.length; i += 2) {
      const rx = points[i], rz = points[i + 1];
      if (rx < rMinX) rMinX = rx; if (rx > rMaxX) rMaxX = rx;
      if (rz < rMinZ) rMinZ = rz; if (rz > rMaxZ) rMaxZ = rz;
    }
    const key = `${Math.floor((rMinX + rMaxX) * .5 / CELL)},${Math.floor((rMinZ + rMaxZ) * .5 / CELL)}`;
    let cell = cellMap.get(key);
    if (!cell) cellMap.set(key, cell = { minX: rMinX, minZ: rMinZ, maxX: rMaxX, maxZ: rMaxZ, widths: new Map() });
    else {
      if (rMinX < cell.minX) cell.minX = rMinX; if (rMaxX > cell.maxX) cell.maxX = rMaxX;
      if (rMinZ < cell.minZ) cell.minZ = rMinZ; if (rMaxZ > cell.maxZ) cell.maxZ = rMaxZ;
    }
    let p = cell.widths.get(width);
    if (!p) cell.widths.set(width, p = new Path2D());
    paths(p, points);
  }
  const cells = [...cellMap.values()];
  const strokeCells = (ctx, scale, list) => {
    ctx.lineCap = ctx.lineJoin = 'round';
    for (const edge of [true, false]) {
      ctx.strokeStyle = edge ? '#b5b6a8' : '#fffefa';
      for (const cell of list) {
        for (const [width, path] of cell.widths) {
          ctx.lineWidth = Math.max(width, (width >= 8 ? 2.4 : .85) / scale) + (edge ? 1.4 / scale : 0);
          ctx.stroke(path);
        }
      }
    }
  };
  // Zoomed out, the whole town is one picture, so that dragging strokes no paths. Streets keep their width on the screen, not on the
  // ground, or they would fade away in the full view: the picture is drawn again when the zoom has changed by a fifth.
  const overview = document.createElement('canvas'), ovScale = 2048 / Math.max(w, h); let baked = 0;
  const bake = scale => {
    const band = 1.2 ** Math.round(Math.log(scale) / Math.log(1.2)); if (band === baked) return; baked = band;
    overview.width = Math.ceil(w * ovScale); overview.height = Math.ceil(h * ovScale);
    const og = overview.getContext('2d');
    og.fillStyle = sea; og.fillRect(0, 0, overview.width, overview.height);
    og.scale(ovScale, ovScale); og.translate(-x0, -z0);
    og.drawImage(land, x0, z0, w, h);
    strokeCells(og, band, cells);
  };

  const x1 = x0 + w, z1 = z0 + h;
  return (ctx, scale, view) => {
    const insideCity = view && view[0] >= x0 && view[2] <= x1 && view[1] >= z0 && view[3] <= z1;
    if (around && !insideCity) ctx.drawImage(around.img, around.x, around.z, around.w, around.h);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, z0, w, h); ctx.clip();
    if (scale * Math.min(devicePixelRatio, 2) <= ovScale * 1.3) {       // finer than that the picture would be soft
      bake(scale);
      ctx.drawImage(overview, x0, z0, w, h);
    } else {
      ctx.fillStyle = sea; ctx.fillRect(x0, z0, w, h);
      ctx.drawImage(land, x0, z0, w, h);
      const visible = view ? cells.filter(c => c.maxX >= view[0] && c.minX <= view[2] && c.maxZ >= view[1] && c.minZ <= view[3]) : cells;
      strokeCells(ctx, scale, visible);
    }
    ctx.restore();
  };
}

function surface(canvas) {
  const w = canvas.clientWidth, h = canvas.clientHeight, d = Math.min(devicePixelRatio, 2);
  const pw = Math.round(w * d), ph = Math.round(h * d);
  if (canvas.width !== pw) canvas.width = pw;
  if (canvas.height !== ph) canvas.height = ph;
  const ctx = canvas.getContext('2d', { alpha: false });
  ctx.setTransform(d, 0, 0, d, 0, 0);
  ctx.fillStyle = sea; ctx.fillRect(0, 0, w, h);
  return { ctx, w, h };
}

function arrow(ctx, x, y, heading, color) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-heading);
  ctx.beginPath(); ctx.moveTo(0,-15); ctx.lineTo(10,11); ctx.lineTo(0,7); ctx.lineTo(-10,11); ctx.closePath();
  ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = 'white';
  ctx.shadowColor = '#14323d80'; ctx.shadowBlur = 6; ctx.stroke();
  ctx.fillStyle = color; ctx.fill(); ctx.restore();
}

export function makeMap(city, height, places, ride, place) {
  const dialog = $('atlas'), canvas = dialog.querySelector('canvas'), mini = $('mini').querySelector('canvas');
  const miniLabel = $('mini').querySelector('span');
  const status = dialog.querySelector('[role=status]');
  const { x0, z0, nx, nz, step } = city.grid;
  const width = (nx-1)*step, depth = (nz-1)*step;
  let drawBase, last = -Infinity, cx, cz, scale, spot, target, reversed, raf = 0, placeSizes = null;
  const nearest = ({ x, z }) => {
    let distance = Infinity, name;
    for (const [label, [a,b]] of places) {
      const d = Math.hypot(x-a, z-b);
      if (d < distance) { distance = d; name = label; }
    }
    return name + ' · ' + (distance < 1000 ? Math.round(distance) + '\u00a0m' : (distance/1000).toFixed(1) + '\u00a0km');
  };
  // Only repaint streets when the rider nears the edge of this local tile.
  const tile = document.createElement('canvas');
  const half = 640, dots = 1.2;            // metres each way: enough for the turned view at top speed
  tile.width = tile.height = 2*half*dots;
  let tileX = Infinity, tileZ = Infinity;
  const scheduleDraw = () => {
    if (raf || !dialog.open) return;
    raf = requestAnimationFrame(() => { raf = 0; if (dialog.open) draw(); });
  };
  const redo = () => { tileX = Infinity; scheduleDraw(); };
  function update(now) {
    if (now - last < 66) return;
    last = now;
    drawBase ??= basemap(city, height); askAround(redo);
    const { ctx, w, h } = surface(mini), p = ride.pos;
    const k = w / (275 + Math.abs(ride.speed)*8);
    ctx.save(); ctx.translate(w/2,h*.64); ctx.rotate(ride.heading);
    ctx.scale(k,k); ctx.translate(-p.x,-p.z);
    if (Math.abs(p.x-tileX)>160 || Math.abs(p.z-tileZ)>160) {
      tileX = p.x; tileZ = p.z;
      const g = tile.getContext('2d');
      g.clearRect(0,0,tile.width,tile.height); g.save();
      g.scale(dots,dots); g.translate(half-tileX,half-tileZ);
      drawBase(g, .6, [tileX - half, tileZ - half, tileX + half, tileZ + half]); g.restore();
    }
    ctx.drawImage(tile,tileX-half,tileZ-half,2*half,2*half); ctx.restore();
    arrow(ctx,w/2,h*.64,0,red);
    const text = nearest(p);
    if (miniLabel.textContent !== text) miniLabel.textContent = text;
  }

  function draw() {
    const { ctx, w, h } = surface(canvas);
    cx = clamp(cx,x0,x0+width); cz = clamp(cz,z0,z0+depth);
    const hw = w / 2 / scale, hh = h / 2 / scale;
    ctx.save(); ctx.translate(w/2,h/2); ctx.scale(scale,scale); ctx.translate(-cx,-cz);
    drawBase(ctx, scale, [cx - hw, cz - hh, cx + hw, cz + hh]); ctx.restore();
    const X = x => w/2+(x-cx)*scale, Y = z => h/2+(z-cz)*scale;
    const markers = [];
    if (ride.on) markers.push([X(ride.pos.x),Y(ride.pos.z),ride.heading,red]);
    if (spot) markers.push([X(spot.x),Y(spot.z),spot.angle,ink]);
    const boxes = markers.map(([x,y]) => [x-16,y-16,32,32]);
    boxes.push([w-72,h/2-80,72,160]);
    for (const [, [a,b]] of places) boxes.push([X(a)-4,Y(b)-4,8,8]);
    ctx.font = '600 13px system-ui'; ctx.textBaseline = 'middle';
    if (!placeSizes) placeSizes = places.map(([name]) => ctx.measureText(name).width + 16);
    for (let i = 0; i < places.length; i++) {
      const [name, [a, b]] = places[i], x = X(a), y = Y(b);
      if (x < -8 || x > w + 8 || y < -8 || y > h + 8) continue;
      const size = placeSizes[i];
      ctx.fillStyle = ink; ctx.strokeStyle = 'white'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x,y,4,0,Math.PI*2); ctx.fill(); ctx.stroke();
      if (x<0 || x>w || y<0 || y>h) continue;
      for (const [dx,dy] of [[-size/2,-34],[-size/2,10],[-size-26,-12],[26,-12],[-size/2,-60],[-size/2,36],[-size-32,-45],[-size-32,22]]) {
        const l = clamp(x+dx,5,w-size-5), t = y+dy;
        if (t<0 || t+24>h || boxes.some(([u,v,r,s]) => l<u+r+3 && l+size+3>u && t<v+s+3 && t+27>v)) continue;
        ctx.strokeStyle = '#14323d75'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(clamp(x,l+5,l+size-5),t+12); ctx.stroke();
        ctx.fillStyle = '#fffaf0f5'; ctx.beginPath(); ctx.roundRect(l,t,size,24,7); ctx.fill();
        ctx.fillStyle = ink; ctx.fillText(name,l+8,t+12);
        boxes.push([l,t,size,24]); break;
      }
    }
    for (const [x,y,angle,color] of markers) {
      ctx.fillStyle = color + '30'; ctx.strokeStyle = color; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x,y,20,0,2*Math.PI); ctx.fill(); ctx.stroke();
      arrow(ctx,x,y,angle,color);
    }
    const metres = [2000,1000,500,200,100,50,20,10].find(m => m*scale <= 100);
    ctx.fillStyle = ink; ctx.strokeStyle = 'white'; ctx.lineWidth = 3;
    ctx.strokeText(metres+' m',16,h-118); ctx.fillText(metres+' m',16,h-118);
    ctx.fillRect(16,h-108,metres*scale,2);
  }
  const fitScale = () => Math.min((canvas.clientWidth-32)/width,(canvas.clientHeight-150)/depth);
  function fit(render = true) {
    cx = x0+width/2; cz = z0+depth/2; scale = fitScale(); if (render) scheduleDraw();
  }
  function zoom(factor, x = canvas.clientWidth/2, y = canvas.clientHeight/2) {
    const next = clamp(scale*factor,fitScale(),4);
    cx += (x-canvas.clientWidth/2)*(1/scale-1/next);
    cz += (y-canvas.clientHeight/2)*(1/scale-1/next);
    scale = next; scheduleDraw();
  }
  function preview() {
    spot = target && ride.findSpot(target, true, reversed);
    $('legend').lastElementChild.hidden = !spot;
    $('placeBike').hidden = !spot; $('reverse').hidden = !spot?.canFlip;
    status.textContent = spot ? nearest(spot) : target ? 'Hãy chọn gần đường hơn' : 'Chọn một con đường để đặt xe';
    draw();
  }
  function open() {
    drawBase ??= basemap(city, height); askAround(redo);
    ride.pause(true); target = spot = null;
    $('legend').firstElementChild.hidden = !ride.on;
    $('locate').hidden = !ride.on;
    dialog.showModal(); fit(false); preview();
  }
  const pointers = new Map();
  dialog.onclose = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } pointers.clear(); ride.pause(false); last = -Infinity; };
  $('mini').onclick = $('mapButton').onclick = open;
  $('dismiss').onclick = () => dialog.close();
  $('fit').onclick = fit;
  $('locate').onclick = () => { cx = ride.pos.x; cz = ride.pos.z; scale = .85; scheduleDraw(); };
  $('zoomIn').onclick = () => zoom(1.6);
  $('zoomOut').onclick = () => zoom(1/1.6);
  $('reverse').onclick = () => { reversed = !reversed; preview(); };
  $('placeBike').onclick = () => { if (spot) { dialog.close(); place(spot); } };
  addEventListener('keydown', e => {
    if (e.code !== 'KeyM' || document.querySelector('dialog[open]:not(#atlas)') || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    dialog.open ? dialog.close() : open();
  });
  addEventListener('resize', () => { if (dialog.open) fit(); });
  canvas.onwheel = e => { e.preventDefault(); zoom(Math.exp(-e.deltaY*.002),e.clientX,e.clientY); };
  let tap;
  canvas.onpointerdown = e => {
    if (e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,e);
    tap = pointers.size === 1 ? e : null;
  };
  canvas.onpointermove = e => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    if (tap && Math.hypot(e.clientX-tap.clientX,e.clientY-tap.clientY)<5) return;
    tap = null;
    pointers.set(e.pointerId,e);
    const other = [...pointers.values()].find(p => p !== e);
    const distance = p => Math.max(1,Math.hypot(p.clientX-other.clientX,p.clientY-other.clientY));
    cx -= (e.clientX-prev.clientX)/scale/pointers.size;
    cz -= (e.clientY-prev.clientY)/scale/pointers.size;
    if (other) zoom(distance(e)/distance(prev),(e.clientX+other.clientX)/2,(e.clientY+other.clientY)/2);
    else scheduleDraw();
  };
  canvas.onpointerup = e => {
    pointers.delete(e.pointerId);
    if (!tap) return;
    tap = null; reversed = false;
    target = [cx+(e.clientX-canvas.clientWidth/2)/scale,cz+(e.clientY-canvas.clientHeight/2)/scale];
    preview();
  };
  canvas.onpointercancel = e => { pointers.delete(e.pointerId); tap = null; };
  return { update, get open() { return dialog.open; } };
}
