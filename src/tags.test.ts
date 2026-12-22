import { describe, expect, it } from "vitest";
import {
  catalogueFacets,
  readIdioms,
  readPopWords,
  readSayings,
  readShiritoriWords,
  searchIdioms,
  searchSayings,
  searchWords,
  TAGS,
} from "./index.ts";
import { JA_IDIOMS } from "./lists/idioms-ja.data.ts";
import { EN_MEANINGS_4 } from "./lists/meanings-en-4.data.ts";
import { EN_MEANINGS_5 } from "./lists/meanings-en-5.data.ts";
import { EN_MEANINGS_6 } from "./lists/meanings-en-6.data.ts";
import { POP_ANSWERS, POP_CATEGORIES } from "./lists/pop-answers.data.ts";
import { JA_PROVERBS } from "./lists/proverbs-ja.data.ts";
import { JA_SHIRITORI } from "./lists/shiritori-ja.data.ts";
import { JA_YOJIJUKUGO } from "./lists/yojijukugo-ja.data.ts";
import { readMeanings, readMeaningWords } from "./meaningsEn.ts";

const idioms = readIdioms(JA_IDIOMS);
const proverbs = readSayings(JA_PROVERBS);
const compounds = readSayings(JA_YOJIJUKUGO);
const nouns = readShiritoriWords(JA_SHIRITORI);
const english = [EN_MEANINGS_4, EN_MEANINGS_5, EN_MEANINGS_6].flatMap(readMeaningWords);
const pop = Object.values(POP_ANSWERS).flatMap((packed) => readPopWords(packed, POP_CATEGORIES));
const rows = [...idioms, ...proverbs, ...compounds, ...nouns, ...english, ...pop];
const tagsById = new Map(TAGS.map((tag) => [tag.id, tag]));

describe("catalogue tags", () => {
  it("have stable ids, names, readings, search terms and acyclic parents", () => {
    expect(tagsById.size).toBe(TAGS.length);
    for (const tag of TAGS) {
      expect(tag.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      expect(tag.reading).toMatch(/^[\p{Script=Hiragana}ー]+$/u);
      for (const locale of ["en", "ja", "fr", "de"] as const) {
        expect(tag[locale].trim()).not.toBe("");
        expect(tag.search[locale].length).toBeGreaterThan(0);
        expect(tag.search[locale].every((term) => term.trim() !== "")).toBe(true);
      }
      const seen = new Set([tag.id]);
      for (let parent = tag.parent; parent !== undefined; parent = tagsById.get(parent)?.parent) {
        expect(tagsById.has(parent)).toBe(true);
        expect(seen.has(parent)).toBe(false);
        seen.add(parent);
      }
    }
  });

  it("cover every published row and supply all parents in sorted, unique order", () => {
    const incorrect = rows.filter(({ tags }) => {
      const sorted = [...new Set(tags)].sort();
      return (
        tags.length === 0 ||
        tags.length !== sorted.length ||
        tags.some((id, at) => {
          const tag = tagsById.get(id);
          return id !== sorted[at] || tag === undefined || (tag.parent !== undefined && !tags.includes(tag.parent));
        })
      );
    });
    expect(incorrect).toEqual([]);
    expect(Object.keys(catalogueFacets(rows).tags).sort()).toEqual([...tagsById.keys()].sort());
  });

  it("take phrase kinds from the packed data and preserve the word lists and clues", () => {
    expect(idioms.every((one) => one.tags.includes(one.kind))).toBe(true);
    expect(proverbs.every((one) => one.tags.includes("proverb"))).toBe(true);
    expect(compounds.every((one) => one.tags.includes("four-character-compound"))).toBe(true);
    expect(nouns.map((noun) => [noun.reading, noun.word, noun.meaning].join("\t")).join("\n")).toBe(JA_SHIRITORI.rows);
    expect(english.map((row) => [row.word, row.meaning])).toEqual(
      [EN_MEANINGS_4, EN_MEANINGS_5, EN_MEANINGS_6].flatMap((pack) => [...readMeanings(pack)]),
    );
    expect(pop.map((row) => `${row.word}.${POP_CATEGORIES.indexOf(row.category ?? "")}`)).toEqual(
      Object.values(POP_ANSWERS).flatMap((packed) => packed.trim().split(/\s+/)),
    );
    expect(readPopWords(undefined, POP_CATEGORIES)).toEqual([]);
    expect(readPopWords("bad.no bad bad.999 pizza.0", ["Food"]).map((row) => row.word)).toEqual(["pizza"]);
  });
});

describe("catalogue search", () => {
  it("finds four-character compounds by id, Japanese, kana, romanization, French and German", () => {
    const sayings = [...proverbs, ...compounds];
    for (const term of [
      "four-character-compound",
      "四字熟語",
      "よじじゅくご",
      "yojijukugo",
      "expression a quatre caracteres",
      "Vierzeichenwörter",
    ]) {
      const found = searchSayings(sayings, term);
      expect(found.some((one) => one.saying === "七転八起")).toBe(true);
      expect(found.filter((one) => one.tags.includes("four-character-compound"))).toHaveLength(compounds.length);
    }
  });

  it("finds reviewed perseverance sayings and food words across the relevant catalogues", () => {
    const perseverance = searchSayings(proverbs, "perseverance sayings");
    expect(perseverance.map((one) => one.saying)).toContain("石の上にも三年");
    expect(searchSayings(proverbs, "TÉNACITÉ")).toEqual(perseverance);
    expect(searchIdioms(idioms, "Amitié").map((one) => one.idiom)).toContain("水魚の交わり");
    expect(searchWords(nouns, "food words").map((row) => row.word)).toContain("豆腐");
    expect(searchWords(english, "food words").map((row) => row.word)).toContain("pizza");
    expect(searchWords(pop, "food words").map((row) => row.word)).toContain("pizza");
    expect(searchWords(english, "animal words").some((row) => row.word === "tiger")).toBe(false);
  });

  it("ranks names and readings ahead of tag-only hits and keeps ties in catalogue order", () => {
    const named = { word: "Food", reading: "dish", tags: ["word"] };
    const first = { word: "bread", tags: ["food", "word"] };
    const second = { word: "pizza", tags: ["food", "word"] };
    expect(searchWords([first, named, second], "FOOD")).toEqual([named, first, second]);
    expect(searchWords([first, named, second], "dish")).toEqual([named]);
    expect(searchWords([first, named, second], "  ")).toEqual([first, named, second]);
    expect(searchIdioms(idioms, "florpitynarp")).toEqual([]);
    expect(searchSayings(proverbs, "florpitynarp")).toEqual([]);
    expect(searchWords(nouns, "florpitynarp")).toEqual([]);
  });

  it("combines text and tag filters and counts each id once per matching row", () => {
    const animals = searchWords(nouns, "noun", { tag: "animal" });
    const facets = catalogueFacets(animals);
    expect(animals.length).toBeGreaterThan(0);
    expect(facets.tags).toEqual({
      animal: animals.length,
      nature: animals.length,
      noun: animals.length,
      word: animals.length,
    });
    expect(searchWords(nouns, "noun", { tag: ["animal", "nature"] }).length).toBeGreaterThan(animals.length);
    expect(searchWords(nouns, "noun", { tag: [] })).toEqual([]);
    expect(searchWords(nouns, "food words", { tag: "animal" })).toEqual([]);
    expect(catalogueFacets([{ tags: ["food", "food"] }, {}]).tags).toEqual({ food: 1 });
  });
});
