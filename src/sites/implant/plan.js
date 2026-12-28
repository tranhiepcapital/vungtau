// Dental house on the corner of Nguyễn Văn Trỗi and Cô Giang. Fronts [a, b] run left to right as seen from the street, in world metres.
export const F = { giang: [[-573.9,-2038.3],[-561.9,-2033.6]], cut: [[-561.9,-2033.6],[-555.2,-2037.6]], troi: [[-555.2,-2037.6],[-554,-2042]], next: [[-554,-2042],[-552.8,-2046]] };
const m = (h, wall, roof, ...p) => ({ h, wall, roof, ring: p.flat() });
export default {
  name: 'Trung tâm Implant Nguyễn Văn Trỗi', at: [-560,-2038], r: 26, up: 15, look: 6, off: [18,6,24], ride: [-552,-2018], chunk: 200, reach: 500,
  houses: [m(13.4,'#d9dcd8','#b9bbb6',...F.giang,...F.cut.slice(1),...F.troi.slice(1),[-559.3,-2043.3],[-559.5,-2042.5],[-568,-2044.7],[-572,-2045.7]), m(7.2,'#e4e4df','#a9a59c',...F.next,[-558.1,-2047.4],[-559.3,-2043.3])],
  clear: [[-557.8,-2037.5,-556.6,-2037.5,-556.6,-2036.3,-557.8,-2036.3]],
};
