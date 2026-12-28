// West side of the roundabout at the end of Nguyễn An Ninh. Fronts [a, b] run left to right as seen from the roundabout, in world metres.
export const F = {
  blue: [[1611.4,-2482.5],[1611,-2487.3]], pale: [[1611,-2487.3],[1610.5,-2490.7]], cream: [[1610.5,-2490.7],[1611,-2494.5]],
  motel: [[1611,-2494.5],[1610.3,-2503.3]], hotel: [[1610.3,-2503.3],[1605.3,-2510.7]],
};
const m = (h, wall, roof, ...p) => ({ h, wall, roof, ring: p.flat() });
export default {
  name: 'Vòng xoay Nguyễn An Ninh', at: [1609,-2500], r: 40, up: 24, look: 11, off: [38,10,-14], ride: [1631,-2512], chunk: 400, reach: 700,
  houses: [
    m(14,'#a9cfe2','#b9bfc0',...F.blue,[1599,-2486.2],[1599.4,-2482.4]), m(12.6,'#dbe3e3','#b9bfc0',...F.pale,[1598.6,-2489.4],[1599,-2486.2]), m(14.6,'#d8c9a0','#c9bb98',...F.cream,[1598.4,-2493.6],[1598.6,-2489.4]),
    m(7.2,'#a8785a','#a39a8e',...F.motel,[1600,-2498.5],[1598.4,-2493.6]), m(22,'#4fd6a6','#c4cbc6',...F.hotel,[1595.8,-2504.2],[1600,-2498.5]),
  ],
  // the misplaced outlines of the map are dropped by their middle points
  clear: [[1607.8,-2508.6,1609.2,-2508.6,1609.2,-2507.2,1607.8,-2507.2],[1609.4,-2504.4,1610.7,-2504.4,1610.7,-2503.1,1609.4,-2503.1],[1611.8,-2486,1621,-2486,1621,-2478,1611.8,-2478]],
};
