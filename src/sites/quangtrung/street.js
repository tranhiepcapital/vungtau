// 602415348869273: striped curbs, wrapped trunks, tall conifers, clusters
// of white globes and red pennants. Heights and intervals are estimates.
// 946731777369809 show the green tree braces and cast lamp standards.
import { route, inland } from './route.js';
import { join } from './street-plan.js';
import { spot } from './fronts-plan.js';

const { hypot, min, max, sin, cos, PI } = Math;
function closest(x, z, path) {
  let best = Infinity, X, Z;
  for (let i = 1; i < path.length; i++) {
    const [a,b] = path[i-1], dx = path[i][0]-a, dz = path[i][1]-b;
    const t = max(0, min(1, ((x-a)*dx + (z-b)*dz) / (dx*dx+dz*dz || 1)));
    const u = a+t*dx, v = b+t*dz, d = hypot(x-u, z-v);
    if (d < best) { best = d; X = u; Z = v; }
  }
  return [X, Z, best];
}

export function street(kit) {
  const { THREE: T, site: { at: [X,Z] }, land, random, mesh, post } = kit;
  const root = new T.Group(), solid = new T.BoxGeometry(), crown = new T.ConeGeometry(1, 1, 7),
    mast = new T.CylinderGeometry(.7,1,1,4,1,true), trunk = new T.CylinderGeometry(.7,1,1,6,1,true),
    bulb = new T.SphereGeometry(1,5,3), up = new T.Vector3(0,1,0);
  function add(g, color, x,y,z, w,h,d, opts) {
    const m = mesh(g, color, opts);
    m.position.set(x,y,z); m.scale.set(w,h,d);
    root.add(m);
    return m;
  }
  function rod(x,y,z,dx,dy,dz,r, color = '#334750') {
    const v = new T.Vector3(dx,dy,dz);
    const m = add(mast,color,x+dx/2,y+dy/2,z+dz/2,r,v.length(),r);
    m.quaternion.setFromUnitVectors(up,v.normalize());
  }
  const roads = kit.roads.filter(([c]) => !['footway','pedestrian','path','steps'].includes(c))
    .map(([,w,p]) => [w/2, Array.from({ length: p.length/2 }, (_,i) => [p[i*2],p[i*2+1]])]);
  const free = (x,z,r) => roads.every(([w,p]) => closest(x,z,p)[2] > w+r);

  function globes(x,y,z) {
    rod(x,y,z,0,5.05,0,.098);
    rod(x,y,z,0,.7,0,.19);
    add(mast,'#384747',x,y+.68,z,.16,.1,.16,{fine:true});
    add(mast,'#384747',x,y+3.98,z,.14,.11,.14,{fine:true});
    for (let i = 0; i < 4; i++) {
      const dx = .52*cos(i*PI/2), dz = .52*sin(i*PI/2);
      rod(x,y+4,z,dx,.6,dz,.041);
      add(bulb,'#f5ffff',x+dx,y+4.75,z+dz,.21,.21,.21,{ glow: 1 });
    }
    add(bulb,'#f5ffff',x,y+5.21,z,.24,.24,.24,{ glow: 1 });
    kit.lamp?.(x,y+5.21,z,5,false);
    post(x,z,.13);
  }
  // Black advert pillar with two bins at its foot and a small shingled roof (s 170 and 321 inland, beside every second lamp on the sea side).
  const poster = kit.paint(64,128,(g,w,h) => {
    g.fillStyle = '#c24a86'; g.fillRect(-3,-3,w+6,h+6); g.fillStyle = '#e9b7cf'; g.beginPath(); g.arc(w/2,h*.45,w*.27,0,7); g.fill();
    g.fillStyle = '#4fb0bd'; g.fillRect(-3,h*.78,w+6,h*.3); g.fillStyle = '#f3f1ee'; g.fillRect(10,12,w-20,6); g.fillRect(14,24,w-28,4);
  });
  const sheet = new T.PlaneGeometry(1,1);
  function advert(x,z,ux,uz) {
    const y = land(x,z), a = -Math.atan2(uz,ux) + PI/2;
    for (const [h,w,d,c,o] of [[.92,.95,.6,'#232425',0],[1.75,.85,.3,'#2a2b2c',.9],[.16,1.05,.62,'#8d8578',2.65]]) add(solid,c,x,y+o+h/2,z,w,h,d).rotation.y = a;
    for (const k of [0,PI]) { const m = add(sheet,'#ffffff',x+sin(a+k)*.17,y+1.8,z+cos(a+k)*.17,.66,1.4,1,{cell:poster,glow:.5}); m.rotation.y = a+k; }
    post(x,z,.5);
  }
  // A bough is a tilted spray of needles. Thin tips let the sky and the next
  // whorl show through. The inner cone gives the canopy depth and a shadow.
  const needles = kit.paint(256, 144, (g, w, h) => {
    g.lineCap = 'round';
    const stroke = (x, y, a, b, width, color) => {
      g.strokeStyle = color;
      g.lineWidth = width;
      g.beginPath(); g.moveTo(x, y); g.lineTo(a, b); g.stroke();
    };
    stroke(1, h/2, w-6, h/2, 6, '#475133');
    for (const side of [-1, 1]) for (let i = 0; i < 34; i++) {
      const x = 3 + i * 6.3, span = (1 - i/36) ** .6;
      const dx = 26 * span + 11, dy = side * span * (32 + 24 * random());
      stroke(x, h/2, x+dx, h/2+dy, 4, '#516d3c');
      for (let j = 0; j < 18; j++) {
        const t = j/18, px = x+dx*t, py = h/2+dy*t;
        const color = ['#335538','#496f3b','#708547','#839552'][Math.floor(random()*3 + t)];
        stroke(px, py, px+6+random()*13, py+side*(random()*16-5), 3+random()*3, color);
      }
    }
  });
  const spray = new T.PlaneGeometry(1, 1).translate(.5, 0, 0).rotateX(-PI/2);
  // Bare dark trunks: the white wraps of older photographs are gone in November 2024.
  const bark = kit.paint(64,256,(g,w,h) => {
    g.fillStyle = '#544a41'; g.fillRect(-3,-3,w+6,h+6);
  });
  function tree(x,y,z) {
    const r = .15 + random()*.05, h = 8 + random()*3.2;
    add(trunk,'#ffffff',x,y+1.85,z,r,3.7,r,{cell:bark});
    const base = y + 1.75, height = h + 1.5;
    add(crown, '#20382a', x,base+height*.5,z,.5,height,.5);
    for (let k = 0; k < 12; k++) {
      const branches = k < 4 ? 6 : k < 8 ? 4 : 3, t = k / 12, span = 2.05 * (1-t) ** .7 + .1;
      for (let j = 0; j < 6; j++) {
        // Keep the random sequence stable for subsequent trees and the park.
        const a = j * 2*PI/branches + k * 2.4 + random()*.3;
        const width = span*(.84+random()*.24), tilt = random()*.7-.35, pitch = .14+t*.62+random()*.27;
        if (j >= branches) continue;
        const branch = add(spray, '#9fb0a4', x,base+height*t,z,
          width,1,span*1.08,{kind:'cut',cell:needles});
        branch.rotation.set(tilt, a, pitch, 'YZX');
      }
    }
    if (count % 4 === 1 && free(x,z,1.1)) {
      for (let i = 0; i < 3; i++) {
        const dx = .94*cos(i*2*PI/3), dz = .94*sin(i*2*PI/3);
        rod(x+dx,y,z+dz,-dx,2.65,-dz,.05,'#32754a');
      }
    }
    post(x,z,r);
  }
  // One asphalt-facing riser and one top lip per side, with a grass
  // strip between them. Each cross section follows both roads and the DEM.
  const points = [], colors = [], indices = [];
  function quad(a,b,c,d,color) {
    const rgb = new T.Color(color), i = points.length/3;
    indices.push(i,i+1,i+2,i+2,i+3,i);
    for (const p of [a,b,c,d]) { points.push(...p); colors.push(rgb.r,rgb.g,rgb.b); }
  }
  function section(x,z,nx,nz,r) {
    return [[-r,0],[-r,.31],[-r+.14,.31],[r-.14,.31],[r,.31],[r,0]]
      .map(([d,h]) => [x+nx*d,land(x+nx*d,z+nz*d)+h,z+nz*d]);
  }
  for (const at of [168,321]) { const [x,z] = spot(at,7.2), [u,v] = spot(at+1,7.2); advert(x-X,z-Z,u-x,v-z); }
  let s = 0, last = null, planted = -10, count = 0, lamp = 12, globe = 530;
  for (let i = 1; i < route.length; i++) {
    const [a,b] = route[i-1], dx = route[i][0]-a, dz = route[i][1]-b;
    const len = hypot(dx,dz), nx = -dz/len, nz = dx/len, split = i <= join;
    const n = Math.ceil(len/1.25);
    for (let k = 0; k < n; k++, s += len/n) {
      const x = a + dx*k/n - X, z = b + dz*k/n - Z;
      if (split && s > 15) {
        const [u,v,gap] = closest(x+X,z+Z,inland);
        const mx = (x+u-X)/2, mz = (z+v-Z)/2;
        const r = min(2.3,gap/2-5.5,closest(mx+X,mz+Z,route)[2]-5.5);
        if (r > .43 && free(mx,mz,r+.08)) {
          const next = section(mx,mz,(u-X-x)/gap,(v-Z-z)/gap,r);
          if (last) {
            const paint = Math.floor(s/1.25)%2 ? '#e4dfcb' : '#be5342';
            for (let j=0; j<5; j++) quad(last[j],last[j+1],next[j+1],next[j],j===2?'#81984c':paint);
          }
          last = next;
          if (s-planted >= 6.4) {
            (count++%5===2 ? globes : tree)(mx,land(mx,mz)+.23,mz);
            planted = s;
          }
        } else last = null;
      }

      // Turn the warm lamps towards traffic. The lower white clusters
      // continue on the promenade where the median ends.
      const edge = split ? 5.25 : 7, lx = x - nx*(edge+.95), lz = z - nz*(edge+.95);
      if (s < 685 && s >= lamp && free(lx,lz,.68)) {
        const y = land(lx,lz);
        rod(lx,y,lz,0,9.3,0,.115);
        rod(lx,y+8.4,lz,nx*2,.54,nz*2,.06);
        rod(lx,y+8.4,lz,-nx*.85,.25,-nz*.85,.046);
        rod(lx-nx*.85,y+8.65,lz-nz*.85,-nx*.35,.35,-nz*.35,.038);
        kit.lamp?.(lx+nx*2,y+8.86,lz+nz*2,9);
        add(bulb,'#ffe7b0',lx+nx*2,y+8.86,lz+nz*2,.4,.105,.18,{glow:1}).rotation.y = -Math.atan2(nz,nx);
        if (split) {
          add(solid,'#c62b20',lx+nx*.39,y+4.6,lz+nz*.39,.61,1.95,.035).rotation.y = -Math.atan2(nz,nx);
          rod(lx,y+5.57,lz,nx*.78,0,nz*.78,.027);
        }
        post(lx,lz,.15);
        lamp = s+34;
      }
      if (!split && s >= globe && (s >= 691 || lamp-s > 5 && lamp-s < 29)) {
        const out = [1,1.5,2,2.5].find(d => free(lx-nx*d,lz-nz*d,.75));
        if (out) {
          const gx = lx-nx*out, gz = lz-nz*out; globes(gx,land(gx,gz),gz); globe = s+35;
          if (s >= 691) advert(gx-dx/len*3.4,gz-dz/len*3.4,dx/len,dz/len);
        }
      }
    }
  }
  if (points.length) {
    const g = new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(points,3));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    g.setIndex(indices); g.computeVertexNormals();
    root.add(mesh(g));
  }
  return root;
}
