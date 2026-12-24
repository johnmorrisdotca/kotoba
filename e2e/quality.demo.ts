import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.use({ colorScheme: "light", timezoneId: "UTC" });

const views = [
  { name: "game", path: "/?lang=en&words=en&size=5&seed=42&help=off", ready: '[data-testid="game"] [role="status"]' },
  { name: "builder", path: "/builder.html?lang=en&seed=42", ready: '#bld-stage [role="status"]' },
  { name: "embed", path: "/embed/?lang=en&words=en&seed=42", ready: 'kotoba-game [role="status"]' },
  { name: "docs", path: "/docs/index.html", ready: "main h1" },
  { name: "API", path: "/api.html", ready: "main h1" },
];

for (const { name, path, ready } of views) {
  test(`${name} meets WCAG A and AA checks`, async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "axe runs in Chromium at both viewport sizes");
    await page.goto(path);
    if (ready === "main h1") await expect(page.locator(ready)).toBeVisible();
    else await expect(page.locator(ready)).toContainText("Guess the 5-letter word");
    // A control still fading to its chosen colour would be measured halfway.
    await page.evaluate(() => Promise.all(document.getAnimations().map(({ finished }) => finished)));
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
  });
}

const screenshots = [
  {
    name: "game",
    path: "/?lang=en&words=en&size=5&seed=42&help=off",
    region: '[data-testid="game"]',
    project: "chromium-phone",
  },
  { name: "builder", path: "/builder.html?lang=en&seed=42", region: ".family-bld-layout", project: "chromium-desk" },
  { name: "embed", path: "/embed/?lang=en&words=en&seed=42", region: "kotoba-game", project: "chromium-desk" },
];

for (const { name, path, region, project } of screenshots) {
  test(`${name} matches its screenshot`, async ({ page }, info) => {
    test.skip(info.project.name !== project, `the ${name} baseline uses ${project}`);
    test.skip(process.platform !== "linux", "the screenshot baselines use the Linux CI browser and fonts");
    await page.goto(path);
    const target = page.locator(region);
    await expect(target.getByRole("status").filter({ hasText: "Guess the 5-letter word" })).toBeVisible();
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    await expect(target).toHaveScreenshot(`${name}.png`, { animations: "disabled" });
  });
}
