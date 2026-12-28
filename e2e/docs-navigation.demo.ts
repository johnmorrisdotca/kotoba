import { expect, type Page, test } from "@playwright/test";

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}
for (const path of ["/", "/builder.html"]) {
  test(`Docs follows the selected language on ${path}`, async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(`${path}?lang=ja&seed=42`);
    const desktop = page.locator('header nav > a[data-say="pageDocs"]');
    const mobile = !(await desktop.isVisible());
    const docs = mobile ? page.locator('header kazoku-menu.fam-menu [data-say="pageDocs"]') : desktop;
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await page.locator("kazoku-language-picker .opener").click();
    await page.locator('kazoku-language-picker [data-v="en"]').click();
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    await page.locator("kazoku-language-picker .opener").click();
    await page.locator('kazoku-language-picker [data-v="ja"]').click();
    if (mobile) await page.locator("header kazoku-menu.fam-menu button.opener").click();
    await docs.click();
    await expect(page).toHaveURL("/docs/ja/index.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    expect(errors).toEqual([]);
  });
}
test("API anchors lead through a reference and back to the native table", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/api.html");
  await expect(page.locator("h1")).toHaveText("Kotoba API: every export");
  expect(await page.locator("article[id]").count()).toBeGreaterThan(80);
  await page.locator("#main-markGuess h3 a").click();
  await expect(page.locator("h1")).toContainText("markGuess");
  await expect(page.locator("main")).toContainText("guess");
  await page.locator("header .lang-opener").click();
  await page.locator('header .lang a[data-lang="ja"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  if (!(await page.locator("header nav > a").filter({ hasText: "デモ" }).isVisible()))
    await page.locator("header kazoku-menu.fam-menu button.opener").click();
  await page.getByRole("link", { name: "デモ", exact: true }).click();
  await expect(page.locator('[data-testid="game"]')).toBeVisible();
  expect(errors).toEqual([]);
});
