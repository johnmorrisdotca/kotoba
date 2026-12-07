#!/usr/bin/env node
/**
 * WRITES THE GOMOJI LISTS from SCOWL, so the lists in the repository are
 * a machine's output that anybody can make again, never a hand-kept table.
 *
 *   curl -sL -o scowl.tar.gz https://downloads.sourceforge.net/wordlist/scowl-2020.12.07.tar.gz
 *   tar xzf scowl.tar.gz
 *   node scripts/word-lists.ts scowl-2020.12.07/final
 *
 * SCOWL (Spell Checker Oriented Word Lists, Kevin Atkinson) is under a
 * permissive notice that asks only that its copyright notice travel with the
 * lists; the notice is written into the file this makes. Its sizes run from 10
 * (the commonest words) to 95 (the rarest): the answers come from sizes 10 to
 * 35, the easy answers from 10 and 20 alone, and what may be guessed from sizes
 * up to 70. English and American spellings both, lower case a–z only, so no
 * proper names, abbreviations or possessives.
 *
 * An answer is a word anybody would be glad to see. Plurals and past tenses
 * whose stem is itself a word are left out of the answers (a puzzle whose
 * answer is "cats" is a puzzle about "cat"), as are slurs, vulgarity,
 * anything sexual, drink, drugs, killing and insults a player could read as aimed at them,
 * by the list in `scripts/children-bar.ts`. All of them may still be GUESSED: the allowed list is every
 * word, because refusing a real word is the one thing a word puzzle must not
 * do.
 *
 * SCOWL is a real dictionary, so a word here is English; any language Gomoji
 * adds later takes its words from a real dictionary of that language too, never
 * from a frequency count alone (`word-lists-fr-de.ts` says why).
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { wordBar } from "./children-bar.ts";
import { writeWordList } from "./word-list-docs.ts";

const FINAL = process.argv[2];
if (FINAL === undefined) {
  console.error("Usage: node scripts/word-lists.ts <scowl>/final");
  process.exit(1);
}
const OUT = "src/lists/words-en.data.ts";
const LENGTHS = [4, 5, 6];

function wordsAt(sizes: number[]) {
  const found = new Set<string>();
  for (const spelling of ["english", "american"]) {
    for (const size of sizes) {
      const text = readFileSync(join(FINAL, `${spelling}-words.${size}`), "latin1");
      for (const line of text.split("\n")) {
        const word = line.trim();
        if (/^[a-z]+$/.test(word)) found.add(word);
      }
    }
  }
  return found;
}

const easy = wordsAt([10, 20]);
const common = wordsAt([10, 20, 35]);
const wide = wordsAt([10, 20, 35, 40, 50, 55, 60, 70]);

// Established words missing from the snapshot, checked against en_US.dic in the
// SCOWL 2026.02.25 speller release. Its S affix gives vlog the plural vlogs.
// Apply these after choosing the answer pools to preserve their words and order.
const EXTRA_GUESSES = [
  "cafe",
  "chai",
  "chia",
  "dojo",
  "fava",
  "loch",
  "masa",
  "nori",
  "roti",
  "udon",
  "vlog",
  "adobo",
  "asana",
  "bento",
  "codec",
  "cyber",
  "donut",
  "doula",
  "droid",
  "lidar",
  "panko",
  "qubit",
  "tikka",
  "vlogs",
  "voxel",
  "bugfix",
  "chakra",
  "churro",
  "cliche",
  "eclair",
  "entree",
  "fanfic",
  "folate",
  "gelato",
  "hoisin",
  "improv",
  "inkjet",
  "masala",
  "mentee",
  "oolong",
  "panini",
  "pinata",
  "rewild",
  "ribeye",
  "uptime",
  "wonton",
];
const guesses = new Set([...wide, ...EXTRA_GUESSES]);

/** A plural or past tense whose stem is a word of its own. */
function inflected(word: string) {
  const has = (stem: string) => wide.has(stem);
  if (word.endsWith("s") && !word.endsWith("ss")) {
    if (has(word.slice(0, -1))) return true;
    if (word.endsWith("es") && has(word.slice(0, -2))) return true;
    if (word.endsWith("ies") && has(`${word.slice(0, -3)}y`)) return true;
  }
  if (word.endsWith("ed")) {
    if (has(word.slice(0, -2)) || has(word.slice(0, -1))) return true;
    if (word.length > 3 && word.at(-3) === word.at(-4) && has(word.slice(0, -3))) return true;
    if (word.endsWith("ied") && has(`${word.slice(0, -3)}y`)) return true;
  }
  return false;
}

/** Words of one length as lines of text, a hundred and fifty to a line, so a diff shows what moved. */
function block(words: string[]) {
  const lines = [];
  for (let at = 0; at < words.length; at += 150) lines.push(words.slice(at, at + 150).join(" "));
  return `\`\n${lines.join("\n")}\n\``;
}

const copyright = readFileSync(join(FINAL, "..", "Copyright"), "latin1")
  .split("\n")
  .slice(0, 13)
  .join("\n");
const parts = [];
for (const length of LENGTHS) {
  const answers = [...common]
    .filter((word) => word.length === length && !inflected(word) && !wordBar(word, "en"))
    .sort();
  const easyAnswers = answers.filter((word) => easy.has(word));
  const allowed = [...guesses].filter((word) => word.length === length).sort();
  parts.push(
    `  ${length}: {\n    easy: ${block(easyAnswers)},\n    answers: ${block(answers)},\n    allowed: ${block(allowed)},\n  },`,
  );
  console.log(
    `${length} letters: ${easyAnswers.length} easy answers, ${answers.length} answers, ${allowed.length} allowed`,
  );
}

writeWordList(
  OUT,
  `/**
 * THE ENGLISH WORDS FOR GOMOJI. Written by \`scripts/word-lists.mjs\` from
 * SCOWL 2020.12.07 (http://wordlist.aspell.net/), read 2026-09-25: answers from
 * sizes 10–35 (easy: 10–20), guesses from sizes 10–70, English and American
 * spellings. Selected extra guesses are from the en_US dictionary in SCOWL
 * 2026.02.25 (https://github.com/en-wl/wordlist/releases/tag/rel-2026.02.25).
 * Never edited by hand; run the script again instead.
 *
 * SCOWL's notice, which its licence asks to travel with the lists:
 *
${copyright
  .split("\n")
  .map((line) => ` * ${line}`.trimEnd())
  .join("\n")}
 *
 * Copyright 2000-2026 by Kevin Atkinson
 *
 * Permission to use, copy, modify, distribute, and sell any part of SCOWLv2, or
 * word lists created from it, is hereby granted without fee, provided that the
 * above copyright notice appears in all copies and that both the above copyright
 * notice and this notice appear in supporting documentation. Kevin Atkinson
 * makes no representations about the suitability of this database for any
 * purpose. It is provided "as is" without express or implied warranty.
 */
export const EN_WORDS: Record<number, { easy: string; answers: string; allowed: string }> = {
${parts.join("\n")}
};
`,
);
console.log(`Wrote ${OUT}`);
