import { strip } from "../tranphu.js";

const plan = strip("Chòi ngói Trần Phú", "oasissea", [
  [-2352.35, -2128.67, -1.58746, 17, 8, 4, "#a64b31"],
  [-2356.38, -2144.73, -1.32746, 10, 8, 0, "#a49e92"],
  [-2177.53, -1859.41, -6.87474, 16, 0.15, 3.2, "#87bab0", 15],
], [], [-2360.5, -2119.8]);

// Chòi mở, lối đi nằm giữa các trụ. Tôn xanh chỉ chặn xe tại mép tôn.
plan.houses[0].open = true;
export default plan;
