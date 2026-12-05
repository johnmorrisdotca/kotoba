import { expect, it } from "vitest";
import { decodeGuesses } from "./marks.ts";

it("reads whole guesses and allows an empty code only for a valid word length", () => {
  expect(decodeGuesses("über", 4, "de")).toEqual(["über"]);
  expect(decodeGuesses("abc", 2)).toBeNull();
  expect(decodeGuesses("", 5)).toEqual([]);
  for (const size of [0, -3, 1.5, Infinity, NaN]) {
    expect(decodeGuesses("", size)).toBeNull();
    expect(decodeGuesses("abc", size)).toBeNull();
  }
});
