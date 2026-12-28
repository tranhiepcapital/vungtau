// Trần Phú, stations from the beginning of each OSM way in world.json.
// (red/white), 1656014071612210 (granite). Breaks, offsets and heights
// estimated against kerbs. The open rail at Bãi Dâu belongs to its site.
import { realOf } from './streets-real.js';
import { walk } from './props-plan.js';

export function quayWalls(city, roads, land) {
  const out = new Map(), { x0, z0, size } = city.tile;
  for (const [,w,p,id] of city.roads) {
    if (realOf(id)?.on[0] !== 'Trần Phú') continue;
    const s = [0];
    for (let i = 2; i < p.length; i += 2) s.push(s.at(-1) + Math.hypot(p[i]-p[i-2], p[i+1]-p[i-1]));
    const line = { p, s };
    function at(t, gap) {
      const { x, z } = walk(line,t), { x:a, z:b } = walk(line,t-4), { x:c, z:d } = walk(line,t+4);
      const k = (w/2 + gap) / Math.hypot(c-a,d-b);
      const u = x-(d-b)*k, v = z+(c-a)*k;
      return [u,v,Math.max(land(u,v),land(x,z)-.12),(b-d)*k/(w/2+gap),(c-a)*k/(w/2+gap)];
    }
    function run(start, end, gap, style) {
      const n = Math.ceil((end-start)/(style === 8 ? 1.55 : 4));
      let a = at(start,gap), last;
      for (let i = 1; i <= n; i++) {
        const b = at(start + (end-start)*i/n,gap), x = (a[0]+b[0])/2, z = (a[1]+b[1])/2;
        const key = Math.floor((x-x0)/size)+'_'+Math.floor((z-z0)/size);
        if (roads.probe(x,z).dc > .8 && roads.probe(a[0],a[1]).dc > .6 && roads.probe(b[0],b[1]).dc > .6) {
          if (!out.has(key)) out.set(key,[]);
          const row = [a[0],a[1],b[0],b[1],0,style,a[2],b[2],i,a[3],a[4],b[3],b[4],true,true];
          if (last && last[8] === i-1) last[14] = row[13] = false;
          out.get(key).push(row);
          last = row;
        }
        a = b;
      }
    }
    if (s.at(-1) > 7300 && p[0] > -700) {
      for (const [a,b] of [[3400,3540],[3630,3730],[3880,4020],[4050,4110],[6450,6560]]) run(a,b,2.5,9);
      run(4120,4526,2.55,8);
      run(7195,7318,3.6,10);
    } else if (Math.abs(p[0]+2145)<2 && s.at(-1)>800) {
      run(8,365,4,10);
      run(738,806,4,10);
    }
  }
  return out;
}

// Merged with the neighbouring courtyard walls, sharing the collision outline.
export function drawQuay(S, w, land, seed) {
  const [x,z,u,v,,style,y,h,i] = w;
  const rise = style === 8 ? .88 : style === 9 ? .77 : .97;
  const color = style === 8 ? (i%2 ? [181,53,68] : [222,221,206]) : style === 9 ? [129,120,98] : [187,173,158];
  const section = (a,b,t,dx,dz) => {
    const point = (d,k) => [a+dx*d,t+k,b+dz*d];
    return [point(-.23,Math.min(-.45,land(a,b)-t-.6)),point(-.23,rise),point(.23,rise),point(.23,Math.min(-.6,land(a,b)-t-.5))];
  };
  const a = section(x,z,y,w[9],w[10]), b = section(u,v,h,w[11],w[12]);
  for (let j=0;j<3;j++) S.plane([a[j],a[j+1],b[j+1],b[j]],j===1 && style!==8 ? [153,145,133] : color,5,seed);
  if (w[13]) S.plane(a.slice().reverse(),color,5,seed);
  if (w[14]) S.plane(b,color,5,seed);
  if (style === 8) {
    const lip = (x,z,y,dx,dz) => {
      const u=x-dx*1.9, v=z-dz*1.9;
      return [u,land(u,v)+.158,v];
    };
    S.plane([lip(x,z,y,w[9],w[10]),lip(u,v,h,w[11],w[12]),[b[0][0],h+.17,b[0][2]],[a[0][0],y+.17,a[0][2]]],[145,139,132],5,seed);
  }
}
