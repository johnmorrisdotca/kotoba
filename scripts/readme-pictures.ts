// Takes the pictures the README shows, from the built demo in `site/`: `pnpm screenshots:readme` (builds the demo, then runs this).
// The family's standard is in johnmorrisdotca/.github (README-STANDARD.md); the shared part is readme-pictures-lib.mjs.
// The page is served to a browser without a port, never fetched from the live site, and is the same each run: the hidden word
// comes from a seed (`?seed=`), the guesses are chosen by a fixed rule from the package's own lists, and motion is reduced.
// Output: docs/images/<subject>-<desk|phone>-<light|dark>.webp.
import type { Page } from "@playwright/test";
import type { WordListName } from "../src/load.ts";
import { takePictures } from "./readme-pictures-lib.mjs";

const GAME = '[data-testid="game"]';

/** The plain hiragana as romaji, so that a kana word can be typed on the keys the page has. Anything else is null. */
const ROMAJI = Object.fromEntries(
  Object.entries({
    a: "あ",
    i: "い",
    u: "う",
    e: "え",
    o: "お",
    ka: "か",
    ki: "き",
    ku: "く",
    ke: "け",
    ko: "こ",
    sa: "さ",
    si: "し",
    su: "す",
    se: "せ",
    so: "そ",
    ta: "た",
    ti: "ち",
    tu: "つ",
    te: "て",
    to: "と",
    na: "な",
    ni: "に",
    nu: "ぬ",
    ne: "ね",
    no: "の",
    ha: "は",
    hi: "ひ",
    hu: "ふ",
    he: "へ",
    ho: "ほ",
    ma: "ま",
    mi: "み",
    mu: "む",
    me: "め",
    mo: "も",
    ya: "や",
    yu: "ゆ",
    yo: "よ",
    ra: "ら",
    ri: "り",
    ru: "る",
    re: "れ",
    ro: "ろ",
    wa: "わ",
    nn: "ん",
    ga: "が",
    gi: "ぎ",
    gu: "ぐ",
    ge: "げ",
    go: "ご",
    za: "ざ",
    zi: "じ",
    zu: "ず",
    ze: "ぜ",
    zo: "ぞ",
    da: "だ",
    de: "で",
    do: "ど",
    ba: "ば",
    bi: "び",
    bu: "ぶ",
    be: "べ",
    bo: "ぼ",
    pa: "ぱ",
    pi: "ぴ",
    pu: "ぷ",
    pe: "ぺ",
    po: "ぽ",
  }).map(([romaji, kana]) => [kana, romaji]),
);
const romajiOf = (word: string) =>
  [...word].every((kana) => kana in ROMAJI) ? [...word].map((kana) => ROMAJI[kana]).join("") : null;

/** Guess `rows` times, each a word from the list marked with one more right-place letter than the last, so the grid tells a story. */
async function guess(page: Page, rows: number, kana: boolean) {
  const guesses: string[] = [];
  for (let row = 0; row < rows; row += 1) {
    const typed = await page.evaluate(
      async ({ row, kana, done }) => {
        const { guessMarks } = await import("/dist/game.js");
        const { loadWordList } = await import("/dist/load.js");
        const game = window.kotobaState.play.game!;
        const list = (await loadWordList(game.language as WordListName, game.size))!;
        const counts = (word: string) => {
          const marks = guessMarks(game, word).map((one) => one.mark);
          return {
            hit: marks.filter((one) => one === "hit").length,
            near: marks.filter((one) => one === "near").length,
          };
        };
        const words = list.answers.filter((word) => word !== game.hidden && !done.includes(word));
        const enough = Math.max(2, game.hidden.length - 2);
        const fits = (word: string) => counts(word).hit === row && counts(word).hit + counts(word).near >= enough;
        return {
          words: words.filter(fits).slice(0, 400),
          others: words.filter((one) => counts(one).hit === row).slice(0, 400),
          any: words.slice(0, 400),
          kana,
        };
      },
      { row, kana, done: guesses },
    );
    const pool = [...typed.words, ...typed.others, ...typed.any];
    const word = kana ? pool.find((one) => romajiOf(one) !== null)! : pool[0];
    guesses.push(word);
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    await page.keyboard.type(kana ? romajiOf(word)! : word);
    await page.keyboard.press("Enter");
    await page.waitForFunction(
      (row) =>
        document
          .querySelectorAll('[data-testid="game"] [data-kt="grid"] .kt-row')
          [row].querySelector(".kt-cell[data-mark]:not([data-mark='typed']):not([data-mark='empty'])") !== null,
      row,
    );
  }
}

/** Open the demo with a test hook, wait for the round to be dealt, and make the guesses. */
const play =
  (rows: number, kana = false) =>
  async (page: Page) => {
    await page.waitForFunction(() => window.kotobaState?.play.game !== null && window.kotobaState?.hidden);
    await guess(page, rows, kana);
  };
const init = () => {
  window.kotobaTest = true;
};
const address = (words: WordListName, size: number, lang = "en") =>
  `/?lang=${lang}&words=${words}&size=${size}&seed=2026`;

/** One board, cropped to the board. */
type Shot = Parameters<typeof takePictures>[0]["shots"][number] & { init?: () => void };

const board = (subject: string, words: WordListName, size: number, rows: number, kana = false): Shot => ({
  subject,
  views: ["desk"],
  scale: 1,
  url: address(words, size, kana ? "ja" : "en"),
  init,
  ready: `${GAME} .kt-row`,
  target: GAME,
  prepare: play(rows, kana),
});

/** A lost round: six wrong guesses, then the card that shows the word large over the keyboard's place. */
const lost: Shot = {
  subject: "round-lost",
  views: ["desk"],
  scale: 1,
  url: address("en", 5),
  init,
  ready: `${GAME} .kt-row`,
  target: GAME,
  async prepare(page) {
    await play(6)(page);
    await page.waitForSelector(`${GAME} [data-kt="result"]`);
  },
};

/** The colour guide, opened by the button under the keyboard and cropped to the dialog. */
const guide: Shot = {
  subject: "colour-guide",
  views: ["desk"],
  scale: 1,
  url: address("en", 5),
  init,
  ready: `${GAME} .kt-row`,
  target: `${GAME} .kt-guide`,
  async prepare(page) {
    await play(3)(page);
    await page.locator(`${GAME} .kt-guide-open`).click();
    await page.waitForSelector(`${GAME} .kt-guide[open]`);
  },
};

const shots: Shot[] = [
  // The page from the top, on a desk: English, five letters, four guesses in. On a phone, in Japanese kana, scrolled to the board.
  {
    subject: "hero",
    views: ["desk", "phone"],
    height: 900,
    init,
    url: address("en", 5),
    ready: `${GAME} .kt-row`,
    async prepare(page, { view }) {
      if (view === "phone") {
        await page.goto(`http://kotoba.test${address("ja", 4, "ja")}`);
        await play(3, true)(page);
        await page
          .locator(GAME)
          .evaluate((element) => window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY - 16));
      } else {
        await play(4)(page);
        await page.evaluate(() => window.scrollTo(0, 0));
      }
    },
  },
  board("english", "en", 5, 4),
  board("french", "fr", 5, 3),
  board("german", "de", 5, 3),
  board("kana", "ja", 4, 3, true),
  board("six-letters", "en", 6, 3),
  board("four-letters", "en", 4, 2),
  lost,
  guide,
];
await takePictures({
  shots,
  // The family's thumbnail, dark thumbnail and icon (scripts/family-thumbnail.mjs): three rounds won, in English, in
  // Japanese kana and in German, each board's played rows only, off the board's felt; the icon is the English board's
  // marks without their letters.
  thumbnail: {
    url: address("en", 5),
    init,
    ready: `${GAME} .kt-row`,
    target: "#thumbnail-stage",
    icon: { target: "#thumbnail-icon" },
    label: "Kotoba 言葉",
    async prepare(page) {
      const grids = [];
      for (const [words, size, rows, kana] of [
        ["en", 5, 4, false],
        ["ja", 4, 3, true],
        ["de", 5, 3, false],
      ] as const) {
        await page.goto(`http://kotoba.test${address(words, size, kana ? "ja" : "en")}`);
        await page.waitForSelector(`${GAME} .kt-row`);
        await play(rows, kana)(page);
        const hidden = await page.evaluate(() => window.kotobaState.hidden!);
        await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
        await page.keyboard.type(kana ? romajiOf(hidden)! : hidden);
        await page.keyboard.press("Enter");
        await page.waitForSelector(`${GAME} [data-kt="result"]`);
        grids.push(
          await page.locator(`${GAME} [data-kt="grid"]`).evaluate((grid) => {
            const copy = grid.cloneNode(true) as Element;
            for (const row of copy.querySelectorAll(".kt-row"))
              if (row.querySelector('.kt-cell:not([data-mark="empty"])') === null) row.remove();
            return copy.outerHTML;
          }),
        );
      }
      await page.evaluate((grids) => {
        const root = (grid: string, id = "") =>
          `<div class="kt-root" ${id} style="background:transparent;padding:0;width:max-content;--kt-cell-size:72px">${grid}</div>`;
        document.body.replaceChildren();
        document.body.insertAdjacentHTML(
          "beforeend",
          `<div id="thumbnail-stage" style="display:flex;align-items:flex-end;gap:40px;padding:12px;width:max-content">${grids
            .map((grid) => root(grid))
            .join("")}</div>${root(grids[0], 'id="thumbnail-icon"')}`,
        );
        const icon = document.getElementById("thumbnail-icon")!;
        icon.style.setProperty("--kt-cell-size", "96px");
        for (const cell of icon.querySelectorAll(".kt-cell")) cell.textContent = "";
        document.head.insertAdjacentHTML(
          "beforeend",
          "<style>.kt-root .kt-grid { width: calc(var(--size) * var(--kt-cell-size)); } .kt-root .kt-cell { font-size: calc(var(--kt-cell-size) * .46); } #thumbnail-icon .kt-cell::after { content: none; }</style>",
        );
      }, grids);
    },
  },
});
