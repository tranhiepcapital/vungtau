import { frame } from './route.js';
import { frontage } from '../frontPlan.js';

// Signed setback from the road centre. On the water side local x runs back to Bãi Trước.
export function lot(name, station, offset, masses, clear, look) {
  const f = frame(station), face = (offset > 0 ? -90 : 90) - f.angle*180/Math.PI;
  return frontage(name, f.at(offset), face, f.at(0), masses, clear, look);
}

// The 10 m grid otherwise pulls a triangle of hillside through each shop door.
// Carry the road grade under the first bay only, keeping the sea and the hill behind it.
export function levelFronts({ x0, z0, nx, nz, step }, h, land) {
  const edits = new Map();
  for (const [start,end] of [[994,1060],[1287,1399],[1681,1771],[2141,2159]]) {
    for (let s=start;s<=end;s+=2) {
      const f=frame(s), [x,z]=f.at(-16);
      const i=Math.round((x-x0)/step), j=Math.round((z-z0)/step);
      for (let a=i-1;a<=i+1;a++) for (let b=j-1;b<=j+1;b++) {
        if(a<0 || a>=nx || b<0 || b>=nz) continue;
        const d=Math.hypot(x0+a*step-x,z0+b*step-z), k=b*nx+a;
        if(d>8 || d>=(edits.get(k)?.d ?? Infinity)) continue;
        edits.set(k,{d,y:land(...f.at(0))+.16});
      }
    }
  }
  for (const [k,{y}] of edits) h[k]=Math.min(h[k],y);
}
