export const items = [
  "Camera",
  "Glasses",
  "Passport",
  "Watch",
  "Bottle",
  "Headphones",
  "Wallet",
  "Comb",
];
export const places = [
  "Top left",
  "Top middle",
  "Top right",
  "Bottom left",
  "Bottom middle",
  "Bottom right",
];
export const layouts = [
  [2, 1, 4, 0, 3, 5],
  [5, 6, 0, 7, 2, 1],
  [3, 0, 7, 4, 6, 2],
];
export function compare(layout: number[], answers: number[]) {
  const exact = layout.filter((item, i) => answers[i] === item);
  const missed = layout.filter((item) => !answers.includes(item));
  const added = answers.filter((item) => item >= 0 && !layout.includes(item));
  const moved = layout.filter(
    (item, i) => answers.includes(item) && answers[i] !== item,
  );
  return { exact, missed, added, moved };
}
