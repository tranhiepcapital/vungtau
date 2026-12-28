// Hai mép ngoài theo hai nhánh primary rộng 8 m.
export default {
  name: 'Cầu trên đường 30 Tháng 4', at: [4260,-7153.65], turn: .411,
  ride: [4232,-7135], off: [-29,4,17], look: 1.4, up: 3, r: 46, chunk: 120, reach: 205, shade: false,
  houses: [], clear: [[[-36,-13],[36,-13],[36,13],[-36,13]]],
  garden: [-1,1].flatMap(s => Array.from({length: 7}, (_,i) => {
    const x = -13 + 6.8*i;
    return [[x,s*(17+i%2*2),.6+.06*(i%3),null,'keoPho'],
      [x+2,s*11.9,1.5,null,'bui']];
  }).flat()),
};
