/**
 * WHAT THE KANA BUILD KEEPS AND WHAT IT BARS (scripts/word-lists-ja.ts).
 *
 * A word that may be guessed stays so: a game somebody played, kept or half way through, was checked against the list
 * as it was, so a word JMdict stops listing (やまま, ふかいきり in the release of 2026-11) is never taken away from the
 * lists. The one way out is the bar: a reading no ordinary meaning is left for, because every entry that spells it has
 * JMdict's mark for vulgar, X-rated, sensitive or derogatory on its first sense, or a first-sense gloss that names sex or
 * the sex trade, the rule every list uses (scripts/children-bar.ts). Children play these games.
 */
import { japaneseBar } from "./children-bar.ts";

/** Whether an entry's first sense is not for children: its main meaning is the unfit one (`children-bar.ts`). */
export const firstSenseNotForEveryone = (entry: string) => japaneseBar(entry, "first") !== null;

/** The words a kana list file may guess, read back from the file the last build wrote. */
export function readAllowed(text: string, length: number) {
  const field = (name: string) => new RegExp(`\\n  ${name}: "([^"]*)"`).exec(text)?.[1] as string;
  const alphabet = [...field("alphabet")];
  const codes = [...field("codes")];
  const kana = new Map(codes.map((code, at) => [code, alphabet[at]]));
  const chars = [...field("allowed")];
  const words = new Set<string>();
  for (let at = 0; at < chars.length; at += length)
    words.add(
      chars
        .slice(at, at + length)
        .map((char) => kana.get(char))
        .join(""),
    );
  return words;
}

/**
 * The words that may be guessed: those before and those JMdict lists now, less the barred. A word is never left out for
 * having gone from JMdict, only for being barred.
 */
export function keepGuessable({
  before,
  fresh,
  barred,
}: {
  before: Iterable<string>;
  fresh: Iterable<string>;
  barred: ReadonlySet<string>;
}) {
  return new Set([...before, ...fresh].filter((word) => !barred.has(word)));
}

/**
 * The tile lines Kumimoji's Japanese list holds, read back from the file the last build wrote: the lines of each length
 * are front-coded, a hex digit of tiles shared with the line before and then the rest, one character a tile through `codes`.
 */
export function readTileWords(text: string) {
  const field = (name: string) => new RegExp(`\\n  ${name}: "([^"]*)"`).exec(text)?.[1] as string;
  const tiles = [...field("kana")];
  const kana = new Map([...field("codes")].map((code, at) => [code, tiles[at]]));
  const words = new Set<string>();
  for (const [, length, packed] of text.matchAll(/\n {4}(\d+): ("(?:[^"\\]|\\.)*"),/g)) {
    let before = "";
    const coded = (JSON.parse(packed) as string).replaceAll("\n", "");
    for (let at = 0; at < coded.length; ) {
      const shared = Number.parseInt(coded[at], 16);
      const word = before.slice(0, shared) + coded.slice(at + 1, at + 1 + Number(length) - shared);
      at += 1 + Number(length) - shared;
      words.add([...word].map((char) => kana.get(char)).join(""));
      before = word;
    }
  }
  return words;
}
