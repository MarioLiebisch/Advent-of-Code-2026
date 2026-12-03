const example: string = "data/example-03.txt";
const input: string = "data/input-03.txt";

import { readInput } from "./lib/input";

enum Tile {
  Floor = ".",
  Tree = "#",
}

const solve_1 = (file: string): number => {
  let count = 0;
  const map: Tile[][] = [];
  for (const line of readInput(file)) {
    map.push(line.split("").map((c) => c as Tile));
  }
  for (let y = 0; y < map.length - 1; y++) {
    for (let x = 0; x < map[y].length - 1; x++) {
      const tile = map[y][x];
      if (tile === Tile.Tree) {
        for (let xr = x + 1; xr < map[y].length; xr++) {
          if (map[y][xr] === Tile.Tree) {
            const d = xr - x;
            if (
              y + d < map.length &&
              map[y + d][x] === Tile.Tree &&
              map[y + d][xr] === Tile.Tree
            ) {
              count++;
            }
          }
        }
      }
    }
  }
  return count;
};

const solve_2 = (file: string): number => {
  const squares: Set<string> = new Set();
  const map: Tile[][] = [];
  const trees: Set<string> = new Set();
  for (const line of readInput(file)) {
    map.push(line.split("").map((c) => c as Tile));
  }
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      const tile = map[y][x];
      if (tile === Tile.Tree) {
        trees.add(`${x},${y}`);
      }
    }
  }

  const iterTrees = Array.from(trees.values());
  for (let i = 0; i < iterTrees.length - 3; i++) {
    const t1 = iterTrees[i];
    const [x1, y1] = t1.split(",").map(Number);
    for (let j = i + 1; j < iterTrees.length - 2; j++) {
      const t2 = iterTrees[j];
      const [x2, y2] = t2.split(",").map(Number);
      const dx = x2 - x1;
      const dy = y2 - y1;
      const x3 = x2 - dy;
      const y3 = y2 + dx;
      const x4 = x1 - dy;
      const y4 = y1 + dx;
      if (trees.has(`${x3},${y3}`) && trees.has(`${x4},${y4}`)) {
        const squareKey = [t1, t2, `${x3},${y3}`, `${x4},${y4}`]
          .sort()
          .join("|");
        squares.add(squareKey);
      }
    }
  }

  return squares.size;
};

export const main = (): void => {
  console.log("Example 1:", solve_1(example));
  console.log("Solution 1:", solve_1(input));
  console.log("Example 2:", solve_2(example));
  console.log("Solution 2:", solve_2(input));
};
