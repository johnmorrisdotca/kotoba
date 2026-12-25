/**
 * Writes the cases the Python package must answer exactly as this TypeScript version does, into tests/cases/.
 * Each function with an input gets at least a thousand different ones, unusual ones among them. Run it from the
 * repository root: node python/scripts/generate-cases.ts
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { readPopWords, searchWords } from "../../src/catalogueWords.ts";
import * as daily from "../../src/daily.ts";
import * as marksKana from "../../src/kana/kanaMarks.ts";
import { kanaScore } from "../../src/kana/kanaScore.ts";
import { finishRomaji, readRomaji } from "../../src/kana/romaji.ts";
import * as shiritori from "../../src/kana/shiritori.ts";
import { KEYBOARD_ROWS } from "../../src/keyboardRows.ts";
import { JA_IDIOMS } from "../../src/lists/idioms-ja.data.ts";
import { EN_MEANINGS_4 } from "../../src/lists/meanings-en-4.data.ts";
import { EN_MEANINGS_5 } from "../../src/lists/meanings-en-5.data.ts";
import { EN_MEANINGS_6 } from "../../src/lists/meanings-en-6.data.ts";
import { POP_ANSWERS, POP_CATEGORIES } from "../../src/lists/pop-answers.data.ts";
import { JA_PROVERBS } from "../../src/lists/proverbs-ja.data.ts";
import { JA_SHIRITORI } from "../../src/lists/shiritori-ja.data.ts";
import { EN_WORDS } from "../../src/lists/words-en.data.ts";
import { JA_YOJIJUKUGO } from "../../src/lists/yojijukugo-ja.data.ts";
import { readWordLists } from "../../src/lists.ts";
import { loadWordList, WORD_LIST_NAMES, WORD_LIST_SIZES } from "../../src/load.ts";
import { markGuess } from "../../src/marks.ts";
import { englishMeaning } from "../../src/meaningsEn.ts";
import { readIdioms, readSayings, readShiritoriWords, searchIdioms, searchSayings } from "../../src/phrases.ts";
import { TAGS } from "../../src/tags.ts";
import { wordScore } from "../../src/wordScore.ts";

const out = fileURLToPath(new URL("../tests/cases/", import.meta.url));
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
let state = 20260101;
function random(): number {
  state = (state + 0x6d2b79f5) >>> 0;
  let value = state;
  value = Math.imul(value ^ (value >>> 15), value | 1);
  value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
  return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
}
const int = (n: number) => Math.floor(random() * n);
const pick = <T>(list: readonly T[]): T => list[int(list.length)] as T;
const chance = (p: number) => random() < p;
const many = <T>(max: number, make: () => T, min = 0): T[] => Array.from({ length: min + int(max - min + 1) }, make);
/** Inputs until there are `count` different ones. */
function inputs(count: number, make: () => unknown[], first: unknown[][] = []): unknown[][] {
  const set = new Map(first.map((one) => [JSON.stringify(one), one]));
  for (let tries = 0; set.size < count; tries++) {
    if (tries > count * 200) throw new Error("too few different inputs");
    const one = make();
    set.set(JSON.stringify(one), one);
  }
  return [...set.values()];
}

async function save(name: string, cases: unknown[][], run: (...args: never[]) => unknown): Promise<void> {
  const lines: string[] = [];
  for (const args of cases) {
    let result: unknown;
    try {
      result = await run(...(args as never[]));
    } catch {
      result = "error";
    }
    lines.push(JSON.stringify({ a: args, r: result === undefined ? null : result }));
  }
  writeFileSync(`${out}${name}.jsonl.gz`, gzipSync(`${lines.join("\n")}\n`));
  console.log(`${name}: ${lines.length} cases`);
}

const LATIN = "abcdefghijklmnopqrstuvwxyz";
const ODD = [..."äöüéàçABCZ-' 1ａあア漢。ー\t\u3000\ufeff\u0085İſß", "\u{2000b}", "\u{1f600}", "\u3099"];
const soup = (max: number) => many(max, () => pick(ODD)).join("");
const HIRA = [
  ..."ぁあぃいぅうぇえぉおかがきぎくぐけげこごさざしじすずせぜそぞただちぢっつづてでとどなにぬねのはばぱひびぴふぶぷへべぺほぼぽまみむめもゃやゅゆょよらりるれろゎわゐゑをんゔゕゖー",
];
const KATA = HIRA.map((kana) => (kana === "ー" ? kana : String.fromCharCode(kana.charCodeAt(0) + 0x60)));
/** A few kana that share rows, sizes and marks, so that marks of every kind come up. */
const NEAR = [..."かがきさざつっづはばぱやゃあぁうゔーんわゎ"];
const kana = () => pick(chance(0.75) ? NEAR : chance(0.8) ? HIRA : [...KATA, ..."a漢", ""].filter(Boolean));

const english = [4, 5, 6].flatMap((size) => readWordLists(EN_WORDS, size)?.answers ?? []);
/** A hidden word of letters that repeat, and a guess near it. */
function letters(): [string, string] {
  if (chance(0.1)) return [soup(7), soup(7)];
  if (chance(0.3)) return [pick(english), pick(english)];
  const set = chance(0.7) ? "abcde" : LATIN;
  const size = int(9);
  const word = () => many(size, () => pick([...set]), size).join("");
  return [chance(0.9) ? word() : many(10, () => pick([...set])).join(""), word()];
}
await save(
  "mark_guess",
  inputs(3000, letters, [
    ["", ""],
    ["apple", "papal"],
  ]),
  markGuess,
);

const kanaWord = (size: number) => many(size, kana, size);
const kanaPair = (): [string[], string[]] => {
  const size = int(7);
  const word = kanaWord(size);
  const guess = kanaWord(chance(0.93) ? size : int(8));
  if (chance(0.4))
    for (let at = 0; at < guess.length; at++) if (chance(0.5) && word[at]) guess[at] = word[at] as string;
  return [guess, word];
};
await save("mark_kana_guess", inputs(4000, kanaPair, [[[], []]]), marksKana.markKanaGuess);
await save(
  "kana_found",
  inputs(1200, () => (chance(0.5) ? kanaPair() : ((w) => [w, [...w]])(kanaWord(int(5))))),
  marksKana.kanaFound,
);

const singles = [
  ...Array.from({ length: 0x100 }, (_, at) => String.fromCodePoint(0x3000 + at)),
  ...Array.from({ length: 0x80 }, (_, at) => String.fromCodePoint(0xff60 + at)),
  ...Array.from({ length: 700 }, (_, at) => String.fromCodePoint(0x20 + at)),
  ...ODD,
].map((one) => [one]);
for (const [name, run] of Object.entries({
  kana_base: marksKana.kanaBase,
  is_small: marksKana.isSmall,
  kana_tone: marksKana.kanaTone,
  kana_family: marksKana.kanaFamily,
  toggle_size: marksKana.toggleSize,
  cycle_mark: marksKana.cycleMark,
}))
  await save(
    name,
    inputs(1000, () => [soup(1)], singles),
    run,
  );

const elapsed = () =>
  pick([0, 59_999, 60_000, 65_999, 66_000, 359_999, 360_000, -5, 1.5e12, int(500_000), random() * 400_000]);
function round(): [string, string[], number, number] {
  const size = 1 + int(6);
  const set = [..."abcde"];
  const word = () => many(size, () => pick(set), size).join("");
  const hidden = chance(0.05) ? soup(5) : word();
  const guesses = many(7, () => (chance(0.15) ? hidden : chance(0.05) ? soup(5) : word()));
  return [hidden, guesses, int(9), elapsed()];
}
await save("word_score", inputs(3000, round, [["", [], 0, 0]]), wordScore);
function kanaRound(): [string, string[], number, number] {
  const size = 1 + int(5);
  const hidden = kanaWord(size).join("");
  const guesses = many(7, () => (chance(0.15) ? hidden : kanaWord(chance(0.9) ? size : size + int(3)).join("")));
  return [hidden, guesses, int(9), elapsed()];
}
await save("kana_score", inputs(3000, kanaRound, [["", [], 0, 0]]), kanaScore);

const SOUNDS = "a i u e o k s t n h m y r w g z d b p f j c x l v q - n nn tch kk ssh xts lt ' 1 A N K あ ā".split(" ");
const romaji = () => [
  chance(0.85)
    ? many(9, () => pick(SOUNDS)).join("")
    : chance(0.5)
      ? soup(6)
      : many(10, () => pick([...LATIN])).join(""),
];
const starts = [..."abcdefghijklmnopqrstuvwxyz"].flatMap((a) => [..."aiueonyhstc-"].map((b) => [a + b]));
await save("read_romaji", inputs(3000, romaji, [[""], ["konnichiha"], ["İ"], ...starts]), readRomaji);
await save("finish_romaji", inputs(2000, romaji, [["n"], ["nn"], ["kon"], ...starts]), finishRomaji);

const two = (n: number) => String(n).padStart(2, "0");
const dayText = () =>
  chance(0.85)
    ? `${String(pick([0, 1, 4, 100, 400, 1600, 1900, 1969, 1970, 2000, 2024, 2026, 9999, int(10000)])).padStart(4, "0")}-${two(int(14))}-${two(int(33))}`
    : pick([
        "",
        "2026-1-01",
        "2026-01-01 ",
        "２０２６-01-01",
        "2026/01/01",
        "02026-01-01",
        "-026-01-01",
        "2026-01-01\n",
        soup(8),
      ]);
const isDay = () => {
  for (;;) {
    const text = dayText();
    if (daily.isDayKey(text)) return text;
  }
};
const DAYS = [["0000-01-01"], ["0000-02-29"], ["0000-12-31"], ["9999-12-31"], ["1970-01-01"], ["2100-02-29"]];
await save(
  "is_day_key",
  inputs(2000, () => [dayText()], DAYS),
  daily.isDayKey,
);
await save(
  "day_number",
  inputs(2000, () => [dayText()], DAYS),
  daily.dayNumber,
);
const ZONES = [
  "UTC",
  "Asia/Tokyo",
  "America/Vancouver",
  "Europe/Paris",
  "Australia/Adelaide",
  "Asia/Kathmandu",
  "Pacific/Kiritimati",
  "America/St_Johns",
];
const moment = () => int(3_600_000_000) * 1000 + pick([0, 999, 500]);
await save(
  "day_key",
  inputs(2000, () => [moment(), chance(0.15) ? null : pick(ZONES)]),
  (ms: number, zone: string | null) => daily.dayKey(ms, zone ?? undefined),
);
const salt = () => (chance(0.4) ? "" : chance(0.6) ? pick(["a", "kotoba", "言葉", "\u{1f600}", "x|y"]) : soup(5));
const count = () => (chance(0.8) ? 1 + int(60) : chance(0.9) ? 1 + int(3000) : pick([0, -1]));
await save(
  "daily_index",
  inputs(2500, () => [count(), isDay(), salt()], [[1, "0000-01-01", ""]]),
  daily.dailyIndex,
);
await save(
  "daily_word",
  inputs(1200, () => [1 + int(300), chance(0.5) ? isDay() : moment(), salt(), pick(ZONES)]),
  (size: number, day: string | number, salted: string, zone: string) =>
    daily.dailyWord(english.slice(0, size), day, { salt: salted, zone }),
);

const shiri = readShiritoriWords(JA_SHIRITORI);
const reading = () =>
  chance(0.45)
    ? pick(shiri).reading
    : chance(0.85)
      ? many(6, () => (chance(0.6) ? pick(NEAR) : chance(0.5) ? pick(HIRA) : pick(KATA))).join("")
      : chance(0.5)
        ? soup(6)
        : `${pick(shiri).reading}${pick(["ー", "ん", "っ", "!", "\u3099", "ン", "ァ"])}`;
const rules = () =>
  pick<shiritori.ShiritoriRules>([
    {},
    {},
    { voicing: "kept" },
    { longVowel: "before" },
    { voicing: "kept", longVowel: "before" },
  ]);
const readings = () =>
  inputs(2500, () => [reading(), rules()], [
    ["", {}],
    ["か\u3099っこー", {}],
  ]);
await save(
  "normalize_reading",
  inputs(2000, () => [reading()]),
  shiritori.normalizeShiritoriReading,
);
await save("tail_key", readings(), shiritori.shiritoriTailKey);
await save("head_key", readings(), shiritori.shiritoriHeadKey);
const chain = () => pick([...HIRA.filter((k) => k !== "ー"), "が", "ば", "", "a"]);
await save(
  "distractor_score",
  inputs(2000, () => [reading(), chain(), rules()]),
  shiritori.shiritoriDistractorScore,
);
function game(): [string[], string, shiritori.ShiritoriRules] {
  const played: string[] = many(3, reading);
  const last = played.at(-1);
  const key = last === undefined ? null : shiritori.shiritoriTailKey(last);
  const next = key && chance(0.6) ? `${key}${reading()}` : chance(0.1) && played.length ? pick(played) : reading();
  return [played, next, rules()];
}
await save("play", inputs(2500, game), (played: string[], next: string, how: shiritori.ShiritoriRules) =>
  shiritori.playShiritori(played, next, how),
);
await save(
  "choices",
  inputs(1200, () => [many(3, reading), rules()]),
  (played: string[], how: shiritori.ShiritoriRules) =>
    shiritori.shiritoriChoices(shiri.slice(0, 60), played, how).map((word) => word.word),
);

const meaningWords = [EN_MEANINGS_4, EN_MEANINGS_5, EN_MEANINGS_6].flatMap((piece) =>
  piece.rows.split("\n").map((row) => row.split("\t")[0] as string),
);
await save(
  "english_meaning",
  inputs(3000, () => [chance(0.6) ? pick(meaningWords) : chance(0.4) ? pick(english).toUpperCase() : soup(7)], [
    [""],
    ["constructor"],
  ]),
  englishMeaning,
);

const idioms = readIdioms(JA_IDIOMS);
const proverbs = readSayings(JA_PROVERBS);
const pops = [3, 4, 5, 6, 7].flatMap((size) => readPopWords(POP_ANSWERS[size], POP_CATEGORIES));
const tagIds = [...TAGS.map((tag) => tag.id), "nothing"];
const tagged = () => (chance(0.65) ? null : chance(0.6) ? pick(tagIds) : many(3, () => pick(tagIds)));
const TOPICS = TAGS.flatMap((tag) => [
  tag.id,
  tag.en,
  tag.ja,
  tag.reading,
  tag.fr,
  tag.de,
  ...Object.values(tag.search).flat(),
]);
function queries(terms: () => string[]) {
  return () => {
    const term = chance(0.25) ? pick(TOPICS) : pick(terms());
    const text = pick([
      term,
      term,
      term,
      term.toUpperCase(),
      ` ${term}\u3000`,
      term.slice(0, 1 + int(4)),
      term.normalize("NFD"),
      term.replace(/ /g, "  -"),
      soup(5),
      `${term}${pick(ODD)}`,
    ]).toWellFormed();
    return [text, tagged()];
  };
}
/** Searched rows are many, so each is named by its place. */
const places = <Row>(rows: readonly Row[], found: readonly Row[]) => found.map((row) => rows.indexOf(row));
const options = (tag: string | string[] | null) => (tag === null ? {} : { tag });
const searches = <Row>(
  name: string,
  rows: readonly Row[],
  find: (text: string, tag: never) => Row[],
  terms: () => string[],
) =>
  save(
    name,
    inputs(1100, queries(terms), [
      ["", null],
      ["", []],
      ["", "food"],
    ]),
    (text: string, tag: never) => places(rows, find(text, tag)).slice(0, 40),
  );
const some = <T>(list: readonly T[]) => list[int(list.length)] as T;
await searches(
  "search_idioms",
  idioms,
  (text, tag) => searchIdioms(idioms, text, options(tag)),
  () => {
    const one = some(idioms);
    return [one.idiom, one.reading, one.meaning, ...one.meaning.split(" ")];
  },
);
await searches(
  "search_proverbs",
  proverbs,
  (text, tag) => searchSayings(proverbs, text, options(tag)),
  () => {
    const one = some(proverbs);
    return [one.saying, one.reading, one.meaning, ...one.meaning.split(" ")];
  },
);
await searches(
  "search_shiritori",
  shiri,
  (text, tag) => searchWords(shiri, text, options(tag)),
  () => {
    const one = some(shiri);
    return [one.word, one.reading, one.meaning];
  },
);
await searches(
  "search_pop",
  pops,
  (text, tag) => searchWords(pops, text, options(tag)),
  () => {
    const one = some(pops);
    return [one.word, one.category, one.word.slice(0, 2)];
  },
);

/* Every row as the package itself hands it out, to hold the Python loaders to. */
const lists: Record<string, unknown> = {};
for (const name of WORD_LIST_NAMES)
  for (const size of WORD_LIST_SIZES[name]) {
    const list = await loadWordList(name, size);
    if (!list) throw new Error(`no ${name} list of ${size}`);
    lists[`${name}-${size}`] = { ...list, allowed: [...list.allowed].sort(), release: list.release ?? null };
  }
const whole = {
  keyboardRows: KEYBOARD_ROWS,
  lists,
  idioms,
  proverbs,
  yojijukugo: readSayings(JA_YOJIJUKUGO),
  shiritori: shiri,
  pops,
  tags: TAGS,
};
writeFileSync(`${out}whole.json.gz`, gzipSync(JSON.stringify(whole)));
