// Hạ Long, OSM ways 200554629, 1423071603 and 200554632 as packed in world.json.
// Stations increase from Bãi Trước. Positive lateral offsets point to the sea.
const path = [
  -902.9, -535.1, -912.4, -527.0, -919.0, -521.8, -941.1, -509.8, -969.2, -496.7, -998.9, -481.1,
  -1023.3, -468.5, -1032.0, -462.8, -1047.9, -453.2, -1063.6, -442.5, -1104.9, -406.4, -1115.5, -397.2,
  -1125.1, -385.3, -1130.2, -379.6, -1133.8, -374.5, -1135.6, -367.4, -1144.3, -357.1, -1156.1, -343.7,
  -1173.2, -320.0, -1184.5, -304.5, -1192.7, -294.6, -1205.9, -276.4, -1214.6, -262.5, -1221.1, -248.5,
  -1229.6, -213.5, -1252.2, -120.1, -1256.3, -104.9, -1259.3, -91.5, -1260.6, -79.9, -1260.6, -55.1,
  -1257.8, 74.7, -1256.8, 94.5, -1240.5, 206.1, -1237.2, 226.9, -1234.8, 234.5, -1230.5, 245.8,
  -1210.5, 288.4, -1197.1, 319.4, -1176.6, 366.4, -1168.7, 383.1, -1159.3, 406.6, -1151.6, 421.0,
  -1144.3, 429.9, -1137.7, 437.7, -1106.4, 467.2, -1096.4, 476.4, -1089.6, 483.7, -1077.8, 499.1,
  -1068.0, 514.2, -1057.3, 532.9, -1056.5, 534.3, -1054.9, 537.4, -1053.4, 540.6, -1019.6, 609.3,
  -1013.7, 619.2, -1007.5, 627.8, -1002.0, 635.0, -1001.4, 635.7, -990.2, 649.0, -983.3, 658.8,
  -963.6, 673.2, -942.8, 683.0, -936.8, 685.0, -920.9, 691.2, -878.5, 703.6, -840.5, 711.3,
  -781.1, 721.8, -761.7, 725.4, -737.0, 733.1, -719.0, 743.6, -703.3, 755.3, -686.5, 773.7,
  -663.7, 800.7, -654.3, 808.4, -648.6, 813.0, -630.8, 822.0, -574.2, 842.5, -561.8, 849.3,
  -549.2, 858.9, -523.6, 883.1, -507.6, 894.7, -496.3, 900.8, -383.1, 962.0, -324.5, 991.3,
  -273.7, 1022.8, -237.4, 1050.5, -235.0, 1053.6, -212.9, 1079.1, -193.3, 1105.2, -173.4, 1136.3,
  -140.0, 1187.0, -94.8, 1260.9, -76.9, 1285.4, -59.3, 1304.7, 21.7, 1391.3, 91.6, 1464.5,
  118.8, 1489.3, 130.6, 1497.0, 147.7, 1503.0, 165.4, 1506.2, 190.6, 1506.1, 201.5, 1506.0,
  242.7, 1500.7, 270.4, 1493.4, 293.5, 1482.5, 312.6, 1470.5, 326.1, 1457.5, 341.0, 1436.5,
  346.6, 1422.4, 369.7, 1347.3, 378.0, 1311.2, 411.2, 1203.7, 419.2, 1184.7, 428.1, 1167.7,
  441.0, 1138.9, 453.2, 1112.0, 466.5, 1080.2, 469.8, 1072.2, 474.2, 1061.5, 480.6, 1044.2,
  488.0, 1022.1, 493.5, 1003.1, 506.6, 953.0, 511.0, 941.7, 516.5, 927.8, 528.8, 895.2,
  538.4, 868.6, 543.4, 854.7,
];
const lengths = [0];
for (let i = 2; i < path.length; i += 2) {
  lengths.push(lengths.at(-1) + Math.hypot(path[i] - path[i-2], path[i+1] - path[i-1]));
}
function point(s) {
  s = Math.min(Math.max(0,s), lengths.at(-1));
  let i = 1;
  while (lengths[i] < s && i < lengths.length-1) i++;
  const t = (s-lengths[i-1])/(lengths[i]-lengths[i-1]), j = i*2-2;
  return [path[j]+(path[j+2]-path[j])*t, path[j+1]+(path[j+3]-path[j+1])*t];
}
export function frame(s) {
  const [x,z] = point(s), [a,b] = point(s-6), [c,d] = point(s+6), l = Math.hypot(c-a,d-b);
  const u = (c-a)/l, v = (d-b)/l;
  return { angle: Math.atan2(-v,u), at: (offset, along=0) => [x-v*offset+u*along,z+u*offset+v*along] };
}
function strip(start, end, a, b) {
  const n = Math.ceil((end-start)/10), points = Array.from({length:n+1}, (_,i)=>frame(start+(end-start)*i/n));
  return [...points.flatMap(p=>p.at(a)),...points.reverse().flatMap(p=>p.at(b))];
}
// Frontage stations from local place data. Building corners, storeys and depths estimated from the street.
// P&T Hotel has a landmark of its own: src/sites/pthotel.
const lots = [
  [854, 21, 14, 7, 'DAVID PIZZERIA', '#eee6d4', '#243c31'],
  [1894, 24, 17, 15, '', '#686b6c', '#333b41'],
  [2118, 16, 15, 16, '', '#ede9df', '#23516c'],
  [2402, 23, 18, 13, '', '#fffaf0', '#ac9470'],
];
export function section(name, start, end, focus, ride, off) {
  const at = frame(focus).at(0);
  const clear = [], houses = [], verge = [];
  // Exclude the ferry terminal, the round cafe, driveways and the resort from the parapet.
  const walls = [[110,254],[506,687],[792,1617],[1630,1737],[1750,1940],[1950,2118],[2118,2215]]
    .map(([a,b])=>[Math.max(start,a), Math.min(end,b)]).filter(([a,b])=>b>a);
  for (const [a,b] of walls) clear.push(strip(a-1,b+1,a<280?4.9:6.1,12));
  for (const [a,b] of [[530,1700],[1780,2210],[2230,2790],[2820,3650]]) {
    const l=Math.max(start,a), r=Math.min(end,b);
    if (r>l) verge.push(strip(l-1,r+1,-6.1,-9.5));
    // Keep just the mast bases clear so trees can line the uphill kerb.
    for (let s=18;s<3710;s+=36) if (s>=l && s<r) clear.push(strip(s+8,s+10,-7.35,-9));
  }
  if (start>=2220) clear.push(strip(start-1,end+1,6.1,9.8));
  for(const [s,w,d,h,title,wall,trim] of lots) {
    if (s < start || s >= end) continue;
    const f=frame(s), edge = s<300 ? -24 : -10.5;
    const ring = [f.at(edge,-w/2),f.at(edge,w/2),f.at(edge-d,w/2),f.at(edge-d,-w/2)].flat();
    houses.push({s,w,d,h,edge,title,wall,trim,ring,roof:'#a7a7a2'});
    clear.push([f.at(edge+2,-w/2),f.at(edge+2,w/2),f.at(edge-d,w/2),f.at(edge-d,-w/2)].flat());
  }
  const garden = [];
  // Đổi loài tại gốc đã đo, không trồng chồng lên cây tự sinh.
  const replaceTree = (x,z,size,name) => {
    clear.push([x-.5,z-.5,x+.5,z-.5,x+.5,z+.5,x-.5,z+.5]);
    garden.push([x-at[0],z-at[1],size,null,name]);
  };
  if (start === 0) {
    replaceTree(-983.8,-482.3,1.22,'tung');
    replaceTree(-994.6,-476.8,.94,'tung');
    replaceTree(-1230.4,-265.9,.59,'cau');
  }
  if (start === 2220) {
    clear.push(strip(2440,2532,-7,-9.7));
    for (const s of [2268,2276,2284]) {
      const [x,z] = frame(s).at(-10.7);
      garden.push([x-at[0],z-at[1],1.14,null,'su']);
    }
  }
  if (start === 2800) for (const [x,z] of [[141.8,1520.3],[159.2,1520.3],[221,1522.1],[241.4,1518.5]])
    replaceTree(x,z,.86,'philao');
  // 19/5/2025. Chừa lối xuống mũi và bốn gốc đã đo trên bờ.
  if (start === 2800) for (const s of [2874,2890,2905,2911,2917,2923,2929,2935,2941,2947,2962,2969,2984,2991,2998]) {
    const [x,z] = frame(s).at(14+1.2*Math.sin(s));
    garden.push([x-at[0],z-at[1],.74+.13*Math.cos(s),null,'philao']);
  }
  // 697265319373365, 1221731125631580: hoa giấy phía biển sau hàng chà là.
  if (start === 2220) for (const s of [2663,2668,2674,2680,2686,2692]) {
    const [x,z] = frame(s).at(10.5);
    garden.push([x-at[0],z-at[1],1.15,null,'giay']);
  }
  if (start === 2800) for (const s of [3216,3219,3221,3224,3228,3230,3233]) {
    const [x,z] = frame(s).at(-10.8);
    garden.push([x-at[0],z-at[1],.82+.17*Math.sin(s),null,'giay']);
  }
  if (start === 2800) {
    const plant = (s,o,size,name) => {
      const [x,z] = frame(s).at(o);
      garden.push([x-at[0],z-at[1],size,null,name]);
    };
    // 548908151378300: hàng thứ hai thấp hơn, so le sau hàng sát đường.
    for (const s of [2869,2884,2894,2909,2921]) plant(s,18,.67+.06*Math.sin(s),'philao');
    // 415538164960279: hoa giấy còn tiếp sau chỗ gãy của vỉa hè.
    for (const s of [3278,3283,3289]) plant(s,-11,1.14,'giay');
    // 2225985401117490: chân vách rậm, thấp dần về phía khách sạn.
    for (const [s,size] of [[3476,1.65],[3483,1.42],[3491,1.6],[3499,1.35],[3507,1.2],[3514,1.12]])
      plant(s,-13-(s%3),size,'su');
    for (const s of [3479,3487,3495]) plant(s,-11,1.32,'bui');
  }
  // Bare rock below the quay. Never clear a house for this planting mask.
  const rocks = walls.filter(([a])=>a>=792).map(([a,b])=>strip(a,b,10,37));
  const r = Math.ceil(Math.max(...[start,end].map(s=>{const [x,z]=point(s);return Math.hypot(x-at[0],z-at[1]);})))+45;
  return {name, at, r, up:15, look:3, off, ride:frame(ride).at(0), clear, houses, walls, garden, verge, rocks, start, end, chunk: start===0 ? 320 : start>=2220 ? 260 : 180};
}
