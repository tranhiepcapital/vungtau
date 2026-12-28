// Combined perimeter of OSM park 242837490 and grass 242837492.
const at=[8216,-9482];
const edge=[[-16.8,-.4],[4.8,-8.8],[8.2,-10.1],[13.7,-12.1],[16.4,-12.6],[19,-11.6],[20.6,-10.1],[21.8,-8.2],[21.7,-5.7],[14.2,26.5],[12.6,26.7],[10.5,20.2],[8.9,16.7],[8.2,14.6],[6.3,12.4],[3.1,9.3],[-1.4,5.7],[-5.7,3.2],[-10.6,1.2]];
export default {
  garden: edge.flatMap(([x,z],i) => {
    const [u,v] = edge[(i+1)%edge.length], d = Math.hypot(u-x,v-z), n = Math.ceil(d/1.65);
    return Array.from({length:n}, (_,k) => [x+(u-x)*(k+.5)/n-(v-z)/d,z+(v-z)*(k+.5)/n+(u-x)/d,.2]).slice(i ? 0 : 2);
  }).concat([[33.6,-214,.83,null,'keoPho',0,1.08],[29,-202,.78,null,'keoPho',0,1.1]]),
  name:'Ẹo Ông Từ', at, edge, look:7.6, up:18, off:[-40,-4.9,13], ride:[8171,-9467.5],
  r:40, chunk:480, clear:[edge.flat().map((v,i)=>v+at[i%2])],
  far:[{x:8220.6,z:-9479.6,w:10,d:8,y:8,h:6,turn:.52,wall:'#81bad6',roof:'#579aaa'}],
};
