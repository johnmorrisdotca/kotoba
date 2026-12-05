import { expect, it } from "vitest";
import { readMeanings } from "./meaningsEn.ts";

it("reads complete meaning rows across line endings and ignores incomplete rows", () => {
  expect(readMeanings({ release: "test", rows: "" }).size).toBe(0);
  const rows = "crane\ta tall bird\r\n\r\nmissing tab\r\n\tmissing word\r\nempty\t  \r\napple\ta fruit\n";
  expect([...readMeanings({ release: "test", rows })]).toEqual([
    ["crane", "a tall bird"],
    ["apple", "a fruit"],
  ]);
});
