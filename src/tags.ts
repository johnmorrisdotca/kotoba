type Locale = "en" | "ja" | "fr" | "de";

/**
 * A catalogue tag in English, Japanese, French and German.
 *
 * @example
 * ```ts
 * import { TAGS, type KotobaTag } from "@johnmorrisdotca/kotoba";
 *
 * const tag: KotobaTag | undefined = TAGS.find((one) => one.id === "food");
 * console.log(tag?.en);
 * ```
 */
export type KotobaTag = {
  /** The stable id used by catalogue rows and tag filters. */
  readonly id: string;
  readonly en: string;
  readonly ja: string;
  readonly fr: string;
  readonly de: string;
  /** The Japanese name in hiragana. */
  readonly reading: string;
  /** A broader tag also carried by every row with this tag. */
  readonly parent?: string;
  /** Other search spellings and names, by language. */
  readonly search: Readonly<Record<Locale, readonly string[]>>;
};

/**
 * The kinds and topics used by the phrase and enriched word catalogues.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/kotoba";
 *
 * console.log(TAGS.map((tag) => tag.en));
 * ```
 */
export const TAGS: readonly KotobaTag[] = [
  {
    id: "word",
    en: "Word",
    ja: "言葉",
    reading: "ことば",
    fr: "Mot",
    de: "Wort",
    search: { en: ["words"], ja: ["語", "ご"], fr: ["mots"], de: ["Wörter", "Woerter"] },
  },
  {
    id: "noun",
    en: "Noun",
    ja: "名詞",
    reading: "めいし",
    fr: "Nom",
    de: "Substantiv",
    parent: "word",
    search: { en: ["nouns"], ja: ["メイシ"], fr: ["noms", "substantif"], de: ["Substantive", "Nomen"] },
  },
  {
    id: "idiom",
    en: "Idiom",
    ja: "慣用句",
    reading: "かんようく",
    fr: "Locution idiomatique",
    de: "Redewendung",
    search: { en: ["idioms"], ja: ["言い回し", "いいまわし"], fr: ["expressions idiomatiques"], de: ["Redewendungen"] },
  },
  {
    id: "expression",
    en: "Set expression",
    ja: "決まった言い方",
    reading: "きまったいいかた",
    fr: "Expression figée",
    de: "Fester Ausdruck",
    search: {
      en: ["expressions", "set phrase"],
      ja: ["決まり文句", "きまりもんく"],
      fr: ["expressions figées"],
      de: ["feste Ausdrücke"],
    },
  },
  {
    id: "proverb",
    en: "Proverb",
    ja: "ことわざ",
    reading: "ことわざ",
    fr: "Proverbe",
    de: "Sprichwort",
    search: {
      en: ["proverbs", "sayings"],
      ja: ["諺"],
      fr: ["proverbes", "dictons"],
      de: ["Sprichwörter", "Sprichwoerter"],
    },
  },
  {
    id: "four-character-compound",
    en: "Four-character compound",
    ja: "四字熟語",
    reading: "よじじゅくご",
    fr: "Expression à quatre caractères",
    de: "Vierzeichenwort",
    search: {
      en: ["four-character compounds", "yojijukugo"],
      ja: ["ヨジジュクゴ"],
      fr: ["expressions à quatre caractères"],
      de: ["Vierzeichenwörter"],
    },
  },
  {
    id: "person",
    en: "Person",
    ja: "人",
    reading: "ひと",
    fr: "Personne",
    de: "Person",
    search: {
      en: ["people", "people words"],
      ja: ["人物", "じんぶつ"],
      fr: ["personnes", "gens"],
      de: ["Personen", "Menschen"],
    },
  },
  {
    id: "place",
    en: "Place",
    ja: "場所",
    reading: "ばしょ",
    fr: "Lieu",
    de: "Ort",
    search: {
      en: ["places", "place words"],
      ja: ["土地", "とち"],
      fr: ["lieux", "endroits"],
      de: ["Orte", "Ortsnamen"],
    },
  },
  {
    id: "animal",
    en: "Animal",
    ja: "動物",
    reading: "どうぶつ",
    fr: "Animal",
    de: "Tier",
    parent: "nature",
    search: { en: ["animals", "animal words"], ja: ["生き物", "いきもの"], fr: ["animaux"], de: ["Tiere", "Tierwort"] },
  },
  {
    id: "food",
    en: "Food",
    ja: "食べ物",
    reading: "たべもの",
    fr: "Aliment",
    de: "Lebensmittel",
    search: {
      en: ["foods", "food words", "food and drink"],
      ja: ["料理", "りょうり"],
      fr: ["aliments", "nourriture"],
      de: ["Essen", "Speisen"],
    },
  },
  {
    id: "nature",
    en: "Nature",
    ja: "自然",
    reading: "しぜん",
    fr: "Nature",
    de: "Natur",
    search: {
      en: ["natural world", "nature words"],
      ja: ["自然界", "しぜんかい"],
      fr: ["monde naturel"],
      de: ["Naturwelt"],
    },
  },
  {
    id: "work",
    en: "Work",
    ja: "仕事",
    reading: "しごと",
    fr: "Travail",
    de: "Arbeit",
    search: { en: ["jobs", "work words"], ja: ["働くこと", "はたらくこと"], fr: ["métiers"], de: ["Berufe"] },
  },
  {
    id: "friendship",
    en: "Friendship",
    ja: "友情",
    reading: "ゆうじょう",
    fr: "Amitié",
    de: "Freundschaft",
    search: {
      en: ["friends", "friendship sayings"],
      ja: ["友達", "ともだち"],
      fr: ["amis", "amitiés"],
      de: ["Freunde", "Freundschaften"],
    },
  },
  {
    id: "caution",
    en: "Caution",
    ja: "用心",
    reading: "ようじん",
    fr: "Prudence",
    de: "Vorsicht",
    search: {
      en: ["warnings", "cautionary sayings"],
      ja: ["注意", "ちゅうい"],
      fr: ["mises en garde"],
      de: ["Warnungen", "Vorsichtssprüche"],
    },
  },
  {
    id: "perseverance",
    en: "Perseverance",
    ja: "粘り強さ",
    reading: "ねばりづよさ",
    fr: "Persévérance",
    de: "Ausdauer",
    search: {
      en: ["persistence", "perseverance sayings"],
      ja: ["あきらめない", "辛抱", "しんぼう"],
      fr: ["ténacité"],
      de: ["Beharrlichkeit", "Durchhaltevermögen"],
    },
  },
  {
    id: "humour",
    en: "Humour",
    ja: "ユーモア",
    reading: "ゆーもあ",
    fr: "Humour",
    de: "Humor",
    search: { en: ["humor", "comedy"], ja: ["おかしさ"], fr: ["comique"], de: ["Komik"] },
  },
];

/**
 * A catalogue row with its sorted, unique tag ids, including parent tags.
 *
 * @example
 * ```ts
 * import type { TaggedKotobaRow } from "@johnmorrisdotca/kotoba";
 *
 * const row: TaggedKotobaRow<{ word: string }> = { word: "pizza", tags: ["food", "word"] };
 * console.log(row.tags);
 * ```
 */
export type TaggedKotobaRow<Row> = Row & { readonly tags: readonly string[] };

const parents = new Map(TAGS.map(({ id, parent }) => [id, parent]));

export function tagsWithParents(...ids: readonly string[]): readonly string[] {
  const tags = new Set<string>();
  for (const id of ids) {
    for (let next: string | undefined = id; next !== undefined && !tags.has(next); next = parents.get(next)) {
      tags.add(next);
    }
  }
  return [...tags].sort();
}
