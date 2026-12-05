# Kotoba's words, in English and German

Made from `src/strings.ts` by `pnpm docs:make`; a test fails if the two differ, so this list is never out of date.

**The German has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{n}` and the other braces are filled in when shown.
Names that begin `cli` are the command line's; the others are the game's.

| Name | English | German |
| --- | --- | --- |
| `listEn` | English | English |
| `listFr` | Français | Français |
| `listDe` | Deutsch | Deutsch |
| `listJa` | かな | かな |
| `letters` | {n} letters | {n} Buchstaben |
| `kana` | {n} kana | {n} Kana |
| `loading` | Loading the words… | Die Wörter werden geladen … |
| `ready` | Guess the {n}-letter word. Type, then press Enter. | Errate das Wort mit {n} Buchstaben. Tippe es ein und drücke dann Enter. |
| `readyKana` | Guess the {n}-kana word. Type it in romaji, then press Enter. | Errate das Wort mit {n} Kana. Tippe es in Rōmaji ein und drücke dann Enter. |
| `notWord` | That is not in the word list. | Dieses Wort steht nicht in der Liste. |
| `tooShort` | Not enough letters. | Zu wenige Buchstaben. |
| `won` | Found it in {n}! {score} points. | Im {n}. Versuch gefunden! {score} Punkte. |
| `lost` | Out of guesses. The word was {word}. {score} points. | Keine Versuche mehr. Das Wort war {word}. {score} Punkte. |
| `enter` | Enter | Enter |
| `back` | Delete | Löschen |
| `small` | 小 | 小 |
| `mark` | ゛゜ | ゛゜ |
| `legendLetters` | Green: right place. Orange: in the word, elsewhere. Grey: not in the word. | Grün: richtige Stelle. Orange: im Wort, an anderer Stelle. Grau: nicht im Wort. |
| `legendKana` | Green: right place (an arrow if its size or mark is wrong). Orange: elsewhere. Yellow: the same row of the kana table. Grey: none of these. | Grün: richtige Stelle (mit Pfeil, wenn Größe oder Zeichen falsch ist). Orange: an anderer Stelle. Gelb: dieselbe Reihe der Kana-Tabelle. Grau: nichts davon. |
| `markHit` | right place | richtige Stelle |
| `markNear` | elsewhere in the word | an anderer Stelle im Wort |
| `markMiss` | not in the word | nicht im Wort |
| `markKin` | same row of the kana table | dieselbe Reihe der Kana-Tabelle |
| `arrowSize` | wrong size | falsche Größe |
| `arrowTone` | wrong mark | falsches Zeichen |
| `empty` | empty | leer |
| `row` | Guess {n} | Versuch {n} |
| `lostTitle` | Out of guesses. The word was | Keine Versuche mehr. Das Wort war |
| `wonTitle` | Found it in {n}! | Im {n}. Versuch gefunden! |
| `lostNote` | Good try. Now you know this word. | Gut versucht. Jetzt kennst du dieses Wort. |
| `points` | {score} points | {score} Punkte |
| `guideOpen` | Colour guide | Farbenhilfe |
| `guideTitle` | What the colours and arrows mean | Was die Farben und Pfeile bedeuten |
| `guideClose` | Close | Schließen |
| `guideDone` | Got it | Verstanden |
| `guideBoard` | On the board | Auf dem Spielfeld |
| `guideBoardLetters` | Every guess puts a colour on each letter. The colour tells you how that letter fits the hidden word. | Jeder Versuch gibt jedem Buchstaben eine Farbe. Die Farbe zeigt, wie dieser Buchstabe zum gesuchten Wort passt. |
| `guideBoardKana` | Every guess puts a colour on each kana. The colour tells you how that kana fits the hidden word. | Jeder Versuch gibt jedem Kana eine Farbe. Die Farbe zeigt, wie dieses Kana zum gesuchten Wort passt. |
| `guideGreen` | Green | Grün |
| `guideHitLetter` | The letter is right, and it is in the right place. | Der Buchstabe stimmt und steht an der richtigen Stelle. |
| `guideHitKana` | The kana is right, and it is in the right place. | Das Kana stimmt und steht an der richtigen Stelle. |
| `guideOrange` | Orange | Orange |
| `guideNearLetter` | The word has this letter, but in a different place. | Das Wort enthält diesen Buchstaben, aber an einer anderen Stelle. |
| `guideNearKana` | The word has this kana, but in a different place. | Das Wort enthält dieses Kana, aber an einer anderen Stelle. |
| `guideYellow` | Yellow | Gelb |
| `guideKin` | Not this kana, but one from the same row of the kana chart belongs here. If you play か and the word has き there, you get yellow: both are in the K row. | Nicht dieses Kana, aber eines aus derselben Reihe der Kana-Tabelle gehört hierher. Spielst du か und das Wort hat dort き, bekommst du Gelb: Beide stehen in der K-Reihe. |
| `guideGrey` | Grey | Grau |
| `guideMissLetter` | The word does not have this letter at all. | Das Wort enthält diesen Buchstaben überhaupt nicht. |
| `guideMissKana` | The word does not have this kana, and nothing from its row belongs here. | Das Wort enthält dieses Kana nicht, und keines aus seiner Reihe gehört hierher. |
| `guideArrows` | Arrows | Pfeile |
| `guideArrowsLead` | A small arrow on a green or orange kana means the kana is right, but it is not quite the one the word has. It is not found until the arrow is gone. | Ein kleiner Pfeil auf einem grünen oder orangefarbenen Kana heißt: Das Kana ist fast richtig, aber nicht genau das des Wortes. Es gilt erst als gefunden, wenn der Pfeil weg ist. |
| `guideArrowDownName` | Arrow down | Pfeil nach unten |
| `guideArrowDown` | The size is wrong: big つ or small っ. The 小 key changes the size. | Die Größe ist falsch: großes つ oder kleines っ. Die Taste 小 ändert die Größe. |
| `guideArrowUpName` | Arrow up | Pfeil nach oben |
| `guideArrowUp` | The mark is wrong: は, ば or ぱ. The ゛゜ key changes the mark. | Das Zeichen ist falsch: は, ば oder ぱ. Die Taste ゛゜ ändert das Zeichen. |
| `guideArrowBothName` | Both arrows | Beide Pfeile |
| `guideArrowBoth` | The size and the mark are both wrong. | Größe und Zeichen sind beide falsch. |
| `guideKeyboard` | On the keyboard | Auf der Tastatur |
| `guideKeyboardLead` | Each key takes the best colour any of your guesses gave that letter. A white key has not been tried yet. | Jede Taste bekommt die beste Farbe, die einer deiner Versuche diesem Buchstaben gegeben hat. Eine weiße Taste wurde noch nicht probiert. |
| `guideShapes` | Each mark also has a small shape in its corner, so the colour is never the only clue: ● green, ◐ orange, ○ grey, and ≈ yellow in the kana game. | Jede Markierung hat auch eine kleine Form in der Ecke, damit die Farbe nie der einzige Hinweis ist: ● Grün, ◐ Orange, ○ Grau und ≈ Gelb im Kana-Spiel. |
| `guideTap` | Tap a guess to see what its word means. | Tippe auf einen Versuch, um zu sehen, was sein Wort bedeutet. |
| `meaningFor` | {word}: {meaning} | {word}: {meaning} |
| `cliUnknown` | unknown option {part} | unbekannte Option {part} |
| `cliNeeds` | {part} needs a value | {part} braucht einen Wert |
| `cliTryHelp` | Try `kotoba --help`. | Siehe `kotoba --help`. |
| `cliLangBad` | --lang takes en, ja, fr or de | --lang erwartet en, ja, fr oder de |
| `cliNoCommand` | say what to do: check, list, mark, daily or lists | gib einen Befehl an: check, list, mark, daily oder lists |
| `cliCommandBad` | “{part}” is not a command: check, list, mark, daily or lists | „{part}“ ist kein Befehl: check, list, mark, daily oder lists |
| `cliWordsBad` | --words takes en, fr, de or ja | --words erwartet en, fr, de oder ja |
| `cliSizeBad` | --size takes a whole number: {sizes} | --size erwartet eine ganze Zahl: {sizes} |
| `cliTierBad` | --tier takes {tiers} | --tier erwartet {tiers} |
| `cliDayBad` | --date takes a day written YYYY-MM-DD | --date erwartet einen Tag in der Form JJJJ-MM-TT |
| `cliZoneBad` | “{part}” is not a time zone this system knows | „{part}“ ist keine Zeitzone, die dieses System kennt |
| `cliNoWord` | give the word to check | gib das Wort an, das geprüft werden soll |
| `cliNoMarkWords` | give the guess and then the hidden word | gib den Versuch und dann das gesuchte Wort an |
| `cliLengthsDiffer` | the guess has {guess} letters and the hidden word {hidden} | der Versuch hat {guess} Buchstaben und das gesuchte Wort {hidden} |
| `cliNotLetters` | “{part}” is not made of letters of one language's alphabet | „{part}“ besteht nicht aus Buchstaben des Alphabets einer einzigen Sprache |
| `cliNoList` | there is no list of {size} in {words}: {sizes} | es gibt keine Liste mit {size} in {words}: {sizes} |
| `cliCheckHead` | {word}  {words}, {size} | {word}  {words}, {size} |
| `cliMayGuess` | may be guessed | darf geraten werden |
| `cliMayHide` | may be the hidden word | darf das gesuchte Wort sein |
| `cliIsEasy` | an easy word | ein leichtes Wort |
| `cliYes` | yes | ja |
| `cliNo` | no | nein |
| `cliDaily` | {day}  {word} | {day}  {word} |
| `cliListsHead` | List,Size,Easy,Answers,Allowed | Liste,Größe,Leicht,Antworten,Erlaubt |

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

and in German:

```
Aufruf: kotoba <Befehl> [Optionen]

Wortlisten und die Regeln von Wortspielen: Englisch, Französisch, Deutsch und japanische Kana.

  kotoba check crane                    ist es ein Wort, und darf es das gesuchte sein?
  kotoba check さくら                   dasselbe für ein Wort in Kana
  kotoba list --words fr --size 5       die Wörter einer Liste, eines pro Zeile
  kotoba list --size 5 --tier easy      nur die leichten Antworten
  kotoba mark crane react               einen Versuch am gesuchten Wort bewerten
  kotoba daily --words en --size 5      das Wort des Tages, für alle dasselbe
  kotoba lists                          jede Liste und wie viele Wörter sie hat

Optionen:
      --words <en|fr|de|ja>    die Liste: Englisch, Französisch, Deutsch oder japanische Kana (Standard: en)
      --size <n>               Buchstaben oder Kana in einem Wort: 4 bis 6, oder 3 bis 5 für ja (Standard: 5, für ja 4)
      --tier <easy|answers|allowed>
                               list, daily: welche Wörter: die leichten Antworten, alle Antworten oder jedes
                               Wort, das geraten werden darf (Standard: answers; daily nimmt easy oder answers)
      --date <JJJJ-MM-TT>      daily: der Tag (Standard: heute, in UTC)
      --zone <zone>            daily: der heutige Tag nach einer IANA-Zeitzone
  -j, --json                   JSON ausgeben (Format 1)
      --lang <en|ja|fr|de>     Englisch, Japanisch, Französisch oder Deutsch (Standard: die Systemsprache)
  -h, --help                   diese Hilfe
  -v, --version                die Version

check liest die Liste aus dem Wort selbst (Kana ergeben die Liste ja) und die Größe aus seiner Länge.
Exit-Codes: 0 erledigt, 1 das Erfragte trifft nicht zu oder ging nicht (ein Wort, das nicht in
der Liste steht), 2 der Befehl war falsch.
```
