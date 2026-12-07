import type { KotobaPlay, KotobaPlayOptions } from "../src/play.ts";

declare global {
  interface Window {
    kotobaTest?: boolean;
    kotobaState: { readonly hidden: string | undefined; readonly play: KotobaPlay };
    kotobaAsked: string[];
    kotobaTestMeanings?: NonNullable<KotobaPlayOptions["meanings"]> | false;
  }
}
