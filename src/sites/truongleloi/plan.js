// Three-storey yellow school on the south corner of Lê Lợi and Phạm Hồng Thái: the mapped house. No photograph shows its name, so it has none here.
import { frontage, rect } from '../frontPlan.js';
// Fence from Phạm Hồng Thái round the corner and down Lê Lợi, world x z, about two and a half metres from the edge of the pavement.
export const FENCE = [[-707.5, -3204], [-737, -3207.7], [-744, -3205.5], [-748, -3200], [-749.6, -3190], [-755.6, -3147.5]];
export default { ...frontage('Trường học góc Lê Lợi', [-728.4, -3179.2], 239, [-752, -3214], [[rect(-24.8, 24.8, -17.2, 0), 11, '#cfb27a', '#5d5a55']], [], 5),
  clear: [[...FENCE, [-741, -3150], [-698, -3176], [-703.2, -3195]].flat()], paved: [], r: 38, reach: 600 };
