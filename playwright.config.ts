// The demo's own tests: a real browser, real taps. `pnpm test:demo` builds the demo and runs them.
import { defineConfig, devices } from "@playwright/test";

const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
const host = "127.0.0.1";
const ports = [8420, 8421];

export default defineConfig({
  testDir: "e2e",
  testMatch: "*.demo.{ts,mjs}",
  fullyParallel: true,
  forbidOnly: true,
  reporter: "list",
  use: { baseURL: `http://${host}:8420`, reducedMotion: "reduce", locale: "en-US" },
  webServer: ports.map((port) => ({
    command: `pnpm exec vite preview --host ${host} --port ${port} --strictPort --outDir site --bypass-lock`,
    url: `http://${host}:${port}`,
  })),
  projects: [
    { name: "chromium-phone", use: { ...devices["Desktop Chrome"], ...phone } },
    { name: "chromium-desk", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } } },
    // WebKit on a desktop viewport with touch: `isMobile` is Chromium's to honour.
    { name: "webkit-phone", use: { ...devices["Desktop Safari"], viewport: phone.viewport, hasTouch: true } },
  ],
});
