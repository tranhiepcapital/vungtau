// Corner of Ngã Năm between Lê Hồng Phong and Trương Công Định. Fronts [a, b] run left to right as seen from the street, in world metres.
const A = [[225.3,-1941.4],[220.5,-1944.9],[215.8,-1947.9],[211.6,-1950],[208,-1950.6]], S = [[205.5,-1948.5],[201.3,-1941.2],[197,-1933.9],[194.75,-1930],[190.2,-1922.2],[187.2,-1916.5],[182.6,-1907.6]];
const B = [[213.5,-1943.9],[211.7,-1935.2],[207.4,-1927.9],[205.1,-1924],[200.6,-1916.2],[197.5,-1910.5],[193,-1901.7]];
export const F = { arc: A, column: [A[4],S[0]], cung: [S[0],S[1]], frame: [S[1],S[2]], pho: [S[2],S[3]], nem: [S[3],S[4]], vien: [S[4],S[5]], last: [S[5],S[6]] };
const m = (h, wall, roof, ...p) => ({ h, wall, roof, ring: p.flat() }), row = (i, h, wall, roof = '#b2aea5') => m(h,wall,roof,S[i],S[i+1],B[i+1],B[i]);
export default {
  name: 'Tiệm vàng Kim Minh', at: [205,-1935], r: 34, up: 22, look: 8, off: [-22,8,-36], ride: [196,-1960], chunk: 400, reach: 650,
  houses: [m(19,'#d3c4a6','#bcbab3',...A,S[0],B[0],B[1],[219.5,-1931.4]), row(0,10.6,'#d9d6d2'), row(1,10.6,'#cdb98e'), row(2,11.5,'#e6e8e8'), row(3,12.5,'#e9ebeb'), row(4,9,'#e2e4e2'), row(5,7,'#d9d6cd')],
  clear: [[206,-1928.5,207.2,-1928.5,207.2,-1927.3,206,-1927.3]],
};
