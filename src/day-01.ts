const example: string = "data/example-01.txt";
const input: string = "data/input-01.txt";

import { readInput } from "./lib/input";

const getMostCommons = (input: string[], count: number): string[] => {
  const counts: Record<string, number> = {};
  for (const line of input) {
    counts[parseInt(line)] = (counts[line] ?? 0) + 1;
  }

  const sortedCounts = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  return sortedCounts.slice(0, count).map(([num]) => num);
};

const getLeastCommons = (input: string[], count: number): string[] => {
  const counts: Record<string, number> = {};
  for (const line of input) {
    counts[parseInt(line)] = (counts[line] ?? 0) + 1;
  }

  const sortedCounts = Object.entries(counts).sort((a, b) => a[1] - b[1]);
  return sortedCounts.slice(0, count).map(([num]) => num);
};

const solve_1 = (file: string): number => {
  const input = readInput(file);
  const mostCommons = getMostCommons(input, 3);
  return mostCommons.reduce((res, num) => res * parseInt(num), 1);
};

const solve_2 = (file: string): number => {
  const input = readInput(file);
  const leastCommons = getLeastCommons(input, 3);
  return leastCommons.reduce((res, num) => res * parseInt(num), 1);
};

export const main = (): void => {
  console.log("Example 1:", solve_1(example));
  console.log("Solution 1:", solve_1(input));
  console.log("Example 2:", solve_2(example));
  console.log("Solution 2:", solve_2(input));
};
