// @vitest-environment jsdom
// What people keep or share must stay the same from release to release: the word of a day, the word a seed picks, a
// round replayed from its keys, and hidden words and guesses written down. The pools are made here, because the real
// lists change when they are made again. A digest that changes means somebody's puzzle or saved game changed.
import { createHash } from "node:crypto";
import { expect, it } from "vitest";
import { dailyIndex, dailyWord, dayKey } from "./daily.ts";
import { guessMarks, keyMarks, startWordGame, submitWordGame, typeWordGame, type WordGameLanguage } from "./game.ts";
import { decodeGuesses, decodeHidden, encodeHidden } from "./marks.ts";
import { mountKotoba } from "./play.ts";

const digest = (value: unknown) => createHash("sha256").update(JSON.stringify(value)).digest("hex").slice(0, 16);
const pool = (count: number) => Array.from({ length: count }, (_, at) => at.toString(26).padStart(5, "0"));

it("deals the same word for a day", () => {
  const days: unknown[] = [];
  for (const count of [1, 3, 306, 900, 2000, 2978]) {
    for (let day = 0; day < 1500; day += 7) {
      const date = new Date(Date.UTC(2026, 0, 1 + day));
      days.push(dailyIndex(count, dayKey(date), `en-5-answers`), dailyWord(pool(count), date, { salt: "ja-4-easy" }));
    }
  }
  for (const zone of ["Asia/Tokyo", "America/Edmonton", "Pacific/Kiritimati", "Australia/Lord_Howe"]) {
    for (let hour = 0; hour < 24 * 400; hour += 5) days.push(dayKey(Date.UTC(2026, 2, 1, hour, 30), zone));
  }
  expect(digest(days)).toMatchInlineSnapshot(`"869c594596978746"`);
});

it("picks the same word for a seed and for a day on the board", async () => {
  const words = pool(2041);
  const host = document.createElement("div");
  const play = mountKotoba(host, {
    keyboard: false,
    load: async () => ({ easy: words.slice(0, 883), answers: words, allowed: new Set(words) }),
  });
  await play.ready;
  const picked: unknown[] = [];
  for (let seed = 0; seed < 300; seed += 1) {
    await play.newGame({ seed: seed * 14_316_557, easy: seed % 2 === 0 });
    picked.push(play.game?.hidden);
  }
  for (let day = 1; day <= 28; day += 1) {
    await play.newGame({ daily: `2026-02-${String(day).padStart(2, "0")}`, easy: day % 2 === 0 });
    picked.push(play.game?.hidden);
  }
  play.destroy();
  expect(digest(picked)).toMatchInlineSnapshot(`"9b5e57621e194fba"`);
});

it("replays a round from its keys to the same guesses, marks and score", () => {
  let state = 7;
  const next = (below: number) => {
    state = (Math.imul(state, 1_103_515_245) + 12_345) >>> 0;
    return (state >>> 8) % below;
  };
  const rounds: unknown[] = [];
  const keys: Record<WordGameLanguage, [string, number]> = {
    en: ["aelprsty", 5],
    fr: ["aeimnrst", 6],
    de: ["aeglnrüö", 4],
    pop: ["abcdeorz", 5],
    // Romaji syllables with no n, whose reading the tests of romaji.ts cover.
    ja: ["ka ha ba pa ga tsu ya xtsu xya - shi ji", 4],
  };
  for (let at = 0; at < 3000; at += 1) {
    const language = (Object.keys(keys) as WordGameLanguage[])[at % 5] as WordGameLanguage;
    const [alphabet, size] = keys[language];
    const sounds = language === "ja" ? alphabet.split(" ") : [...alphabet];
    const word = () => {
      let game = startWordGame(language, size, "");
      while (game.typed.length < size)
        for (const key of sounds[next(sounds.length)] as string) game = typeWordGame(game, key, 0);
      return game.typed.join("");
    };
    const hidden = word();
    const guesses = Array.from({ length: 6 }, (_, row) => (row === at % 9 ? hidden : word()));
    let game = startWordGame(language, size, hidden);
    for (const [row, guess] of guesses.entries()) {
      // Kana guesses are set as typed: the keys that make them were pressed above.
      game = { ...game, typed: [...guess], startedAt: game.startedAt ?? 1000 };
      game = submitWordGame(game, { allowed: new Set(guesses) }, 1000 + at * 41 * (row + 1)).game;
    }
    rounds.push([
      game.status,
      game.guesses,
      game.score,
      game.guesses.map((guess) => guessMarks(game, guess).map((one) => one.mark)),
      [...keyMarks(game)],
    ]);
  }
  expect(digest(rounds)).toMatchInlineSnapshot(`"94cf125892a6f7ec"`);
});

it("writes a hidden word and guesses down the same way", () => {
  expect(
    digest([
      encodeHidden("über"),
      decodeHidden("ÜBER", 4, "de"),
      decodeGuesses("craneäpfel", 5, "de"),
      decodeHidden("CRANE", 5),
    ]),
  ).toMatchInlineSnapshot(`"c3ceeb4679e0e8ad"`);
});
