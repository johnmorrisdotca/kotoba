#!/usr/bin/env node
/**
 * Writes the demo's French and German definitions from XMLittré and OdeNet entries.
 *
 *   curl -fL -o littre.tar.gz https://bitbucket.org/Mytskine/xmlittre-data/get/b44d144d12a153799e2c8f357ea91b049f8d83e2.tar.gz
 *   tar xzf littre.tar.gz
 *   curl -fL -o odenet.xml https://raw.githubusercontent.com/hdaSprachtechnologie/odenet/v1.4/odenet/wordnet/deWordNet.xml
 *   node scripts/word-meanings-demo.ts Mytskine-xmlittre-data-b44d144d12a1 odenet.xml
 *
 * XMLittré by François Gannaz (CC BY-SA 3.0) transcribes Émile Littré's dictionary.
 * OdeNet 1.4 by Melanie Siegel and Francis Bond (CC BY-SA 4.0) supplies the German definitions.
 * See NOTICE.md. The senses are picked by hand from words in the boards' answer pools; no native speaker has checked them.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DE_WORDS } from "../src/lists/words-de.data.ts";
import { FR_WORDS } from "../src/lists/words-fr.data.ts";

const [littre, odenet] = process.argv.slice(2);
if (!littre || !odenet) {
  console.error("Usage: node scripts/word-meanings-demo.ts <XMLittré directory> <OdeNet XML>");
  process.exit(1);
}

// The headword as written in Littré, with his sense number where one is present.
const FRENCH = `
achat agile agneau aimer angle appel argent bague bain balai balle.1 barbe.1 barque berge.1 biche.1 blanc.2
boule.1 bout.1 braise brume butte cage calme.1 canal cause cave.1 cerise champ.1 chute cime clou coller
coupe.1 cuire date dessin doute dune faim ferme.1 figue fiole flacon fosse fuite geler glace gland globe
gomme goutte.1 grain griffe.1 grotte grue.1 hiver houle.1 indice ivoire jardin jaune jouet juste.1 lame
laver lettre linge livre.1 logis lune manche.1 mare masse matin meule.1 mince nage nappe noix oiseau.1 olive
ombre.1 oncle onde orage orange outil paille palais.1 patrie pause pelle pelote pente perche.1 piste
plaine plan.2 plat.2 pluie poids poil poire pomme poule prise proue prune puits quart.2 queue.1 raie.3 raisin
rayon.1 recoin reflet renard.1 repas requin reste rive roche.1 rocher.1 rond.2 rose.2 roseau rouge.1 ruche
ruelle salle sapin satin soie.1 soin soleil sous taie tante tapis tasse terre toile trace triage tuile
utile valse vente vide vitre voile.1 voler.1 maison école
`
  .trim()
  .split(/\s+/u);

// The board spelling and the chosen OdeNet synset, without the common "odenet-" prefix.
const GERMAN = `
ampel:3119-n arena:11583-n asche:4684-n atem:8115-n atlas:3759-n auge:11879-n bahn:627-n bank:289-n
bauch:7459-n bett:3375-n birne:20600-n blau:12731-a blech:6391-n blume:11634-n boden:7779-n
bogen:7578-n boot:4118-n bote:10350-n bruder:13668-n dame:9949-n datum:12187-n diele:9619-n
dorf:12331-n duft:4443-n erde:16888-n fahne:3059-n feuer:9765-n flug:4218-n foto:4634-n
gabel:20275-n gelb:36212-a geld:7349-n grube:702-n grün:36214-a haus:11177-n
haube:3314-n haut:10457-n hemd:11261-n himmel:8397-n hütte:19357-n imker:6229-n jahr:11202-n
juwel:9085-n kakao:11546-n kalb:11757-n kanal:11121-n kanne:2975-n karte:10259-n kerze:11736-n
kette:287-n kirche:16246-n kochen:11361-v krug:28392-n kugel:27064-n kunst:34226-n lampe:21494-n
leise:15366-a lohn:497-n mitte:1129-n mond:11893-n mühle:2086-n nacht:362241-n netz:339-n
ofen:7957-n paket:9369-n pause:31779-n pelz:4021-n preis:9595-n puppe:34791-n quelle:29813-n
rasen:1313-n regel:8606-n regen:14243-n rohr:7530-n rose:362229-n ruhe:9138-n sahne:23010-n
salz:12109-n seife:362231-n sirup:11956-n sohle:7934-n sonne:12516-n spatz:5774-n stein:16924-n
stift:30832-n stufe:6695-n stuhl:49-n tafel:1877-n taste:9174-n teich:5674-n text:13940-n
thema:4803-n ufer:7186-n vater:8630-n vers:1579-n vulkan:11538-n wald:7185-n wange:9004-n
werk:12463-n wirt:17414-n wolle:12136-n zeit:11078-n ziel:1135-n
`
  .trim()
  .split(/\s+/u);

const MAX_LENGTH = 85;
const decode = (text: string) =>
  text
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'")
    .replaceAll("&amp;", "&");

const frenchEntries = new Map<string, string>();
const wantedFrench = new Set(FRENCH);
for (const file of readdirSync(littre).filter((name) => /^[a-z]\.xml$/u.test(name))) {
  const xml = readFileSync(join(littre, file), "utf8");
  for (const [, term, attributes, body] of xml.matchAll(/<entree terme="([^"]+)"([^>]*)>([\s\S]*?)<\/entree>/gu)) {
    const sense = /\bsens="([^"]+)"/u.exec(attributes)?.[1];
    const key = sense ? `${term.toLowerCase()}.${sense}` : term.toLowerCase();
    if (!wantedFrench.has(key) || /\bsupplement=/u.test(attributes)) continue;
    const text = /<corps>\s*<variante(?: [^>]+)?>([^<]+)/u.exec(body)?.[1];
    if (text === undefined || frenchEntries.has(key)) throw new Error(`Check XMLittré entry: ${key}`);
    // Read the opening plain sentence, before examples, quotations and notes.
    frenchEntries.set(
      key,
      decode(text)
        .trim()
        .split(/[.;](?:\s|$)/u, 1)[0],
    );
  }
}

const germanXml = readFileSync(odenet, "utf8");
const wantedGerman = new Map(GERMAN.map((pick) => pick.split(":") as [string, string]));
const germanDefinitions = new Map<string, string>();
for (const [, id, definition] of germanXml.matchAll(
  /<Synset id="odenet-([^"]+)"[^>]*>\s*<Definition>([^<]+)<\/Definition>/gu,
)) {
  germanDefinitions.set(id, decode(definition).split(";", 1)[0]);
}
const germanEntries = new Map<string, string | undefined>();
for (const [, lemma, body] of germanXml.matchAll(
  /<LexicalEntry id="[^"]*"[^>]*>\s*<Lemma writtenForm="([^"]+)"[^>]*?\/>([\s\S]*?)<\/LexicalEntry>/gu,
)) {
  const word = lemma.toLowerCase();
  const id = wantedGerman.get(word);
  if (id === undefined) continue;
  const senses = [...body.matchAll(/<Sense [^>]*synset="odenet-([^"]+)"/gu)].map((sense) => sense[1]);
  if (senses.includes(id)) germanEntries.set(word, germanDefinitions.get(id));
}

for (const [language, data, picks, entries, notice] of [
  [
    "fr",
    FR_WORDS,
    FRENCH,
    frenchEntries,
    "# Émile Littré, Dictionnaire de la langue française, via François Gannaz's XMLittré (https://www.littre.org/).\n# Drawn from https://bitbucket.org/Mytskine/xmlittre-data/commit/b44d144d12a153799e2c8f357ea91b049f8d83e2\n# Selected extracts under CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/).",
  ],
  [
    "de",
    DE_WORDS,
    [...wantedGerman.keys()],
    germanEntries,
    `# Melanie Siegel and Francis Bond, OdeNet 1.4 (https://github.com/hdaSprachtechnologie/odenet/tree/v1.4).
# Selected extracts under CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/).
# OdeNet draws on OpenThesaurus (https://www.openthesaurus.de/about/download, CC BY-SA 4.0)
# and Princeton WordNet (https://wordnet.princeton.edu/license-and-commercial-use).
#
# WordNet 3.0 Copyright 2006 by Princeton University. All rights reserved.
#
# THIS SOFTWARE AND DATABASE IS PROVIDED "AS IS" AND PRINCETON UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES, EXPRESS OR
# IMPLIED. BY WAY OF EXAMPLE, BUT NOT LIMITATION, PRINCETON UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES OF
# MERCHANTABILITY OR FITNESS FOR ANY PARTICULAR PURPOSE OR THAT THE USE OF THE LICENSED SOFTWARE, DATABASE OR DOCUMENTATION WILL
# NOT INFRINGE ANY THIRD PARTY PATENTS, COPYRIGHTS, TRADEMARKS OR OTHER RIGHTS.
#
# The name of Princeton University or Princeton may not be used in advertising or publicity pertaining to distribution of the
# software and/or database. Title to copyright in this software, database and any associated documentation shall at all times
# remain with Princeton University and LICENSEE agrees to preserve same.`,
  ],
] as const) {
  const answers = new Set(Object.values(data).flatMap((list) => list.answers.trim().split(/\s+/u)));
  const rows = new Map();
  for (const pick of picks) {
    const word = pick
      .split(".")[0]
      .normalize("NFD")
      .replace(/\p{Mark}/gu, "");
    const key = language === "fr" ? word : pick;
    const line = entries.get(pick)?.trim().replaceAll(/\s+/gu, " ");
    if (!line || line.length > MAX_LENGTH || /[<>&]/u.test(line))
      throw new Error(`Check ${language} definition: ${pick}`);
    if (!answers.has(key) || rows.has(key)) throw new Error(`Check ${language} answer: ${key}`);
    rows.set(key, line);
  }
  const lines = [...rows].sort().map(([word, line]) => `${word}\t${line}`);
  writeFileSync(
    `demo/meanings-${language}.tsv`,
    `# Generated by scripts/word-meanings-demo.mjs.\n${notice}\n${lines.join("\n")}\n`,
  );
  console.log(`${language}: ${lines.length} definitions`);
}
