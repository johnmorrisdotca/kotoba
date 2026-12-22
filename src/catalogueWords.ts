import { popCategoryTopics } from "./tagAssignments.ts";
import { searchTagged, type TagSearchOptions } from "./tagSearch.ts";
import { tagsWithParents } from "./tags.ts";

/**
 * One entry from an enriched word list. Shiritori rows also have an English gloss and a kana reading.
 *
 * @example
 * ```ts
 * import type { CatalogueWord } from "@johnmorrisdotca/kotoba";
 *
 * const row: CatalogueWord = { word: "pizza", category: "Food", tags: ["food", "word"] };
 * console.log(row.word);
 * ```
 */
export type CatalogueWord = {
  readonly word: string;
  readonly reading?: string;
  readonly meaning?: string;
  readonly category?: string;
  readonly tags: readonly string[];
};

/**
 * Reads the pop-culture answer words of one length with their original clue and catalogue tags.
 *
 * @param packed - One length from `POP_ANSWERS`, or undefined for a length the list does not hold.
 * @param categories - The clue names, in the order of `POP_CATEGORIES`.
 * @returns Rows in answer order, skipping incomplete entries.
 * @example
 * ```ts
 * import { readPopWords } from "@johnmorrisdotca/kotoba";
 * import { POP_ANSWERS, POP_CATEGORIES } from "@johnmorrisdotca/kotoba/pop-answers";
 *
 * console.log(readPopWords(POP_ANSWERS[5], POP_CATEGORIES).length);
 * ```
 */
export function readPopWords(packed: string | undefined, categories: readonly string[]): CatalogueWord[] {
  const words: CatalogueWord[] = [];
  for (const entry of packed?.trim().split(/\s+/) ?? []) {
    const [word, code] = entry.split(".");
    if (!word || code === undefined || !/^\d+$/.test(code)) continue;
    const category = categories[Number(code)];
    if (category !== undefined)
      words.push({ word, category, tags: tagsWithParents("word", ...popCategoryTopics(category)) });
  }
  return words;
}

/**
 * Searches shiritori nouns, English meanings or pop-culture answers by word, reading, gloss, clue or catalogue tag.
 *
 * @param words - Word rows from a catalogue reader.
 * @param text - What was typed. Blank text matches every word.
 * @param options - Optionally narrow the search by tag id.
 * @returns Exact words and readings first, then other text matches, then tag matches.
 * @example
 * ```ts
 * import { readShiritoriWords, searchWords } from "@johnmorrisdotca/kotoba";
 * import { JA_SHIRITORI } from "@johnmorrisdotca/kotoba/shiritori-ja";
 *
 * console.log(searchWords(readShiritoriWords(JA_SHIRITORI), "food words")[0]?.word);
 * ```
 */
export function searchWords<Row extends Pick<CatalogueWord, "word"> & Partial<CatalogueWord>>(
  words: readonly Row[],
  text: string,
  options: TagSearchOptions = {},
): Row[] {
  return searchTagged(
    words,
    text,
    options,
    (one) => [one.word, one.reading ?? ""],
    (one) => [one.meaning ?? "", one.category ?? ""],
  );
}
