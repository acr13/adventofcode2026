import { readFileSync } from "fs";

const steps = readFileSync('inputs/1.txt', 'utf8').split('\n');

export const day1 = () => {
  console.log(steps);
  return [-1, -2];
};
