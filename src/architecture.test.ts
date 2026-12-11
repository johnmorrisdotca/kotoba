import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/** The architecture guide tree names every source file, and nothing that is not one, so it cannot fall behind the code. */
describe("the architecture guide", () => {
  it("names exactly the files under src/", () => {
    const guide = readFileSync("docs/guides/architecture.md", "utf8");
    const section = guide.slice(guide.indexOf("## Source organization"));
    const tree = section.slice(section.indexOf("```text"), section.indexOf("```", section.indexOf("```text") + 7));
    const named = [...tree.matchAll(/[├└]── ([\w.-]+\.(?:ts|tsx|js|mjs))\b/g)].map((match) => match[1]).sort();
    const files = readdirSync("src", { recursive: true, encoding: "utf8" })
      .filter((path) => /\.(ts|tsx|js|mjs)$/.test(path) && !/\.(test|fixture)\./.test(path))
      .map((path) => path.split(/[\\/]/).at(-1))
      .sort();
    expect(named).toEqual(files);
  });
});

it("keeps TypeScript checking enabled and documents expected errors", () => {
  const problems = ["src", "bin", "demo", "scripts", "e2e", "examples"].flatMap((directory) =>
    readdirSync(directory, { recursive: true, encoding: "utf8" })
      .filter((name) => /\.[cm]?[jt]sx?$/.test(name) && !name.endsWith(".data.ts"))
      .flatMap((name) => {
        const file = join(directory, name);
        const comments = readFileSync(file, "utf8").matchAll(
          /^\s*(?:\/\/|\/\*+|\*)\s*@ts-(ignore|nocheck|expect-error)\b([^\r\n]*)/gm,
        );
        return [...comments].flatMap(([, directive, reason]) =>
          directive !== "expect-error" || (reason ?? "").replace(/[^\p{L}\p{N}]/gu, "").length < 3
            ? [`${file}: @ts-${directive}`]
            : [],
        );
      }),
  );
  expect(problems).toEqual([]);
});
