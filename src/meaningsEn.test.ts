import { expect, it } from "vitest";
import { englishMeaning, readMeanings } from "./meaningsEn.ts";

it("reads complete meaning rows across line endings and ignores incomplete rows", () => {
  expect(readMeanings({ release: "test", rows: "" }).size).toBe(0);
  const rows = "crane\ta tall bird\r\n\r\nmissing tab\r\n\tmissing word\r\nempty\t  \r\napple\ta fruit\n";
  expect([...readMeanings({ release: "test", rows })]).toEqual([
    ["crane", "a tall bird"],
    ["apple", "a fruit"],
  ]);
});

it("loads English definitions by word length and returns null for missing or non-English words", async () => {
  const [four, five, six, lower] = await Promise.all([
    englishMeaning("LION"),
    englishMeaning("CRANE"),
    englishMeaning("PLANET"),
    englishMeaning("crane"),
  ]);
  expect(four).toMatch(/lion|cat|mane|feline/i);
  expect(five).toMatch(/lifts|bird|neck/i);
  expect(six).toMatch(/celestial|solar|orbit/i);
  expect(five).toBe(lower);
  await expect(englishMeaning("crane", "fr")).resolves.toBeNull();
  await expect(englishMeaning("go")).resolves.toBeNull();
  await expect(englishMeaning("zzzzz")).resolves.toBeNull();
});
