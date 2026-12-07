import { readFileSync } from 'fs';

const input = readFileSync('inputs/7.txt', 'utf8').trim().split('\n');

// --- exact fractions as [num, den] BigInt pairs, den > 0, fully reduced ---
const gcd = (a, b) => {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
};
const frac = (n, d = 1n) => {
  if (d < 0n) [n, d] = [-n, -d];
  const g = gcd(n, d) || 1n;
  return [n / g, d / g];
};
const ZERO = frac(0n);
const ONE = frac(1n);
const NEG = frac(-1n);
const TWO = frac(2n);
const isZero = ([n]) => n === 0n;
const neg = ([n, d]) => [-n, d];
const add = ([a, b], [c, d]) => frac(a * d + c * b, b * d);
const sub = ([a, b], [c, d]) => frac(a * d - c * b, b * d);
const mul = ([a, b], [c, d]) => frac(a * c, b * d);
const div = ([a, b], [c, d]) => frac(a * d, b * c);
const fmt = ([n, d]) => (d === 1n ? `${n}` : `${n}/${d}`);
const num = (s) => frac(BigInt(Number(s))); // handles "+17" and "-0"

// Every constraint is linear, and x and y use the same coefficients, so one
// system handles both: each equation is  sum(coef * point) = [kx, ky].
//
// The system is kept fully reduced. Each solved point is written in terms of
// free points only: point = sum(coef * free) + [kx, ky].
const solved = new Map(); // point -> { coef: Map(free -> frac), k: [frac, frac] }

const addCoef = (M, v, c) => {
  const r = add(M.get(v) ?? ZERO, c);
  if (isZero(r)) M.delete(v);
  else M.set(v, r);
};

// Write an equation in terms of free points only.
const reduce = (lhs, rhs) => {
  const R = new Map();
  let [kx, ky] = rhs;
  for (const [v, c] of lhs) {
    const s = solved.get(v);
    if (!s) {
      addCoef(R, v, c);
      continue;
    }
    for (const [f, cf] of s.coef) addCoef(R, f, mul(c, cf));
    kx = sub(kx, mul(c, s.k[0]));
    ky = sub(ky, mul(c, s.k[1]));
  }
  return { R, k: [kx, ky] };
};

// Add an equation. If it contradicts the ones already accepted, leave the
// system unchanged and return false (the z3 version skips those lines too).
const addEquation = (lhs, rhs) => {
  const { R, k } = reduce(lhs, rhs);
  if (R.size === 0) return isZero(k[0]) && isZero(k[1]); // redundant or contradictory

  // solve for one free point p:  p = (k - sum(other terms)) / cp
  const [p, cp] = R.entries().next().value;
  const coef = new Map();
  for (const [f, c] of R) if (f !== p) coef.set(f, neg(div(c, cp)));
  const expr = { coef, k: [div(k[0], cp), div(k[1], cp)] };

  // substitute p everywhere it appears so the system stays fully reduced
  for (const s of solved.values()) {
    const c = s.coef.get(p);
    if (!c) continue;
    s.coef.delete(p);
    for (const [f, cf] of expr.coef) addCoef(s.coef, f, mul(c, cf));
    s.k = [add(s.k[0], mul(c, expr.k[0])), add(s.k[1], mul(c, expr.k[1]))];
  }
  solved.set(p, expr);
  return true;
};

const bad = [];
for (const line of input) {
  const W = line.split(' ');
  let ok;
  if (line.includes('is at')) {
    // P = (x, y)
    const [x, y] = W.at(-1).split(',').map(num);
    ok = addEquation(new Map([[W[0], ONE]]), [x, y]);
  } else if (line.includes('from')) {
    // n1 - n2 = (dx, dy)
    const [dx, dy] = W[2].split(',').map(num);
    ok = addEquation(new Map([[W[0], ONE], [W.at(-1), NEG]]), [dx, dy]);
  } else if (line.includes('between')) {
    // 2*mid - a - b = 0
    const lhs = new Map();
    addCoef(lhs, W[0], TWO);
    addCoef(lhs, W[3], NEG);
    addCoef(lhs, W.at(-1), NEG);
    ok = addEquation(lhs, [ZERO, ZERO]);
  } else {
    throw new Error('wtf');
  }
  if (!ok) bad.push(line);
}
if (bad.length) console.log('skipped contradictory lines:', bad);

const position = (name) => {
  const s = solved.get(name);
  if (!s || s.coef.size > 0) return `${name} not determined`;
  return s.k.map(fmt).join(',');
};

const p1 = position('SHOVEL');
const p2 = position('X');

export const day7 = () => [p1, p2];
