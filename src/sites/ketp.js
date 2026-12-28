// Các đoạn rời dọc kè. Đầu và cuối theo đường OSM, chiều cao và độ lùi ước theo ảnh.


export function verge(name, at, ride, segments, centres) {
  const garden=[], lines=[];
  for(const [x,z,u,v,side] of segments) {
    const dx=u-x, dz=v-z, length=Math.hypot(dx,dz);
    const point=(t,d)=>[x-at[0]+dx*t-side*dz*d/length,z-at[1]+dz*t+side*dx*d/length];
    lines.push([point(0,0),point(1,0)]);
    for(let i=1;i<length;i+=6.2) garden.push([...point(i/length,1.3),1.55+.2*Math.sin(i)]);
  }
  return {name,at,ride,lines,garden,clear:centres.map(([x,z])=>[x-1,z-1,x+1,z-1,x+1,z+1,x-1,z+1]),houses:[],chunk:600,
    r:Math.max(35,...lines.flat().map(([x,z])=>Math.hypot(x,z))),reach:255,lightReach:174,shade:false,off:[20,16,48],look:2,up:4};
}
