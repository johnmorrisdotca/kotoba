// Builds the static demo for GitHub Pages into ./site: the table's page and the API reference, each put together
// from the family's shared header and footer (kazoku-ui's family-template, which every package shares)
// and this package's own body, the two stylesheets, and the compiled library.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { buildFamilyParts, familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyUnreviewed,
  familyHead as head,
  familyHeader as header,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml, pageTitle } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { apiBody } from "./api.ts";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

import { footer, id } from "./site.mjs";

const familyHead = head as (options: {
  id: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
}) => string;
const familyHeader = header as (options: { id: string; links: { href: string; say: string }[] }) => string;

const ALT =
  "Kotoba: three rounds of the word game won, in English, Japanese kana and German, each guess marked tile by tile.";

const icon = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect x='6' y='6' width='88' height='88' rx='16' fill='%232f7a4f'/%3E%3Cpath d='M30 66V34M30 50L52 34M30 50L52 66' stroke='%23fffdf8' stroke-width='9' stroke-linecap='round' fill='none'/%3E%3Ccircle cx='72' cy='66' r='7' fill='%23d9822b'/%3E%3C/svg%3E`;
const frame = ({
  title,
  description,
  links,
  body,
  scripts,
  head = "",
}: {
  title: string;
  description: string;
  links: { href: string; say: string }[];
  body: string;
  scripts: string;
  head?: string;
}) => `<!doctype html>
<html lang="en">
  <head>
    ${familyHead({ id, title, description, ogTitle: "Kotoba 言葉 — Word lists and word-game rules", ogDescription: "Guess the hidden word in English, French, German or Japanese kana, on the Kotoba word lists." })}${head}
    <link rel="icon" href="${icon}" />
    <link rel="stylesheet" href="family.css" />
    <link rel="stylesheet" href="kotoba.css" />
  </head>
  <body>
    <main>
      ${familyHeader({ id, links })}
${body}
      ${footer}
    </main>
    <script>${FAMILY_SCRIPT}</script>
    ${scripts}
  </body>
</html>
`;

// What each page says it is (kazoku-ui's page-frame): the header line, the title and the description are these same words.
const NOTICE = "https://github.com/johnmorrisdotca/kotoba/blob/main/NOTICE.md";
const NAMES = { en: "Kotoba 言葉", ja: "言葉 Kotoba" };
const INDEX_TEXTS = {
  en: {
    name: NAMES.en,
    what: "word lists and word games",
    description:
      "Guess the hidden word in six tries in English, French, German or Japanese kana, on the cleaned dictionaries of the Kotoba package, with its marking, romaji input and score. In English and Japanese. Free and open source.",
  },
  ja: {
    name: NAMES.ja,
    what: "単語リストと単語ゲーム",
    description:
      "英語、フランス語、ドイツ語、日本語（かな）から選んで、隠された単語を6回までに当てます。Kotobaパッケージの、不要な語を取り除いた辞書を使います。判定、ローマ字入力、得点の機能があります。英語と日本語で使える、無料のオープンソースです。",
  },
};
const BUILDER_TEXTS = {
  en: {
    name: NAMES.en,
    what: "build a word game embed",
    description: "Choose a word list and daily play, preview a word game and copy its embed code.",
  },
  ja: {
    name: NAMES.ja,
    what: "単語ゲームの埋め込みを作る",
    description:
      "単語の一覧と、「今日の単語」で遊ぶかどうかを選び、単語ゲームを試して、埋め込みコードをコピーできます。",
  },
};
const WORDNET = "https://wordnet.princeton.edu/license-and-commercial-use";
const credits = pageCreditsHtml(
  {
    en: [
      "Word lists: English from SCOWL; French and German from Lexique and LanguageTool, ranked by hermitdave's FrequencyWords and checked against Wiktionary (CC BY-SA 4.0); Japanese from JMdict and KANJIDIC2 (EDRDG, CC BY-SA 4.0). Meanings from Open English WordNet (the Open English WordNet team, CC BY 4.0), derived from Princeton WordNet 3.1 (Copyright 2011 Princeton University; ",
      { text: WORDNET, href: WORDNET },
      "), and from XMLittré and OdeNet (CC BY-SA) and JMdict. Each keeps its source's terms.",
    ],
    ja: [
      "単語リストの出典は、英語がSCOWL、フランス語とドイツ語がLexiqueとLanguageTool（hermitdaveのFrequencyWordsで順位を付け、Wiktionaryで確認、CC BY-SA 4.0）、日本語がJMdictとKANJIDIC2（EDRDG、CC BY-SA 4.0）です。意味はOpen English WordNet（Open English WordNetチーム、CC BY 4.0。Princeton WordNet 3.1をもとにしたもの。Copyright 2011 Princeton University、",
      { text: WORDNET, href: WORDNET },
      "）、XMLittréとOdeNet（CC BY-SA）、JMdictから取っています。それぞれ出典の条件に従います。",
    ],
  },
  { href: NOTICE },
);
const framed = (html: string, texts: typeof INDEX_TEXTS) =>
  html.replace("<!--frame:header-->", pageHeaderHtml(texts, { meta: true })).replace("<!--frame:credits-->", credits);

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
for (const file of ["kotoba.css", "page.js", "phrases.js", "meanings.js", "meanings-fr.tsv", "meanings-de.tsv"])
  cpSync(`demo/${file}`, `site/${file}`);
// The docs builder also uses this published stylesheet. Keep the shared source and Kotoba's contrast adjustment together in the output.
writeFileSync(
  "site/family.css",
  `${readFileSync(familyCssPath(), "utf8").trimEnd()}\n\n${readFileSync("demo/contrast.css", "utf8")}`,
);
cpSync("NOTICE.md", "site/NOTICE.md");
cpSync("dist", "site/dist", { recursive: true });
// What the demo's meanings need of Jisho: its code, whose words entry is made of several modules, and the pieces of its dictionary a
// lookup by reading fetches (manifest and r…), in Jisho's default safe mode. Every other table stays out: the demo never asks for one.
const jisho = "node_modules/@johnmorrisdotca/jisho/dist";
for (const file of readdirSync(jisho)) if (file.endsWith(".js")) cpSync(`${jisho}/${file}`, `site/jisho/${file}`);
cpSync(`${jisho}/data/words`, "site/jisho/data/words", {
  recursive: true,
  filter: (file) => /(^|[\\/])(words|manifest\.data\.js|r\d+\.data\.js)$/.test(file),
});

const settingsHeader = familyHeader({
  id,
  links: [
    { href: "docs/index.html", say: "pageDocs" },
    { href: "api.html", say: "pageApi" },
  ],
});
// The cloth and the Help switch are this page's own settings, so they stand in its rows of choices, not in the Menu.
const [clothRow, cloth] =
  /\s*<div class="fam-menu-row"><span class="fam-menu-label" data-say="cloth"><\/span>(<div class="cloth".*?<\/div>)<\/div>/.exec(
    settingsHeader,
  )!;
const [help] = /<button [^>]*data-help-switch[^>]*><\/button>/.exec(settingsHeader)!;

// The page is demo/index.html; each <!-- family:key --> in it is replaced by the text below.
const pageParts: Record<string, string> = {
  head: familyHead({
    id,
    title: pageTitle(INDEX_TEXTS.en),
    description: INDEX_TEXTS.en.description,
    ogTitle: "Kotoba 言葉 — Word lists and word-game rules",
    ogDescription: "Guess the hidden word in English, French, German or Japanese kana, on the Kotoba word lists.",
  }),
  thumbnail: thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT }),
  icon,
  header: settingsHeader.replace(clothRow, "").replace(help, ""),
  cloth,
  help,
  unreviewed: familyUnreviewed({ id }),
  footer,
  script: `<script>${FAMILY_SCRIPT}</script>\n    <script type="module" src="kazoku-parts.js"></script>\n    <script type="module" src="embed-panel.js"></script>\n    <script type="module" src="page.js"></script>`,
};
writeFileSync(
  "site/index.html",
  framed(
    readFileSync("demo/index.html", "utf8").replace(/<!-- ?family:([A-Za-z]+) ?-->/g, (_match, key) => pageParts[key]),
    INDEX_TEXTS,
  ),
);
// The family header's parts, as one small module for every page of the site (the demo, the builder, the API reference and the docs).
await buildFamilyParts("site");
// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this game's choices and code.
await build({
  entryPoints: ["demo/embed-panel.ts"],
  outfile: "site/embed-panel.js",
  external: ["./dist/*"],
  bundle: true,
  format: "esm",
  minify: true,
  logLevel: "silent",
});
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");

const api = apiBody();
writeFileSync(
  "site/api.html",
  frame({
    title: "Kotoba API reference: every export, with its signature",
    description:
      "The API reference of the Kotoba package: every export of every entry point, with its signature and its documentation, made from the source.",
    links: [{ href: "./", say: "pageBack" }],
    body: `      ${api.html}\n      ${familyUnreviewed({ id })}`,
    scripts: `<script type="module" src="kazoku-parts.js"></script>
    <script type="module">
      const words = (pitch, back, name, nameLink, foot) => ({ pitch, pageBack: back, name, nameLink, foot });
      familyLanguage({
        id: "kotoba",
        words: {
          en: words("Every export of every entry point, each word list included, with its signature and its doc comment. Made from the source when the site is built, so it cannot fall behind the code.", "The game", "Kotoba is 言葉, “words”.", "About the name", "Open source under the MIT licence."),
          ja: words("すべてのエントリポイントのすべてのエクスポートを、単語リストも含めて、シグネチャとドキュメントコメントつきで載せています。サイトをビルドするときにソースから作るので、コードとずれません。", "ゲーム", "「Kotoba」は「言葉」です。", "名前について（英語）", "MITライセンスのオープンソースです。"),
        },
      });
    </script>`,
  }),
);
console.log(`site/ is ready (${api.total} exports in api.html): serve it, or let the Pages workflow publish it.`);

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts: Record<string, string> = {
  head: familyHead({ id, title: pageTitle(BUILDER_TEXTS.en), description: BUILDER_TEXTS.en.description }),
  builderHeader: familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer,
  script: `<script>${FAMILY_SCRIPT}</script>\n    <script type="module" src="kazoku-parts.js"></script>`,
};
writeFileSync(
  "site/builder.html",
  framed(
    readFileSync("demo/builder.html", "utf8").replace(
      /<!-- ?family:([A-Za-z]+) ?-->/g,
      (_match, key) => builderParts[key],
    ),
    BUILDER_TEXTS,
  ),
);
cpSync("demo/embed", "site/embed", { recursive: true });
// The embed page's small credit line, and the module that draws it.
writeFileSync(
  "site/embed/index.html",
  readFileSync("demo/embed/index.html", "utf8").replace(
    "<!--frame:credits-->",
    pageCreditsHtml(
      {
        en: "Words: SCOWL, Lexique, LanguageTool, JMdict (EDRDG, CC BY-SA 4.0). Meanings: Open English WordNet (CC BY 4.0), XMLittré, OdeNet (CC BY-SA), JMdict.",
        ja: "単語：SCOWL、Lexique、LanguageTool、JMdict（EDRDG、CC BY-SA 4.0）。意味：Open English WordNet（CC BY 4.0）、XMLittré、OdeNet（CC BY-SA）、JMdict。",
      },
      { embed: true, href: NOTICE },
    ),
  ),
);
await build({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/kazoku-page-frame.js",
  bundle: true,
  format: "esm",
  minify: true,
  logLevel: "silent",
});
for (const file of ["builder.js", "builder.css"]) cpSync(`demo/${file}`, `site/${file}`);
