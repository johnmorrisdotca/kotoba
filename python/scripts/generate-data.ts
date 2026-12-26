// Writes the data the Python package reads, from the TypeScript source, and copies the licence notes beside it.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { readPopWords } from "../../src/catalogueWords.ts";
import { JA_IDIOMS } from "../../src/lists/idioms-ja.data.ts";
import { JA_WORDS_3 } from "../../src/lists/kana-3.data.ts";
import { JA_WORDS_4 } from "../../src/lists/kana-4.data.ts";
import { JA_WORDS_5 } from "../../src/lists/kana-5.data.ts";
import { EN_MEANINGS_4 } from "../../src/lists/meanings-en-4.data.ts";
import { EN_MEANINGS_5 } from "../../src/lists/meanings-en-5.data.ts";
import { EN_MEANINGS_6 } from "../../src/lists/meanings-en-6.data.ts";
import { POP_ANSWERS, POP_CATEGORIES } from "../../src/lists/pop-answers.data.ts";
import { POP_GUESSES } from "../../src/lists/pop-guesses.data.ts";
import { JA_PROVERBS } from "../../src/lists/proverbs-ja.data.ts";
import { JA_SHIRITORI } from "../../src/lists/shiritori-ja.data.ts";
import { DE_WORDS } from "../../src/lists/words-de.data.ts";
import { EN_WORDS } from "../../src/lists/words-en.data.ts";
import { FR_WORDS } from "../../src/lists/words-fr.data.ts";
import { JA_YOJIJUKUGO } from "../../src/lists/yojijukugo-ja.data.ts";
import { readWordLists, unpack } from "../../src/lists.ts";
import { readMeaningWords } from "../../src/meaningsEn.ts";
import { readIdioms, readSayings, readShiritoriWords } from "../../src/phrases.ts";
import { TAGS } from "../../src/tags.ts";

const root = new URL("../../", import.meta.url);
const out = new URL("../src/kotoba_words/data/", import.meta.url);
mkdirSync(out, { recursive: true });

// JSON has no comments, so each data file says in a field whose work it is made from, and on what terms. The words of
// each source's own notice are taken from atop its file here, without what is only true of this repository.
const comment = (list: string) => {
  const text = readFileSync(new URL(`src/lists/${list}.data.ts`, root), "utf8");
  return text
    .slice(text.indexOf("/**") + 3, text.indexOf("*/"))
    .replace(/^ \* ?/gm, "")
    .trim();
};
function part(list: string, from: string, to?: string): string {
  const text = comment(list);
  const start = text.indexOf(from);
  const end = to === undefined ? text.indexOf("@example") : text.indexOf(to, start);
  if (start < 0 || (end < 0 && to !== undefined)) throw new Error(`the notice of ${list} has changed`);
  return text.slice(start, end < 0 ? undefined : end + (to?.length ?? 0)).trim();
}
const edrdg = (files: string, release: string) =>
  `Made from ${files} (release ${release}), the property of the Electronic Dictionary Research and Development Group, ` +
  "used under CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/) and the Group's conditions " +
  "(https://www.edrdg.org/edrdg/licence.html). This file is under the same licence. See NOTICE.md.";
const scowl = (list: string) =>
  `Made from SCOWL (http://wordlist.aspell.net/). Its notices, which its licence asks to travel with the lists:\n\n${part(list, "The collective work")}`;
const ranked = (list: string, first: string) => `Made from ${part(list, first, "and this list with them.")}`;
const wordnet = (list: string) => `Made from ${part(list, "Open English WordNet 2025 (", "the same licence.")}`;
const write = (name: string, notice: string, value: object) =>
  writeFileSync(new URL(`${name}.json`, out), JSON.stringify({ notice, ...value }));
const spaced = (words: Iterable<string>) => [...words].join(" ");

for (const [language, data] of [
  ["en", EN_WORDS],
  ["fr", FR_WORDS],
  ["de", DE_WORDS],
] as const) {
  for (const size of [4, 5, 6]) {
    const lists = readWordLists(data, size);
    if (!lists) throw new Error(`no ${language} list of ${size}`);
    write(
      `words-${language}-${size}`,
      language === "en"
        ? scowl("words-en")
        : ranked(`words-${language}`, language === "fr" ? "Lexique 3.83" : "LanguageTool"),
      {
        release: null,
        easy: spaced(lists.easy),
        answers: spaced(lists.answers),
        allowed: spaced(lists.allowed),
      },
    );
  }
}
for (const [size, packed] of [
  [3, JA_WORDS_3],
  [4, JA_WORDS_4],
  [5, JA_WORDS_5],
] as const) {
  const lists = unpack(packed, size);
  write(`words-ja-${size}`, edrdg("JMdict", lists.release), {
    release: lists.release,
    easy: spaced(lists.easy),
    answers: spaced(lists.answers),
    allowed: spaced(lists.allowed),
  });
}
for (const [size, packed] of [
  [4, EN_MEANINGS_4],
  [5, EN_MEANINGS_5],
  [6, EN_MEANINGS_6],
] as const) {
  write(`meanings-en-${size}`, wordnet(`meanings-en-${size}`), {
    release: packed.release,
    words: readMeaningWords(packed).map((row) => [row.word, row.meaning, row.tags]),
  });
}
write("idioms", edrdg("JMdict and KANJIDIC2", JA_IDIOMS.release), {
  release: JA_IDIOMS.release,
  rows: readIdioms(JA_IDIOMS).map((row) => [
    row.idiom,
    row.reading,
    row.meanings,
    row.kind,
    row.kanji,
    row.elementary,
    row.common,
    row.tags,
  ]),
});
for (const [name, packed] of [
  ["proverbs", JA_PROVERBS],
  ["yojijukugo", JA_YOJIJUKUGO],
] as const) {
  write(name, edrdg("JMdict and KANJIDIC2", packed.release), {
    release: packed.release,
    rows: readSayings(packed).map((row) => [
      row.saying,
      row.reading,
      row.meanings,
      row.kanji,
      row.elementary,
      row.common,
      row.tags,
    ]),
  });
}
write("shiritori", edrdg("JMdict", JA_SHIRITORI.release), {
  release: JA_SHIRITORI.release,
  rows: readShiritoriWords(JA_SHIRITORI).map((row) => [row.reading, row.word, row.meaning, row.tags]),
});
const popRows = (packed: string | undefined) =>
  readPopWords(packed, POP_CATEGORIES).map((row) => [row.word, row.category, row.tags]);
for (const [size, packed] of Object.entries(POP_ANSWERS)) {
  write(`pop-answers-${size}`, "This package's own hand-kept list, MIT.", { rows: popRows(packed) });
}
for (const [size, words] of Object.entries(POP_GUESSES)) {
  write(`pop-guesses-${size}`, scowl("pop-guesses"), { words: spaced(words.split(/\s+/).filter(Boolean)) });
}
write("tags", "The topic names of the Kotoba package, MIT.", { tags: TAGS });
// NOTICE.md and LICENSES/ are this package's own and are not written here.
copyFileSync(new URL("LICENSE", root), new URL("../LICENSE", import.meta.url));
console.log("kotoba data written");
