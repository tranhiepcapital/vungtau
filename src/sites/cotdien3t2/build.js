// 487997010257278. Không dựng máy xúc, rào tạm hay biển thi công.
import { tools } from '../nhathovungtau/build.js';
export default kit => {
  const T = tools(kit,kit.site.turn);
  T.drape([[-4,-6.7],[32,-7.1],[32,-2.5],[-4,-2.5]],.175,'#656466',{su:4});
  const poles = [[5,5.8,6.2],[28,5.6,9],[52,6.9,8.8]];
  const tops = poles.map(([x,z,h]) => {
    const y = T.land(x,z);
    T.beam([x,y-.3,z],[x,y+h,z],.18,.18,'#89847a');
    T.post(x,z,.14);
    return [x,y+h-.35,z];
  });
  for (let i=1;i<tops.length;i++) {
    const a=tops[i-1], b=tops[i];
    for (const drop of [0,.48,.75]) {
      const point = t => a.map((v,k) => v+(b[k]-v)*t-(k===1 ? drop+2*t*(1-t) : 0));
      for (let j=0;j<4;j++) T.beam(point(j/4),point((j+1)/4),.04,.04,'#393738',{fine:drop>0});
    }
  }
  return T.root;
};
