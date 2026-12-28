// Đầu mút từ trái qua phải khi đứng trên đường nhìn vào mặt tiền.
// Tọa độ thế giới để các đoạn rời vẫn lấy được cao độ riêng.
export function strip(name, at, ride, r, by, lines, trees) {
  return { name, at, ride, r, by, lines, houses: [], clear: [], chunk: 2000,
    reach: 235, lightReach: 85, shade: false, off: [25, 9, 25], up: 8, look: 3,
    garden: trees.map(([x,z,kind = 'bangdl']) => [x-at[0],z-at[1],.8,null,kind]) };
}
