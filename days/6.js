import { readFileSync } from 'fs';

const input = readFileSync('inputs/6.txt', 'utf8').trim().split('\n');
const EDGES = {};

for (const line of input) {
  const [st, es] = line.split('-');
  EDGES[st] = new Set(es.split(','));
}

// make the graph undirected
for (const [x, ys] of Object.entries(EDGES)) {
  for (const y of ys) {
    if (!EDGES[y]) {
      EDGES[y] = new Set();
    }
    EDGES[y].add(x);
  }
}

// BFS: distance from s to every reachable node
const bfs = (s) => {
  const Q = [[0, s]];
  const dist = {};

  while (Q.length > 0) {
    const [d, x] = Q.shift();
    if (x in dist) continue;
    dist[x] = d;

    for (const y of EDGES[x]) {
      Q.push([d + 1, y]);
    }
  }

  return dist;
};

// distance maps from every node with exactly 2 neighbours
const Ds = [];
for (const [x, ys] of Object.entries(EDGES)) {
  if (ys.size === 2) {
    Ds.push(bfs(x));
  }
}

// part 1: node(s) equidistant from all of them
const p1 = Object.keys(EDGES).filter(x => Ds.every(D => D[x] === Ds[0][x]));

const C = { 1: [47, 30], 2: [29, 59], 3: [56, 35] };

const OPTS = { 0: [], 1: [], 2: [], 3: [] };
for (let idx = 0; idx < 4; idx++) {
  for (let x = 0; x < 100; x++) {
    for (let y = 0; y < 100; y++) {
      let ok = true;

      for (const [name, [xx, yy]] of Object.entries(C)) {
        const dname = Math.abs(x - xx) + Math.abs(y - yy);
        if (dname !== Ds[idx][name]) {
          ok = false;
        }
      }

      if (ok) {
        OPTS[idx].push([x, y]);
      }
    }
  }
}

let p2 = '';

for (let x = 0; x < 100; x++) {
  for (let y = 0; y < 100; y++) {
    let ok = true;
    for (let idx = 0; idx < 4; idx++) {
      const d = Math.abs(x - OPTS[idx][0][0]) + Math.abs(y - OPTS[idx][0][1]);
      if (d != Ds[idx]['2026']) {
        ok = false;
      }
    }
    if (ok) {
      p2 = `${x},${y}`;
      break;
    }
  }
}

export const day6 = () => [p1.join(','), p2];
