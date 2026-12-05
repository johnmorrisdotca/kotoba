# Kotoba's words, in English and French

Made from `src/strings.ts` by `pnpm docs:make`; a test fails if the two differ, so this list is never out of date.

**The French has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{n}` and the other braces are filled in when shown.
Names that begin `cli` are the command line's; the others are the game's.

| Name | English | French |
| --- | --- | --- |
| `listEn` | English | English |
| `listFr` | Français | Français |
| `listDe` | Deutsch | Deutsch |
| `listJa` | かな | かな |
| `letters` | {n} letters | {n} lettres |
| `kana` | {n} kana | {n} kana |
| `loading` | Loading the words… | Chargement des mots… |
| `ready` | Guess the {n}-letter word. Type, then press Enter. | Trouvez le mot de {n} lettres. Tapez-le, puis appuyez sur Entrée. |
| `readyKana` | Guess the {n}-kana word. Type it in romaji, then press Enter. | Trouvez le mot de {n} kana. Tapez-le en rōmaji, puis appuyez sur Entrée. |
| `notWord` | That is not in the word list. | Ce mot n’est pas dans la liste. |
| `tooShort` | Not enough letters. | Il manque des lettres. |
| `won` | Found it in {n}! {score} points. | Trouvé à l’essai {n}! {score} points. |
| `lost` | Out of guesses. The word was {word}. {score} points. | Plus d’essais. Le mot était {word}. {score} points. |
| `enter` | Enter | Entrée |
| `back` | Delete | Effacer |
| `small` | 小 | 小 |
| `mark` | ゛゜ | ゛゜ |
| `legendLetters` | Green: right place. Orange: in the word, elsewhere. Grey: not in the word. | Vert : bonne place. Orange : dans le mot, ailleurs. Gris : absent du mot. |
| `legendKana` | Green: right place (an arrow if its size or mark is wrong). Orange: elsewhere. Yellow: the same row of the kana table. Grey: none of these. | Vert : bonne place (avec une flèche si la taille ou le signe est faux). Orange : ailleurs. Jaune : même rangée du tableau des kana. Gris : rien de tout cela. |
| `markHit` | right place | bonne place |
| `markNear` | elsewhere in the word | ailleurs dans le mot |
| `markMiss` | not in the word | absent du mot |
| `markKin` | same row of the kana table | même rangée du tableau des kana |
| `arrowSize` | wrong size | mauvaise taille |
| `arrowTone` | wrong mark | mauvais signe |
| `empty` | empty | vide |
| `row` | Guess {n} | Essai {n} |
| `lostTitle` | Out of guesses. The word was | Plus d’essais. Le mot était |
| `wonTitle` | Found it in {n}! | Trouvé à l’essai {n}! |
| `lostNote` | Good try. Now you know this word. | Bien essayé. Maintenant, vous connaissez ce mot. |
| `points` | {score} points | {score} points |
| `guideOpen` | Colour guide | Guide des couleurs |
| `guideTitle` | What the colours and arrows mean | Ce que veulent dire les couleurs et les flèches |
| `guideClose` | Close | Fermer |
| `guideDone` | Got it | Compris |
| `guideBoard` | On the board | Sur la grille |
| `guideBoardLetters` | Every guess puts a colour on each letter. The colour tells you how that letter fits the hidden word. | Chaque essai donne une couleur à chaque lettre. La couleur dit comment cette lettre s’accorde avec le mot caché. |
| `guideBoardKana` | Every guess puts a colour on each kana. The colour tells you how that kana fits the hidden word. | Chaque essai donne une couleur à chaque kana. La couleur dit comment ce kana s’accorde avec le mot caché. |
| `guideGreen` | Green | Vert |
| `guideHitLetter` | The letter is right, and it is in the right place. | La lettre est la bonne, et elle est à la bonne place. |
| `guideHitKana` | The kana is right, and it is in the right place. | Le kana est le bon, et il est à la bonne place. |
| `guideOrange` | Orange | Orange |
| `guideNearLetter` | The word has this letter, but in a different place. | Le mot contient cette lettre, mais à une autre place. |
| `guideNearKana` | The word has this kana, but in a different place. | Le mot contient ce kana, mais à une autre place. |
| `guideYellow` | Yellow | Jaune |
| `guideKin` | Not this kana, but one from the same row of the kana chart belongs here. If you play か and the word has き there, you get yellow: both are in the K row. | Ce n’est pas ce kana, mais un kana de la même rangée du tableau va ici. Si vous jouez か et que le mot a き à cet endroit, vous obtenez du jaune : les deux sont dans la rangée K. |
| `guideGrey` | Grey | Gris |
| `guideMissLetter` | The word does not have this letter at all. | Le mot ne contient pas du tout cette lettre. |
| `guideMissKana` | The word does not have this kana, and nothing from its row belongs here. | Le mot ne contient pas ce kana, et aucun kana de sa rangée ne va ici. |
| `guideArrows` | Arrows | Flèches |
| `guideArrowsLead` | A small arrow on a green or orange kana means the kana is right, but it is not quite the one the word has. It is not found until the arrow is gone. | Une petite flèche sur un kana vert ou orange veut dire que le kana est presque le bon, mais pas tout à fait celui du mot. Il n’est trouvé que lorsque la flèche disparaît. |
| `guideArrowDownName` | Arrow down | Flèche vers le bas |
| `guideArrowDown` | The size is wrong: big つ or small っ. The 小 key changes the size. | La taille est fausse : grand つ ou petit っ. La touche 小 change la taille. |
| `guideArrowUpName` | Arrow up | Flèche vers le haut |
| `guideArrowUp` | The mark is wrong: は, ば or ぱ. The ゛゜ key changes the mark. | Le signe est faux : は, ば ou ぱ. La touche ゛゜ change le signe. |
| `guideArrowBothName` | Both arrows | Les deux flèches |
| `guideArrowBoth` | The size and the mark are both wrong. | La taille et le signe sont tous les deux faux. |
| `guideKeyboard` | On the keyboard | Sur le clavier |
| `guideKeyboardLead` | Each key takes the best colour any of your guesses gave that letter. A white key has not been tried yet. | Chaque touche prend la meilleure couleur que vos essais ont donnée à cette lettre. Une touche blanche n’a pas encore été essayée. |
| `guideShapes` | Each mark also has a small shape in its corner, so the colour is never the only clue: ● green, ◐ orange, ○ grey, and ≈ yellow in the kana game. | Chaque marque a aussi une petite forme dans son coin, pour que la couleur ne soit jamais le seul indice : ● vert, ◐ orange, ○ gris, et ≈ jaune dans le jeu des kana. |
| `guideTap` | Tap a guess to see what its word means. | Touchez un essai pour voir ce que veut dire son mot. |
| `meaningFor` | {word}: {meaning} | {word} : {meaning} |
| `cliUnknown` | unknown option {part} | option inconnue {part} |
| `cliNeeds` | {part} needs a value | {part} demande une valeur |
| `cliTryHelp` | Try `kotoba --help`. | Essayez `kotoba --help`. |
| `cliLangBad` | --lang takes en, ja, fr or de | --lang accepte en, ja, fr ou de |
| `cliNoCommand` | say what to do: check, list, mark, daily or lists | indiquez une commande : check, list, mark, daily ou lists |
| `cliCommandBad` | “{part}” is not a command: check, list, mark, daily or lists | « {part} » n’est pas une commande : check, list, mark, daily ou lists |
| `cliWordsBad` | --words takes en, fr, de or ja | --words accepte en, fr, de ou ja |
| `cliSizeBad` | --size takes a whole number: {sizes} | --size accepte un nombre entier : {sizes} |
| `cliTierBad` | --tier takes {tiers} | --tier accepte {tiers} |
| `cliDayBad` | --date takes a day written YYYY-MM-DD | --date accepte un jour écrit AAAA-MM-JJ |
| `cliZoneBad` | “{part}” is not a time zone this system knows | « {part} » n’est pas un fuseau horaire que ce système connaît |
| `cliNoWord` | give the word to check | donnez le mot à vérifier |
| `cliNoMarkWords` | give the guess and then the hidden word | donnez l’essai, puis le mot caché |
| `cliLengthsDiffer` | the guess has {guess} letters and the hidden word {hidden} | l’essai a {guess} lettres et le mot caché {hidden} |
| `cliNotLetters` | “{part}” is not made of letters of one language's alphabet | « {part} » n’est pas fait des lettres de l’alphabet d’une seule langue |
| `cliNoList` | there is no list of {size} in {words}: {sizes} | il n’y a pas de liste de {size} en {words} : {sizes} |
| `cliCheckHead` | {word}  {words}, {size} | {word}  {words}, {size} |
| `cliMayGuess` | may be guessed | permis comme essai |
| `cliMayHide` | may be the hidden word | peut être le mot caché |
| `cliIsEasy` | an easy word | un mot facile |
| `cliYes` | yes | oui |
| `cliNo` | no | non |
| `cliDaily` | {day}  {word} | {day}  {word} |
| `cliListsHead` | List,Size,Easy,Answers,Allowed | Liste,Taille,Faciles,Réponses,Permis |

## The command line's help

`cliUsage`, in English:

```
Usage: kotoba <command> [options]

Word lists and the rules of word games: English, French, German and Japanese kana.

  kotoba check crane                    is it a word, and may it be the hidden one?
  kotoba check さくら                   the same for a word in kana
  kotoba list --words fr --size 5       the words of a list, one to a line
  kotoba list --size 5 --tier easy      only the easy answers
  kotoba mark crane react               mark a guess against the hidden word
  kotoba daily --words en --size 5      the word of the day, the same for everybody
  kotoba lists                          every list, and how many words it holds

Options:
      --words <en|fr|de|ja>    the list: English, French, German or Japanese kana (en unless said)
      --size <n>               letters or kana in a word: 4 to 6, or 3 to 5 for ja (5, or 4 for ja, unless said)
      --tier <easy|answers|allowed>
                               list, daily: which words: the easy answers, every answer, or every word
                               that may be guessed (answers unless said; daily takes easy or answers)
      --date <YYYY-MM-DD>      daily: the day (today, in UTC, unless said)
      --zone <zone>            daily: today by an IANA time zone's midnight
  -j, --json                   print JSON (format 1)
      --lang <en|ja|fr|de>     English, Japanese, French or German (default: your system's)
  -h, --help                   this help
  -v, --version                the version

check reads the list from the word itself (kana make it ja) and the size from its length.
Exit codes: 0 done, 1 what was asked for is not so or could not be done (a word that is not in
the list), 2 the command was wrong.
```

and in French:

```
Utilisation : kotoba <commande> [options]

Listes de mots et règles de jeux de mots : anglais, français, allemand et kana japonais.

  kotoba check crane                    est-ce un mot, et peut-il être le mot caché?
  kotoba check さくら                   la même chose pour un mot en kana
  kotoba list --words fr --size 5       les mots d’une liste, un par ligne
  kotoba list --size 5 --tier easy      seulement les réponses faciles
  kotoba mark crane react               noter un essai par rapport au mot caché
  kotoba daily --words en --size 5      le mot du jour, le même pour tout le monde
  kotoba lists                          chaque liste, et combien de mots elle contient

Options :
      --words <en|fr|de|ja>    la liste : anglais, français, allemand ou kana japonais (par défaut : en)
      --size <n>               lettres ou kana dans un mot : 4 à 6, ou 3 à 5 pour ja (par défaut : 5, ou 4 pour ja)
      --tier <easy|answers|allowed>
                               list, daily : quels mots : les réponses faciles, toutes les réponses, ou tous
                               les mots permis comme essai (par défaut : answers; daily accepte easy ou answers)
      --date <AAAA-MM-JJ>      daily : le jour (par défaut : aujourd’hui, en UTC)
      --zone <zone>            daily : aujourd’hui selon le minuit d’un fuseau horaire IANA
  -j, --json                   afficher du JSON (format 1)
      --lang <en|ja|fr|de>     anglais, japonais, français ou allemand (par défaut : celle du système)
  -h, --help                   cette aide
  -v, --version                la version

check déduit la liste du mot lui-même (des kana donnent ja) et la taille de sa longueur.
Codes de sortie : 0 fait, 1 ce qui est demandé n’est pas vrai ou n’a pas pu être fait (un mot qui
n’est pas dans la liste), 2 commande incorrecte.
```
