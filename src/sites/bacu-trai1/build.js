// Seen: order, colours, boards and storeys. Guessed: depth, rears, goods in the windows. Widths come from the photographs, about half a metre either way.
import { row } from '../bacufront.js';
import shops from './shops.js';
export const logos = ['fptshop-full-w', 'dienthoaivui-word-w'];
export default kit => row(kit, shops).pack();
