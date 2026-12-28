// Two halves of one block, footprints from public/data/t. The roof is level in photo 485557884166184.
const W = [1910.5, -6023.2, 1921.4, -6045.9, 1936.1, -6042.3, 1946.5, -6038.9, 1973.4, -6026.4, 1960.4, -5999.5], E = [1960.4, -5999.5, 1968.3, -6015.9, 1982.8, -6008.5, 1966.8, -5977.2, 1942.4, -5989.7, 1944, -5997.8, 1927.7, -6006.2, 1931.3, -6013.3];
export const RINGS = { W, E };
export default {
  name: 'Chung cư 2 Nguyễn Hữu Cảnh', at: [1947, -6014], turn: 0, r: 55, up: 82, look: 34, off: [-150, 30, 110], ride: [1698, -5883], reach: 1400, chunk: 600,
  houses: [{ ring: W, h: 70, wall: '#eceae4', roof: '#cfcac0' }, { ring: E, h: 72, wall: '#eceae4', roof: '#cfcac0' }], clear: [W, E, [1921.3, -6016.2, 1925.2, -6014.1, 1919.8, -6004.5, 1915.9, -6006.7], [1923.9, -6002.2, 1919.8, -6004.5, 1926, -6015.8, 1930.4, -6013.7]],
};
