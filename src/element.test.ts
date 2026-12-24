// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { defineGame, KotobaGame } from "./element.ts";
import type { LoadedWordList } from "./load.ts";
import { KOTOBA_STRINGS } from "./strings.ts";

const english = { easy: ["apple"], answers: ["apple", "crane"], allowed: new Set(["apple", "crane"]) };

afterEach(() => {
  document.body.replaceChildren();
  document.head.replaceChildren();
});

it("registers idempotently, reflects layout choices and restores the host's original width and label", async () => {
  defineGame();
  defineGame();
  defineGame("kotoba-test-game");
  expect(customElements.get("kotoba-game")).toBe(KotobaGame);
  const element = document.createElement("kotoba-test-game") as KotobaGame;
  const host = document.createElement("div");
  const shadow = host.attachShadow({ mode: "open" });
  shadow.append(element);
  element.options = { hidden: "apple", load: async () => english };
  element.setAttribute("aria-label", "Host's board");
  element.setAttribute("role", "region");
  element.style.width = "75%";
  element.size = "large";
  element.width = 2500;
  element.theme = "dark";
  element.label = "Today's board";
  document.body.append(host);
  await element.player?.ready;

  expect(element).toBeInstanceOf(KotobaGame);
  expect(element.tabIndex).toBe(0);
  expect(element.style.width).toBe("2000px");
  expect(element.style.colorScheme).toBe("dark");
  expect(element.getAttribute("role")).toBe("group");
  expect(element.getAttribute("aria-label")).toBe("Today's board");
  expect(shadow.querySelectorAll("[data-kotoba-embed-style]")).toHaveLength(1);

  element.width = null;
  expect(element.style.width).toBe("640px");
  element.size = "medium";
  expect(element.style.width).toBe("480px");
  element.size = "small";
  expect(element.style.width).toBe("320px");
  element.size = null;
  element.label = null;
  expect(element.style.width).toBe("75%");
  expect(element.getAttribute("role")).toBe("region");
  expect(element.getAttribute("aria-label")).toBe("Host's board");
  expect(shadow.querySelectorAll("[data-kotoba-embed-style]")).toHaveLength(1);
});

it("applies attribute settings and language while keeping host callbacks and keyboard input scoped", async () => {
  defineGame();
  const element = document.createElement("kotoba-game") as KotobaGame;
  const input = document.createElement("input");
  const load = vi.fn(async () => english);
  const onChange = vi.fn();
  const onFinish = vi.fn();
  const loaded = vi.fn();
  element.addEventListener("kotoba-load", loaded);
  element.options = { load, words: "ja", hidden: "apple" };
  element.words = "en";
  element.letters = 5;
  element.rows = 2;
  element.easy = true;
  element.seed = 7;
  element.daily = "2026-10-09";
  document.body.append(element, input);
  const player = element.player;
  await player?.ready;

  expect(load).toHaveBeenCalledExactlyOnceWith("en", 5);
  expect(loaded).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ detail: { words: "en", letters: 5, rows: 2, day: "2026-10-09" } }),
  );
  expect([element.words, element.letters, element.rows, element.easy, element.seed, element.daily]).toEqual([
    "en",
    "5",
    "2",
    "true",
    "7",
    "2026-10-09",
  ]);

  element.options = { ...element.options, onChange, onFinish };
  element.lang = "ja-JP";
  expect(element.player).toBe(player);
  expect(element.querySelector('[role="status"]')?.textContent).toContain("単語を当ててください");
  input.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }));
  expect(onChange).not.toHaveBeenCalled();
  for (const key of ["a", "p", "p", "l", "e", "Enter"]) {
    element.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
  }
  expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ status: "won" }));
  expect(onFinish).toHaveBeenCalledExactlyOnceWith(element.game);

  element.keyboard = false;
  await element.player?.ready;
  element.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }));
  expect(element.keyboard).toBe("false");
  expect(element.game?.typed).toEqual([]);
});

it("shows invalid settings and loader failures, then starts a new game after the host corrects them", async () => {
  defineGame();
  const element = document.createElement("kotoba-game") as KotobaGame;
  const errors = vi.fn();
  element.addEventListener("kotoba-error", errors);
  element.options = {
    load: async () => {
      throw new Error("Dictionary unavailable");
    },
  };
  element.rows = 0;
  document.body.append(element);
  expect(element.player).toBeNull();
  expect(element.querySelector('[role="status"]')?.textContent).toContain("1–12 guesses");

  element.rows = 6;
  await vi.waitFor(() => expect(element.querySelector('[role="status"]')?.textContent).toBe("Dictionary unavailable"));
  expect(errors).toHaveBeenLastCalledWith(expect.objectContaining({ detail: { message: "Dictionary unavailable" } }));
  element.seed = -1;
  expect(element.querySelector('[role="status"]')?.textContent).toContain("whole seed");
  element.daily = "2026-02-30";
  element.seed = null;
  expect(element.querySelector('[role="status"]')?.textContent).toContain("real UTC date");

  element.options = { load: async () => english, hidden: "apple" };
  element.daily = null;
  await element.player?.ready;
  await element.newGame({ hidden: "crane" });
  expect(element.game?.hidden).toBe("crane");
  expect(element.querySelector('[role="status"]')?.textContent).toBe(KOTOBA_STRINGS.en.ready.replace("{n}", "5"));
});

it("drops an obsolete load when the custom element is removed and connected again", async () => {
  defineGame();
  const element = document.createElement("kotoba-game") as KotobaGame;
  let resolveFirst!: (value: LoadedWordList) => void;
  const pending = new Promise<LoadedWordList>((resolve) => {
    resolveFirst = resolve;
  });
  const load = vi.fn().mockReturnValueOnce(pending).mockResolvedValueOnce(english);
  const loaded = vi.fn();
  element.options = { load, hidden: "apple" };
  element.addEventListener("kotoba-load", loaded);
  document.body.append(element);
  const removedPlayer = element.player;
  element.remove();
  expect(element.player).toBeNull();
  expect(element.game).toBeNull();

  document.body.append(element);
  resolveFirst(english);
  await Promise.all([removedPlayer?.ready, element.player?.ready]);
  expect(loaded).toHaveBeenCalledTimes(1);
  expect(element.game?.hidden).toBe("apple");
  expect(element.querySelectorAll(".kt-root")).toHaveLength(1);
});

it("takes properties set before the tag was defined, over attributes written before them", async () => {
  const element = document.createElement("kotoba-late") as KotobaGame;
  element.setAttribute("letters", "4");
  element.setAttribute("theme", "dark");
  const early = { options: { hidden: "apple", load: async () => english }, letters: 5, theme: undefined };
  Object.assign(element, early);
  document.body.append(element);
  defineGame("kotoba-late");
  await element.player?.ready;
  expect(element.letters).toBe("5");
  expect(element.theme).toBe("dark");
  expect(element.game?.hidden).toBe("apple");
  expect(Object.keys(element)).toEqual([]);
});

it("keeps today's round through a change of language or look after midnight", async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-10-09T23:59:00Z"));
  defineGame();
  const element = document.createElement("kotoba-game") as KotobaGame;
  element.options = { load: async () => english };
  element.daily = "today";
  document.body.append(element);
  await element.player?.ready;
  const player = element.player;
  vi.setSystemTime(new Date("2026-10-10T00:01:00Z"));
  element.lang = "ja";
  element.theme = "dark";
  expect(element.player).toBe(player);
  element.daily = "2026-10-10";
  expect(element.player).not.toBe(player);
  vi.useRealTimers();
});

it("stays hidden when the page hides it", async () => {
  defineGame();
  const element = document.createElement("kotoba-game") as KotobaGame;
  element.options = { load: async () => english };
  element.hidden = true;
  document.body.append(element);
  await element.player?.ready;
  expect(getComputedStyle(element).display).toBe("none");
});

it('deals the new date\'s word when "today" is asked for again after midnight', async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  defineGame();
  for (const again of [
    (element: KotobaGame) => element.setAttribute("daily", "today"),
    (element: KotobaGame) => {
      element.daily = "today";
    },
  ]) {
    vi.setSystemTime(new Date("2026-10-09T23:59:00Z"));
    const element = document.createElement("kotoba-game") as KotobaGame;
    element.options = { load: async () => english };
    element.daily = "today";
    document.body.append(element);
    await element.player?.ready;
    const player = element.player;
    again(element);
    expect(element.player).toBe(player);
    vi.setSystemTime(new Date("2026-10-10T00:01:00Z"));
    again(element);
    expect(element.player).not.toBe(player);
    element.remove();
  }
  vi.useRealTimers();
});
