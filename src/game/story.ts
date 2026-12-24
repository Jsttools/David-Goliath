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
  reference: string;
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
      {
        id: "pursue",
        label: "Go out after it, strike it down, and rescue the sheep from its mouth.",
      },
      { id: "run", label: "Run. One sheep is not worth your life." },
      { id: "shout", label: "Shout for the village and wait for help." },
    ],
    correctId: "pursue",
    account:
      "A lion carried off a sheep from the flock. David went out after it, struck it down, and rescued the sheep from its mouth.",
    reference: "1 Samuel 17:34, 35",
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
      { id: "flee", label: "Drop back and run before it can reach you." },
      {
        id: "fur",
        label: "Grab it by its fur, strike it down, and put it to death.",
      },
      { id: "trade", label: "Throw the sheep back so the lion will leave you alone." },
      { id: "far", label: "Keep your distance and only throw stones." },
    ],
    correctId: "fur",
    account:
      "When the lion rose up against him, David grabbed it by its fur, struck it down, and put it to death.",
    reference: "1 Samuel 17:35",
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
      { id: "trap", label: "Leave a trap and come back in the morning." },
      {
        id: "same",
        label: "Go after the bear as well. Strike it down and rescue the sheep.",
      },
      { id: "once", label: "Let this one go. You already faced the lion." },
    ],
    correctId: "same",
    account:
      "A lion came, and also a bear, and each carried off a sheep. David struck down both the lion and the bear.",
    reference: "1 Samuel 17:34–36",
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
      {
        id: "food",
        label:
          "An ephah of roasted grain, ten loaves of bread, and ten portions of cheese for the chief of the thousand.",
      },
      { id: "arms", label: "A sword and a shield, so you can join the battle line." },
      { id: "nothing", label: "Nothing. Just go and watch the fighting." },
      { id: "gold", label: "Money from Jesse, to buy your brothers out of the camp." },
    ],
    correctId: "food",
    account:
      "Jesse sent an ephah of roasted grain, ten loaves, and ten portions of cheese for the chief of the thousand. David was to check on his brothers and bring back some token from them.",
    reference: "1 Samuel 17:13, 14, 17, 18",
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
      { id: "rear", label: "Stay at the rear and guard the food." },
      {
        id: "run",
        label: "Leave the baggage with the keeper and run to the battle line to ask about your brothers.",
      },
      { id: "saul", label: "Go straight to King Saul and ask him for a command." },
      { id: "turn", label: "Turn back to Bethlehem. The shouting means it is too dangerous." },
    ],
    correctId: "run",
    account:
      "David left his baggage with the keeper and ran to the battle line. When he arrived, he asked about his brothers’ welfare.",
    reference: "1 Samuel 17:20–22",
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
      {
        id: "peace",
        label: "Tell them the king should pay Goliath, so both armies can go home.",
      },
      {
        id: "god",
        label:
          "Ask what will be done for the man who takes away this reproach — for who is this uncircumcised Philistine, that he should taunt the battle line of the living God?",
      },
      { id: "brothers", label: "Find your brothers and slip away with them tonight." },
    ],
    correctId: "god",
    account:
      "David asked what would be done for the man who struck Goliath down and took away Israel’s reproach. He said: “Who is this uncircumcised Philistine that he should taunt the battle line of the living God?”",
    reference: "1 Samuel 17:4–7, 16, 24–26",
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
      { id: "shove", label: "Shove him. Tell him he is the one who is afraid." },
      {
        id: "ask",
        label: "“What have I done now? I was only asking a question.” Then turn and ask someone else.",
      },
      { id: "home", label: "Apologize and start home at once." },
      { id: "silent", label: "Stop talking, so you do not shame the family." },
    ],
    correctId: "ask",
    account:
      "David said, “What have I done now? I was only asking a question!” He turned from Eliab and asked someone else the same thing, and the people gave him the same reply.",
    reference: "1 Samuel 17:28–30",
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
        label:
          "“Jehovah, who rescued me from the claws of the lion and the bear, will rescue me from this Philistine.”",
      },
      {
        id: "army",
        label: "“Let the whole army charge him, and I will go in the middle of them.”",
      },
    ],
    correctId: "jehovah",
    account:
      "David told Saul that Jehovah, who rescued him from the claws of the lion and the bear, would rescue him from the Philistine. Saul said, “Go, and may Jehovah be with you.”",
    reference: "1 Samuel 17:32–37",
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
      {
        id: "off",
        label: "Take them off. “I am unable to go in these things, for I am not used to them.”",
      },
      { id: "wear", label: "Keep them on. A king’s armor must be safer than a tunic." },
      { id: "helmet", label: "Keep only the copper helmet, and leave the rest." },
      { id: "bigger", label: "Ask for a larger shield, and still wear the mail." },
    ],
    correctId: "off",
    account:
      "David tried to walk in Saul’s armor and could not. He said, “I am unable to go in these things, for I am not used to them.” So he took them off.",
    reference: "1 Samuel 17:38, 39",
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
      { id: "one", label: "One smooth stone. You only need a single shot." },
      { id: "three", label: "Three smooth stones." },
      { id: "seven", label: "Seven smooth stones, so you will not run short." },
      { id: "five", label: "Five smooth stones." },
    ],
    correctId: "five",
    account:
      "David took his staff in his hand, chose five smooth stones from the streambed, and placed them in the pouch of his shepherd’s bag. His sling was in his hand. He then approached the Philistine.",
    reference: "1 Samuel 17:40",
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
      { id: "saul-name", label: "“I come in the name of King Saul, and with the army of Israel.”" },
      {
        id: "jehovah",
        label:
          "“You come with sword, spear, and javelin, but I come in the name of Jehovah of armies. The battle belongs to Jehovah.”",
      },
      { id: "own", label: "“I am the best slinger in Judah. Your height will not save you.”" },
      { id: "silent", label: "Say nothing. Loose a stone before he finishes speaking." },
    ],
    correctId: "jehovah",
    account:
      "David said he was coming in the name of Jehovah of armies, the God of the battle line of Israel, whom Goliath had taunted. He said it is not with the sword or the spear that Jehovah saves, for the battle belongs to Jehovah.",
    reference: "1 Samuel 17:41–47",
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
    reference: "1 Samuel 17:48",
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
      { id: "shin", label: "Low, beside the copper shin guards." },
    ],
    correctId: "forehead",
    account:
      "David slung the stone and struck the Philistine in the forehead. The stone sank into his forehead, and he fell facedown on the ground.",
    reference: "1 Samuel 17:49",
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
      { id: "leave", label: "Leave him where he fell and race back to Saul with the news." },
      { id: "stones", label: "Stay back and sling the rest of the stones until you are sure." },
      { id: "brother", label: "Call Eliab down from the line to finish it." },
      {
        id: "sword",
        label: "Run, stand over him, pull his own sword from its sheath, and cut off his head.",
      },
    ],
    correctId: "sword",
    account:
      "David prevailed with a sling and a stone and put the Philistine to death, though there was no sword in David’s hand. He then ran, stood over him, pulled out the Philistine’s own sword, and made sure he was dead by cutting off his head. The Philistines fled.",
    reference: "1 Samuel 17:50, 51",
    note: "Verse 50 says the sling and stone struck him down and put him to death, with no sword in David’s hand. Verse 51 says David then used Goliath’s own sword and cut off his head. The Bible story on jw.org shortens this moment to the stone. The account itself includes the sword.",
  },
];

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
