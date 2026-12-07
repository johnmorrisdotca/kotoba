import type { WordGame } from "../src/game.ts";
import type { KotobaPlay, KotobaPlayOptions } from "../src/play.ts";

declare global {
  interface Window {
    finished: Promise<{ bubbles: boolean; composed: boolean; detail: WordGame }>;
    messages: { type?: string }[];
    kotobaTest?: boolean;
    kotobaState: { readonly hidden: string | undefined; readonly play: KotobaPlay };
    kotobaAsked: string[];
    kotobaTestMeanings?: NonNullable<KotobaPlayOptions["meanings"]> | false;
  }
}
