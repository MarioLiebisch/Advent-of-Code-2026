const example_a: string = "data/example-02a.txt";
const example_b: string = "data/example-02b.txt";
const input: string = "data/input-02.txt";

import { readInput } from "./lib/input";

const solve_1 = (file: string): number => {
  const pattern = "roygbv";
  const positions = pattern.split("");
  const positionMatrix: Record<string, number> = {};
  let i = 0;
  for (const f of positions) {
    positionMatrix[f] = i++;
  }

  const distanceMatrix: Record<string, number> = {};
  for (const f of positions) {
    for (const t of positions) {
      let distance = positionMatrix[t] - positionMatrix[f];
      if (distance < 1) {
        distance += positions.length;
      }
      distanceMatrix[`${f}:${t}`] = distance;
    }
  }

  const program = readInput(file)[0];
  let distance = 0;
  let pos = "r";
  for (const c of program) {
    distance += distanceMatrix[`${pos}:${c}`];
    pos = c;
  }
  return distance;
};

const solve_2 = (file: string): number => {
  const pattern = "roygbv";
  const positions = pattern.split("");
  const positionMatrix: Record<string, number> = {};
  let i = 0;
  for (const f of positions) {
    positionMatrix[f] = i++;
  }

  const distanceMatrix: Record<string, number> = {};
  for (const f of positions) {
    for (const t of positions) {
      let distance = positionMatrix[t] - positionMatrix[f];
      if (distance < 1) {
        distance += positions.length;
      }
      distanceMatrix[`${f}:${t}`] = distance;
    }
  }

  const program = readInput(file)[0];
  let distance = 0;
  let pos = "r";
  const available = {} as Record<string, number>;
  for (const c of program) {
    available[c] = (available[c] ?? 0) + 1;
  }
  while (Object.values(available).some((v) => v > 0)) {
    let next = "";
    let maxDistance = 0;
    for (const c of positions) {
      if (available[c] > 0) {
        let distance = distanceMatrix[`${pos}:${c}`];
        if (distance < 1) {
          distance += positions.length;
        }
        if (distance > maxDistance) {
          maxDistance = distance;
          next = c;
        }
      }
    }
    distance += maxDistance;
    pos = next;
    available[next]--;
  }
  return distance;
};

export const main = (): void => {
  console.log("Example 1:", solve_1(example_a));
  console.log("Solution 1:", solve_1(input));
  console.log("Example 2:", solve_2(example_b));
  console.log("Solution 2:", solve_2(input));
};
