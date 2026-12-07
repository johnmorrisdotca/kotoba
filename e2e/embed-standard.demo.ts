import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, type Locator, type Page, test } from "@playwright/test";

import type { KotobaGame } from "../src/element.ts";
import type { WordGame } from "../src/game.ts";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
async function serve(page: Page, { slowLists = 0 } = {}) {
  await page.route("http://kotoba.test/**", async (route) => {
    const { pathname } = new URL(route.request().url());
    if (slowLists > 0 && pathname.startsWith("/dist/lists"))
      await new Promise((resolve) => setTimeout(resolve, slowLists));
    const file = join(site, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({
      body: readFileSync(file),
      contentType: file.endsWith(".js") ? "text/javascript" : file.endsWith(".css") ? "text/css" : "text/html",
    });
  });
}
/** Waits until the game holds a round: the grid is drawn first, while the word list is still coming and no round exists. */
async function roundReady(game: Locator) {
  await game.evaluate(async (element: KotobaGame) => {
    if (element.player === null) throw new Error("the <kotoba-game> has no player mounted");
    await element.player.ready;
    if (element.game === null) throw new Error("the <kotoba-game> is ready but holds no round");
  });
}
test("the shared builder covers every word-game option and host format", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await serve(page);
  await page.goto("http://kotoba.test/builder.html?lang=ja");
  await expect(page.locator("#bld-stage .kt-cell")).toHaveCount(30);
  await expect(page.locator("#bld-preview-title")).toHaveText("プレビュー");
  await expect(page.locator("#bld-copy")).toHaveText("コードをコピー");
  await page.locator('#bld-makers [data-maker="game"]').click();
  for (const format of ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"]) {
    await page.locator(`#bld-formats [data-format="${format}"]`).click();
    await expect(page.locator("#bld-code")).not.toHaveText("");
  }
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= globalThis.innerWidth)).toBe(true);
});
for (const words of ["en", "fr", "de", "ja"])
  test(`${words} daily answers repeat on reload`, async ({ page }) => {
    await serve(page);
    await page.goto(`http://kotoba.test/embed/?words=${words}&daily=2026-10-09&size=small`);
    await expect(page.locator(".kt-cell")).toHaveCount(words === "ja" ? 24 : 30);
    await roundReady(page.locator("kotoba-game"));
    const hidden = await page.locator("kotoba-game").evaluate((element: KotobaGame) => element.game!.hidden);
    await page.reload();
    await expect(page.locator(".kt-cell")).toHaveCount(words === "ja" ? 24 : 30);
    await roundReady(page.locator("kotoba-game"));
    expect(await page.locator("kotoba-game").evaluate((element: KotobaGame) => element.game!.hidden)).toBe(hidden);
  });
test("the round is read after a slow word list arrives, not when the grid is drawn", async ({ page, browserName }) => {
  await serve(page, { slowLists: 400 });
  await page.goto("http://kotoba.test/embed/?words=de&daily=2026-10-09&size=small");
  await expect(page.locator(".kt-cell")).toHaveCount(30);
  // Chromium holds the list back for the whole delay, so the grid is up with no round behind it; WebKit may not.
  if (browserName === "chromium")
    expect(await page.locator("kotoba-game").evaluate((element: KotobaGame) => element.game)).toBeNull();
  await roundReady(page.locator("kotoba-game"));
  expect(await page.locator("kotoba-game").evaluate((element: KotobaGame) => element.game!.hidden.length)).toBe(5);
});
test("focused keyboard and callbacks preserve independent games and outside inputs", async ({ page }) => {
  await serve(page);
  await page.goto("http://kotoba.test/embed/?seed=7&size=small&theme=dark&label=Mine");
  await expect(page.locator(".kt-cell")).toHaveCount(30);
  await roundReady(page.locator("kotoba-game"));
  await page.evaluate(async () => {
    const { defineGame }: typeof import("../src/element.ts") = await import("../dist/element.js" as string);
    defineGame("article-word");
    defineGame("article-word");
    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: "open" });
    document.body.append(host);
    const game = document.createElement("article-word") as KotobaGame;
    game.setAttribute("size", "small");
    shadow.append(game);
    await game.player!.ready;
    const input = document.createElement("input");
    input.id = "outside";
    document.body.append(input);
  });
  const game = page.locator("kotoba-game");
  await game.focus();
  await page.keyboard.type("a");
  const before = await game.evaluate((element: KotobaGame) => ({
    typed: element.game!.typed,
    player: typeof element.player,
  }));
  expect(before.typed).toEqual(["a"]);
  expect(await page.locator("article-word").evaluate((element: KotobaGame) => element.game!.typed)).toEqual([]);
  await page.locator("#outside").fill("hello");
  expect(await game.evaluate((element: KotobaGame) => element.game!.typed)).toEqual(["a"]);
  const preserved = await game.evaluate((element: KotobaGame) => {
    const player = element.player;
    element.options = { onChange: () => {} };
    element.lang = "ja";
    element.theme = "light";
    return { same: element.player === player, typed: element.game!.typed };
  });
  expect(preserved).toEqual({ same: true, typed: ["a"] });
  await game.evaluate((element: KotobaGame) => {
    element.keyboard = false;
  });
  await game.focus();
  await page.keyboard.type("a");
  expect(await game.evaluate((element: KotobaGame) => element.game!.typed)).toEqual([]);
});
test("native finish detail composes and asynchronous loader errors are visible", async ({ page }) => {
  await serve(page);
  await page.goto("http://kotoba.test/embed/?size=small");
  await expect(page.locator(".kt-cell")).toHaveCount(30);
  const game = page.locator("kotoba-game");
  await game.evaluate(async (element: KotobaGame) => {
    element.options = { hidden: "apple" };
    await element.player!.ready;
    window.finished = new Promise((resolve) =>
      document.addEventListener(
        "kotoba-finish",
        (event) =>
          resolve({
            bubbles: event.bubbles,
            composed: event.composed,
            detail: JSON.parse(JSON.stringify((event as CustomEvent<WordGame>).detail)),
          }),
        { once: true },
      ),
    );
  });
  await game.focus();
  await page.keyboard.type("apple");
  await page.keyboard.press("Enter");
  const result = await page.evaluate(() => window.finished);
  expect(result).toMatchObject({ bubbles: true, composed: true, detail: { status: "won", hidden: "apple" } });
  await game.evaluate((element: KotobaGame) => {
    element.options = {
      load: async () => {
        throw new Error("No list available");
      },
    };
  });
  await expect(game.getByRole("status")).toHaveText("No list available");
});
test("copied iframe forwards detail, fits a phone and ignores invalid parameters", async ({ page }) => {
  await serve(page);
  await page.goto("http://kotoba.test/builder.html?lang=en");
  await expect(page.locator("#bld-stage .kt-cell")).toHaveCount(30);
  await page.locator('#bld-formats [data-format="iframe"]').click();
  const code = (await page.locator("#bld-code").textContent())!
    .replaceAll("https://johnmorrisdotca.github.io/kotoba/", "http://kotoba.test/")
    .replace('loading="lazy"', "");
  await page.route("http://article.test/", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<style>body{margin:0;width:320px}</style><script>window.messages=[];addEventListener('message',e=>messages.push(e.data));</script>${code}`,
    }),
  );
  await page.goto("http://article.test/");
  await expect(page.frameLocator("iframe").locator(".kt-cell")).toHaveCount(30);
  await expect.poll(() => page.evaluate(() => window.messages.some((m) => m.type === "kotoba-load"))).toBe(true);
  const frame = page.frames().find((f) => f.url().includes("kotoba.test/embed/"));
  expect(
    await frame!.evaluate(
      () =>
        document.documentElement.scrollHeight <= globalThis.innerHeight &&
        document.documentElement.scrollWidth <= globalThis.innerWidth &&
        globalThis.localStorage.length === 0,
    ),
  ).toBe(true);
  await page.goto("http://kotoba.test/embed/?words=bad&letters=99&rows=-1&daily=2026-02-30&width=Infinity");
  await expect(page.locator(".kt-cell")).toHaveCount(30);
  await expect(page.locator("kotoba-game")).not.toHaveAttribute("daily", /.*/);
});
