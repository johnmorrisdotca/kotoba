// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import type { LoadedWordList } from "./load.ts";
import { type KotobaPlay, type KotobaPlayOptions, mountKotoba } from "./play.ts";
import { KOTOBA_STRINGS } from "./strings.ts";

const english = { easy: ["apple"], answers: ["apple", "crane"], allowed: new Set(["apple", "crane"]) };
const mounted: KotobaPlay[] = [];

function start(options: KotobaPlayOptions = {}) {
  const host = document.createElement("div");
  document.body.append(host);
  const play = mountKotoba(host, { hidden: "apple", load: async () => english, ...options });
  mounted.push(play);
  const find = (selector: string) => host.querySelector<HTMLElement>(selector);
  const press = (key: string, target: EventTarget = document, modifiers: KeyboardEventInit = {}) =>
    target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...modifiers }));
  const guess = (word: string) => {
    for (const letter of word) press(letter);
    press("Enter");
  };
  return { host, play, find, press, guess };
}

afterEach(() => {
  for (const play of mounted.splice(0)) play.destroy();
  document.body.replaceChildren();
});

it("shows loading, accepts either keyboard and emits a winning result once", async () => {
  const onChange = vi.fn();
  const onFinish = vi.fn();
  const { host, play, find, press, guess } = start({ onChange, onFinish });
  const finish = vi.fn();
  document.body.addEventListener("kotoba-finish", finish, { once: true });

  expect(play.game).toBeNull();
  expect(onChange).toHaveBeenLastCalledWith(null);
  expect(find('[role="status"]')?.textContent).toBe(KOTOBA_STRINGS.en.loading);
  await play.ready;
  expect(host.querySelectorAll(".kt-cell")).toHaveLength(30);

  const input = document.createElement("input");
  host.append(input);
  press("a", input);
  press("a", document, { ctrlKey: true });
  expect(play.game?.typed).toEqual([]);

  find('[data-letter="a"]')?.click();
  expect(play.game?.typed).toEqual(["a"]);
  press("Enter");
  expect(find('[role="status"]')?.textContent).toBe(KOTOBA_STRINGS.en.tooShort);
  expect(press("Backspace")).toBe(false);
  guess("qqqqq");
  expect(play.game?.guesses).toEqual([]);
  expect(find('[role="status"]')?.textContent).toBe(KOTOBA_STRINGS.en.notWord);
  for (const _letter of "qqqqq") find('[data-act="back"]')?.click();

  for (const letter of "apple") press(letter);
  find('[data-act="enter"]')?.click();
  press("Enter");
  expect(play.game).toMatchObject({ status: "won", guesses: ["apple"] });
  expect(host.querySelectorAll('.kt-cell[data-mark="hit"]')).toHaveLength(5);
  expect(host.querySelectorAll(".kt-key-row[inert]")).toHaveLength(3);
  expect(find('[data-kt="answer"]')?.getAttribute("aria-label")).toBe("APPLE");
  expect(onFinish).toHaveBeenCalledExactlyOnceWith(play.game);
  expect(finish).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ bubbles: true, composed: true, detail: play.game }),
  );
});

it("shows a guessed word's meaning on focus and waits until the end to look up the answer", async () => {
  const meanings = vi.fn(async (word: string) => (word === "crane" ? "  A long-legged bird.  " : "A fruit."));
  const { play, find, guess } = start({ rows: 2, meanings });
  await play.ready;
  guess("crane");
  expect(meanings).not.toHaveBeenCalled();
  const row = find("[data-guess]");
  row?.focus();
  await vi.waitFor(() =>
    expect(find('[data-kt="status"] [data-kt="meaning"]')?.textContent).toContain("A long-legged bird."),
  );
  expect(row?.getAttribute("data-meaning-open")).toBe("true");

  row?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  expect(find('[data-kt="status"] [data-kt="meaning"]')).toBeNull();
  row?.click();
  expect(meanings).toHaveBeenCalledExactlyOnceWith("crane", "en");

  guess("crane");
  expect(play.game?.status).toBe("lost");
  await vi.waitFor(() => expect(find('[data-kt="result"] [data-kt="meaning"]')?.textContent).toBe("A fruit."));
  expect(meanings.mock.calls).toEqual([
    ["crane", "en"],
    ["apple", "en"],
  ]);
  expect(find('[data-kt="answer"]')?.getAttribute("aria-label")).toBe("APPLE");
});

it("keeps a newer deal when the first list arrives late and ignores a list arriving after destruction", async () => {
  let finishFirst!: (value: LoadedWordList) => void;
  let finishLast!: (value: LoadedWordList) => void;
  const first = new Promise<LoadedWordList>((resolve) => {
    finishFirst = resolve;
  });
  const last = new Promise<LoadedWordList>((resolve) => {
    finishLast = resolve;
  });
  const load = vi.fn().mockReturnValueOnce(first).mockResolvedValueOnce(english).mockReturnValueOnce(last);
  const onChange = vi.fn();
  const { play, host, press } = start({ load, onChange });

  await play.newGame({ hidden: "crane", rows: 2 });
  finishFirst(english);
  await play.ready;
  expect(play.game).toMatchObject({ hidden: "crane", rows: 2 });
  expect(host.querySelectorAll(".kt-cell")).toHaveLength(10);

  const pending = play.newGame();
  const changes = onChange.mock.calls.length;
  play.destroy();
  finishLast(english);
  await pending;
  press("a");
  expect(host.childElementCount).toBe(0);
  expect(onChange).toHaveBeenCalledTimes(changes);
});

it("recovers from a missing list and offers the active list in the requested language", async () => {
  const kana = { easy: ["ことば"], answers: ["ことば"], allowed: new Set(["ことば"]) };
  const load = vi.fn().mockResolvedValueOnce(null).mockResolvedValueOnce(kana);
  const { play, find, press } = start({ load, keyboard: false });
  await expect(play.ready).rejects.toThrow("there is no list of 5 in en");
  await play.newGame({ words: "ja", size: 3, daily: "2026-10-09", easy: true });
  expect(load).toHaveBeenLastCalledWith("ja", 3);
  expect(play.game).toMatchObject({ language: "ja", hidden: "ことば", size: 3 });
  play.setLocale("ja");
  expect(find('[role="status"]')?.textContent).toContain("3かな");

  press("k");
  expect(play.game?.pending).toBe("");
  find('[data-letter="k"]')?.click();
  expect(find("[data-pending]")?.getAttribute("data-pending")).toBe("k");
  find('[data-letter="a"]')?.click();
  find('[data-act="mark"]')?.click();
  expect(play.game?.typed).toEqual(["が"]);
  expect(find('[data-kt="guide-open"]')?.textContent).toContain(KOTOBA_STRINGS.ja.guideOpen);
});

it("keeps a pending meaning from changing a different round and treats lookup failure as no meaning", async () => {
  let finish!: (value: string) => void;
  const pending = new Promise<string>((resolve) => {
    finish = resolve;
  });
  const meanings = vi.fn().mockReturnValueOnce(pending).mockRejectedValueOnce(new Error("Unavailable"));
  const { play, find, guess } = start({ meanings });
  await play.ready;
  guess("crane");
  find("[data-guess]")?.focus();
  await vi.waitFor(() => expect(meanings).toHaveBeenCalledExactlyOnceWith("crane", "en"));

  await play.newGame({ hidden: "apple" });
  finish("A bird.");
  guess("apple");
  await vi.waitFor(() => expect(meanings).toHaveBeenCalledTimes(2));
  expect(play.game?.status).toBe("won");
  expect(find('[data-kt="meaning"]')).toBeNull();
});

it("can win a kana word handed over with its voicing marks stored apart", async () => {
  const load = async () => ({ easy: [], answers: ["ことば"], allowed: new Set(["ことば"]) });
  const { play, find } = start({ words: "ja", size: 3, hidden: "ことば".normalize("NFD"), load });
  await play.ready;
  for (const key of "kotoha") find(`[data-letter="${key}"]`)?.click();
  find('[data-act="mark"]')?.click();
  find('[data-act="enter"]')?.click();
  expect(play.game?.status).toBe("won");
});
