// Row at the corner of Lê Hồng Phong and Nguyễn An Ninh. Fronts [a, b] run left to right as seen from the street, in world metres.
export const F = {
  diem: [[479.4,-1876.3],[476.9,-1873.9]], ila: [[476.7,-1873.7],[469.1,-1865.9]], coco: [[469,-1865.4],[465.9,-1861.5]], copy: [[465.9,-1861.5],[462.7,-1857.6]], yard: [[462.7,-1857.6],[460.6,-1855.1]],
  cedar: [[460.6,-1855.1],[458.2,-1851]], music: [[458.2,-1851],[454.8,-1845]], lien: [[454.8,-1845],[449.8,-1836.2]],
  cell: [[449.8,-1836.2],[448.1,-1819.4]], logos: [[448.1,-1819.4],[450.4,-1810.6]], biti: [[450.9,-1809.5],[455.8,-1805.8]],
};
const m = (h, wall, roof, ...p) => ({ h, wall, roof, ring: p.flat() }), dot = (x,z) => [x-.6,z-.6,x+.6,z-.6,x+.6,z+.6,x-.6,z+.6];
export default {
  name: 'CellphoneS Lê Hồng Phong', at: [452,-1832], r: 46, up: 14, look: 5, off: [-34,9,-8], ride: [425,-1836], chunk: 400, reach: 650,
  houses: [
    m(11,'#e6e4de','#b8b4aa',...F.diem,[487.6,-1868.5],[488.6,-1870.4]),
    m(20,'#eceeee','#c9ccca',...F.ila,[491.5,-1855.1],[497.5,-1863.2]), m(5.6,'#d9d6c8','#a8a49c',...F.coco,[469.3,-1858.9],[472.4,-1862.8]), m(5.2,'#e4e2da','#a8a49c',...F.copy,[465.9,-1855],[469.1,-1858.9]),
    m(8.2,'#8a4a26','#9a8f84',...F.cedar,[462.6,-1848.5],[465,-1852.6]), m(8.2,'#2a78ad','#b9bcb8',...F.music,[463.4,-1839.6],[466.9,-1845.6]),
    m(8,'#eceeee','#c4c6c3',...F.lien,[461.9,-1829.4],[463.2,-1839.7]), m(8.2,'#ecebe9','#c4c6c3',...F.cell,F.logos[1],[465.6,-1830.8],[461.8,-1829.5]),
    m(7.4,'#a51f2a','#b5b1a8',...F.biti,[473.2,-1830.2],[468.8,-1833.5]),
  ],
  // the big outline of the map behind ILA (two halves, one on each tile) is no single house: only its middle points are cleared; the first dot is the old corner house, now a plaza
  clear: [dot(445.6,-1835),dot(466.54,-1852.49),dot(483.97,-1855.05)],
};
