import type { KotobaStrings } from "./strings.ts";

/** Kotoba's words in French: the same names as the English table in `strings.ts`. */
export const FR: KotobaStrings = {
  listEn: "English",
  listFr: "Français",
  listDe: "Deutsch",
  listJa: "かな",
  letters: "{n} lettres",
  kana: "{n} kana",
  loading: "Chargement des mots…",
  ready: "Trouvez le mot de {n} lettres. Tapez-le, puis appuyez sur Entrée.",
  readyKana: "Trouvez le mot de {n} kana. Tapez-le en rōmaji, puis appuyez sur Entrée.",
  notWord: "Ce mot n’est pas dans la liste.",
  tooShort: "Il manque des lettres.",
  won: "Trouvé à l’essai {n}! {score} points.",
  lost: "Plus d’essais. Le mot était {word}. {score} points.",
  enter: "Entrée",
  back: "Effacer",
  small: "小",
  mark: "゛゜",
  legendLetters: "Vert : bonne place. Orange : dans le mot, ailleurs. Gris : absent du mot.",
  legendKana:
    "Vert : bonne place (avec une flèche si la taille ou le signe est faux). Orange : ailleurs. Jaune : même rangée du tableau des kana. Gris : rien de tout cela.",
  markHit: "bonne place",
  markNear: "ailleurs dans le mot",
  markMiss: "absent du mot",
  markKin: "même rangée du tableau des kana",
  arrowSize: "mauvaise taille",
  arrowTone: "mauvais signe",
  empty: "vide",
  row: "Essai {n}",
  lostTitle: "Plus d’essais. Le mot était",
  wonTitle: "Trouvé à l’essai {n}!",
  lostNote: "Bien essayé. Maintenant, vous connaissez ce mot.",
  points: "{score} points",
  guideOpen: "Guide des couleurs",
  guideTitle: "Ce que veulent dire les couleurs et les flèches",
  guideClose: "Fermer",
  guideDone: "Compris",
  guideBoard: "Sur la grille",
  guideBoardLetters:
    "Chaque essai donne une couleur à chaque lettre. La couleur dit comment cette lettre s’accorde avec le mot caché.",
  guideBoardKana:
    "Chaque essai donne une couleur à chaque kana. La couleur dit comment ce kana s’accorde avec le mot caché.",
  guideGreen: "Vert",
  guideHitLetter: "La lettre est la bonne, et elle est à la bonne place.",
  guideHitKana: "Le kana est le bon, et il est à la bonne place.",
  guideOrange: "Orange",
  guideNearLetter: "Le mot contient cette lettre, mais à une autre place.",
  guideNearKana: "Le mot contient ce kana, mais à une autre place.",
  guideYellow: "Jaune",
  guideKin:
    "Ce n’est pas ce kana, mais un kana de la même rangée du tableau va ici. Si vous jouez か et que le mot a き à cet endroit, vous obtenez du jaune : les deux sont dans la rangée K.",
  guideGrey: "Gris",
  guideMissLetter: "Le mot ne contient pas du tout cette lettre.",
  guideMissKana: "Le mot ne contient pas ce kana, et aucun kana de sa rangée ne va ici.",
  guideArrows: "Flèches",
  guideArrowsLead:
    "Une petite flèche sur un kana vert ou orange veut dire que le kana est presque le bon, mais pas tout à fait celui du mot. Il n’est trouvé que lorsque la flèche disparaît.",
  guideArrowDownName: "Flèche vers le bas",
  guideArrowDown: "La taille est fausse : grand つ ou petit っ. La touche 小 change la taille.",
  guideArrowUpName: "Flèche vers le haut",
  guideArrowUp: "Le signe est faux : は, ば ou ぱ. La touche ゛゜ change le signe.",
  guideArrowBothName: "Les deux flèches",
  guideArrowBoth: "La taille et le signe sont tous les deux faux.",
  guideKeyboard: "Sur le clavier",
  guideKeyboardLead:
    "Chaque touche prend la meilleure couleur que vos essais ont donnée à cette lettre. Une touche blanche n’a pas encore été essayée.",
  guideShapes:
    "Chaque marque a aussi une petite forme dans son coin, pour que la couleur ne soit jamais le seul indice : ● vert, ◐ orange, ○ gris, et ≈ jaune dans le jeu des kana.",
  guideTap: "Touchez un essai pour voir ce que veut dire son mot.",
  meaningFor: "{word} : {meaning}",
  cliUsage: `Utilisation : kotoba <commande> [options]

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
`,
  cliUnknown: "option inconnue {part}",
  cliNeeds: "{part} demande une valeur",
  cliTryHelp: "Essayez `kotoba --help`.",
  cliLangBad: "--lang accepte en, ja, fr ou de",
  cliNoCommand: "indiquez une commande : check, list, mark, daily ou lists",
  cliCommandBad: "« {part} » n’est pas une commande : check, list, mark, daily ou lists",
  cliWordsBad: "--words accepte en, fr, de ou ja",
  cliSizeBad: "--size accepte un nombre entier : {sizes}",
  cliTierBad: "--tier accepte {tiers}",
  cliDayBad: "--date accepte un jour écrit AAAA-MM-JJ",
  cliZoneBad: "« {part} » n’est pas un fuseau horaire que ce système connaît",
  cliNoWord: "donnez le mot à vérifier",
  cliNoMarkWords: "donnez l’essai, puis le mot caché",
  cliLengthsDiffer: "l’essai a {guess} lettres et le mot caché {hidden}",
  cliNotLetters: "« {part} » n’est pas fait des lettres de l’alphabet d’une seule langue",
  cliNoList: "il n’y a pas de liste de {size} en {words} : {sizes}",
  cliCheckHead: "{word}  {words}, {size}",
  cliMayGuess: "permis comme essai",
  cliMayHide: "peut être le mot caché",
  cliIsEasy: "un mot facile",
  cliYes: "oui",
  cliNo: "non",
  cliDaily: "{day}  {word}",
  cliListsHead: "Liste,Taille,Faciles,Réponses,Permis",
};
