const example: string = "data/example-06.txt";
const input: string = "data/input-06.txt";

import { readInput } from "./lib/input";

const getDistance = (
  lights: Record<number, Set<number>>,
  from: number,
  to: number,
  knownDistances: Record<string, number>,
): number => {
  const visited = new Set<number>();
  const queue: [number, number][] = [[from, 0]];

  const key = `${from},${to}`;
  if (knownDistances[key] !== undefined) {
    return knownDistances[key];
  }

  while (queue.length > 0) {
    const [current, distance] = queue.shift()!;
    if (current === to) {
      knownDistances[key] = distance;
      return distance;
    }
    visited.add(current);
    for (const neighbor of lights[current]) {
      if (!visited.has(neighbor)) {
        if (knownDistances[`${neighbor},${to}`] !== undefined) {
          knownDistances[key] =
            distance + 1 + knownDistances[`${neighbor},${to}`];
          return knownDistances[key];
        }
        queue.push([neighbor, distance + 1]);
      }
    }
  }

  return -1; // Not reachable
};

const getLightGrid = (file: string): Map<string, number> => {
  const lights = {} as Record<number, Set<number>>;
  for (const line of readInput(file)) {
    const [_from, _tos] = line.split("-");
    const from = parseInt(_from);
    const tos = _tos.split(",").map((x) => parseInt(x));

    if (!lights[from]) {
      lights[from] = new Set();
    }
    for (const to of tos) {
      lights[from].add(to);
      if (!lights[to]) {
        lights[to] = new Set();
      }
      lights[to].add(from);
    }
  }

  const size = Math.sqrt(Object.keys(lights).length);

  const corners = new Set<number>();
  const edges = new Set<number>();
  const insides = new Set<number>();
  for (const [from, tos] of Object.entries(lights)) {
    switch (tos.size) {
      case 2:
        corners.add(parseInt(from));
        break;
      case 3:
        edges.add(parseInt(from));
        break;
      default:
        insides.add(parseInt(from));
        break;
    }
  }

  const map = new Map<string, number>();
  const placed = new Set<number>();

  // Place the very first corner at (0, 0)
  const c1 = [...corners][0];
  map.set("0,0", c1);
  placed.add(c1);
  // Fill the top edge
  let current = c1;
  for (let x = 1; x < size - 1; x++) {
    const next = [...lights[current]].find(
      (n) => edges.has(n) && !placed.has(n),
    );
    if (next === undefined) {
      throw new Error("No next corner found");
    }
    map.set(`${x},0`, next);
    placed.add(next);
    current = next;
  }
  // Place the last corner at (size - 1, 0)
  const c2 = [...corners].find((c) => !placed.has(c) && lights[c].has(current));
  if (c2 === undefined) {
    throw new Error("No second corner found");
  }
  map.set(`${size - 1},0`, c2);
  placed.add(c2);

  // Fill the left edge
  current = c1;
  for (let y = 1; y < size - 1; y++) {
    const next = [...lights[current]].find(
      (n) => edges.has(n) && !placed.has(n),
    );
    if (next === undefined) {
      throw new Error("No next corner found");
    }
    map.set(`0,${y}`, next);
    placed.add(next);
    current = next;
  }

  // Place the third corner at (0, size - 1)
  const c3 = [...corners].find(
    (c) => !placed.has(c) && lights[c].has(current) && !placed.has(c),
  );
  if (c3 === undefined) {
    throw new Error("No third corner found");
  }
  map.set(`0,${size - 1}`, c3);
  placed.add(c3);

  // Fill the right edge
  current = c2;
  for (let y = 1; y < size - 1; y++) {
    const next = [...lights[current]].find(
      (n) => edges.has(n) && !placed.has(n),
    );
    if (next === undefined) {
      throw new Error("No next corner found");
    }
    map.set(`${size - 1},${y}`, next);
    placed.add(next);
    current = next;
  }

  // Place the fourth corner at (size - 1, size - 1)
  const c4 = [...corners].find(
    (c) => !placed.has(c) && lights[c].has(current) && !placed.has(c),
  );
  if (c4 === undefined) {
    throw new Error("No fourth corner found");
  }
  map.set(`${size - 1},${size - 1}`, c4);
  placed.add(c4);

  // Fill the bottom edge
  current = c3;
  for (let x = 1; x < size - 1; x++) {
    const next = [...lights[current]].find(
      (n) => edges.has(n) && !placed.has(n),
    );
    if (next === undefined) {
      throw new Error("No next corner found");
    }
    map.set(`${x},${size - 1}`, next);
    placed.add(next);
    current = next;
  }

  // Fill the inside
  for (let y = 1; y < size - 1; y++) {
    for (let x = 1; x < size - 1; x++) {
      const key_left = `${x - 1},${y}`;
      const key_up = `${x},${y - 1}`;
      const left = map.get(key_left);
      const up = map.get(key_up);
      if (left === undefined || up === undefined) {
        throw new Error("No left or up neighbor found");
      }
      const next_from_left = [...lights[left]];
      const next_from_up = [...lights[up]];
      const next = next_from_left.find(
        (n) => next_from_up.includes(n) && !placed.has(n),
      );
      if (next === undefined) {
        throw new Error("No next inside found");
      }
      map.set(`${x},${y}`, next);
      placed.add(next);
    }
  }

  return map;
};

const solve_1 = (file: string): number => {
  const map = getLightGrid(file);
  const size = Math.sqrt(map.size);
  const pos = Math.floor(size / 2);
  return map.get(`${pos},${pos}`) ?? -1;
};

const solve_2 = (file: string): string => {
  const map = getLightGrid(file);
  const size = Math.sqrt(map.size);

  const findLight = (id: number): [number, number] => {
    for (const [key, value] of map.entries()) {
      if (value === id) {
        const [x, y] = key.split(",").map((n) => parseInt(n));
        return [x, y];
      }
    }
    throw new Error(`Light ${id} not found`);
  };

  for (let f = 0; f < 2; f++) {
    // Repeat to try different flips
    for (let r = 0; r < 4; r++) {
      // Repeat to try different rotations
      const [x1, y1] = findLight(1);
      const [x2, y2] = findLight(2);
      const [x3, y3] = findLight(3);

      if (x2 < x1 && x1 < x3 && y1 < y2 && y2 > y3) {
        // Orientation matches, now find the offset
        const x_offset = 47 - x1;
        const y_offset = 30 - y1;

        const [x, y] = findLight(2026);
        return `${x + x_offset},${y + y_offset}`;
      }

      // Rotate the map 90 degrees clockwise
      const newMap = new Map<string, number>();
      for (const [key, value] of map.entries()) {
        const [x, y] = key.split(",").map((n) => parseInt(n));
        const newX = y;
        const newY = size - 1 - x;
        newMap.set(`${newX},${newY}`, value);
      }
      map.clear();
      for (const [key, value] of newMap.entries()) {
        map.set(key, value);
      }
    }

    // Flip the map horizontally
    const newMap = new Map<string, number>();
    for (const [key, value] of map.entries()) {
      const [x, y] = key.split(",").map((n) => parseInt(n));
      const newX = size - 1 - x;
      newMap.set(`${newX},${y}`, value);
    }
    map.clear();
    for (const [key, value] of newMap.entries()) {
      map.set(key, value);
    }
  }

  return "-"; // Shouldn't happen
};

export const main = (): void => {
  console.log("Example 1:", solve_1(example));
  console.log("Solution 1:", solve_1(input));
  console.log("Solution 2:", solve_2(input));
};
