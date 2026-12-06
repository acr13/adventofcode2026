import { readFileSync } from 'fs';

const buttons = readFileSync('inputs/5.txt', 'utf8').split(' ');
const Q = [[0,0]];
const P1 = new Set();
const P2 = new Set();

const hitButton = (x, button) => {
  if (button.startsWith('[/')) {
    const by = Number(button.substring(2, button.length - 1));
    return Math.floor(x / by);
  } else if (button.startsWith('[*')) {
    const by = Number(button.substring(2, button.length - 1));
    return x * by;
  } else if (button.length === 3) {
    const by = Number(button.substring(1, button.length - 1));
    return x * 10 + by;
  } else if (button === '[oct]') {
    return Number(x.toString('8'));
  } else if (button.indexOf('->') !== -1) {
    const [v1, v2] = button.substring(1, button.length - 1).split('->');
    return Number(String(x).replaceAll(v1, v2));
  } else if (button === '[bksp]') {
    return Math.floor(x / 10);
  }

  return false;
};

while (Q.length > 0) {
  const [d, x] = Q.shift();
  if (P2.has(x)) continue;

  if (d <= 3) {
    P1.add(x);
  }
  P2.add(x);

  for (const button of buttons) {
    const y = hitButton(x, button);
    
    if (String(y).length <= 4) {
      Q.push([d + 1, y]);
    }
  }
}

const p1 = P1.values().reduce((sum, n) => sum + n, 0);
const p2 = P2.values().reduce((sum, n) => sum + n, 0);

export const day5 = () => [p1, p2];