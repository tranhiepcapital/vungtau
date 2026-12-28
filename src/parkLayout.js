// Coordinates are relative to the original seawall. Keep existing stations intact
// so the surveyed paths and the red playground stay aligned after extending it.
export function completePark(city, heights) {
  const { ribbons, features, trees, top } = city.seafront;
  const [south, north] = ribbons;
  const extensions = [];
  const extend = (r, direction, count, end) => {
    const [x,z,u,v,w,s] = direction < 0 ? r[0] : r.at(-1);
    const [ex,ez,eu,ev,ew] = end, length = Math.hypot(ex-x,ez-z);
    for (let i=1; i<=count; i++) {
      const t = i/count, f = (a,b) => a+(b-a)*t;
      const station = [f(x,ex),f(z,ez),f(u,eu),f(v,ev),f(w,ew),s+direction*t*length];
      if (direction < 0) r.unshift(station); else r.push(station);
      if (i % 2) trees.push(station[0]+station[2]*6,station[1]+station[3]*6,1);
    }
    extensions.push(direction<0 ? r.slice(0,count+1) : r.slice(-count-1));
  };
  if (Math.abs(south[0][0]-613)<1) extend(south,-1,16,[565,863,-.928,-.373,12]);
  if (Math.abs(north.at(-1)[0]-2262)<1) extend(north,1,7,[2297,-1825,-.76,-.65,67]);

  // Approximate above-ground station centres. The two central roofs have
  // different designs. Their anchors and the shell come from the park dataset.
  const whale = features.find(f=>f[0]==='whale');
  if (whale) whale.splice(1,2,808,299);
  const spiral = features.find(f=>f[0]==='wave' && f[1]<city.seafront.square[0]);
  // VnExpress aerial view: spiral on the landward side of the path,
  // immediately southwest of the circular paving. Keep the survey datum.
  if (spiral) spiral.splice(0,4,'spiral',1422,-772,.87);
  for (const station of [['village',889,111,1.17], ['canopy',1951,-1488,.865]]) {
    if (!features.some(f => f[0] === station[0])) features.push(station);
  }

  // The small demo grid stops in the beach at Nguyễn An Ninh. Continue only
  // that grid to offshore water using OSM shore points (2330,-1777),(2484,-1957).
  const {x0,z0,nx,nz,step} = city.grid;
  const east = x0+(nx-1)*step;
  if (east > 2280 && east < 2300) {
    const width = nx+Math.ceil(350/step), padded = new Float32Array(width*nz);
    for (let j=0;j<nz;j++) {
      padded.set(heights.subarray(j*nx,(j+1)*nx),j*width);
      const z=z0+j*step;
      for (let i=nx;i<width;i++) {
        const x=x0+i*step, d=((2330-x)*180+(-1777-z)*154)/Math.hypot(180,154);
        const shore = Math.max(-14,Math.min(4.6,d*(d>0?.022:.07)));
        const blend = Math.min(1,(x-east)/45);
        padded[j*width+i] = heights[j*nx+nx-1]*(1-blend)+shore*blend;
      }
    }
    city.grid.nx=width;
    heights=padded;
  }
  // Shape the sand and keep the new paving above the DEM at both ends.
  for (const r of extensions) {
    const [x,z]=r[0], [ex,ez]=r.at(-1), len=Math.hypot(ex-x,ez-z);
    const ux=(ex-x)/len, uz=(ez-z)/len;
    for (let j=0;j<nz;j++) for (let i=0;i<city.grid.nx;i++) {
      const dx=x0+i*step-x, dz=z0+j*step-z, s=dx*ux+dz*uz, d=dx*uz-dz*ux;
      if (s < -8 || s>len+8 || d < -80 || d>r[0][4]+4) continue;
      const k=j*city.grid.nx+i;
      heights[k]=Math.min(heights[k], d>10 ? top-.25 : Math.max(.1,1.1+d*.019));
    }
  }
  return heights;
}

// Clear the forecourts, including space for stair openings and tree braces.
export function inForecourt(features,x,z) {
  return features.some(([name,cx,cz,a]) => {
    const dx=x-cx, dz=z-cz;
    if (name==='whale') return Math.hypot(dx,dz)<23;
    if (name!=='village' && name!=='canopy' && name!=='spiral' && name!=='wave') return false;
    return Math.abs(dx*Math.cos(a)-dz*Math.sin(a))<19 && Math.abs(dx*Math.sin(a)+dz*Math.cos(a))<14;
  });
}

// Chainage follows the seawall, including the 218 m between the two ribbons.
// The last view includes the short remainder beyond the nominal 3.2 km.
export function parkSection(front, index) {
  if (!Number.isInteger(index) || index < 1 || index > 32) return;
  const points = front.ribbons.flat();
  let s = (index - .5) * 100;
  for (let i = 1; i < points.length; i++) {
    const p = points[i-1], q = points[i], length = Math.hypot(q[0]-p[0], q[1]-p[1]);
    if (s > length) { s -= length; continue; }
    const [x,z,u,v,w] = p.map((n,k) => n+(q[k]-n)*s/length);
    const target = [x+u*w*.5, 4, z+v*w*.5];
    return [target, [-u*(39+w*.5),141,-v*(39+w*.5)]];
  }
}

// Southern paths projected from OSM ways 612283141–151, 788089605 and
// 790292870–875. Coordinates are metres along the original wall and inland.
// Stop at the new paved courts rather than running under the buildings.
export const oldWalks = [
  [2, [55,14,61,8,125,13,129,16,137,18]],
  [2, [137,18,140,11,144,9,149,9,152,10,154,14,155,18]],
  [2, [167,20,168,18,178,15,188,15,216,15,251,15,269,15]],
  [3, [304,14,451,31,461,32]],
  [3, [498,36,507,37,553,36,567,36,579,34,592,33,598,33,612,37,632,42,663,45,680,46]],
  [3, [570,55,579,34,583,26,582,12]],
  [2, [553,36,559,13]], [2, [563,13,572,26,579,34]], [2, [624,14,592,33]],
  [3, [818,24,758,20,735,33,717,42]], [2, [758,20,758,3]],
];

// OSM step groups 790292860–868 and 788721502. Individual flights share
// a landing where two short runs meet. Beyond the old park the kè is terraced.
export const beachAccess = [-25,130,164,226,289,515];

export function nearWalk(walks,k,s,d,margin) {
  return walks.some(([r,line,w]) => {
    if(r!==k) return false;
    const radius=w/2+margin;
    for(let i=2;i<line.length;i+=2) {
      const x=line[i-2], y=line[i-1], dx=line[i]-x, dy=line[i+1]-y;
      if(s<Math.min(x,line[i])-radius || s>Math.max(x,line[i])+radius) continue;
      const t=Math.max(0,Math.min(1,((s-x)*dx+(d-y)*dy)/(dx*dx+dy*dy||1)));
      if((s-x-t*dx)**2+(d-y-t*dy)**2<radius*radius) return true;
    }
    return false;
  });
}
