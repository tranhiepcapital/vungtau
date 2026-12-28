// Mép phía cảng cách tim làn tây khoảng 8 m. Chừa lối vào cổng.
const paths = [
  [[1231,-5344],[1232,-5382],[1234,-5404],[1238,-5422],[1246,-5448],
   [1263,-5479],[1274,-5500],[1289,-5519],[1305,-5536],[1340,-5570],
   [1376,-5603],[1424,-5645],[1413,-5655]],
  [[1433.2,-5673.9],[1450,-5681],[1466,-5685],[1572,-5781],[1626,-5832],[1663,-5870]]
];
const runs=[], clear=[], garden=[];
const turn=.753, c=Math.cos(turn), s=Math.sin(turn);
for(const path of paths) for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1], [u,v]=path[i], length=Math.hypot(u-x,v-z);
  const a=(u-x)/length, b=(v-z)/length;
  const point=(t,d)=>[x+t*a-d*b,z+t*b+d*a];
  const gate=length<22 && x>1400;
  runs.push({x,z,length,angle:Math.atan2(-b,a),grille:x<1238});
  const depth=gate?3:14;
  clear.push([...point(-1,-depth),...point(length+1,-depth),...point(length+1,5),...point(-1,5)]);
  if(!gate) for(let t=x===1466?22:9;t<length;t+=x<1400?18:34){
    const [X,Z]=point(t,-4);
    garden.push([(X-1429)*c-(Z+5670)*s,(X-1429)*s+(Z+5670)*c,1.25,null,'bang']);
  }
}
export default {
  name: 'Cảng Vietsovpetro', at: [1429,-5670], turn: .753, r: 330, chunk: 900, reach: 490, lightReach: 425,
  up: 8, look: 3, off: [33,5,3], ride: [1480,-5688], shade: false,
  houses: [{ring:[1414.3,-5670.6,1420.9,-5676.4,1424.8,-5672.3,1418.1,-5666.4],
    h: 6, wall:'#efe1bc', roof:'#a97468'}],
  runs, garden, clear: [...clear, [1438,-5674,1454,-5681,1456,-5675,1443,-5666], [1417,-5663,1411,-5670,1422,-5680,1428,-5673]],
};
