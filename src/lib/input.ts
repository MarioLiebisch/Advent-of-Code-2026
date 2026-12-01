import fs from "fs";

export const readInput = (file: string): string[] => {
  try {
    return fs.readFileSync(file, "utf-8").split("\n").filter(Boolean);
  } catch (error) {
    console.error(`Error reading file ${file}:`, error);
    return [];
  }
};
