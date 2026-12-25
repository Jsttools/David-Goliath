export const SCRIPTURE_URL =
  "https://www.jw.org/en/library/bible/study-bible/books/1-samuel/17/";
export const STORY_URL =
  "https://www.jw.org/en/library/books/bible-stories/4/david-and-goliath/";
export const ARTICLE_URL =
  "https://www.jw.org/en/library/magazines/watchtower-no5-2016-september/david-and-goliath-battle/";

export const STORAGE_KEY = "david-goliath-account-v1";

export type Choice = {
  id: string;
  label: string;
};

export type Scene = {
  id: string;
  part: string;
  chapter: string;
  place: string;
  image: string;
  alt: string;
  text: string;
  choices: Choice[];
  correctId: string;
  account: string;
  /** Exact New World Translation study-edition wording for the overlay. */
  verse: string;
  reference: string;
  /** Study-Bible verse hash, for example v9017035. */
  anchor: string;
  note?: string;
};

export const SCENES: Scene[] = [
  {
    id: "lion-pursue",
    part: "The flock",
    chapter: "The lion",
    place: "Hills near Bethlehem",
    image: "/scenes/lion.jpg",
    alt: "A lion carries off a sheep as a young shepherd runs toward it",
    text: "You are shepherding your father’s flock. A lion comes, and it carries off a sheep.",
    choices: [
      { id: "hide", label: "Hide among the rocks until the lion has gone." },
      { id: "pursue", label: "Go after it and pull the sheep from its mouth." },
      { id: "run", label: "Run for the hills. One sheep is not worth your life." },
      { id: "shout", label: "Shout toward the village and wait for help." },
    ],
    correctId: "pursue",
    account:
      "A lion carried off a sheep from the flock. David went out after it, struck it down, and rescued the sheep from its mouth.",
    verse:
      "David then said to Saul: “Your servant became a shepherd of his father’s flock, and a lion came, also a bear, and each carried off a sheep from the flock. I went out after it and struck it down and rescued it from its mouth.”",
    reference: "1 Samuel 17:34, 35",
    anchor: "v9017034",
  },
  {
    id: "lion-rise",
    part: "The flock",
    chapter: "The lion rises",
    place: "Hills near Bethlehem",
    image: "/scenes/lion.jpg",
    alt: "A young shepherd faces a lion on a rocky hillside",
    text: "The sheep is out of the lion’s mouth. The lion rises up against you.",
    choices: [
      { id: "flee", label: "Drop back up the slope before it can reach you." },
      { id: "fur", label: "Take hold of its fur and strike it down." },
      { id: "trade", label: "Throw the sheep back so the lion leaves you." },
      { id: "far", label: "Keep your distance and only throw stones." },
    ],
    correctId: "fur",
    account:
      "When the lion rose up against him, David grabbed it by its fur, struck it down, and put it to death.",
    verse:
      "When it rose up against me, I grabbed it by its fur and struck it down and put it to death.",
    reference: "1 Samuel 17:35",
    anchor: "v9017035",
    note: "The New World Translation says he “grabbed it by its fur.” A footnote also allows “by the jaw”; the Hebrew is literally “by its beard.” Either way, he took hold of the lion and killed it. He did not run.",
  },
  {
    id: "bear",
    part: "The flock",
    chapter: "The bear",
    place: "Hills near Bethlehem",
    image: "/scenes/bear.jpg",
    alt: "A bear carries off a sheep while a shepherd approaches with his staff",
    text: "A bear comes too, and it carries off a sheep from the flock.",
    choices: [
      { id: "noise", label: "Make noise from far away and hope it drops the sheep." },
      { id: "trap", label: "Leave a trap on the path and come back at dawn." },
      { id: "same", label: "Go after the bear and bring that sheep back." },
      { id: "once", label: "Let this sheep go. You already faced the lion." },
    ],
    correctId: "same",
    account:
      "A lion came, and also a bear, and each carried off a sheep. David struck down both the lion and the bear.",
    verse:
      "A lion came, also a bear, and each carried off a sheep from the flock. Your servant struck down both the lion and the bear.",
    reference: "1 Samuel 17:34–36",
    anchor: "v9017034",
  },
  {
    id: "errand",
    part: "The camp",
    chapter: "Jesse’s errand",
    place: "Bethlehem",
    image: "/scenes/hills.jpg",
    alt: "A young shepherd with his flock on the hills near Bethlehem",
    text: "Your three oldest brothers — Eliab, Abinadab, and Shammah — are with Saul’s army in the Valley of Elah. At dawn Jesse calls you. You leave someone in charge of the sheep. What do you carry to the camp?",
    choices: [
      { id: "food", label: "Roasted grain, ten loaves, and ten cheeses for the chief." },
      { id: "arms", label: "A sword, a shield, and a spear for the battle line." },
      { id: "nothing", label: "Only your staff. The camp already has bread." },
      { id: "gold", label: "Silver from Jesse, to buy your brothers out of the camp." },
    ],
    correctId: "food",
    account:
      "Jesse sent an ephah of roasted grain, ten loaves, and ten portions of cheese for the chief of the thousand. David was to check on his brothers and bring back some token from them.",
    verse:
      "Then Jesse said to his son David: “Take, please, this ephah of roasted grain and these ten loaves of bread, and carry them quickly to your brothers in the camp. And take these ten portions of cheese to the chief of the thousand; also, you should check on the welfare of your brothers and bring back some token from them.”",
    reference: "1 Samuel 17:13, 14, 17, 18",
    anchor: "v9017017",
  },
  {
    id: "battle-line",
    part: "The camp",
    chapter: "The battle line",
    place: "Valley of Elah",
    image: "/scenes/valley.jpg",
    alt: "Two armies camped on opposite hills with a dry valley between them",
    text: "You reach the camp as the army goes out shouting a battle cry. Israel holds one hill. The Philistines hold the other. The valley is between them. What do you do with the load?",
    choices: [
      { id: "rear", label: "Stay at the rear of the camp and guard the food." },
      { id: "run", label: "Leave the load with the keeper and run to the line." },
      { id: "saul", label: "Go straight to King Saul and ask him for a command." },
      { id: "turn", label: "Turn back to Bethlehem. The shouting means danger." },
    ],
    correctId: "run",
    account:
      "David left his baggage with the keeper and ran to the battle line. When he arrived, he asked about his brothers’ welfare.",
    verse:
      "David immediately left his baggage in the care of the baggage keeper and ran to the battle line. When he arrived, he began asking about the welfare of his brothers.",
    reference: "1 Samuel 17:20–22",
    anchor: "v9017022",
  },
  {
    id: "living-god",
    part: "The camp",
    chapter: "Forty days",
    place: "The battle line",
    image: "/scenes/goliath.jpg",
    alt: "An armored Philistine champion with his shield-bearer in the valley",
    text: "Goliath of Gath steps forward. He is six cubits and a span tall — about 2.9 meters — with a copper helmet, copper shin guards, and a coat of mail of 5,000 shekels, about 57 kilograms. His spear is like a weaver’s beam. His shield-bearer goes ahead of him. He has taken his stand every morning and every evening for 40 days, and Israel flees from him in fear. The men say that the one who strikes him down will receive great riches, the king’s own daughter, and exemption for his father’s house.",
    choices: [
      { id: "fear", label: "Fall back with the army. No one can face a man that size." },
      { id: "peace", label: "Tell them Saul should pay Goliath so both armies go home." },
      { id: "god", label: "Who is this Philistine, that he taunts the living God’s battle line?" },
      { id: "brothers", label: "Find your brothers and slip away with them tonight." },
    ],
    correctId: "god",
    account:
      "David asked what would be done for the man who struck Goliath down and took away Israel’s reproach. He said: “Who is this uncircumcised Philistine that he should taunt the battle line of the living God?”",
    verse:
      "David began to say to the men who were standing near him: “What will be done for the man who strikes down that Philistine over there and takes away reproach from Israel? For who is this uncircumcised Philistine that he should taunt the battle line of the living God?”",
    reference: "1 Samuel 17:4–7, 16, 24–26",
    anchor: "v9017026",
  },
  {
    id: "eliab",
    part: "The camp",
    chapter: "Eliab",
    place: "The battle line",
    image: "/scenes/valley.jpg",
    alt: "The Valley of Elah, with camps on the hills above the streambed",
    text: "Your oldest brother Eliab hears you, and he burns with anger. “Why have you come down? With whom did you leave those few sheep in the wilderness? I know your presumptuousness and the bad intentions of your heart. You came down just to see the battle.”",
    choices: [
      { id: "shove", label: "Shove him and say he is the one who is afraid." },
      { id: "ask", label: "“What have I done now?” Then turn and ask someone else." },
      { id: "home", label: "Apologize to Eliab and start home at once." },
      { id: "silent", label: "Stop talking, so you do not shame the family." },
    ],
    correctId: "ask",
    account:
      "David said, “What have I done now? I was only asking a question!” He turned from Eliab and asked someone else the same thing, and the people gave him the same reply.",
    verse:
      "To this David said: “What have I done now? I was only asking a question!” So he turned from him toward someone else and asked the same thing as before.",
    reference: "1 Samuel 17:28–30",
    anchor: "v9017029",
  },
  {
    id: "saul",
    part: "Getting ready",
    chapter: "Before Saul",
    place: "Saul’s camp",
    image: "/scenes/valley.jpg",
    alt: "The Israelite camp in the Valley of Elah",
    text: "Your words are reported to Saul, and he sends for you. You say you will go and fight. Saul answers: “You are not able to go fight against this Philistine, for you are but a boy, and he has been a soldier from his youth.”",
    choices: [
      { id: "skill", label: "“My sling is enough. I do not need anyone’s help.”" },
      { id: "stepback", label: "“You are right. Send a man who has been trained.”" },
      {
        id: "jehovah",
        label: "“Jehovah rescued me from the lion and the bear. He will rescue me here.”",
      },
      { id: "army", label: "“Let the whole army charge, and I will go in the middle.”" },
    ],
    correctId: "jehovah",
    account:
      "David told Saul that Jehovah, who rescued him from the claws of the lion and the bear, would rescue him from the Philistine. Saul said, “Go, and may Jehovah be with you.”",
    verse:
      "Then David added: “Jehovah, who rescued me from the claws of the lion and the bear, he is the one who will rescue me from the hand of this Philistine.” At this Saul said to David: “Go, and may Jehovah be with you.”",
    reference: "1 Samuel 17:32–37",
    anchor: "v9017037",
  },
  {
    id: "armor",
    part: "Getting ready",
    chapter: "Saul’s armor",
    place: "Saul’s tent",
    image: "/scenes/armor.jpg",
    alt: "A young shepherd wearing a king’s copper armor that is far too big",
    text: "Saul clothes you with his own garments. He puts a copper helmet on your head and a coat of mail on you. You strap his sword on over the garments and try to walk. You cannot.",
    choices: [
      { id: "off", label: "Take them off. You cannot walk, and you are not used to them." },
      { id: "wear", label: "Keep them on. A king’s armor is safer than a tunic." },
      { id: "helmet", label: "Keep the copper helmet only, and leave the coat of mail." },
      { id: "bigger", label: "Ask for a larger shield, and still wear the mail." },
    ],
    correctId: "off",
    account:
      "David tried to walk in Saul’s armor and could not. He said, “I am unable to go in these things, for I am not used to them.” So he took them off.",
    verse:
      "Then David strapped on his sword over his garments and tried to go but could not, for he was not used to them. David said to Saul: “I am unable to go in these things, for I am not used to them.” So David took them off.",
    reference: "1 Samuel 17:38, 39",
    anchor: "v9017039",
  },
  {
    id: "stones",
    part: "Getting ready",
    chapter: "The streambed",
    place: "Valley of Elah",
    image: "/scenes/valley.jpg",
    alt: "A dry streambed winding through the Valley of Elah",
    text: "The armor is off. You take your staff. In the streambed you choose smooth stones and put them in the pouch of your shepherd’s bag. Your sling is in your hand. How many stones?",
    choices: [
      { id: "one", label: "One smooth stone from the streambed." },
      { id: "three", label: "Three smooth stones from the streambed." },
      { id: "seven", label: "Seven smooth stones from the streambed." },
      { id: "five", label: "Five smooth stones from the streambed." },
    ],
    correctId: "five",
    account:
      "David took his staff in his hand, chose five smooth stones from the streambed, and placed them in the pouch of his shepherd’s bag. His sling was in his hand. He then approached the Philistine.",
    verse:
      "He then took his staff in his hand and chose five smooth stones from the streambed and placed them in the pouch of his shepherd’s bag, and his sling was in his hand. And he began approaching the Philistine.",
    reference: "1 Samuel 17:40",
    anchor: "v9017040",
    note: "He chose five. In the fight itself he drew out one stone and slung it. The account records both: five in the bag, one from the bag.",
  },
  {
    id: "name",
    part: "The valley",
    chapter: "The answer",
    place: "The valley floor",
    image: "/scenes/goliath.jpg",
    alt: "The Philistine champion and his shield-bearer coming across the valley",
    text: "Goliath comes closer and closer, his shield-bearer ahead of him. He sneers, because you are only a ruddy and handsome boy. “Am I a dog, so that you are coming against me with sticks?” He curses you by his gods. “Just come to me, and I will give your flesh to the birds of the heavens and to the beasts of the field.”",
    choices: [
      { id: "saul-name", label: "“I come in the name of King Saul and the army of Israel.”" },
      {
        id: "jehovah",
        label: "“I come in the name of Jehovah of armies. The battle belongs to Jehovah.”",
      },
      { id: "own", label: "“I am the best slinger in Judah. Your height will not save you.”" },
      { id: "silent", label: "Say nothing. Loose the stone before he finishes." },
    ],
    correctId: "jehovah",
    account:
      "David said he was coming in the name of Jehovah of armies, the God of the battle line of Israel, whom Goliath had taunted. He said it is not with the sword or the spear that Jehovah saves, for the battle belongs to Jehovah.",
    verse:
      "David replied to the Philistine: “You are coming against me with sword and spear and javelin, but I am coming against you in the name of Jehovah of armies, the God of the battle line of Israel, whom you have taunted. … And all those gathered here will know that it is not with the sword or the spear that Jehovah saves, for the battle belongs to Jehovah.”",
    reference: "1 Samuel 17:41–47",
    anchor: "v9017045",
  },
  {
    id: "run",
    part: "The valley",
    chapter: "The run",
    place: "The valley floor",
    image: "/scenes/run.jpg",
    alt: "A shepherd runs across the valley toward a giant, sling whirling",
    text: "The Philistine rises and draws steadily closer to meet you. The shield-bearer is still ahead of him.",
    choices: [
      { id: "run", label: "Run quickly toward the battle line to meet him." },
      { id: "wait", label: "Plant your feet and wait until he comes to you." },
      { id: "circle", label: "Circle wide and strike the shield-bearer first." },
      { id: "back", label: "Back toward the Israelite line and look for an opening." },
    ],
    correctId: "run",
    account: "As Goliath drew closer, David ran quickly toward the battle line to meet the Philistine.",
    verse:
      "Then the Philistine rose and drew steadily closer to meet David, but David ran quickly toward the battle line to meet the Philistine.",
    reference: "1 Samuel 17:48",
    anchor: "v9017048",
  },
  {
    id: "forehead",
    part: "The valley",
    chapter: "The stone",
    place: "The valley floor",
    image: "/scenes/run.jpg",
    alt: "A shepherd charges with a sling toward the Philistine champion",
    text: "You thrust your hand into the bag, take out a stone, and sling it. Where do you send it?",
    choices: [
      { id: "mail", label: "At the copper coat of mail on his chest." },
      { id: "bearer", label: "At the shield-bearer, so the giant is left open." },
      { id: "forehead", label: "At his forehead, so the stone sinks in." },
      { id: "shin", label: "Low, at the gap beside the copper shin guards." },
    ],
    correctId: "forehead",
    account:
      "David slung the stone and struck the Philistine in the forehead. The stone sank into his forehead, and he fell facedown on the ground.",
    verse:
      "David thrust his hand into his bag and took a stone from there and slung it. He struck the Philistine in the forehead, and the stone sank into his forehead and he fell facedown on the ground.",
    reference: "1 Samuel 17:49",
    anchor: "v9017049",
  },
  {
    id: "sword",
    part: "The valley",
    chapter: "His own sword",
    place: "The valley floor",
    image: "/scenes/down.jpg",
    alt: "The armored champion lies facedown while the shepherd stands over him with empty hands",
    text: "He falls facedown on the ground. There is no sword in your hand.",
    choices: [
      { id: "leave", label: "Leave him where he fell and race back to Saul." },
      { id: "stones", label: "Stay back and sling the rest of the stones." },
      { id: "brother", label: "Call Eliab down from the line to finish it." },
      { id: "sword", label: "Take his own sword and cut off his head." },
    ],
    correctId: "sword",
    account:
      "David prevailed with a sling and a stone and put the Philistine to death, though there was no sword in David’s hand. He then ran, stood over him, pulled out the Philistine’s own sword, and made sure he was dead by cutting off his head. The Philistines fled.",
    verse:
      "So David prevailed over the Philistine with a sling and a stone; he struck down the Philistine and put him to death, though there was no sword in David’s hand. David continued running and stood over him. Then he took hold of the Philistine’s sword and pulled it out of its sheath and made sure that he was dead by cutting off his head with it.",
    reference: "1 Samuel 17:50, 51",
    anchor: "v9017051",
    note: "Verse 50 says the sling and stone struck him down and put him to death, with no sword in David’s hand. Verse 51 says David then used Goliath’s own sword and cut off his head. The Bible story on jw.org shortens this moment to the stone. The account itself includes the sword.",
  },
];

const CHAPTER = {
  en: "https://www.jw.org/en/library/bible/study-bible/books/1-samuel/17/",
  es: "https://www.jw.org/es/biblioteca/biblia/biblia-estudio/libros/1-samuel/17/",
  fr: "https://www.jw.org/fr/bibliothèque/bible/bible-d-etude/livres/1-samuel/17/",
} as const;

export function verseUrl(lang: string, anchor: string) {
  const base = lang === "es" ? CHAPTER.es : lang === "fr" ? CHAPTER.fr : CHAPTER.en;
  return `${base}#${anchor}`;
}

export function sourceLinks(lang: string) {
  if (lang === "es") {
    return {
      scripture: CHAPTER.es,
      story: "https://www.jw.org/es/biblioteca/libros/lecciones-historias-biblia/7/david-goliat",
      article: ARTICLE_URL,
    };
  }
  if (lang === "fr") {
    return {
      scripture: CHAPTER.fr,
      story: "https://www.jw.org/fr/bibliothèque/livres/histoires-bibliques/4/david-et-goliath/",
      article:
        "https://www.jw.org/fr/bibliothèque/revues/tour-garde-no5-2016-septembre/bataille-david-et-goliath/",
    };
  }
  return { scripture: SCRIPTURE_URL, story: STORY_URL, article: ARTICLE_URL };
}

export function orderedChoices(scene: Scene, ids: string[] | undefined): Choice[] {
  if (!ids || ids.length !== scene.choices.length) return scene.choices;
  const byId = new Map(scene.choices.map((choice) => [choice.id, choice]));
  const ordered = ids.map((id) => byId.get(id)).filter((choice): choice is Choice => Boolean(choice));
  return ordered.length === scene.choices.length ? ordered : scene.choices;
}

export function shuffleChoiceIds(ids: string[]) {
  const next = [...ids];
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const swap = next[i];
    next[i] = next[j];
    next[j] = swap;
  }
  return next;
}

export type GradeRow = {
  scene: Scene;
  choice: Choice | null;
  correct: boolean;
};

export function grade(answers: Record<string, string>): GradeRow[] {
  return SCENES.map((scene) => {
    const choice = scene.choices.find((item) => item.id === answers[scene.id]) ?? null;
    return { scene, choice, correct: choice?.id === scene.correctId };
  });
}

export function countMatched(answers: Record<string, string>) {
  return grade(answers).filter((row) => row.correct).length;
}

export type SavedRecord = {
  best: number;
  cleared: boolean;
};

export function loadRecord(): SavedRecord | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedRecord>;
    if (typeof parsed.best !== "number" || !Number.isFinite(parsed.best)) return null;
    return {
      best: Math.max(0, Math.min(SCENES.length, Math.floor(parsed.best))),
      cleared: Boolean(parsed.cleared),
    };
  } catch {
    return null;
  }
}

export function saveRecord(matched: number): SavedRecord {
  const prev = loadRecord();
  const next: SavedRecord = {
    best: Math.max(prev?.best ?? 0, matched),
    cleared: Boolean(prev?.cleared) || matched === SCENES.length,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* private mode or a full disk — the walk still finishes */
  }
  return next;
}

export const ACCOUNT_ENDING =
  "David took his staff, five smooth stones, and his sling. He ran quickly toward Goliath and slung one stone. It struck the Philistine in the forehead and sank in, and Goliath fell facedown. David prevailed with a sling and a stone, though there was no sword in his hand. He drew Goliath’s own sword and made sure he was dead by cutting off his head. The Philistines fled. The men of Israel and of Judah pursued them from the valley to the gates of Ekron. David brought the head to Jerusalem and put Goliath’s weapons in his own tent.";
