# Working on Kotoba / Kotoba の開発

Follow [CONTRIBUTING.md](CONTRIBUTING.md) for the package and family rules. Use official Node.js 22 or 24 for the gate so the gzip size check uses Node's bundled zlib.

パッケージと共通ファイルのルールは [CONTRIBUTING.md](CONTRIBUTING.md) に従ってください。gzip サイズの検査では、公式の Node.js 22 または 24 に同梱されている zlib を使います。

| Command / コマンド | What it checks / 検査内容 |
| --- | --- |
| `pnpm install --frozen-lockfile` | Install with pnpm 10.34.10 / pnpm 10.34.10 で依存関係をインストール |
| `pnpm lint` | Biome lint and formatting / Biome でリントと書式を検査 |
| `pnpm typecheck` | Strict TypeScript without emitting files / ファイルを出力せず厳格な型チェック |
| `pnpm test` | Vitest unit tests / Vitest の単体テスト |
| `pnpm test:coverage` | Vitest with V8 coverage floors / Vitest と V8 によるカバレッジの下限を検査 |
| `pnpm check` | Local gate with lint, types, build, coverage, packed package and source-file size checks / リント、型、ビルド、カバレッジ、配布物、ソースファイルの行数を検査 |
| `pnpm test:demo` | Playwright in Chromium and WebKit with axe checks and Linux screenshot baselines / Chromium と WebKit で動作を検査し、axe と Linux の基準画像で確認 |

Coverage thresholds in `vitest.config.ts` may only rise. Round measured percentages down to the nearest integer when raising them. `pnpm test:demo` serves the built site on `127.0.0.1:8420`. The cross-origin article fixture uses `127.0.0.1:8421` through Playwright routing. Check both ports with `lsof -iTCP:8420 -sTCP:LISTEN` and `lsof -iTCP:8421 -sTCP:LISTEN` before running the demo tests. Generate screenshot updates with `pnpm test:demo --update-snapshots` in the Playwright Linux image pinned by CI.

`vitest.config.ts` のカバレッジの下限は引き上げることだけができます。引き上げる場合は測定値の小数点以下を切り捨ててください。`pnpm test:demo` は `127.0.0.1:8420` でサイトを配信します。別オリジンのテストページは Playwright が `127.0.0.1:8421` で提供します。デモのテスト前に上記の `lsof` コマンドで両方のポートを確認してください。基準画像は CI と同じ Playwright の Linux イメージで `pnpm test:demo --update-snapshots` を実行して更新します。
