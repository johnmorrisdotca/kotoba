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

it("leaves the keys of a text editor, another component's field and a kotoba-game to them", async () => {
  const { host, play, press } = start();
  await play.ready;
  const editors = ["", "plaintext-only", "true"].map((value) => {
    const editor = document.createElement("div");
    editor.setAttribute("contenteditable", value);
    return editor;
  });
  const widget = document.createElement("div");
  const field = document.createElement("input");
  widget.attachShadow({ mode: "open" }).append(field);
  const other = document.createElement("kotoba-game");
  other.setAttribute("data-kotoba-embed", "");
  host.append(...editors, widget, other);
  for (const target of [...editors, field, other]) {
    const event = new KeyboardEvent("keydown", { key: "Backspace", bubbles: true, composed: true, cancelable: true });
    press("a", document);
    target.dispatchEvent(new KeyboardEvent("keydown", { key: "b", bubbles: true, composed: true }));
    expect(target.dispatchEvent(event)).toBe(true);
    expect(play.game?.typed).toEqual(["a"]);
    press("Backspace");
  }
  press("a", document, { isComposing: true });
  expect(play.game?.typed).toEqual([]);
});

it("leaves Enter to a link and a disclosure that have the focus", async () => {
  const { host, play, press } = start();
  await play.ready;
  const link = document.createElement("a");
  link.href = "#there";
  const summary = document.createElement("summary");
  host.append(link, summary);
  for (const letter of "crane") press(letter);
  expect(press("Enter", link)).toBe(true);
  expect(press("Enter", summary)).toBe(true);
  expect(play.game?.guesses).toEqual([]);
});

it("keeps the result on the status line when keys are pressed after the round", async () => {
  const onChange = vi.fn();
  const { play, find, press, guess } = start({ onChange });
  await play.ready;
  guess("apple");
  const told = find('[role="status"]')?.textContent;
  const calls = onChange.mock.calls.length;
  press("a");
  press("Backspace");
  expect(find('[role="status"]')?.textContent).toBe(told);
  expect(onChange).toHaveBeenCalledTimes(calls);
});

it("lets an older list fail without rejecting once a newer round was asked for", async () => {
  let fail!: (error: Error) => void;
  const load = vi
    .fn()
    .mockReturnValueOnce(new Promise((_, reject) => (fail = reject)))
    .mockResolvedValueOnce(english);
  const { play } = start({ load });
  await play.newGame({ hidden: "crane" });
  fail(new Error("offline"));
  await expect(play.ready).resolves.toBeUndefined();
  expect(play.game?.hidden).toBe("crane");
});

it("refuses a hidden word that no round could find", async () => {
  for (const options of [{ hidden: "cat" }, { hidden: "l'été" }, { words: "ja" as const, size: 3, hidden: "コーヒ" }]) {
    await expect(start(options).play.ready).rejects.toThrow(RangeError);
  }
});

it("closes a tapped meaning and keeps the focus inside a shadow root", async () => {
  const host = document.createElement("div");
  const inside = document.createElement("div");
  const shadow = host.attachShadow({ mode: "open" });
  shadow.append(inside);
  document.body.append(host);
  const play = mountKotoba(inside, { hidden: "apple", load: async () => english, meanings: async () => "A bird." });
  mounted.push(play);
  await play.ready;
  for (const key of ["c", "r", "a", "n", "e", "Enter"]) {
    document.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
  }
  const row = () => shadow.querySelector<HTMLElement>("[data-guess]") as HTMLElement;
  const meaning = () => shadow.querySelector('[data-kt="status"] [data-kt="meaning"]');
  const tap = () => {
    for (const type of ["pointerdown", "click"]) {
      const event = new MouseEvent(type, { bubbles: true, composed: true });
      Object.defineProperty(event, "pointerType", { value: "touch" });
      row().dispatchEvent(event);
    }
  };
  tap();
  await vi.waitFor(() => expect(meaning()).not.toBeNull());
  tap();
  expect(meaning()).toBeNull();
  row().focus();
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }));
  expect(shadow.activeElement).toBe(row());
});

it("leaves the keys of a button in a shadow root inside a dialog, and takes its own inside one", async () => {
  const { host, play, press } = start();
  await play.ready;
  const dialog = document.createElement("dialog");
  const widget = document.createElement("div");
  const button = document.createElement("button");
  widget.attachShadow({ mode: "open" }).append(button);
  dialog.append(widget);
  host.append(dialog);
  button.dispatchEvent(new KeyboardEvent("keydown", { key: "q", bubbles: true, composed: true }));
  expect(play.game?.typed).toEqual([]);
  press("a");
  expect(play.game?.typed).toEqual(["a"]);

  const own = document.createElement("div");
  const inside = document.createElement("div");
  const outer = document.createElement("dialog");
  outer.append(own);
  own.append(inside);
  document.body.append(outer);
  const second = mountKotoba(inside, { hidden: "apple", keyboardTarget: own, load: async () => english });
  mounted.push(second);
  await second.ready;
  own.dispatchEvent(new KeyboardEvent("keydown", { key: "c", bubbles: true }));
  expect(second.game?.typed).toEqual(["c"]);
});

it("keeps the round in play when a new hidden word is refused", async () => {
  const { play, find, press } = start();
  await play.ready;
  press("a");
  const told = find('[role="status"]')?.textContent;
  await expect(play.newGame({ hidden: "abc" })).rejects.toThrow(RangeError);
  expect(play.game?.typed).toEqual(["a"]);
  expect(find('[role="status"]')?.textContent).toBe(told);
  press("p");
  expect(play.game?.typed).toEqual(["a", "p"]);
});

it("asks about a guess again after its meaning failed to load", async () => {
  const meanings = vi.fn().mockRejectedValueOnce(new Error("offline")).mockResolvedValue("A bird.");
  const { play, find, guess } = start({ meanings });
  await play.ready;
  guess("crane");
  find("[data-guess]")?.focus();
  await vi.waitFor(() => expect(meanings).toHaveBeenCalledTimes(1));
  await new Promise((done) => setTimeout(done, 0));
  expect(meanings).toHaveBeenCalledTimes(1);
  find("[data-guess]")?.blur();
  find("[data-guess]")?.focus();
  await vi.waitFor(() => expect(find('[data-kt="meaning"]')).not.toBeNull());
});
