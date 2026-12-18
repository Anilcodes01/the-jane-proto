export const staples = [
  { name: "Milk · 1 L", before: 60, now: 64 },
  { name: "Bread · 400 g", before: 40, now: 42 },
  { name: "Apples · 1 kg", before: 200, now: 204 },
];
export const extra = 140;
export const before = staples.reduce((sum, item) => sum + item.before, 0);
export const now = staples.reduce((sum, item) => sum + item.now, 0);
export const increase = now - before;
export function compare(estimate: number) {
  const gap = Math.abs(estimate - increase);
  return gap === 0
    ? "Your estimate matched the ₹" + increase + " increase."
    : "You estimated ₹" +
        estimate +
        ", which was ₹" +
        gap +
        (estimate > increase ? " above" : " below") +
        " the measured increase.";
}
