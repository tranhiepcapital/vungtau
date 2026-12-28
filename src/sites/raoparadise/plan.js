// Mép đất sân golf song song với làn về vòng xoay. Chừa các lối vào.
export const runs = [[-248,-231],[-222,-19],[-7,34],[47,220]];
const garden = [];
for (const [l,r] of runs) {
  for (let x=l+5;x<r;x+=16) garden.push([x,-4+Math.sin(x),1.35,null,'bui']);
}
export default {
  name: 'Tường sân golf Paradise', at: [2064,-2057], turn: -Math.atan(.976),
  r: 255, reach: 535, chunk: 600, up: 5, look: 2, off: [-26,6,21], ride: [2056,-2052],
  garden,
};
