export const TAU = Math.PI * 2;
export const acotar = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);
export const modulo = (a: number, n: number) => ((a % n) + n) % n;
/** Avanza de uno en uno, acelerando y frenando en cada paso. */
export const empuje = (t: number) => {
  const i = Math.floor(t), f = t - i;
  return i + (f < 0.5 ? 4 * f * f * f : 1 - (-2 * f + 2) ** 3 / 2);
};
