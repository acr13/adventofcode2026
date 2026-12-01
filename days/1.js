import { readFileSync } from "fs";

const steps = readFileSync('inputs/1.txt', 'utf8').split('\n');

export const day1 = () => {
  const map = {};

  for (let i = 0; i < steps.length; i++) {
    if (!map[steps[i]]) map[steps[i]] = 0;
    map[steps[i]]++;
  }

  const sorted = Object.entries(map).sort((a,  b) => b[1] - a[1]);
  const p1 = sorted[0][0] * sorted[1][0] * sorted[2][0];
  const p2 = sorted[sorted.length - 1][0] * sorted[sorted.length - 2][0] * sorted[sorted.length - 3][0]

  return [p1, p2];
};
