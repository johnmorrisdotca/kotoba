// The Kotoba demo: a word game over the package's lists. Pick a language and a length, guess the hidden word in
// six tries, and read the marks. The game itself (the board, the keys, the rules of a round, the marking, the romaji
// reader and the score) is the package's own `mountKotoba`; this page sets it up and shows the code that makes it.
// Each list is fetched only when it is played. English or Japanese.
import { dayKey, KOTOBA_STRINGS, kotobaSay } from "./dist/index.js";
import { loadWordList, WORD_LIST_SIZES } from "./dist/load.js";
import { mountKotoba } from "./dist/play.js";
import { demoMeanings } from "./meanings.js";
import { mountPhrases } from "./phrases.js";

const $ = (id) => document.getElementById(id);

// The page's own words, beside the game's (KOTOBA_STRINGS). The Japanese has not yet been read by a native reader: the page says so in Japanese only.
const PAGE = {
  en: {
    pitch: "Guess a hidden word in six tries: a word game with its own dictionaries.",
    name: "Kotoba is 言葉, “words”.",
    nameLink: "About the name",
    pageDocs: "Docs",
    pageApi: "API",
    pageBack: "The game",
    pageApiIntro:
      "Every export of every entry point, each word list included, with its signature and its doc comment. Made from the source when the site is built, so it cannot fall behind the code.",
    pageSetup: "Set up the word",
    pageLanguage: "Words",
    pageLength: "Length",
    pageEasy: "Easy words",
    pageDaily: "Today's word",
    pageNew: "New word",
    playRule: "Choose a language and a word length. You have six tries to guess the hidden word.",
    playMarks:
      "Green means the right place, orange means another place, and grey means the letter is missing. In kana, yellow points to the same row of the kana chart.",
    pageCredits: "Where the words come from",
    creditFrench:
      "French words come from Lexique. The definitions shown here are selected extracts from Émile Littré's dictionary via François Gannaz's XMLittré (CC BY-SA 3.0).",
    creditGerman:
      "German words come from LanguageTool's German dictionary. The definitions shown here are selected extracts from OdeNet 1.4 by Melanie Siegel and Francis Bond (CC BY-SA 4.0).",
    creditEnglish:
      "The word lists were made from open dictionaries and cleaned of names, brands and subtitle noise; the package's README names each source and its licence. The meanings shown when a guess is tapped are from Open English WordNet, derived from Princeton WordNet 3.1 (Princeton University), used under CC BY 4.0 and the WordNet licence.",
    creditKana:
      "The Japanese words, and the meanings shown when a guess is tapped (by way of the Jisho package), are from JMdict ({release}), the Electronic Dictionary Research and Development Group's dictionary, used under its licence (CC BY-SA 4.0).",
    counts: "This list: {easy} easy answers, inside {answers} answers, inside {allowed} words that may be guessed.",
    dailyNote: "Today's word is the same for everybody ({day}, UTC) and changes at midnight UTC.",
    usingTitle: "Put it in your page",
    usingText:
      "The game above is this package: the board, the keys, the rules of a round, the marking and the score all come from it. Pick a list and a length, and the code for your page is below, with the game it makes.",
    usingCli: "From a terminal",
    usingCliText:
      "The same lists from the command line, with nothing to install; the language follows your system, or --lang ja.",
    usingCopyLink: "Copy link to this game",
    usingCopied: "Copied",
    usingCopyFailed: "Copy it by hand",
    foot: "Open source under the MIT licence. Nothing here is stored or sent anywhere.",
    chainTitle: "Shiritori",
    chainText:
      "The Japanese word chain. Each word starts on the kana the last one ended on, and a word ending in ん loses. Type a noun in kana or romaji; the computer answers from the list.",
    chainLabel: "Your word",
    chainSay: "Say it",
    chainNew: "Start again",
    chainStart: "The chain starts on {word}. Say a word starting on {key}.",
    chainYour: "The computer said {word}. Say a word starting on {key}.",
    chainNotWord: "That is not in the list.",
    chainWrongStart: "That does not start on {key}.",
    chainRepeated: "That word has been said already.",
    chainNotKana: "Type it in kana or romaji.",
    chainLost: "That ends in ん, so you lose. The chain was {n} words long.",
    chainWon: "The computer has no word left starting on {key}. You win, at {n} words.",
    phraseKinds: "Which list",
    kind_idioms: "Idioms",
    kind_proverbs: "Proverbs",
    kind_compounds: "Four-character compounds",
    phraseTitle_idioms: "Japanese idioms",
    phraseTitle_proverbs: "Japanese proverbs",
    phraseTitle_compounds: "Four-character compounds",
    phraseText_idioms: "Set phrases, with their readings and English meanings. Search by any of the three.",
    phraseText_proverbs:
      "The proverbs JMdict marks, with their readings and English meanings. Search by any of the three.",
    phraseText_compounds:
      "Four-character compounds (yojijukugo), with their readings and English meanings. Search by any of the three.",
    phraseLabel_idioms: "Search the idioms",
    phraseLabel_proverbs: "Search the proverbs",
    phraseLabel_compounds: "Search the compounds",
    phraseAnother_idioms: "Another idiom",
    phraseAnother_proverbs: "Another proverb",
    phraseAnother_compounds: "Another compound",
    sayingNote:
      "JMdict marks this as a proverb or a four-character compound; nothing it marks vulgar or derogatory is here.",
    idiomKindIdiom: "JMdict marks this an idiom.",
    idiomKindExpression: "An expression, chosen by this package's own rule rather than by JMdict.",
    idiomFound: "{n} of {all} phrases.",
    idiomNone: "No phrase holds that.",
    phrasesCredit:
      "Words from JMdict ({release}), the property of the Electronic Dictionary Research and Development Group, used under the Group's licence (CC BY-SA 4.0).",
  },
  ja: {
    pitch: "隠された単語を6回までに当てる、独自の辞書を使った単語ゲームです。",
    name: "「Kotoba」は「言葉」です。",
    nameLink: "名前について",
    pageDocs: "ドキュメント",
    pageApi: "API",
    pageBack: "ゲーム",
    pageApiIntro:
      "すべてのエントリポイントのすべてのエクスポートを、単語リストも含めて、シグネチャとドキュメントコメントつきで載せています。サイトをビルドするときにソースから作るので、コードとずれません。",
    pageSetup: "単語の設定",
    pageLanguage: "言葉",
    pageLength: "長さ",
    pageEasy: "やさしい単語",
    pageDaily: "今日の単語",
    pageNew: "新しい単語",
    playRule: "言語と文字数を選んでください。隠れた単語を当てるチャンスは6回です。",
    playMarks:
      "緑は正しい位置、オレンジは別の位置、灰色は単語にない文字です。かなのゲームで黄色が出たら、五十音表の同じ行のかなが入ります。",
    pageCredits: "単語の出どころ",
    creditFrench:
      "フランス語の単語は Lexique に基づきます。語義は、Émile Littré の辞典を François Gannaz が電子化した XMLittré（CC BY-SA 3.0）から抜粋しています。",
    creditGerman:
      "ドイツ語の単語は LanguageTool のドイツ語辞書に基づきます。語義は、Melanie Siegel と Francis Bond の OdeNet 1.4（CC BY-SA 4.0）から抜粋しています。",
    creditEnglish:
      "単語リストは公開辞書から作り、人名・ブランド名・字幕のノイズを取り除いています。出どころとライセンスは README に書いてあります。予想をタップしたときに出る意味は、Open English WordNet（プリンストン大学のWordNet 3.1をもとにしたもの）から。CC BY 4.0とWordNetのライセンスのもとで使っています。",
    creditKana:
      "日本語の単語と、予想をタップしたときに出る意味（Jisho パッケージ経由）は、JMdict（{release}）から。電子辞書研究開発グループの辞書で、そのライセンス（CC BY-SA 4.0）のもとで使っています。",
    counts:
      "このリスト: やさしい答え{easy}語、答え{answers}語、推測できる単語{allowed}語（やさしい答えは答えの中、答えは推測できる単語の中にあります）。",
    dailyNote: "今日の単語は誰にとっても同じ（{day}、UTC）で、UTCの午前0時に変わります。",
    usingTitle: "自分のページに入れる",
    usingText:
      "上のゲームは、このパッケージそのものです。盤面、キー、ラウンドのルール、判定、得点はすべてパッケージのものです。一覧と長さを選ぶと、自分のページに置くコードと、そのコードが作るゲームが下に出ます。",
    usingCli: "ターミナルで",
    usingCliText:
      "同じリストをコマンドラインで。インストールは不要です。言語はシステムに従います（--lang ja でも指定できます）。",
    usingCopyLink: "このゲームのリンクをコピー",
    usingCopied: "コピーしました",
    usingCopyFailed: "手でコピーしてください",
    foot: "MITライセンスのオープンソースです。ここでは何も保存せず、どこにも送りません。",
    chainTitle: "しりとり",
    chainText:
      "前の言葉の最後のかなで始まる言葉をつなぎます。「ん」で終わる言葉を言うと負けです。名詞をかなかローマ字で入力すると、コンピューターがリストから答えます。",
    chainLabel: "次の言葉",
    chainSay: "言う",
    chainNew: "最初から",
    chainStart: "最初の言葉は{word}です。「{key}」で始まる言葉を言ってください。",
    chainYour: "コンピューターは{word}と言いました。「{key}」で始まる言葉を言ってください。",
    chainNotWord: "その言葉はリストにありません。",
    chainWrongStart: "「{key}」で始まっていません。",
    chainRepeated: "その言葉はもう出ました。",
    chainNotKana: "かなかローマ字で入力してください。",
    chainLost: "「ん」で終わったので、あなたの負けです。{n}語続きました。",
    chainWon: "コンピューターには「{key}」で始まる言葉がもうありません。{n}語であなたの勝ちです。",
    phraseKinds: "リストを選ぶ",
    kind_idioms: "慣用句",
    kind_proverbs: "ことわざ",
    kind_compounds: "四字熟語",
    phraseTitle_idioms: "日本語の慣用句",
    phraseTitle_proverbs: "日本語のことわざ",
    phraseTitle_compounds: "四字熟語",
    phraseText_idioms:
      "決まった言い回しを、読みと英語の意味つきで載せています。句・読み・英語の意味のどれでも検索できます。",
    phraseText_proverbs:
      "JMdictがことわざと示している項目を、読みと英語の意味つきで載せています。ことわざ・読み・英語の意味のどれでも検索できます。",
    phraseText_compounds:
      "四字熟語を、読みと英語の意味つきで載せています。四字熟語・読み・英語の意味のどれでも検索できます。",
    phraseLabel_idioms: "慣用句を検索",
    phraseLabel_proverbs: "ことわざを検索",
    phraseLabel_compounds: "四字熟語を検索",
    phraseAnother_idioms: "別の慣用句",
    phraseAnother_proverbs: "別のことわざ",
    phraseAnother_compounds: "別の四字熟語",
    sayingNote: "JMdictがことわざ・四字熟語と示している項目です。JMdictが下品や蔑称と示したものは入れていません。",
    idiomKindIdiom: "JMdictが慣用句と示しています。",
    idiomKindExpression: "JMdictではなく、このパッケージ独自のルールで選んだ表現です。",
    idiomFound: "{all}件中{n}件です。",
    idiomNone: "当てはまる句はありません。",
    phrasesCredit:
      "言葉はJMdict（{release}）から。電子辞書研究開発グループの辞書で、そのライセンス（CC BY-SA 4.0）のもとで使っています。",
  },
};
const WORDS = { en: { ...KOTOBA_STRINGS.en, ...PAGE.en }, ja: { ...KOTOBA_STRINGS.ja, ...PAGE.ja } };

const asked = new URLSearchParams(location.search);
const WORD_NAMES = ["en", "fr", "de", "ja"];
const state = {
  words: WORD_NAMES.includes(asked.get("words")) ? asked.get("words") : "en",
  size: 5,
  easy: asked.get("easy") === "1",
  daily: asked.get("daily") === "1",
  // A seed in the address picks the first word only: a new word after it is a different one.
  seed:
    /^\d{1,10}$/.test(asked.get("seed") ?? "") && Number(asked.get("seed")) <= 4294967295
      ? Number(asked.get("seed"))
      : null,
};
state.size = WORD_LIST_SIZES[state.words].includes(Number(asked.get("size")))
  ? Number(asked.get("size"))
  : state.words === "ja"
    ? 4
    : 5;
const drawSeed = () => Math.floor(Math.random() * 4294967295);

const language = familyLanguage({
  id: "kotoba",
  words: WORDS,
  onChange: (lang) => {
    docsLink();
    play.setLocale(lang);
    draw();
    phrases.draw();
  },
});
const t = (key, values = {}) => kotobaSay(language.word(key), values);
const phrases = mountPhrases({ t });
const isKana = () => state.words === "ja";
const creditKeys = { en: "creditEnglish", fr: "creditFrench", de: "creditGerman", ja: "creditKana" };

let play = null;
let release = "";
let counts = null;
const letGo = (event) => {
  if (event.detail > 0) event.currentTarget.blur();
};

/** The address names this game, so that copying it shares it. */
function writeAddress() {
  const query = new URLSearchParams(location.search);
  query.set("words", state.words);
  query.set("size", String(state.size));
  if (state.easy) query.set("easy", "1");
  else query.delete("easy");
  if (state.daily) {
    query.set("daily", "1");
    query.delete("seed");
  } else {
    query.delete("daily");
    query.set("seed", String(state.seed));
  }
  history.replaceState(history.state, "", `${location.pathname}?${query}${location.hash}`);
}

/** A new round of what is chosen. `fresh` draws a new seed; the first round takes the address's. */
async function deal(fresh) {
  if (fresh || state.seed === null) state.seed = drawSeed();
  writeAddress();
  draw();
  const { words, size } = state;
  const list = await loadWordList(words, size);
  // A list asked for earlier can arrive after the one chosen since: its counts are not the ones on the table.
  if (words !== state.words || size !== state.size) return;
  counts = { easy: list.easy.length, answers: list.answers.length, allowed: list.allowed.size };
  release = list.release ?? "";
  await play.newGame({ words: state.words, size: state.size, easy: state.easy, seed: state.seed, daily: state.daily });
  draw();
}

/** What the embed panel was last told the game on the table is. */
let told = "";
function draw() {
  const sizes = WORD_LIST_SIZES[state.words];
  const holder = $("sizes");
  if (holder.dataset.lang !== state.words) {
    holder.dataset.lang = state.words;
    holder.replaceChildren(
      ...sizes.map((size) => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.size = String(size);
        button.addEventListener("click", (event) => {
          letGo(event);
          state.size = size;
          void deal(true);
        });
        return button;
      }),
    );
  }
  for (const button of holder.children) {
    button.textContent = t(isKana() ? "kana" : "letters", { n: button.dataset.size });
    button.setAttribute("aria-pressed", String(Number(button.dataset.size) === state.size));
  }
  for (const button of $("languages").children)
    button.setAttribute("aria-pressed", String(button.dataset.langId === state.words));
  $("easy").setAttribute("aria-pressed", String(state.easy));
  $("daily").setAttribute("aria-pressed", String(state.daily));
  const credit = t(creditKeys[state.words], { release });
  $("credit").textContent = state.daily ? `${t("dailyNote", { day: dayKey(Date.now()) })} ${credit}` : credit;
  $("counts").textContent = counts === null ? "" : t("counts", counts);
  const chosen = { words: state.words, size: state.size, easy: state.easy, daily: state.daily, seed: state.seed };
  if (JSON.stringify(chosen) !== told) {
    told = JSON.stringify(chosen);
    document.dispatchEvent(new CustomEvent("kotoba-demo-game", { detail: chosen }));
  }
  $("cli-code").textContent = state.daily
    ? `npx @johnmorrisdotca/kotoba daily --words ${state.words} --size ${state.size}${state.easy ? " --tier easy" : ""}`
    : `npx @johnmorrisdotca/kotoba lists --words ${state.words}`;
}

if (state.seed === null) state.seed = drawSeed();
play = mountKotoba($("board"), {
  words: state.words,
  size: state.size,
  easy: state.easy,
  seed: state.seed,
  daily: state.daily,
  locale: language.lang,
  // The board sits on the cloth of the page.
  theme: { "--kt-board": "transparent", "--kt-ink": "var(--felt-ink)" },
  // A test may hand the game a stand-in of its own, or none at all (false), so that it does not depend on this one's few words.
  meanings:
    window.kotobaTest === true && "kotobaTestMeanings" in window
      ? typeof window.kotobaTestMeanings === "function"
        ? window.kotobaTestMeanings
        : undefined
      : demoMeanings,
});

for (const button of $("languages").children) {
  button.addEventListener("click", (event) => {
    letGo(event);
    state.words = button.dataset.langId;
    state.size = state.words === "ja" ? 4 : 5;
    void deal(true);
  });
}
$("easy").addEventListener("click", (event) => {
  letGo(event);
  state.easy = !state.easy;
  void deal(true);
});
$("daily").addEventListener("click", (event) => {
  letGo(event);
  state.daily = !state.daily;
  void deal(true);
});
$("new").addEventListener("click", (event) => {
  letGo(event);
  state.daily = false;
  void deal(true);
});

/** Put text on the clipboard and say so on the button for a moment. */
async function copy(button, text, label) {
  let said = t("usingCopied");
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    said = t("usingCopyFailed");
  }
  button.textContent = said;
  button.dataset.said = "true";
  setTimeout(() => {
    button.textContent = t(label);
    delete button.dataset.said;
  }, 1500);
}
$("copy-link").addEventListener("click", () => copy($("copy-link"), location.href, "usingCopyLink"));

// A test may look at the round: only where the page is told it is under test.
if (window.kotobaTest === true)
  window.kotobaState = {
    get hidden() {
      return play.game?.hidden;
    },
    get play() {
      return play;
    },
  };

// The first round is the one `mountKotoba` dealt: the page learns of its list and shows what it chose.
const list = await loadWordList(state.words, state.size);
counts = { easy: list.easy.length, answers: list.answers.length, allowed: list.allowed.size };
release = list.release ?? "";
await play.ready;
writeAddress();
draw();
document.documentElement.dataset.ready = "true";

function docsLink() {
  for (const link of document.querySelectorAll('header a[data-say="pageDocs"]')) {
    link.href = language.lang === "ja" ? "docs/ja/index.html" : "docs/index.html";
  }
}
docsLink();
