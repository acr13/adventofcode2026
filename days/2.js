import { readFileSync } from "fs";

const points = 'roygbv'.split('');
const program = readFileSync('inputs/2.txt', 'utf8').split('');

export const day2 = () => {
  return [run(program), run2(program)];
};

export const run2 = (program) => {
  let pos = 0;
  let dd = 0;
  let prgm = [...program];
  const sortedProgram = [];

  while (sortedProgram.length !== program.length) {
    const nextMoves = prgm.map((p) => {
      const [ppos, d] = move(pos, p);
      return [points[ppos], ppos, d];
    });
    const sorted = nextMoves.sort((a, b) => b[2] - a[2]);
    const first = sorted.shift();
    sortedProgram.push(first[0]);
    pos = first[1];
    dd += first[2];
    const i = prgm.indexOf(first[0])
    if (i !== -1) prgm.splice(i, 1);
  }

  return dd;
};

export const run = (program) => {
  let pos = 0;
  let dd = 0;

  for (const p of program) {
    const [ppos, d] = move(pos, p)
    pos = ppos;
    dd += d;
  }

  return dd;
};

const move = (pos, p) => {
  let d = 1;
  pos++;
  
  if (pos === points.length) {
    pos = 0;
  }

  while (points[pos] !== p) {
    d++;
    pos++;

    if (pos === points.length) {
      pos = 0;
    }
  }

  return [pos, d];
};