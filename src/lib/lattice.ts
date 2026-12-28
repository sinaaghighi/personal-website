// SPDX-License-Identifier: GPL-3.0-or-later

/** Small seeded random number generator, so a slug always gives the same picture. */
function random(seed: string) {
  let state = 2166136261;
  for (const char of seed) state = Math.imul(state ^ char.codePointAt(0)!, 16777619);
  return () => {
    state = Math.imul(state ^ (state >>> 15), 2246822507);
    state = Math.imul(state ^ (state >>> 13), 3266489909);
    return ((state ^= state >>> 16) >>> 0) / 4294967296;
  };
}

/**
 * Draws a maze whose lines and gaps have the same width, like the letters of the
 * logo. Returns an SVG path on a grid of (2 * columns + 1) by (2 * rows + 1) units.
 */
export function latticePath(seed: string, columns: number, rows: number) {
  const next = random(seed);
  const width = 2 * columns + 1;
  const height = 2 * rows + 1;
  const filled = Array.from({ length: height }, () => Array<boolean>(width).fill(true));
  const stack: [number, number][] = [[0, 0]];
  filled[1]![1] = false;

  while (stack.length > 0) {
    const [x, y] = stack.at(-1)!;
    const open = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ].filter(([dx, dy]) => filled[2 * (y + dy!) + 1]?.[2 * (x + dx!) + 1]);
    if (open.length === 0) {
      stack.pop();
      continue;
    }
    const [dx, dy] = open[Math.floor(next() * open.length)] as [number, number];
    filled[2 * y + 1 + dy]![2 * x + 1 + dx] = false;
    filled[2 * (y + dy) + 1]![2 * (x + dx) + 1] = false;
    stack.push([x + dx, y + dy]);
  }

  let path = '';
  filled.forEach((row, y) => {
    for (let x = 0; x < width; x++) {
      if (!row[x]) continue;
      const start = x;
      while (row[x + 1]) x++;
      path += `M${start} ${y}h${x + 1 - start}v1h-${x + 1 - start}z`;
    }
  });
  return { path, width, height };
}
