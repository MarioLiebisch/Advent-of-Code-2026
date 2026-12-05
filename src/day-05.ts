const example: string = "data/example-05.txt";
const input: string = "data/input-05.txt";

import { readInput } from "./lib/input";

enum Digit {
  Zero = 0,
  One = 1,
  Two = 2,
  Three = 3,
  Four = 4,
  Five = 5,
  Six = 6,
  Seven = 7,
  Eight = 8,
  Nine = 9,
}

enum Operation {
  Unknown,
  Append,
  Multiply,
  Divide,
  Replace,
  Octal,
  Backspace,
}

interface Button {
  op: Operation;
  value?: Digit;
  replacement?: Digit;
}

type Buttons = Button[];

const buttonPress = (value: number, button: Button): number => {
  switch (button.op) {
    case Operation.Append:
      return value * 10 + (button.value ?? 0);
    case Operation.Multiply:
      return value * (button.value ?? 1);
    case Operation.Divide:
      return Math.floor(value / (button.value ?? 1));
    case Operation.Replace:
      return parseInt(
        value
          .toString()
          .replaceAll(
            (button.value ?? 0).toString(),
            (button.replacement ?? 0).toString(),
          ),
      );
    case Operation.Octal:
      return parseInt(value.toString(8));
    case Operation.Backspace:
      return parseInt("0" + value.toString().slice(0, -1));
    default:
      return value;
  }
};

const getValues = (
  values: Set<number>,
  buttons: Buttons,
  count: number = 1,
  maxNumber: number = Infinity,
): Set<number> => {
  if (count === 0) return values;
  let added = false;
  const newValues = new Set<number>(values);
  for (const value of values) {
    for (const button of buttons) {
      const newValue = buttonPress(value, button);
      if (newValue <= maxNumber && !newValues.has(newValue)) {
        newValues.add(newValue);
        added = true;
      }
    }
  }
  if (!added) return values;
  return getValues(newValues, buttons, count - 1, maxNumber);
};

const solve = (
  file: string,
  count: number = 3,
  displayMax: number = 9999,
): number => {
  const contents = readInput(file) as string[];
  const buttons: Buttons = (contents?.[0]?.split(" ") ?? [])
    .map((raw) => {
      const m = raw.match(
        /^\[(?:(?<value>\d)|(?<op>[*/])(?<opv>\d)|(?<from>\d)->(?<to>\d)|(?<oct>oct)|(?<bskp>bksp))\]$/,
      );
      if (!m) return { op: Operation.Unknown };
      if (m.groups?.value) {
        return {
          op: Operation.Append,
          value: parseInt(m.groups.value as string) as Digit,
        };
      }
      if (m.groups?.op && m.groups?.opv) {
        const op = m.groups.op === "*" ? Operation.Multiply : Operation.Divide;
        return { op, value: parseInt(m.groups.opv as string) as Digit };
      }
      if (m.groups?.from && m.groups?.to) {
        return {
          op: Operation.Replace,
          value: parseInt(m.groups.from as string) as Digit,
          replacement: parseInt(m.groups.to as string) as Digit,
        };
      }
      if (m.groups?.oct) {
        return { op: Operation.Octal };
      }
      if (m.groups?.bskp) {
        return { op: Operation.Backspace };
      }
      return { op: Operation.Unknown };
    })
    .filter(Boolean);

  const values = Array.from(
    getValues(new Set<number>([0]), buttons, count, displayMax),
  );
  return values.reduce((acc, val) => acc + val, 0);
};

export const main = (): void => {
  console.log("Example 1:", solve(example));
  console.log("Solution 1:", solve(input));
  console.log("Example 2:", solve(example, Infinity));
  console.log("Solution 2:", solve(input, Infinity));
};
