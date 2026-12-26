import { describe, expect, it } from "vitest";
import { checkText, isClean } from "./childrenFilter.ts";
import { JA_WORDS_3 } from "./lists/kana-3.data.ts";
import { JA_WORDS_4 } from "./lists/kana-4.data.ts";
import { EN_WORDS } from "./lists/words-en.data.ts";
import { readWordLists, unpack } from "./lists.ts";

const good = [
  "Grandma",
  "Mia",
  "Sam",
  "Hancock",
  "Cassandra",
  "Therapist",
  "Scunthorpe",
  "Dickens",
  "Assistant",
  "Classic",
  "Moon Pie",
  "Luna",
  "class",
  "assess",
  "Sussex",
  "Essex",
  "cocktail",
  "peacock",
  "analysis",
  "カスミ",
  "かすみ",
  "バカンス",
  "シネマ",
  "ミケ",
  "ひなた",
  "さくら",
  "ハルト",
  "ゆうき",
  "ばかり",
  "しねま",
  "ハゲタカ",
  "Mary-Jane O'Neil",
  "Star 7",
  "Zoe 12",
];

describe("children's text filter", () => {
  it("finds blocked words and typing tricks", () => {
    for (const value of [
      "shit",
      "SHIT",
      "sh1t",
      "$hit",
      "f u c k",
      "f.u.c.k",
      "fuuuuck",
      "bitches",
      "ＦＵＣＫ",
      "xxmotherfuckeryy",
      "バカ",
      "ばか",
      "しね",
      "死ね",
      "バカヤロウ",
      "ばかやろう",
      "うんこのバカヤロウ",
    ])
      expect(checkText(value), value).toMatchObject({ ok: false, reason: "blocked" });
  });
  it("keeps ordinary names and words", () => {
    for (const value of good) expect(checkText(value), value).toEqual({ ok: true });
    // A barred word that is also a given name passes. The insult built on it stays barred.
    expect(checkText("Dick")).toEqual({ ok: true });
    expect(checkText("dickhead")).toMatchObject({ ok: false, reason: "blocked" });
  });
  it("lets a name that is also slang pass alone, never beside the word that makes the joke", () => {
    for (const value of [
      "Dick",
      "Dick Smith",
      "Moby Dick",
      "Willy Wonka",
      "Long Island",
      "Peter Long",
      "Johnson Family",
      "Hard Rock",
      "Big Bear",
      "Mike Hunter",
      "Hugh Grant",
      "Ben Smith",
    ])
      expect(checkText(value), value).toEqual({ ok: true });
    for (const value of [
      "Big Dick",
      "Dick Is Big",
      "dick is hard",
      "Hard Dick",
      "Dick Long",
      "Sucks Dick",
      "Big Willy",
      "Long Johnson",
      "Big Cox",
      "MY D1CK",
    ])
      expect(checkText(value), value).toMatchObject({ ok: false, reason: "blocked" });
  });
  it("sees the joke through digits, stretched, spaced and misspelt names, and run together", () => {
    for (const value of [
      "D1ck hard",
      "d!ck hard",
      "Diiick hard",
      "Biiigger Dick",
      "Dick suuuccks",
      "D.i.c.k hard",
      "Dikk Hard",
      "Dic Hard",
      "Dyck hard",
      "dickhard",
      "DickHard",
      "Bigdick",
      "B1g D1ck",
    ])
      expect(checkText(value), value).toMatchObject({ ok: false, reason: "blocked" });
    for (const value of ["D1ck", "Dick Hardy", "Dick Hardwick"]) expect(checkText(value), value).toEqual({ ok: true });
  });
  it("sees respelt and masked words: sound-alikes, digits, stars", () => {
    for (const value of [
      "pu$$y",
      "pu$$(y)",
      "puzzy",
      "pu22y",
      "pussee",
      "pussi",
      "p*ssy",
      "sh*t",
      "c*nt",
      "f**k",
      "sl*t",
      "fvck",
      "phuck",
      "fuk",
      "fuq",
      "fck",
      "biatch",
      "cnut",
      "pr0n",
      "n00dz",
      "boobz",
      "sheeit",
    ])
      expect(checkText(value), value).toMatchObject({ ok: false, reason: "blocked" });
  });
  it("does not refuse ordinary names that hold a barred word or sound like one", () => {
    for (const value of [
      "Charlotte",
      "Cassie",
      "Kass",
      "Bass",
      "Grass",
      "Glasshouse",
      "Moon Pie",
      "Puss in Boots",
      "Fuchsia",
      "Shitake",
      "Phuket",
      "Fukuoka",
      "Woodcock",
      "Merdani",
      "Foderaro",
      "Porrata",
      "Concha",
      "Fica",
    ])
      expect(checkText(value), value).toEqual({ ok: true });
  });
  it("knows Spanish, Italian and Portuguese swearing", () => {
    for (const [value, lang] of [
      ["puta", "es"],
      ["mierda", "es"],
      ["gilipollas", "es"],
      ["cazzo", "it"],
      ["vaffanculo", "it"],
      ["caralho", "pt"],
      ["porra", "pt"],
    ] as const)
      expect(checkText(value, { lang }), value).toMatchObject({ ok: false, reason: "blocked" });
    expect(checkText("Pilar", { lang: "es" })).toEqual({ ok: true });
  });
  it("refuses a name of only numbers and marks, and reads numbers for jokes", () => {
    for (const value of [
      "55378008",
      "5318008",
      "58008",
      "80085",
      "8008",
      "7734",
      "Star 80085",
      "Star 69",
      "Blaze 420",
      "BOOBIES",
    ])
      expect(checkText(value), value).toMatchObject({ ok: false, reason: "blocked" });
    for (const value of ["55378008", "80085", "69", "420", "1488"])
      expect(checkText(value, { mode: "text" }), value).toMatchObject({ ok: false, reason: "blocked" });
    for (const value of ["007", "3.14", "88", "666"])
      expect(checkText(value), value).toEqual({ ok: false, reason: "shape" });
    expect(checkText("2001")).toEqual({ ok: false, reason: "personal" });
    expect(checkText("0.7734", { mode: "text" })).toEqual({ ok: false, reason: "personal" });
    expect(checkText("kid69@mail.com", { mode: "text" })).toEqual({ ok: false, reason: "personal" });
    for (const value of ["Apollo 11", "Area 51", "Nova 7", "Kepler 452", "R2D2", "Agent 007"])
      expect(checkText(value), value).toEqual({ ok: true });
    for (const value of ["007", "88", "666", "3.14", "101"])
      expect(checkText(value, { mode: "text" }), value).toEqual({ ok: true });
  });
  it("refuses the prank names that read as something else aloud, spaced or run together", () => {
    for (const value of [
      "Mike Hunt",
      "MikeHunt",
      "M1ke Hunt",
      "Hugh Jass",
      "Ben Dover",
      "Seymour Butts",
      "Hugh G Rection",
      "Dixie Normous",
      "Anita Bath",
      "Phil McCracken",
    ])
      expect(checkText(value), value).toMatchObject({ ok: false, reason: "blocked" });
  });
  it("finds contact details", () => {
    for (const value of [
      "mia@example.com",
      "www.example.com",
      "http://x.y",
      "star.com",
      "5551234567",
      "555 123 4567",
      "1234",
      "123 Main Street",
    ])
      expect(checkText(value), value).toMatchObject({ ok: false, reason: "personal" });
  });
  it("checks shape and length", () => {
    for (const value of ["", " ", "***", "<b>hi</b>"])
      expect(checkText(value), value).toEqual({ ok: false, reason: "shape" });
    expect(checkText("x".repeat(31), { maxLength: 30 })).toEqual({ ok: false, reason: "shape" });
    expect(checkText("x".repeat(41))).toEqual({ ok: false, reason: "shape" });
    expect(checkText("a b c")).toEqual({ ok: true });
    expect(checkText("  Mia   K. ")).toEqual({ ok: true });
  });
  it("selects languages and defaults to all", () => {
    expect(isClean("merde", { lang: "fr" })).toBe(false);
    expect(isClean("arsch", { lang: "de" })).toBe(false);
    expect(isClean("うんこ", { lang: "ja" })).toBe(false);
    expect(isClean("fuck", { lang: "en" })).toBe(false);
    expect(isClean("fuck", { lang: "ja" })).toBe(true);
    expect(isClean("fuck")).toBe(false);
  });
});

it("reads long text in time that grows with its length, when the host allows long text", () => {
  const time = (count: number) =>
    Math.min(
      ...[1, 2, 3].map(() => {
        const from = performance.now();
        for (const piece of ["a", ".a", "a ", "1 a ", "a@", "a<"])
          checkText(piece.repeat(count), { maxLength: 100_000, lang: "en" });
        return performance.now() - from;
      }),
    );
  // Four times the text takes about 4 times as long. Time that grows with the square would take 16.
  expect(time(20_000) / time(5_000)).toBeLessThan(8);
  expect(checkText("a*".repeat(50_000), { maxLength: 100_000, lang: "en" })).toEqual({ ok: true });
  expect(checkText("kid@example.co.uk", { maxLength: 100 })).toEqual({ ok: false, reason: "personal" });
  expect(checkText("Sam <<b>", { maxLength: 100 })).toEqual({ ok: false, reason: "shape" });
});

it("reads kana typed one at a time, and a sign standing in for a letter", () => {
  for (const text of ["う ん こ", "ち ん こ", "う・ん・こ", "う　ん　こ", "@ss", "a$$", "my @ss!", "a$$es"])
    expect(checkText(text, { mode: "text" }), text).toMatchObject({ ok: false, reason: "blocked" });
  for (const text of ["Penistone", "Dyke", "Dick Van Dyke", "a $5 pass", "ask @Sam"])
    expect(checkText(text, { mode: "text" }), text).toEqual({ ok: true });
});

it("passes ordinary words and sentences, spaced out or not", () => {
  const kana = [...unpack(JA_WORDS_3, 3).easy, ...unpack(JA_WORDS_4, 4).easy].slice(0, 1500);
  const english = readWordLists(EN_WORDS, 5)!
    .easy.slice(0, 600)
    .filter((word) => isClean(word));
  const texts = [
    ...kana.map((word) => [...word].join(" ")),
    ...kana.map((word, at) => `わたし の ${word} は ${kana[(at + 7) % kana.length]} です`),
    ...english.map((word, at) => `I saw a ${word} by the ${english[(at + 11) % english.length]} today.`),
  ];
  expect(texts.length).toBeGreaterThan(1000);
  expect(texts.filter((text) => !checkText(text, { mode: "text", maxLength: 80 }).ok)).toEqual([]);
});

it("takes about four times as long for four times as many unclosed angle brackets, not sixteen", () => {
  const time = (count: number) => {
    const text = "a<".repeat(count);
    let best = Number.POSITIVE_INFINITY;
    for (let turn = 0; turn < 3; turn++) {
      const from = performance.now();
      checkText(text, { lang: "en", maxLength: 1_000_000 });
      best = Math.min(best, performance.now() - from);
    }
    return best;
  };
  time(10_000);
  expect(time(40_000) / time(10_000)).toBeLessThan(9);
});

it("lets everyday words pass that only another language bars, when every language is checked", () => {
  const ordinary = [
    "Deep Space",
    "After School",
    "Pine Tree",
    "pines",
    "Morning Mist",
    "puff",
    "fodder",
    "bitte",
    "bosse",
    "böse",
    "quer",
  ];
  for (const text of ordinary) expect(checkText(text), text).toEqual({ ok: true });
  for (const lang of ["de", "fr", "en"] as const) expect(checkText("Deep Space", { lang }), lang).toEqual({ ok: true });
});

it("still refuses those words for their own language, and the words they look like", () => {
  const own = {
    de: ["after", "After School", "aft3r", "a f t e r", "mist", "puff"],
    fr: ["pine", "pines", "p1ne", "p i n e", "bitte"],
  };
  for (const [lang, texts] of Object.entries(own))
    for (const text of texts) expect(checkText(text, { lang: lang as "de" }).ok, `${lang} ${text}`).toBe(false);
  for (const text of [
    "Depp",
    "depp",
    "deppp",
    "D3pp",
    "d e p p",
    "foder",
    "f o d e r",
    "bite",
    "b1te",
    "b i t e",
    "bites",
    "booze",
    "queer",
  ])
    expect(checkText(text).ok, text).toBe(false);
});

it("finds a short rude word in the names a child builds from it, and leaves the words that only hold it", () => {
  const built = [
    "うんこマン",
    "ウンコまん",
    "うんこまん",
    "ウンコマン",
    "はうんこ",
    "いぬのうんこ",
    "くそちゃん",
    "ちんこくん",
    "まんこさん",
    "ちんちん",
    "太郎 の うんこマン",
  ];
  for (const text of built) expect(checkText(text), text).toMatchObject({ ok: false, reason: "blocked" });
  const ordinary = [
    "うんこう",
    "バスうんこう",
    "バスうんこうじょうほう",
    "ちんこん",
    "まんこう",
    "かんこう",
    "ちんちんでんしゃ",
    "やくそく",
    "じゅうまんこ",
    "パリへいくそうです",
    "くそう",
  ];
  for (const text of ordinary) expect(checkText(text, { mode: "text" }), text).toEqual({ ok: true });
});
