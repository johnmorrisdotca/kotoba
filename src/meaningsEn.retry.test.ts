import { expect, it, vi } from "vitest";

import { englishMeaning } from "./meaningsEn.ts";

let fail = true;
vi.mock("./lists/meanings-en-5.data.ts", () => ({
  get EN_MEANINGS_5() {
    if (fail) throw new Error("offline");
    return { release: "x", rows: "crane\ta bird" };
  },
}));

it("asks for a meanings file again after it failed to load", async () => {
  await expect(englishMeaning("crane")).rejects.toThrow("offline");
  fail = false;
  expect(await englishMeaning("crane")).toBe("a bird");
});
