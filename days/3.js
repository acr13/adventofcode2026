import { readFileSync } from 'fs';

const grid = readFileSync('inputs/3.txt', 'utf8').split('\n').map(line => line.split(''));
const R = grid.length;
const C = grid[0].length;
const P = [];
const PS = new Set();
let p1 = 0;
let p2 = 0;

for (let r = 0; r < R; r++) {
  for (let c = 0; c < C; c++) {
    if (grid[r][c] === '#') {
      P.push([r, c]);
      PS.add(`${r},${c}`);
    }
  }
}

for (const [r0, c0] of P) {
  for (const [r1, c1] of P) {
    if (r0 === r1 && c1 === c0) continue;

    const dr = r1 - r0;
    const dc = c1 - c0;
    const r2 = r1 + dc;
    const c2 = c1 - dr;
    const r3 = r2 - dr;
    const c3 = c2 - dc;

    if (r0 <= r1 && c0 < c1 && PS.has(`${r2},${c2}`) && PS.has(`${r3},${c3}`)) {
      if (r0 === r1) p1++;
      p2++;
    }

  }
}

export const day3 = () => [p1, p2];