import { readFileSync } from 'fs';

const input = readFileSync('inputs/4.txt', 'utf8');
const lines = input.split('\n');
const all = lines.join('');

const solve = (str) => {
  for (let d = 1; d < str.length + 1; d++) {
    let ok = true;
    const HAVE = {};

    for (let i = 0; i < d; i++) {
      HAVE[i] = new Set();
    }

    for (let i = 0; i < str.length; i++) {
      HAVE[i%d].add(str.charAt(i));
    }

    const sets = Object.values(HAVE);

    for (const set of sets) {
      set.delete('?');
      if (set.size > 1) {
        ok = false;
      }
    }

    if (ok) {
      return d;
    }
  }
  return false;
};

let p1 = 0;
for (let i = 0; i < lines.length; i++) {
  p1 += solve(lines[i]);
}
const p2 = solve(all);

export const day4 = () => [p1, p2];