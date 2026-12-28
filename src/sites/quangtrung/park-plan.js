// Sea edge of Công viên Bãi Trước, simplified from OSM 220617822, 458829436,
// 234797331 and 220617809. The linked walk north of the beach follows Quang Trung.
import { route } from './route.js';

const quay = route.slice(route.findIndex(([x]) => x < -1150));
export const edge = [
  [-982,-549],[-979,-565],[-965,-593],[-957,-611],[-953,-630],[-952,-652],
  [-952,-684],[-953,-712],[-958,-738],[-967,-781],[-986,-832],[-993,-840],
  [-1008,-881],[-1005,-885],[-1027,-937],[-1028,-971],[-1031,-981],[-1040,-992],
  [-1083,-1052],[-1107,-1081],[-1116,-1095],[-1132,-1107],[-1141,-1125],
  [-1140,-1141],
  ...quay.map(([x, z], i) => {
    const [a, b] = quay[Math.max(i - 1, 0)], [c, d] = quay[Math.min(i + 1, quay.length - 1)];
    const r = (i ? 15.5 : 18) / Math.hypot(c - a, d - b);
    return [x + (d - b) * r, z - (c - a) * r];
  })
];
export const section = edge.map(([x,z], i) => {
  const [a,b] = edge[Math.max(i - 1,0)], [c,d] = edge[Math.min(i + 1,edge.length - 1)];
  const l = Math.hypot(c-a,d-b);
  return {x,z, nx:(b-d)/l, nz:(c-a)/l, w:i >= 23 ? 5.3 : i >= 19 ? 8 : 5.6};
});
const band = (p, extra) => [p.x + (p.w + extra) * p.nx, p.z + (p.w + extra) * p.nz];
export const parkPaved = section.slice(1,18).map((q,i) => {
  const p = section[i];
  return [p.x,p.z,q.x,q.z,...band(q,0),...band(p,0)];
});
export const parkClear = [
  [...edge.flat(), ...section.slice().reverse().flatMap(p => band(p,p.z > -995 ? 6 : 0))],
  [-983,-877,-968,-877,-968,-863,-983,-863]
];
