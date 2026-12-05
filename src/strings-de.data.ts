import type { KotobaStrings } from "./strings.ts";

/** Kotoba's words in German: the same names as the English table in `strings.ts`. */
export const DE: KotobaStrings = {
  listEn: "English",
  listFr: "Français",
  listDe: "Deutsch",
  listJa: "かな",
  letters: "{n} Buchstaben",
  kana: "{n} Kana",
  loading: "Die Wörter werden geladen …",
  ready: "Errate das Wort mit {n} Buchstaben. Tippe es ein und drücke dann Enter.",
  readyKana: "Errate das Wort mit {n} Kana. Tippe es in Rōmaji ein und drücke dann Enter.",
  notWord: "Dieses Wort steht nicht in der Liste.",
  tooShort: "Zu wenige Buchstaben.",
  won: "Im {n}. Versuch gefunden! {score} Punkte.",
  lost: "Keine Versuche mehr. Das Wort war {word}. {score} Punkte.",
  enter: "Enter",
  back: "Löschen",
  small: "小",
  mark: "゛゜",
  legendLetters: "Grün: richtige Stelle. Orange: im Wort, an anderer Stelle. Grau: nicht im Wort.",
  legendKana:
    "Grün: richtige Stelle (mit Pfeil, wenn Größe oder Zeichen falsch ist). Orange: an anderer Stelle. Gelb: dieselbe Reihe der Kana-Tabelle. Grau: nichts davon.",
  markHit: "richtige Stelle",
  markNear: "an anderer Stelle im Wort",
  markMiss: "nicht im Wort",
  markKin: "dieselbe Reihe der Kana-Tabelle",
  arrowSize: "falsche Größe",
  arrowTone: "falsches Zeichen",
  empty: "leer",
  row: "Versuch {n}",
  lostTitle: "Keine Versuche mehr. Das Wort war",
  wonTitle: "Im {n}. Versuch gefunden!",
  lostNote: "Gut versucht. Jetzt kennst du dieses Wort.",
  points: "{score} Punkte",
  guideOpen: "Farbenhilfe",
  guideTitle: "Was die Farben und Pfeile bedeuten",
  guideClose: "Schließen",
  guideDone: "Verstanden",
  guideBoard: "Auf dem Spielfeld",
  guideBoardLetters:
    "Jeder Versuch gibt jedem Buchstaben eine Farbe. Die Farbe zeigt, wie dieser Buchstabe zum gesuchten Wort passt.",
  guideBoardKana:
    "Jeder Versuch gibt jedem Kana eine Farbe. Die Farbe zeigt, wie dieses Kana zum gesuchten Wort passt.",
  guideGreen: "Grün",
  guideHitLetter: "Der Buchstabe stimmt und steht an der richtigen Stelle.",
  guideHitKana: "Das Kana stimmt und steht an der richtigen Stelle.",
  guideOrange: "Orange",
  guideNearLetter: "Das Wort enthält diesen Buchstaben, aber an einer anderen Stelle.",
  guideNearKana: "Das Wort enthält dieses Kana, aber an einer anderen Stelle.",
  guideYellow: "Gelb",
  guideKin:
    "Nicht dieses Kana, aber eines aus derselben Reihe der Kana-Tabelle gehört hierher. Spielst du か und das Wort hat dort き, bekommst du Gelb: Beide stehen in der K-Reihe.",
  guideGrey: "Grau",
  guideMissLetter: "Das Wort enthält diesen Buchstaben überhaupt nicht.",
  guideMissKana: "Das Wort enthält dieses Kana nicht, und keines aus seiner Reihe gehört hierher.",
  guideArrows: "Pfeile",
  guideArrowsLead:
    "Ein kleiner Pfeil auf einem grünen oder orangefarbenen Kana heißt: Das Kana ist fast richtig, aber nicht genau das des Wortes. Es gilt erst als gefunden, wenn der Pfeil weg ist.",
  guideArrowDownName: "Pfeil nach unten",
  guideArrowDown: "Die Größe ist falsch: großes つ oder kleines っ. Die Taste 小 ändert die Größe.",
  guideArrowUpName: "Pfeil nach oben",
  guideArrowUp: "Das Zeichen ist falsch: は, ば oder ぱ. Die Taste ゛゜ ändert das Zeichen.",
  guideArrowBothName: "Beide Pfeile",
  guideArrowBoth: "Größe und Zeichen sind beide falsch.",
  guideKeyboard: "Auf der Tastatur",
  guideKeyboardLead:
    "Jede Taste bekommt die beste Farbe, die einer deiner Versuche diesem Buchstaben gegeben hat. Eine weiße Taste wurde noch nicht probiert.",
  guideShapes:
    "Jede Markierung hat auch eine kleine Form in der Ecke, damit die Farbe nie der einzige Hinweis ist: ● Grün, ◐ Orange, ○ Grau und ≈ Gelb im Kana-Spiel.",
  guideTap: "Tippe auf einen Versuch, um zu sehen, was sein Wort bedeutet.",
  meaningFor: "{word}: {meaning}",
  cliUsage: `Aufruf: kotoba <Befehl> [Optionen]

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
`,
  cliUnknown: "unbekannte Option {part}",
  cliNeeds: "{part} braucht einen Wert",
  cliTryHelp: "Siehe `kotoba --help`.",
  cliLangBad: "--lang erwartet en, ja, fr oder de",
  cliNoCommand: "gib einen Befehl an: check, list, mark, daily oder lists",
  cliCommandBad: "„{part}“ ist kein Befehl: check, list, mark, daily oder lists",
  cliWordsBad: "--words erwartet en, fr, de oder ja",
  cliSizeBad: "--size erwartet eine ganze Zahl: {sizes}",
  cliTierBad: "--tier erwartet {tiers}",
  cliDayBad: "--date erwartet einen Tag in der Form JJJJ-MM-TT",
  cliZoneBad: "„{part}“ ist keine Zeitzone, die dieses System kennt",
  cliNoWord: "gib das Wort an, das geprüft werden soll",
  cliNoMarkWords: "gib den Versuch und dann das gesuchte Wort an",
  cliLengthsDiffer: "der Versuch hat {guess} Buchstaben und das gesuchte Wort {hidden}",
  cliNotLetters: "„{part}“ besteht nicht aus Buchstaben des Alphabets einer einzigen Sprache",
  cliNoList: "es gibt keine Liste mit {size} in {words}: {sizes}",
  cliCheckHead: "{word}  {words}, {size}",
  cliMayGuess: "darf geraten werden",
  cliMayHide: "darf das gesuchte Wort sein",
  cliIsEasy: "ein leichtes Wort",
  cliYes: "ja",
  cliNo: "nein",
  cliDaily: "{day}  {word}",
  cliListsHead: "Liste,Größe,Leicht,Antworten,Erlaubt",
};
