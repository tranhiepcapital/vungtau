import { houses as shops, yardHouses, frontClear, spot } from './fronts-plan.js';
import { section, parkClear, parkPaved } from './park-plan.js';
import { streetClear } from './street-plan.js';
import { inland } from './route.js';

// The northbound carriageway starts beside the Bãi Trước shops.
// The radius includes the northern end even at the shortest drawing distance.
const at = [-1014,-1011], garden = [];
// Same bays as the sculptures along the seafront.
for (let i=1, dist=0, next=24; i<=14; i++) {
  const a=section[i-1], b=section[i], dx=b.x-a.x, dz=b.z-a.z;
  const len=Math.hypot(dx,dz), n=Math.ceil(len/3.2);
  for (let j=0;j<n;j++,dist+=len/n) if (dist>=next) {
    const t=j/n, lerp=k=>a[k]+(b[k]-a[k])*t, w=lerp('w')+2.6;
    for (const d of [-2,0,2]) garden.push([lerp('x')-at[0]+w*lerp('nx')+dx*d/len,
      lerp('z')-at[1]+w*lerp('nz')+dz*d/len,.26]);
    next=dist+27;
  }
}
// Trees that stand out in the photographs of 9 November 2024 and are not on the map: [s, metres inland, size, model].
// Garden of the Grand Hotel, casuarinas and small almonds before the hoarding and the green fence.
export const seen = [
  // 535083422827704, 536597222540292 : mặt tiền cạnh Circle K.
  [39, 7.1, .73, 'bang'],
  // 8775307475838738, 559511500057007 : tán lớn sau tường Vungtau Ship.
  [409, 12.8, 1.13, 'bang'],
  // 1233941884535198, 1574332429878087, 1493472024695939 : sau ki-ốt và dọc bờ.
  [544, -14, .83, 'bang'], [553, -15, .85, 'bang'],
  [593, -17, .68, 'bang'], [608, -18, .68, 'bang'],
  [612, -20, .76, 'tung'], [623, -19, .79, 'tung'], [632, -18, .8, 'tung'],
  // 938250934878445, 1823699505038425 : hàng phi lao đến góc Trần Phú.
  [1118, 10.2, 1, 'philao'],
  [172, 11.4, .85, 'su'], [178, 11.8, .9, 'su'], [214, 11.6, .9, 'su'], [220, 12, .8, 'su'], [184, 10.6, .55, 'cau'], [196, 10.6, .5, 'cau'], [205, 10.6, .55, 'cau'], [191, 16, .9, 'bang'], [227, 14, 1, 'bang'],
  [992, 10.2, .5, 'bang'], [984, 10.2, .46, 'bang'], [976, 10.2, .5, 'bang'], [966, 10.2, .95, 'philao'], [956, 10.2, 1, 'philao'],
  [1015, 10.2, .42, 'bang'], [1027, 10.2, .45, 'bang'], [1058, 10.2, .42, 'bang'], [1050, 10.2, 1.0, 'philao'], [1064, 10.2, 1.04, 'philao'], [1072, 10.2, 1.08, 'philao'], [1085, 10.2, 1.0, 'philao'], [1096, 10.2, 1.1, 'philao'], [1104, 10.2, 1.04, 'philao'], [1111, 10.2, 1.12, 'philao'],
  [884, 10.2, 0.8, 'philao'], [896, 10.2, 0.84, 'philao'], [908, 10.2, 0.8, 'philao'], [921, 10.2, 0.86, 'philao'], [934, 10.2, 0.8, 'philao'], [947, 10.2, 0.82, 'philao']];
for (const [s, off, size, kind] of seen) { const [x, z] = spot(s, off); garden.push([x - at[0], z - at[1], size, null, kind, 0, .55]); }
// Ki-ốt gỗ 1574332429878087, sát lối đi phía biển.
export const booth = spot(616, -13), boothTurn = 2.24;
const c = Math.cos(boothTurn), s = Math.sin(boothTurn);
const ring = [[-.93,-.93],[.93,-.93],[.93,.93],[-.93,.93]].flatMap(([x,z]) =>
  [booth[0] + c*x + s*z, booth[1] - s*x + c*z]);
export default {
  name: 'Quang Trung', at, garden, r: 626, chunk: 540,
  up: 12, look: 4, off: [-180, 105, 280], ride: inland[2],
  houses: [...shops, ...yardHouses, { ring, h: 3.4, wall: '#995e39', roof: '#584c44' }], clear: [...streetClear, ...parkClear, ...frontClear], paved: [...parkPaved, ...frontClear],
};
