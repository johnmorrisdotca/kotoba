#!/usr/bin/env node
/**
 * WRITES THE KANA GOMOJI LISTS AND KUMIMOJI'S JAPANESE WORDS AND TILE MIX
 * from JMdict, so the lists in the repository are machine output anybody can
 * make again, never hand-kept tables. See docs/plans/other/WORD-04-kana.md.
 *
 *   curl -sL -o JMdict_e.gz http://ftp.edrdg.org/pub/Nihongo/JMdict_e.gz
 *   node scripts/word-lists-ja.ts JMdict_e.gz
 *
 * JMdict is the Electronic Dictionary Research and Development Group's
 * dictionary, under CC BY-SA 4.0 with EDRDG's own conditions
 * (https://www.edrdg.org/edrdg/licence.html, read 2026-09-25): the pages that
 * show its words say so, and the data is refreshed from the newest release at
 * least monthly — which is why this runs on a schedule
 * (.github/workflows/jmdict-refresh.yml) and writes the release date into the
 * file it makes. The list it makes is a derived work under the same licence.
 *
 * Every kana reading of 3, 4 or 5 kana may be guessed, folded to hiragana (ー
 * stays), and stays so: the lists before are kept whole (a game somebody played was
 * checked against them), less the readings barred below. THE BAR: a reading is barred
 * from the whole list, answers and guesses alike, when every entry that spells it has
 * JMdict's mark for vulgar, X-rated, sensitive or derogatory, or a gloss naming a sex act,
 * a sex organ or the sex trade, on its first sense (`scripts/children-bar.ts`, the rule every list uses; a gloss that only
 * mentions sex, as 性別 does, never bars), so it has no ordinary meaning left, or when it is on the short list of readings
 * obscene in themselves (`VULGAR_READINGS`, まんこ among them, though 万古 is spelt the same); the barred words
 * and their English are written to scripts/kana-barred.json for a person to read. The answers are the COMMONEST readings, ranked by a rule rather than
 * picked by hand, and about as many as English has (the owner, 2026-09-25: "a
 * programmatic way to narrow down words to best words… shouldn't be too much
 * larger than english"): easy the first 900 at each length, medium and hard the
 * first 2,000. The rank: words in the textbook-common list (ichi1) first; then
 * the newspaper frequency band (nf01 is the 500 commonest, nf02 the next 500),
 * with spec1 counted as band 12, gai1 as 16 and spec2 as 30; then more marks
 * before fewer; then kana order. A reading shared by several entries takes its
 * best. Left out of the answers: interjections, particles, conjunctions,
 * affixes, counters, auxiliaries and set phrases, anything JMdict marks vulgar,
 * derogatory, sensitive, archaic, obsolete or rare, irregular spellings, a word
 * starting with ー or a small kana, and the few below. A loanword (a katakana
 * reading with no kanji) counts only its ichi1, gai1 and newspaper marks: spec1
 * and spec2 alone mark English written in katakana (クレイジー, トレジャー,
 * ネイチャー), which may be guessed and is not yet a Japanese word to hide.
 *
 * Kumimoji's tile words get the same bar, on the tile line (a reading folded to the 45 base kana): a line is barred when
 * no ordinary entry spells it, and the words of the list before stay, as the kana lists keep theirs.
 *
 * JMdict is a real dictionary, so every word here is Japanese; any language
 * Gomoji adds later takes its words from a real dictionary of that language
 * too, never from a frequency count alone (`word-lists-fr-de.ts` says why).
 *
 * Stored one character a kana, the words of one length run together with
 * nothing between them, one file a length: a 3-kana puzzle loads about fifty
 * kilobytes, where all three lists written out as kana would be over a megabyte.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { japaneseBar, VULGAR_READINGS } from "./children-bar.ts";
import { firstSenseNotForEveryone, keepGuessable, readAllowed, readTileWords } from "./kana-keep.ts";
import { writeWordList } from "./word-list-docs.ts";

const SOURCE = process.argv[2];
if (SOURCE === undefined) {
  console.error("Usage: node scripts/word-lists-ja.ts <JMdict_e.gz>");
  process.exit(1);
}
const OUT = (length: number) => `src/lists/kana-${length}.data.ts`;
/*
 * Kumimoji's Japanese list lives in its own repository (github.com/johnmorrisdotca/kumimoji):
 * written into a checkout of it, KUMIMOJI_REPO or ../kumimoji, and left out when there is none.
 */
const KUMIMOJI_REPO = process.env.KUMIMOJI_REPO ?? "../kumimoji";
const TILE_WORDS_OUT = `${KUMIMOJI_REPO}/src/words.ja.data.ts`;
const LENGTHS = [3, 4, 5];
const EASY = 900;
const ANSWERS = 2000;
const TILE_WORD_MIN = 2;
const TILE_WORD_MAX = 15;
const JAPANESE_SET_SIZE = 144;
/** Where a commonness mark with no newspaper band stands among the bands. */
const BAND: Record<string, number | undefined> = { ichi1: 12, spec1: 12, gai1: 16, spec2: 30 };

/** Parts of speech that are not the kind of word a puzzle hides. */
const NOT_ANSWER_POS = new Set([
  "int",
  "prt",
  "conj",
  "suf",
  "pref",
  "ctr",
  "aux",
  "aux-v",
  "aux-adj",
  "cop",
  "exp",
  "pn",
  "unc",
]);
/** JMdict's own marks for words a puzzle should not hide. */
const NOT_ANSWER_MISC = new Set(["vulg", "X", "derog", "sens", "arch", "obs", "rare", "obsc"]);
/** Readings a puzzle should not hide that JMdict marks no differently. */
const NOT_AN_ANSWER = new Set([
  "うんこ",
  "うんち",
  "おなら",
  "おしっこ",
  "ちんこ",
  "まんこ",
  "ちんぽ",
  "くそ",
  "げろ",
  "しっこ",
  "ぶす",
  "でぶ",
  "はげ",
  "ばか",
  "あほ",
  "ぼけ",
  "かす",
  "しょうべん",
  "ぱんてぃー",
  "ふぇらちお",
  "ばいしゅん",
  "ちくしょう",
  // Marked by nobody, and not for a child to be handed (read by eye, 2026-11): sexual, a body's private matter, or a death by one's own hand.
  "うわき", // extramarital sex; affair
  "おりもの", // vaginal discharge
  "ほうきょう", // phimosis
  "なんしょく", // male homosexuality; sodomy
  "じさつ", // suicide
  "しんじゅう", // double suicide; group suicide
  // Killing, death by violence and abuse: children play (the owner, 2026-11-02, default to stricter). Still words that may be guessed.
  "ころす", // to kill; to murder
  "たさつ", // murder
  "さつじん", // murder; homicide
  "ひとごろし", // murder; murderer
  "ぎゃくさつ", // slaughter; massacre
  "あんさつ", // assassination
  "しけい", // death penalty
  "しょけい", // execution
  "せっしょう", // killing; destruction of life
  "ぎせいしゃ", // victim (esp. someone killed)
  "ひがいしゃ", // victim; injured party
  "じゅうげき", // shooting; gunning down
  "りゅうけつ", // bloodshed
  "ぼうりょく", // violence
  "なぐる", // to strike; to punch
  "だぼく", // blow; hit; beating
  "ぎゃくたい", // abuse; ill-treatment
  "たいけい", // corporal punishment
  "いじめ", // bullying
  "ゆうかい", // abduction; kidnapping
  "ひとじち", // hostage
]);
/** Readings JMdict marks no differently that are left out of the lists altogether, as the barred are: new in a release, never guessable before. */
const NOT_GUESSABLE = new Map([
  ["じょそこ", "male-to-female crossdresser; femboy"],
  ["ひどうてい", "non-virgin man; man with sexual experience"],
  ...VULGAR_READINGS,
]);

const HIRAGANA = /^[ぁ-ゖー]+$/u;
/** Every character a word may hold, in a fixed order: each is written as one printable character. */
const KANA = [...Array.from({ length: 0x3096 - 0x3041 + 1 }, (_, at) => String.fromCodePoint(0x3041 + at)), "ー"];
/** Printable ASCII, less the double quote and backslash, so the strings need no escaping. */
const CODES = Array.from({ length: 0x7e - 0x21 + 1 }, (_, at) => String.fromCodePoint(0x21 + at)).filter(
  (char) => char !== '"' && char !== "\\",
);
if (CODES.length < KANA.length) throw new Error("Not enough printable characters for the kana.");
const encode = (word: string) => [...word].map((kana) => CODES[KANA.indexOf(kana)]).join("");

const toHiragana = (text: string) =>
  [...text]
    .map((char) => {
      const code = char.codePointAt(0)!;
      return code >= 0x30a1 && code <= 0x30f6 ? String.fromCodePoint(code - 0x60) : char;
    })
    .join("");

const xml = gunzipSync(readFileSync(SOURCE)).toString("utf8");
const created = /<!-- JMdict created: (\d{4}-\d{2}-\d{2}) -->/.exec(xml)?.[1];
if (created === undefined) throw new Error("No JMdict release date in the file.");

const allowed = Object.fromEntries(LENGTHS.map((length) => [length, new Set<string>()]));
/** Each reading fit to hide, and its best rank: lower is commoner. */
const ranked = Object.fromEntries(LENGTHS.map((length) => [length, new Map<string, number>()]));
const tileWords = new Set<string>();
/** The tile lines of readings whose entry's main meaning is not for everyone, and those with an ordinary entry; barred is the first less the second. */
const tileUnfit = new Map<string, string>();
const tileOrdinary = new Set<string>();
/** Readings an entry spells whose main meaning is not for everyone, and those with an ordinary entry; barred is the first less the second. */
const unfit = Object.fromEntries(LENGTHS.map((length) => [length, new Map<string, string>()]));
const ordinary = Object.fromEntries(LENGTHS.map((length) => [length, new Set<string>()]));

/**
 * KUMIMOJI'S TILES ARE THE 45 BASE KANA, and every other kana is one of them
 * played another way (the owner, 2026-09-28: "any letters can have it work like the
 * HA letter"): a voiced or half-voiced kana is its base (が is か, ば and ぱ are
 * は), a small kana is its large one (ゃ is や, っ is つ), and を is お, which
 * it sounds like. So a line of tiles is a word when it spells one read that
 * way — the rule Japanese crosswords have always kept for small kana. ゐ and
 * ゑ, which no modern word uses, read as い and え.
 */
const BASE_KANA = [..."あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわん"];
const SMALL_TO_LARGE: Record<string, string> = {
  ぁ: "あ",
  ぃ: "い",
  ぅ: "う",
  ぇ: "え",
  ぉ: "お",
  っ: "つ",
  ゃ: "や",
  ゅ: "ゆ",
  ょ: "よ",
  ゎ: "わ",
  ゕ: "か",
  ゖ: "け",
  を: "お",
  ゐ: "い",
  ゑ: "え",
};
function tileKanaOf(reading: string) {
  const folded = [];
  for (const kana of reading
    .normalize("NFD")
    .replace(/[\u3099\u309a]/gu, "")
    .normalize("NFC")) {
    const base = SMALL_TO_LARGE[kana] ?? kana;
    if (!BASE_KANA.includes(base)) return null;
    folded.push(base);
  }
  return folded.join("");
}
/** One printable character a base kana in the packed list. */
const TILE_CODES = CODES.slice(0, BASE_KANA.length);

for (const entry of xml.split("<entry>").slice(1)) {
  const pos = [...entry.matchAll(/<pos>&([^;]+);<\/pos>/g)].map((match) => match[1]);
  const misc = [...entry.matchAll(/<misc>&([^;]+);<\/misc>/g)].map((match) => match[1]);
  // A word is fit to hide when some sense is a kind of word a puzzle hides and nothing marks it unfit.
  const fit =
    pos.some((each) => !NOT_ANSWER_POS.has(each)) &&
    !misc.some((each) => NOT_ANSWER_MISC.has(each)) &&
    japaneseBar(entry, "first") === null;
  for (const [, element] of entry.matchAll(/<r_ele>([\s\S]*?)<\/r_ele>/g)) {
    const reading = toHiragana(/<reb>([^<]+)<\/reb>/.exec(element)![1]);
    if (!HIRAGANA.test(reading)) continue;
    // A reading with ー is a loanword spelt in katakana, and there is no ー tile.
    const tiles = tileKanaOf(reading);
    if (tiles !== null && tiles.length >= TILE_WORD_MIN && tiles.length <= TILE_WORD_MAX) {
      tileWords.add(tiles);
      if (firstSenseNotForEveryone(entry)) tileUnfit.set(tiles, tileUnfit.get(tiles) ?? reading);
      else tileOrdinary.add(tiles);
    }
    const length = [...reading].length;
    if (!LENGTHS.includes(length)) continue;
    allowed[length].add(reading);
    if (firstSenseNotForEveryone(entry)) {
      const gloss = [.../<sense>[\s\S]*?<\/sense>/.exec(entry)![0].matchAll(/<gloss[^>]*>([^<]*)<\/gloss>/g)]
        .map((match) => match[1])
        .slice(0, 3)
        .join("; ");
      if (!unfit[length].has(reading)) unfit[length].set(reading, gloss);
    } else ordinary[length].add(reading);
    // An irregular or outdated kana spelling may be guessed, never hidden.
    if (/<re_inf>&(ik|ok|rk|sk);<\/re_inf>/.test(element) || !fit || NOT_AN_ANSWER.has(reading)) continue;
    // A word may not start with ー or a small kana, whatever a dictionary spells.
    if (reading.startsWith("ー") || /^[ぁぃぅぇぉっゃゅょゎゕゖ]/u.test(reading)) continue;
    const loanword = !entry.includes("<k_ele>") && /[ァ-ヶ]/u.test(/<reb>([^<]+)<\/reb>/.exec(element)![1]);
    // A loanword JMdict marks common only by spec1 or spec2 is English in katakana (クレイジー, トレジャー, ネイチャー), not yet Japanese.
    const marks = [...element.matchAll(/<re_pri>([^<]+)<\/re_pri>/g)]
      .map((match) => match[1])
      .filter((mark) => !(loanword && /^spec[12]$/.test(mark)));
    const bands = marks
      .map((mark) => (/^nf\d\d$/.test(mark) ? Number(mark.slice(2)) : BAND[mark]))
      .filter((band) => band !== undefined);
    if (bands.length === 0) continue;
    const rank = (marks.includes("ichi1") ? 0 : 1000) + Math.min(...bands) * 10 - marks.length;
    const was = ranked[length].get(reading);
    if (was === undefined || rank < was) ranked[length].set(reading, rank);
  }
}

/** Each length's barred readings, with the English of the meaning that bars them. */
const barred = Object.fromEntries(
  LENGTHS.map((length) => [
    length,
    new Map(
      [
        ...[...unfit[length]].filter(([reading]) => !ordinary[length].has(reading)),
        ...[...NOT_GUESSABLE].filter(([reading]) => [...reading].length === length),
      ].sort((a, b) => (a[0] < b[0] ? -1 : 1)),
    ),
  ]),
);
const tiers = Object.fromEntries(
  LENGTHS.map((length) => {
    const bars = new Set(barred[length].keys());
    const order = [...ranked[length]]
      .filter(([reading]) => !bars.has(reading))
      .sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1))
      .map(([reading]) => reading);
    const before = existsSync(OUT(length)) ? readAllowed(readFileSync(OUT(length), "utf8"), length) : new Set<string>();
    return [
      length,
      {
        easy: new Set(order.slice(0, EASY)),
        answers: new Set(order.slice(0, ANSWERS)),
        allowed: keepGuessable({ before, fresh: allowed[length], barred: bars }),
      },
    ];
  }),
);
writeFileSync(
  "scripts/kana-barred.json",
  `${JSON.stringify(Object.fromEntries(LENGTHS.map((length) => [length, Object.fromEntries(barred[length])])), null, 2)}\n`,
);

const packed = (set: ReadonlySet<string>) => JSON.stringify([...set].sort().map(encode).join(""));
const counts = LENGTHS.map(
  (length) =>
    `${length}: ${tiers[length].easy.size} easy, ${tiers[length].answers.size} answers, ${tiers[length].allowed.size} allowed`,
);
/* One file a length, so a puzzle loads only the list of the length it is (`kanaWords.ts`). */
for (const length of LENGTHS) {
  const tier = tiers[length];
  writeWordList(
    OUT(length),
    `/**
 * THE ${length}-KANA WORDS FOR GOMOJI. Written by \`scripts/word-lists-ja.mjs\` from
 * JMdict, release ${created}. Never edited by hand; the monthly refresh
 * (.github/workflows/jmdict-refresh.yml) runs the script again.
 *
 * JMdict is the property of the Electronic Dictionary Research and Development
 * Group (EDRDG), used under the Creative Commons Attribution-ShareAlike 4.0
 * licence and the Group's conditions: https://www.edrdg.org/edrdg/licence.html.
 * This list is derived from it and is under the same licence.
 *
 * ${tier.easy.size} easy answers, ${tier.answers.size} answers at medium and hard, ${tier.allowed.size} words that may be guessed.
 * Each word is written one character a kana through \`alphabet\` and \`codes\`,
 * the words run together with nothing between them (\`kanaWords.ts\` reads them).
 */
export const JA_WORDS_${length} = {
  release: "${created}",
  alphabet: ${JSON.stringify(KANA.join(""))},
  codes: ${JSON.stringify(CODES.slice(0, KANA.length).join(""))},
  easy: ${packed(tier.easy)},
  answers: ${packed(tier.answers)},
  allowed: ${packed(tier.allowed)},
};
`,
  );
}

if (tileWords.size === 0) throw new Error("JMdict produced no Japanese Kumimoji words.");

/*
 * THE BAR ON KUMIMOJI'S WORDS is the kana lists' (children play it): a tile line is barred when every entry that
 * spells it is unfit on its first sense (`children-bar.ts`), so it has no ordinary meaning left. The words of the
 * list before stay, as the kana lists keep theirs: a game kept or half way through was checked against them, and a
 * word leaves only by the bar.
 */
const tileBarred = new Set([
  ...[...tileUnfit.keys()].filter((tiles) => !tileOrdinary.has(tiles)),
  ...[...NOT_GUESSABLE.keys()]
    .map(tileKanaOf)
    .filter((tiles): tiles is string => tiles !== null && !tileOrdinary.has(tiles)),
  ...[...VULGAR_READINGS.keys()].map(tileKanaOf).filter((tiles) => tiles !== null),
]);
const tileBefore = existsSync(TILE_WORDS_OUT) ? readTileWords(readFileSync(TILE_WORDS_OUT, "utf8")) : new Set<string>();
const tileKept = keepGuessable({ before: tileBefore, fresh: tileWords, barred: tileBarred });
console.log(
  `Kumimoji Japanese bar: ${[...tileWords].filter((tiles) => tileBarred.has(tiles)).length} of JMdict's ${tileWords.size} lines barred, ${[...tileBefore].filter((tiles) => tileBarred.has(tiles)).length} of the ${tileBefore.size} before, ${[...tileBefore].filter((tiles) => !tileWords.has(tiles) && !tileBarred.has(tiles)).length} kept that JMdict no longer lists`,
);
tileWords.clear();
for (const tiles of tileKept) tileWords.add(tiles);

/*
 * THE MIX IT MEASURES: 144 tiles, as in English, shared among the 45 kana in proportion to
 * how often each is used in the words people know — every answer the kana
 * Gomoji hides, 3 to 5 kana, each kana read as its tile — with one tile of any
 * kana that comes out below one. Measured the same way, English comes out the
 * shape of the published 144: Q, Z, X and J at the floor, E, A, R, T, I, O, N
 * on top. So ぬ, へ, ね, ろ, れ, む and の are Japanese's hard tiles, one each,
 * and う, ん, い and し, the kana that end and join everything, are the E's.
 *
 * Printed, never written: the set is `JAPANESE_TILE_MIX` in
 * the Kumimoji package's src/tiles.constants.ts, fixed, because a kept game's
 * bag is checked against it and a monthly refresh must not change the tiles
 * under a game somebody is half way through. Read this line after a refresh,
 * and change the table by hand only if the words have really moved.
 */
const kanaUse = new Map(BASE_KANA.map((kana) => [kana, 0]));
for (const length of LENGTHS) {
  for (const word of tiers[length].answers) {
    const tiles = tileKanaOf(word);
    if (tiles !== null) for (const kana of tiles) kanaUse.set(kana, kanaUse.get(kana)! + 1);
  }
}
const useTotal = [...kanaUse.values()].reduce((sum, count) => sum + count, 0);
const shares = BASE_KANA.map((kana) => ({ kana, share: (JAPANESE_SET_SIZE * kanaUse.get(kana)!) / useTotal }));
const mix = new Map(shares.map(({ kana, share }) => [kana, Math.max(1, Math.floor(share))]));
let dealt = [...mix.values()].reduce((sum, count) => sum + count, 0);
const byRemainder = shares
  .filter(({ share }) => share >= 1)
  .sort((a, b) => b.share - Math.floor(b.share) - (a.share - Math.floor(a.share)) || (a.kana < b.kana ? -1 : 1));
for (let at = 0; dealt < JAPANESE_SET_SIZE; at += 1, dealt += 1)
  mix.set(byRemainder[at].kana, mix.get(byRemainder[at].kana)! + 1);
if (dealt !== JAPANESE_SET_SIZE)
  throw new Error(`Japanese Kumimoji mix has ${dealt} tiles, expected ${JAPANESE_SET_SIZE}.`);

const byTileLength = new Map<number, string[]>();
for (const word of tileWords) {
  if (!byTileLength.has(word.length)) byTileLength.set(word.length, []);
  byTileLength.get(word.length)!.push([...word].map((kana) => TILE_CODES[BASE_KANA.indexOf(kana)]).join(""));
}

/* Front-coded, as the English list is: a hex digit of letters shared with the word before, then the rest. */
function packTileWords(words: string[]) {
  const sorted = [...new Set(words)].sort();
  let out = "";
  let before = "";
  sorted.forEach((word, at) => {
    let shared = 0;
    while (shared < word.length - 1 && shared < 15 && before[shared] === word[shared]) shared += 1;
    if (at > 0 && at % 200 === 0) out += "\n";
    out += shared.toString(16) + word.slice(shared);
    before = word;
  });
  return out;
}

const packedByLength = [...byTileLength.entries()]
  .sort((a, b) => a[0] - b[0])
  .map(([length, words]) => `    ${length}: ${JSON.stringify(packTileWords(words))},`)
  .join("\n");
if (!existsSync(`${KUMIMOJI_REPO}/src`))
  console.log(`No Kumimoji checkout at ${KUMIMOJI_REPO}: its Japanese list is left as it is.`);
else
  writeWordList(
    TILE_WORDS_OUT,
    `/**
 * JAPANESE KUMIMOJI WORDS AND TILE MIX, written by scripts/word-lists-ja.mjs.
 * Derived from JMdict release ${created}, and under CC BY-SA 4.0 with EDRDG's
 * conditions: https://www.edrdg.org/edrdg/licence.html. Never edited by hand.
 * Less the readings no ordinary meaning is left for (kotoba's scripts/children-bar.mjs, the bar of its kana lists).
 * ${tileWords.size} hiragana readings of ${TILE_WORD_MIN}–${TILE_WORD_MAX} kana, each spelt in the 45
 * tiles (が as か, ゃ as や, を as お), one character a kana through \`codes\`,
 * front-coded by length. The tiles are \`JAPANESE_TILE_MIX\` (tiles.constants.ts).
 */
export const TILE_WORDS_JA = {
  release: ${JSON.stringify(created)},
  kana: ${JSON.stringify(BASE_KANA.join(""))},
  codes: ${JSON.stringify(TILE_CODES.join(""))},
  byLength: {
${packedByLength}
  },
};
`,
  );
console.log(
  `Kumimoji Japanese: ${tileWords.size} words; measured mix (compare JAPANESE_TILE_MIX) ${BASE_KANA.map((kana) => `${kana}${mix.get(kana)}`).join(" ")}`,
);
console.log(`JMdict ${created}: ${counts.join("; ")}`);
