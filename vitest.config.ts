import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.{ts,js}"],
    environment: "node",
    // The coverage tests read whole word lists; a slow runner needs longer than five seconds for the biggest.
    testTimeout: 30_000,
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts", "src/**/*.data.ts", "src/**/*.d.ts"],
      reporter: ["text", "json-summary", "html"],
      thresholds: { lines: 93, branches: 88, functions: 89, statements: 92 },
    },
  },
});
