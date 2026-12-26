# Notice: the word lists' licences

The code of this package is under the MIT licence (see [LICENSE](LICENSE)). The word lists in `kotoba_words/data/` are data under their sources' own terms, which travel with them: each file says in its `notice` field where it came from. The texts of the Creative Commons licences and the files of the Electronic Dictionary Research and Development Group (EDRDG) are in [LICENSES/](LICENSES), beside this file in the package's `.dist-info` folder.

| Files | Made from | Terms |
| --- | --- | --- |
| `kotoba_words/data/words-en-*.json`, `kotoba_words/data/pop-guesses-*.json` | SCOWL (http://wordlist.aspell.net/) | SCOWL's permissive notice, below |
| `kotoba_words/data/words-fr-*.json` | Lexique 3.83, ranked by hermitdave's FrequencyWords, checked against Wiktionary | CC BY-SA 4.0 |
| `kotoba_words/data/words-de-*.json` | LanguageTool's german-pos-dict, ranked by hermitdave's FrequencyWords, checked against Wiktionary | CC BY-SA 4.0 |
| `kotoba_words/data/words-ja-*.json`, `kotoba_words/data/shiritori.json` | JMdict, of the EDRDG | CC BY-SA 4.0 and the Group's conditions |
| `kotoba_words/data/idioms.json`, `kotoba_words/data/proverbs.json`, `kotoba_words/data/yojijukugo.json` | JMdict and KANJIDIC2, of the EDRDG | CC BY-SA 4.0 and the Group's conditions |
| `kotoba_words/data/meanings-en-*.json` | Open English WordNet 2025, derived from Princeton WordNet 3.1 | CC BY 4.0 and the WordNet licence, below |
| `kotoba_words/data/pop-answers-*.json`, `kotoba_words/data/tags.json` | this package | MIT |

Nobody named here has reviewed or endorsed this package.

## English meanings: Open English WordNet

The files `meanings-en-4.json`, `-5` and `-6` are made from Open English WordNet 2025 (https://en-word.net/; https://github.com/globalwordnet/english-wordnet, release 2025-edition, read 2026-11-04), which is Copyright the Open English WordNet team, under the Creative Commons Attribution 4.0 International License (https://creativecommons.org/licenses/by/4.0/; its text is in [LICENSES/CC-BY-4.0.txt](LICENSES/CC-BY-4.0.txt)). Its LICENSE.md says it "is derived from Princeton WordNet under the WordNet License and further developed under the Creative Commons Attribution 4.0 International License. You may share and adapt this resource providing attribution is given to both Princeton WordNet and the Open English Wordnet team." Each row is the first definition of a word's commonest entry, cut short, or a regular or irregular form of an entry shown with that entry's line; the choice of rows and the cutting are this package's own work. Words that are not for children are left out.

The Princeton WordNet licence, as the release's `WNDB_License.txt` carries it, says: "Permission to use, copy, modify and distribute this software and database and its documentation for any purpose and without fee or royalty is hereby granted, provided that you agree to comply with the following copyright notice and statements, including the disclaimer, and that the same appear on ALL copies of the software, database and documentation, including modifications that you make for internal use or for distribution." The notice:

> WordNet 3.1 Copyright 2011 by Princeton University. All rights reserved.
>
> THIS SOFTWARE AND DATABASE IS PROVIDED "AS IS" AND PRINCETON UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES, EXPRESS OR
> IMPLIED. BY WAY OF EXAMPLE, BUT NOT LIMITATION, PRINCETON UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES OF
> MERCHANTABILITY OR FITNESS FOR ANY PARTICULAR PURPOSE OR THAT THE USE OF THE LICENSED SOFTWARE, DATABASE OR DOCUMENTATION WILL
> NOT INFRINGE ANY THIRD PARTY PATENTS, COPYRIGHTS, TRADEMARKS OR OTHER RIGHTS.
>
> The name of Princeton University or Princeton may not be used in advertising or publicity pertaining to distribution of the
> software and/or database. Title to copyright in this software, database and any associated documentation shall at all times
> remain with Princeton University and LICENSEE agrees to preserve same.

A page that shows these meanings must carry that notice and the credit, for example at its foot: *Meanings from Open English
WordNet (the Open English WordNet team, CC BY 4.0), derived from Princeton WordNet 3.1 (Copyright 2011 Princeton University;
https://wordnet.princeton.edu/license-and-commercial-use).* Nobody named here has reviewed or endorsed this package.

## English: SCOWL

`words-en-*` and `pop-guesses-*` are made from SCOWL 2020.12.07
(http://wordlist.aspell.net/), English and American spellings. Its notice, which
its licence asks to travel with the lists:

> The collective work is Copyright 2000-2018 by Kevin Atkinson as well
> as any of the copyrights mentioned below:
>
>   Copyright 2000-2018 by Kevin Atkinson
>
>   Permission to use, copy, modify, distribute and sell these word
>   lists, the associated scripts, the output created from the scripts,
>   and its documentation for any purpose is hereby granted without fee,
>   provided that the above copyright notice appears in all copies and
>   that both that copyright notice and this permission notice appear in
>   supporting documentation. Kevin Atkinson makes no representations
>   about the suitability of this array for any purpose. It is provided
>   "as is" without express or implied warranty.

The full notice, with the copyrights of the lists SCOWL is built from, is in
SCOWL's own distribution.

The `words-en-*` files also include selected guesses from the American English dictionary
in [SCOWL's 2026.02.25 speller release](https://github.com/en-wl/wordlist/releases/tag/rel-2026.02.25).
That release carries this notice:

> Copyright 2000-2026 by Kevin Atkinson
>
> Permission to use, copy, modify, distribute, and sell any part of SCOWLv2, or
> word lists created from it, is hereby granted without fee, provided that the
> above copyright notice appears in all copies and that both the above copyright
> notice and this notice appear in supporting documentation. Kevin Atkinson
> makes no representations about the suitability of this database for any
> purpose. It is provided "as is" without express or implied warranty.

## French and German: Creative Commons Attribution-ShareAlike 4.0

`words-fr-*` are derived from Lexique 3.83 (http://www.lexique.org), `words-de-*`
from LanguageTool's german-pos-dict (Morphy and korrekturen.de,
https://github.com/languagetool-org/german-pos-dict). Each is ranked by
hermitdave's FrequencyWords (OpenSubtitles 2018,
https://github.com/hermitdave/FrequencyWords) and checked against Wiktionary
(via https://kaikki.org). They are used under the Creative Commons
Attribution-ShareAlike 4.0 licence
(https://creativecommons.org/licenses/by-sa/4.0/), and these lists are shared
under the same licence.

The licence's text is in [LICENSES/CC-BY-SA-4.0.txt](LICENSES/CC-BY-SA-4.0.txt).

## Japanese: JMdict and KANJIDIC2

The files `words-ja-*`, `idioms.json`, `shiritori.json`, `proverbs.json` and `yojijukugo.json` are derived from JMdict, the Japanese-Multilingual Dictionary, and the `elementary` flag of the idioms, proverbs and compounds from the grades in KANJIDIC2. Both are the property of the Electronic Dictionary Research and Development Group (https://www.edrdg.org/) and are used under the Creative Commons Attribution-ShareAlike 4.0 licence (https://creativecommons.org/licenses/by-sa/4.0/) and the Group's conditions (https://www.edrdg.org/edrdg/licence.html, read 2026-10-31). The lists are shared under the same licence, and copyright in the files remains the Group's. The release each list was made from is in its `release` field.

The idioms of kind `idiom` are the entries JMdict itself marks idiomatic; those of kind `expression`, and the choice of which words the shiritori list holds, are this package's own selection, and JMdict's editors did not make them. The proverbs and four-character compounds are the entries JMdict marks as such; an entry is left out when JMdict marks any sense vulgar, X-rated, sensitive or derogatory, or any gloss of it names sex or the sex trade.

What the Group's conditions ask, and where this package does it:

- **Acknowledge the source** in the documentation and the site of whatever uses the files: this file, the README's licence section and the `notice` field of each data file do. A page that shows these words must say so on that screen, for example at its foot: *Words from JMdict, the property of the Electronic Dictionary Research and Development Group, used under the Group's licence (https://www.edrdg.org/edrdg/licence.html).*
- **Provide copies of the documentation and licence files** (the licence, section 3, for software packages): shipped in the package, unchanged, in [LICENSES/EDRDG/](LICENSES/EDRDG): `licence.html`, `jmdict_doc.html` (the JMdict documentation), `JMdict-DTD.xml` (the DTD at the head of JMdict_e) and `kanjidic_doc.html` (KANJIDIC2).
- **Share alike**: the lists are CC BY-SA 4.0. Code that merely imports them is not changed by that and stays under its own licence.
- **Keep it current.** The Group asks for a procedure for updating its files regularly, and a program built on them should take the newest release of this package. A workflow in the repository (https://github.com/johnmorrisdotca/kotoba/blob/main/.github/workflows/jmdict-refresh.yml) rebuilds the kana lists every month. When data changes it is landed by hand and released, and this package's tests fail until its version records the new data. The phrase lists are rebuilt by hand.

## What that asks of a project that uses this package

- Keep this file with the package, and where your project lists its credits, credit SCOWL, Lexique, LanguageTool, hermitdave's FrequencyWords, Wiktionary, Open English WordNet, Princeton WordNet, and JMdict, KANJIDIC2 and the EDRDG, for the lists you use.
- The French, German and Japanese lists are share-alike. If you copy one, change it, or make a list of your own from it, and pass that on, it stays under CC BY-SA 4.0 and says where it came from. The code stays MIT.

This is a description, not legal advice; the licences themselves are what hold.
