// Seen: order, colours, boards, storeys. Guessed: depth, rears, goods, the words on the blue board (hidden by a tree, left out). The person on the havaianas poster is left out.
import { row } from '../bacufront.js';
import shops from './shops.js';
export const logos = ['adidas-full-w', 'guardian-word-w'];
export default kit => row(kit, shops).pack();
