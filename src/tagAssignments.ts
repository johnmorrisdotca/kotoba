// Exact, reviewed JMdict glosses from the displayed sense. A literal mention of a thing in
// a saying or a secondary sense of a noun is not evidence for its topic.
const topicsByGloss: Readonly<Record<string, readonly string[]>> = {
  person: ["doctor", "teacher", "farmer", "author", "student (esp. a university student)"],
  place: ["school", "village", "(public) park", "town"],
  animal: [
    "horse",
    "fish",
    "pigeon",
    "rabbit",
    "bird",
    "dog (Canis (lupus) familiaris)",
    "cat (esp. the domestic cat, Felis catus)",
    "cattle (Bos taurus)",
    "fox (esp. the red fox, Vulpes vulpes)",
  ],
  food: [
    "tofu",
    "sushi",
    "cheese",
    "bread",
    "ramen",
    "bento",
    "miso",
    "apple (fruit)",
    "mushroom",
    "udon",
    "onigiri",
    "carrot (Daucus carota)",
    "mandarin (esp. the satsuma mandarin (Citrus unshiu))",
  ],
  nature: ["forest", "mountain", "river", "lake", "cherry tree", "flower", "rain", "snow", "sky"],
  work: ["teacher", "farmer", "author", "working in the field in fine weather and reading at home in rainy weather"],
  friendship: [
    "friend",
    "close friendship",
    "very close friendship",
    "inseparable friendship",
    "neighbourly friendship",
    "a hedge between keeps friendship green",
    "friendships between wise men are plain and hence rock solid",
  ],
  caution: [
    "look before you leap",
    "better safe than sorry",
    "more haste, less speed",
    "anyone can make a mistake",
    "if you run after two hares you will catch neither",
    "carelessness is the great enemy",
    "(behaving with) patience and prudence",
  ],
  perseverance: [
    "perseverance prevails",
    "perseverance makes one stronger",
    "constant effort will result in success",
    "patience is the only way",
    "not giving up",
    "indomitable perseverance",
    "indefatigability",
    "tenacity",
    "carrying out one's original intention",
    "constant dripping wears away the stone",
  ],
  humour: ["joke", "what a joke!", "half joking"],
};

export function glossTopics(glosses: readonly string[]): string[] {
  return Object.keys(topicsByGloss).filter((id) => glosses.some((gloss) => topicsByGloss[id]?.includes(gloss)));
}

// The displayed Open English WordNet gloss decides the sense. Match its opening words
// as well as the headword so a refreshed definition cannot silently inherit the old topic.
const englishSenses = new Map<string, readonly [string, ...string[]]>([
  ["apple", ["fruit with red", "food"]],
  ["baker", ["someone who bakes", "person", "work"]],
  ["bread", ["food made from dough", "food"]],
  ["camel", ["cud-chewing mammal", "animal"]],
  ["cheese", ["a solid food", "food"]],
  ["curry", ["(East Indian cookery) a pungent dish", "food"]],
  ["doctor", ["a licensed medical practitioner", "person", "work"]],
  ["farmer", ["a person who operates a farm", "person", "work"]],
  ["fish", ["any of various mostly cold-blooded aquatic vertebrates", "animal"]],
  ["forest", ["the trees and other plants", "nature"]],
  ["friend", ["a person you know well", "person", "friendship"]],
  ["horse", ["solid-hoofed herbivorous", "animal"]],
  ["joke", ["a humorous anecdote", "humour"]],
  ["lake", ["a body of (usually fresh) water", "nature"]],
  ["lion", ["large gregarious predatory feline", "animal"]],
  ["monkey", ["any of various long-tailed primates", "animal"]],
  ["noodle", ["a ribbonlike strip of pasta", "food"]],
  ["park", ["a large area of land", "place"]],
  ["pasta", ["a dish that contains pasta", "food"]],
  ["pigeon", ["wild and domesticated birds", "animal"]],
  ["pizza", ["Italian open pie", "food"]],
  ["rabbit", ["any of various burrowing animals", "animal"]],
  ["rice", ["grains used as food", "food"]],
  ["river", ["a large natural stream", "nature"]],
  ["school", ["an educational institution", "place"]],
  ["soup", ["liquid food", "food"]],
  ["sushi", ["rice (with raw fish) wrapped in seaweed", "food"]],
  ["tofu", ["cheeselike food", "food"]],
  ["work", ["activity directed toward making", "work"]],
]);

export function englishTopics(word: string, meaning: string): readonly string[] {
  const sense = englishSenses.get(word);
  return sense && meaning.startsWith(sense[0]) ? sense.slice(1) : [];
}

// Only categories whose clue supports the same topic for every answer.
const popTopics = new Map<string, readonly string[]>([
  ["Food", ["food"]],
  ["Drink", ["food"]],
  ["Japanese food", ["food"]],
  ["Dog breed", ["animal"]],
  ["Cat breed", ["animal"]],
  ["World city", ["place"]],
  ["Country", ["place"]],
  ["Landmark", ["place"]],
  ["Chess legend", ["person"]],
  ["Scientist", ["person", "work"]],
  ["Singer", ["person", "work"]],
  ["Composer", ["person", "work"]],
  ["Sports legend", ["person"]],
  ["Author", ["person", "work"]],
  ["Artist", ["person", "work"]],
]);

export function popCategoryTopics(category: string): readonly string[] {
  return popTopics.get(category) ?? [];
}
