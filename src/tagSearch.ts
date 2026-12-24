import { TAGS } from "./tags.ts";

/**
 * An optional filter to apply alongside catalogue search text.
 *
 * @example
 * ```ts
 * import type { TagSearchOptions } from "@johnmorrisdotca/kotoba";
 *
 * const options: TagSearchOptions = { tag: ["food", "nature"] };
 * console.log(options.tag);
 * ```
 */
export type TagSearchOptions = {
  /** Keep rows carrying any of these ids. An empty list matches nothing. */
  readonly tag?: string | readonly string[];
};

function tagText(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .normalize("NFC")
    .replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60))
    .replace(/[-\s]+/g, " ")
    .trim();
}

const tagTerms = TAGS.map(({ id, en, ja, fr, de, reading, search }) => ({
  id,
  terms: new Set([id, en, ja, fr, de, reading, ...Object.values(search).flat()].map(tagText)),
}));

type SearchableRow = { readonly tags?: readonly string[] };

export function searchTagged<Row extends SearchableRow>(
  rows: readonly Row[],
  text: string,
  options: TagSearchOptions,
  names: (row: Row) => readonly string[],
  details: (row: Row) => readonly string[],
): Row[] {
  const filter = typeof options.tag === "string" ? [options.tag] : options.tag;
  const needle = text.normalize("NFC").trim().toLowerCase();
  if (needle === "") {
    return filter === undefined ? [...rows] : rows.filter((row) => row.tags?.some((id) => filter.includes(id)));
  }
  const tagNeedle = tagText(needle);
  const matchingIds = new Set(tagTerms.filter(({ terms }) => terms.has(tagNeedle)).map(({ id }) => id));
  const exact: Row[] = [];
  const partial: Row[] = [];
  const byTag: Row[] = [];
  for (const row of rows) {
    if (filter !== undefined && !row.tags?.some((id) => filter.includes(id))) continue;
    const heads = names(row).map((name) => name.toLowerCase());
    if (heads.includes(needle)) exact.push(row);
    else if ([...heads, ...details(row)].join("\n").toLowerCase().includes(needle)) partial.push(row);
    else if (row.tags?.some((id) => matchingIds.has(id))) byTag.push(row);
  }
  return [...exact, ...partial, ...byTag];
}

/**
 * Counts each tag once per row, including parents. Pass search results to count a filtered set.
 *
 * @param rows The catalogue rows to count, such as all sayings or one search's results.
 * @returns `tags`, the number of rows that hold each tag ID; a tag no row holds has no key.
 *
 * @example
 * ```ts
 * import { catalogueFacets, readSayings } from "@johnmorrisdotca/kotoba";
 * import { JA_PROVERBS } from "@johnmorrisdotca/kotoba/proverbs-ja";
 *
 * console.log(catalogueFacets(readSayings(JA_PROVERBS)).tags.proverb);
 * ```
 */
export function catalogueFacets(rows: readonly SearchableRow[]): { tags: Readonly<Record<string, number>> } {
  const counts = new Map<string, number>();
  for (const row of rows) {
    for (const id of new Set(row.tags)) counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  return { tags: Object.fromEntries(counts) };
}
