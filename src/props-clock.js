// Signals: a 60 s cycle, two groups half a cycle apart. The shader in props.js uses the same numbers.
export const POLE = 8.4, TALL = 12, LAMP = 9.6;             // heights of poles and lamp masts
export const CYCLE = 60, GO = 25, WARN = 28;

// Business hours are an estimate, independent of the traffic-light clock.
export const CLOSED = 0, DAY = 1, MEAL = 2;
export function shopHours(h) {
  if (h < 6 || h >= 23) return CLOSED;
  return h < 9 || h >= 11 && h < 13 || h >= 17 && h < 22 ? MEAL : DAY;
}
