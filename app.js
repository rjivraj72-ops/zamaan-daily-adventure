function loadPolishedUi() {
  if (document.querySelector('link[data-ui-polish="production"]')) {
    return;
  }
  const polishLink = document.createElement("link");
  polishLink.rel = "stylesheet";
  polishLink.href = "polish.css?v=20261101-nav";
  polishLink.dataset.uiPolish = "production";
  document.head.appendChild(polishLink);
}

loadPolishedUi();

const voicePrompts = {
  welcome: [
    "audio/personality/welcome-1.mp3",
    "audio/personality/welcome-2.mp3",
    "audio/personality/welcome-3.mp3"
  ],
  startPath: [
    "audio/personality/start-path-1.mp3",
    "audio/personality/start-path-2.mp3",
    "audio/personality/travel-1.mp3"
  ],
  beforeQuestion: [
    "audio/personality/start-path-1.mp3",
    "audio/personality/keep-going-1.mp3"
  ],
  memoryGame: [
    "audio/personality/start-path-1.mp3",
    "audio/personality/keep-going-1.mp3"
  ],
  moneyMath: [
    "audio/personality/money-math-1.mp3",
    "audio/personality/money-math-2.mp3"
  ],
  spanishCards: [
    "audio/personality/spanish-1.mp3",
    "audio/personality/spanish-2.mp3"
  ],
  talkTime: [
    "audio/personality/talk-time-1.mp3",
    "audio/personality/talk-time-2.mp3"
  ],
  firstPersonReminder: "audio/first-person-reminder.mp3",
  thirdPersonReminder: "audio/third-person-reminder.mp3",
  familyWords: [
    "audio/personality/family-words-1.mp3",
    "audio/personality/family-words-2.mp3"
  ],
  correct: [
    "audio/personality/correct-1.mp3",
    "audio/personality/correct-2.mp3",
    "audio/personality/correct-3.mp3",
    "audio/personality/keep-going-1.mp3"
  ],
  incorrect: [
    "audio/personality/try-again-1.mp3",
    "audio/personality/try-again-2.mp3",
    "audio/personality/try-again-3.mp3"
  ],
  hint: [
    "audio/personality/hint-1.mp3",
    "audio/personality/hint-2.mp3"
  ],
  keepGoing: [
    "audio/personality/keep-going-1.mp3",
    "audio/personality/keep-going-2.mp3"
  ],
  halfwayDone: [
    "audio/personality/halfway-1.mp3",
    "audio/personality/halfway-2.mp3"
  ],
  almostDone: [
    "audio/personality/almost-done-1.mp3",
    "audio/personality/almost-done-2.mp3"
  ],
  finished: [
    "audio/personality/finished-1.mp3",
    "audio/personality/finished-2.mp3",
    "audio/personality/family-cheer-1.mp3"
  ],
  sendUpdate: [
    "audio/personality/send-update-1.mp3",
    "audio/personality/send-update-2.mp3"
  ],
  extraGames: "audio/extra-games.mp3",
  caregiverCompletion: "audio/caregiver-completion.mp3",
  pickOneMoreCard: "audio/pick-one-more-card.mp3",
  nextStep: "audio/next-step.mp3",
  workoutBreak: [
    "audio/personality/workout-break-1.mp3",
    "audio/personality/workout-break-2.mp3"
  ],
  businessPractice: [
    "audio/personality/granola-ceo-1.mp3",
    "audio/personality/granola-ceo-2.mp3"
  ],
  travel: [
    "audio/personality/travel-1.mp3",
    "audio/personality/travel-2.mp3"
  ],
  familyCheer: [
    "audio/personality/family-cheer-1.mp3",
    "audio/personality/family-cheer-2.mp3"
  ],
  settingsSaved: "audio/settings-saved.mp3",
  soundOn: "audio/sound-on.mp3",
  progressReset: "audio/progress-reset.mp3",
  moodHappy: "audio/mood-happy.mp3",
  moodCalm: "audio/mood-calm.mp3",
  moodTired: "audio/mood-tired.mp3",
  moodUnsure: "audio/mood-unsure.mp3",
  conversationCoachStart: [
    "audio/personality/coach-start-1.mp3",
    "audio/personality/coach-start-2.mp3"
  ],
  conversationCoachFamily: [
    "audio/personality/coach-family-1.mp3",
    "audio/personality/coach-family-2.mp3"
  ],
  conversationCoachTravel: [
    "audio/personality/coach-travel-1.mp3",
    "audio/personality/coach-travel-2.mp3"
  ],
  conversationCoachBusiness: [
    "audio/personality/coach-business-1.mp3",
    "audio/personality/coach-business-2.mp3"
  ],
  conversationCoachSentence: [
    "audio/personality/coach-sentence-1.mp3",
    "audio/personality/coach-sentence-2.mp3"
  ],
  conversationCoachNice: [
    "audio/personality/coach-nice-1.mp3",
    "audio/personality/coach-nice-2.mp3"
  ],
  conversationCoachNext: [
    "audio/personality/coach-next-1.mp3",
    "audio/personality/coach-next-2.mp3"
  ]
};

let currentVoicePrompt = null;

function getHiddenVoicePlayer() {
  let player = document.querySelector("audio[data-voice-prompt]");
  if (player) return player;

  player = document.createElement("audio");
  player.dataset.voicePrompt = "true";
  player.hidden = true;
  player.controls = false;
  player.preload = "none";
  player.setAttribute("aria-hidden", "true");
  player.setAttribute("playsinline", "");
  player.setAttribute("webkit-playsinline", "");
  player.style.display = "none";
  if ("disableRemotePlayback" in player) {
    player.disableRemotePlayback = true;
  }
  document.body.appendChild(player);
  return player;
}

function loadExternalQuestionBank() {
  const cacheKey = "dailyAdventureBankCache";
  try {
    const request = new XMLHttpRequest();
    request.open("GET", `question-bank.json?v=${Date.now()}`, false);
    request.send(null);
    if (request.status >= 200 && request.status < 300) {
      const parsed = JSON.parse(request.responseText);
      try { localStorage.setItem(cacheKey, request.responseText); } catch (error) { /* storage full or blocked */ }
      return parsed;
    }
  } catch (error) {
    // Offline or the file could not be read. Fall back to the last copy that loaded fine.
    console.error("Daily Adventure: could not load question-bank.json, trying the saved copy.", error);
  }
  try {
    const saved = localStorage.getItem(cacheKey);
    if (saved) return JSON.parse(saved);
  } catch (error) {
    console.error("Daily Adventure: the saved question bank could not be read.", error);
  }
  return null;
}

function safeParseJSON(rawValue, fallback) {
  if (rawValue === null || rawValue === undefined) return fallback;
  try {
    const parsed = JSON.parse(rawValue);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch (error) {
    console.error("Daily Adventure: could not read saved data, using default instead.", error);
    return fallback;
  }
}

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDayNumber(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  const current = new Date(year, month - 1, day);
  const anchor = new Date(2026, 0, 5);
  const diff = Math.floor((current - anchor) / 86400000);
  return Math.max(diff, 0);
}

const todayKey = getLocalDateKey();
const curriculumDay = getDayNumber(todayKey);

// Stable, per-day shuffling. The same day + same game always produces the same
// order (so re-rendering never rearranges tiles mid-play), but the correct
// answer is not always in the same spot from one question to the next.
function hashSeed(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededShuffle(items, seedText, options = {}) {
  const list = [...items];
  if (list.length < 2) return list;
  for (let attempt = 0; attempt < 12; attempt += 1) {
    let seed = hashSeed(`${seedText}#${attempt}`);
    const nextRandom = () => {
      seed = (seed + 0x6d2b79f5) >>> 0;
      let t = seed;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const result = [...list];
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(nextRandom() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    const sameAsOriginal = result.every((item, index) => item === list[index]);
    if (!options.avoidOriginalOrder || !sameAsOriginal) return result;
  }
  return [...list.slice(1), list[0]];
}

function shuffledChoices(choices, key) {
  return seededShuffle(choices, `${todayKey}|${key}`);
}
const sectionIds = ["brain", "life", "language", "talk"];
const totalRounds = 12;
const maxRounds = {
  brain: 3,
  life: 3,
  language: 3,
  talk: 3
};

const conversationCoachDeck = [
  {
    topic: "Family Words",
    title: "Keyaan is my brother",
    prompt: "Who is Keyaan to you?",
    model: "Keyaan is my brother.",
    voiceFile: "audio/personality/coach-keyaan-1.mp3",
    voiceKey: "conversationCoachFamily"
  },
  {
    topic: "Family Words",
    title: "Mom and Dad",
    prompt: "Who are you to Mom and Dad?",
    model: "I am Mom and Dad's son.",
    voiceFile: "audio/personality/coach-mom-dad-1.mp3",
    voiceKey: "conversationCoachFamily"
  },
  {
    topic: "Family Words",
    title: "Cousins",
    prompt: "Who are Marcus and Jasmine to you?",
    model: "Marcus and Jasmine are my cousins.",
    voiceFile: "audio/personality/coach-cousins-1.mp3",
    voiceKey: "conversationCoachFamily"
  },
  {
    topic: "Travel Talk",
    title: "Paris memory",
    prompt: "Tell me one thing you remember about Paris.",
    model: "I remember seeing the Eiffel Tower in Paris.",
    voiceFile: "audio/personality/coach-paris-1.mp3",
    voiceKey: "conversationCoachTravel"
  },
  {
    topic: "Travel Talk",
    title: "Barcelona memory",
    prompt: "Who did you travel with in Barcelona?",
    model: "I traveled with my family in Barcelona.",
    voiceFile: "audio/personality/coach-barcelona-1.mp3",
    voiceKey: "conversationCoachTravel"
  },
  {
    topic: "Travel Talk",
    title: "Venice memory",
    prompt: "What do you remember about Venice?",
    model: "I remember the boats in Venice.",
    voiceFile: "audio/personality/coach-venice-1.mp3",
    voiceKey: "conversationCoachTravel"
  },
  {
    topic: "Travel Talk",
    title: "Lisbon memory",
    prompt: "What was one fun thing in Lisbon?",
    model: "I had fun walking around Lisbon.",
    voiceFile: "audio/personality/coach-lisbon-1.mp3",
    voiceKey: "conversationCoachTravel"
  },
  {
    topic: "Travel Talk",
    title: "Favorite trip",
    prompt: "What place would you like to visit again?",
    model: "I would like to visit Sorrento again.",
    voiceKey: "conversationCoachTravel"
  },
  {
    topic: "Granola Kid",
    title: "Buyer greeting",
    prompt: "What can you say to a buyer?",
    model: "Hi, I am Zamaan from Granola Kid.",
    voiceFile: "audio/personality/coach-granola-buyer-1.mp3",
    voiceKey: "conversationCoachBusiness"
  },
  {
    topic: "Granola Kid",
    title: "Thank a buyer",
    prompt: "How can you thank someone for trying a sample?",
    model: "Thank you for trying our granola.",
    voiceFile: "audio/personality/coach-granola-thanks-1.mp3",
    voiceKey: "conversationCoachBusiness"
  },
  {
    topic: "Granola Kid",
    title: "Co-packer",
    prompt: "Who makes the granola?",
    model: "Our co-packer makes the granola.",
    voiceKey: "conversationCoachBusiness"
  },

  // Ask One Back: Coach shares something, then Zamaan asks a question back.
  {
    topic: "Ask One Back",
    title: "How are you?",
    voiceKey: "conversationCoachStart",
    steps: [
      { coach: "Hi Zamaan! How are you today?", say: "I am good. How are you?", ask: true, voiceFile: "audio/personality/askback-1.mp3" }
    ]
  },
  {
    topic: "Ask One Back",
    title: "Favorite food",
    voiceKey: "conversationCoachStart",
    steps: [
      { coach: "I love pizza! It is my favorite. Ask me a question back.", say: "What is your favorite food?", ask: true, voiceFile: "audio/personality/askback-2.mp3" }
    ]
  },
  {
    topic: "Ask One Back",
    title: "At the park",
    voiceKey: "conversationCoachStart",
    steps: [
      { coach: "I went to the park today! Ask me a question.", say: "What did you do at the park?", ask: true, voiceFile: "audio/personality/askback-3.mp3" }
    ]
  },

  // Chat Time: three turns. Coach asks, Zamaan answers, Coach follows up, then Zamaan asks one back.
  {
    topic: "Chat Time",
    title: "Paris chat",
    voiceKey: "conversationCoachTravel",
    steps: [
      { coach: "Tell me one thing you remember about Paris.", say: "I remember seeing the Eiffel Tower in Paris.", voiceFile: "audio/personality/coach-paris-1.mp3" },
      { coach: "Cool! Who were you with?", say: "I was with my family.", voiceFile: "audio/personality/chat-paris-2.mp3" },
      { coach: "Your turn! Ask me one.", say: "Have you been to Paris?", ask: true, voiceFile: "audio/personality/chat-paris-3.mp3" }
    ]
  },
  {
    topic: "Chat Time",
    title: "Keyaan chat",
    voiceKey: "conversationCoachFamily",
    steps: [
      { coach: "Who is Keyaan to you?", say: "Keyaan is my brother.", voiceFile: "audio/personality/coach-keyaan-1.mp3" },
      { coach: "Yep! What is fun to do with Keyaan?", say: "We like to have fun together.", voiceFile: "audio/personality/chat-keyaan-2.mp3" },
      { coach: "Love it! Now ask me one.", say: "Do you have a brother or sister?", ask: true, voiceFile: "audio/personality/chat-keyaan-3.mp3" }
    ]
  },
  {
    topic: "Chat Time",
    title: "Granola Kid chat",
    voiceKey: "conversationCoachBusiness",
    steps: [
      { coach: "What can you say to a buyer?", say: "Hi, I am Zamaan from Granola Kid.", voiceFile: "audio/personality/coach-granola-buyer-1.mp3" },
      { coach: "Nice! What is Granola Kid?", say: "Granola Kid makes yummy granola.", voiceFile: "audio/personality/chat-granola-2.mp3" },
      { coach: "Great pitch! Now ask the buyer one.", say: "Would you like to try some?", ask: true, voiceFile: "audio/personality/chat-granola-3.mp3" }
    ]
  },
  {
    topic: "Chat Time",
    title: "Cousins chat",
    voiceKey: "conversationCoachFamily",
    steps: [
      { coach: "Who are Marcus and Jasmine to you?", say: "Marcus and Jasmine are my cousins.", voiceFile: "audio/personality/coach-cousins-1.mp3" },
      { coach: "What is fun to do with your cousins?", say: "We like to play together.", voiceFile: "audio/personality/chat-cousins-2.mp3" },
      { coach: "Nice one! Now you ask me one.", say: "Do you have cousins?", ask: true, voiceFile: "audio/personality/chat-cousins-3.mp3" }
    ]
  },
  {
    topic: "Chat Time",
    title: "Venice chat",
    voiceKey: "conversationCoachTravel",
    steps: [
      { coach: "What do you remember about Venice?", say: "I remember the boats in Venice.", voiceFile: "audio/personality/coach-venice-1.mp3" },
      { coach: "Boats, yes! Did you like the boats?", say: "Yes, I liked the boats!", voiceFile: "audio/personality/chat-venice-2.mp3" },
      { coach: "Awesome! Now ask me one.", say: "Have you been on a boat?", ask: true, voiceFile: "audio/personality/chat-venice-3.mp3" }
    ]
  }
];

// Every card is a chat of one or more steps. Older single-sentence cards become one-step chats.
function getCoachSteps(card) {
  if (Array.isArray(card.steps) && card.steps.length) return card.steps;
  return [{ coach: card.prompt, say: card.model, voiceFile: card.voiceFile }];
}

// ---------- Pitch Practice: The Granola Kid ----------
// Zamaan's 2-3 minute pitch, cut from his story and kept in his own words.
// Each piece of text is shown on its own line with a pause mark after it, matching the
// pauses in his speech. The voice clips are optional: if a file is missing, the app plays
// a general Granola Kid coach line instead.
const pitchParts = [
  {
    id: "hello",
    title: "Hello",
    coach: "First, say hello and tell them who you are.",
    lines: [
      "Hello,",
      "My name is Zamaan Jivraj, but many people know me as The Granola Kid!"
    ],
    voiceFile: "audio/personality/pitch-hello.mp3"
  },
  {
    id: "start",
    title: "How it started",
    coach: "Now tell them how The Granola Kid started.",
    lines: [
      "During COVID, I began baking bread at home.",
      "Around that time, my mom needed granola, so I decided to try making it.",
      "My brother Keyaan ate the granola as part of his training.",
      "He told me it was so good that I should sell it.",
      "In fact, he was the one who came up with the name The Granola Kid.",
      "That's how my business began — out of our family kitchen, with love, teamwork, and a simple idea."
    ],
    voiceFile: "audio/personality/pitch-start.mp3"
  },
  {
    id: "stores",
    title: "Markets to stores",
    coach: "Tell them how you went from markets to grocery stores.",
    lines: [
      "At first,",
      "my dad drove me to farmers' markets where I sold my granola.",
      "I got to talk to people,",
      "share my story, and see their excitement when they tried the granola!",
      "As the business grew, we started working with Hayley at Made Fresh Foods.",
      "They make our granola using our recipe.",
      "Now,",
      "The Granola Kid is sold in grocery stores, and I get to see it on shelves.",
      "Every time someone buys a bag,",
      "I feel proud."
    ],
    voiceFile: "audio/personality/pitch-stores.mp3"
  },
  {
    id: "recognition",
    title: "Recognition",
    coach: "Tell them about the news, the movie, and the award.",
    lines: [
      "In 2021, I was featured on Global News.",
      "I was also part of the movie \"Minding My Own Business.\"",
      "The Granola Kid was recognized as a finalist in the Untapped Awards for being an inclusive business."
    ],
    voiceFile: "audio/personality/pitch-recognition.mp3"
  },
  {
    id: "forward",
    title: "Looking forward",
    coach: "Last part! Tell them your dream, then ask them to try your granola.",
    lines: [
      "For me, The Granola Kid is more than a business.",
      "It is my way of showing the world that people with Down syndrome have value, skills, and dreams.",
      "I want to keep growing my business, reaching more stores, and sharing my story with more people.",
      "Thank you for listening to my story.",
      "Would you like to try some granola?"
    ],
    voiceFile: "audio/personality/pitch-forward.mp3"
  }
];

// After the full pitch, Coach pretends to be the person Zamaan met and asks follow-up questions.
// Every suggested answer comes from Zamaan's story.
const pitchMeetingQuestions = [
  { coach: "How did you start The Granola Kid?", say: "During COVID, my mom needed granola, so I decided to try making it.", voiceFile: "audio/personality/pitch-q-start.mp3" },
  { coach: "Who came up with the name?", say: "My brother Keyaan came up with the name The Granola Kid.", voiceFile: "audio/personality/pitch-q-name.mp3" },
  { coach: "Where did you sell it first?", say: "At first, my dad drove me to farmers' markets where I sold my granola.", voiceFile: "audio/personality/pitch-q-first.mp3" },
  { coach: "Can you make enough granola for our stores?", say: "Yes! Hayley at Made Fresh Foods makes our granola using our recipe.", voiceFile: "audio/personality/pitch-q-enough.mp3" },
  { coach: "Where can I buy it now?", say: "The Granola Kid is sold in grocery stores.", voiceFile: "audio/personality/pitch-q-where.mp3" },
  { coach: "Have I seen you on the news?", say: "In 2021, I was featured on Global News.", voiceFile: "audio/personality/pitch-q-news.mp3" },
  { coach: "What do you want to do next?", say: "I want to keep growing my business and reaching more stores.", voiceFile: "audio/personality/pitch-q-next.mp3" }
];

// Zamaan's full story, in his own words. Each inner list is one paragraph;
// the app shows a pause mark between the pieces, matching the gaps in his original speech.
const pitchSpeech = [
  {
    "heading": "Hello",
    "paragraphs": [
      [
        "Hello,"
      ],
      [
        "My name is Zamaan Jivraj, but many people know me as The Granola Kid!"
      ],
      [
        "I was born with Down syndrome, and my journey has had many challenges, but also many joys.",
        "I am excited to share my story with you today.",
        "I hope it can encourage other families and show what is possible when we never give up."
      ]
    ]
  },
  {
    "heading": "Starting The Granola Kid",
    "paragraphs": [
      [
        "During COVID, I began baking bread at home.",
        "Around that time, my mom needed granola, so I decided to try making it."
      ],
      [
        "My brother Keyaan ate the granola as part of his training.",
        "He told me it was so good that I should sell it.",
        "In fact, he was the one who came up with the name The Granola Kid."
      ],
      [
        "That's how my business began — out of our family kitchen, with love, teamwork, and a simple idea."
      ]
    ]
  },
  {
    "heading": "From Farmers’ Markets to Grocery Stores",
    "paragraphs": [
      [
        "At first,",
        "my dad drove me to farmers' markets where I sold my granola.",
        "The markets were a great start, because I met many customers who came to love my product.",
        "I got to talk to people,",
        "share my story, and see their excitement when they tried the granola!"
      ],
      [
        "As the business grew,",
        "I became too busy to keep doing the markets. But they were an important step that helped me get noticed.",
        "They taught me how much people enjoyed what I was making."
      ],
      [
        "Now,",
        "The Granola Kid is sold in grocery stores, and I get to see it on shelves.",
        "Every time someone buys a bag,",
        "I feel proud."
      ]
    ]
  },
  {
    "heading": "Recognition Along the Way",
    "paragraphs": [
      [
        "Along my journey, I've been honoured to share my story in different ways."
      ],
      [
        "In 2021, I was featured on Global News."
      ],
      [
        "I was also part of the movie \"Minding My Own Business.\""
      ],
      [
        "More recently, The Granola Kid was recognized as a finalist in the Untapped Awards for being an inclusive business."
      ],
      [
        "Each of these moments showed me that people value not only the product I make, but also the message of possibility behind it."
      ]
    ]
  },
  {
    "heading": "Looking Forward",
    "paragraphs": [
      [
        "For me, The Granola Kid is more than a business. It is my way of showing the world that people with Down syndrome have value, skills, and dreams."
      ],
      [
        "I want to keep growing my business, reaching more stores, and sharing my story with more people."
      ],
      [
        "But even more important, I want to inspire families and young people. I want them to see that a future is possible — a future full of independence, pride, and joy."
      ]
    ]
  },
  {
    "heading": "In Closing",
    "paragraphs": [
      [
        "Thank you for listening to my story."
      ],
      [
        "I want to leave you with this thought: having Down syndrome is not what defines me. What defines me is my determination, my hard work, and my dream to make a difference."
      ],
      [
        "I hope every person with Down syndrome has the chance to find their own dream, and I believe that with support and love, they can achieve amazing things."
      ],
      [
        "Thank you."
      ]
    ]
  }
];

const pitchPartSeconds = 30;
const pitchTargetSeconds = pitchParts.length * pitchPartSeconds; // 2:30
const pitchMaxSeconds = 180; // 3:00
const pitchQuestionsPerMeeting = 2;

const extraGameOrder = [
  { id: "sort", label: "Sort" },
  { id: "pattern", label: "Pattern" },
  { id: "money-math", label: "Money Math" },
  { id: "business", label: "Business" },
  { id: "pronouns", label: "Family Words" },
  { id: "conversation-coach", label: "Conversation Coach" },
  { id: "pitch", label: "Pitch Practice" }
];

const defaultState = {
  name: "Zamaan",
  talkPrompt: "What is one thing you want to do today?",
  message: "Great job. You finished today's adventure.",
  mood: "",
  completed: [],
  rounds: {
    brain: 0,
    life: 0,
    language: 0,
    talk: 0
  },
  date: todayKey
};

const defaultHistory = {
  days: {}
};

const saved = safeParseJSON(localStorage.getItem("dailyAdventure"), null);
const state = saved && saved.date === todayKey
  ? { ...defaultState, ...saved, rounds: { ...defaultState.rounds, ...(saved.rounds || {}) } }
  : defaultState;
const history = { ...defaultHistory, ...safeParseJSON(localStorage.getItem("dailyAdventureHistory"), {}) };
const activityLogs = safeParseJSON(localStorage.getItem("dailyAdventureLogs"), {});

const curriculum = [
  {
    name: "Morning Routine",
    brain: [
    {
      title: "Find the pair",
      prompt: "Tap two cards that go together.",
      cards: [
        { text: "Toothbrush", pair: "teeth" },
        { text: "Bread", pair: "toast" },
        { text: "Toothpaste", pair: "teeth" },
        { text: "Toaster", pair: "toast" }
      ]
    },
    {
      title: "Find the pair",
      prompt: "Tap two cards that go together.",
      cards: [
        { text: "Rain", pair: "weather" },
        { text: "Fork", pair: "table" },
        { text: "Umbrella", pair: "weather" },
        { text: "Plate", pair: "table" }
      ]
    },
    {
      title: "Find the pair",
      prompt: "Tap two cards that go together.",
      cards: [
        { text: "Pillow", pair: "bed" },
        { text: "Soap", pair: "bath" },
        { text: "Blanket", pair: "bed" },
        { text: "Towel", pair: "bath" }
      ]
    }
  ],
    life: [
    {
      title: "Make toast",
      prompt: "Tap the steps in the right order.",
      steps: [
        "Put bread in the toaster",
        "Wait for the toast",
        "Put toast on a plate"
      ]
    },
    {
      title: "Brush teeth",
      prompt: "Tap the steps in the right order.",
      steps: [
        "Put toothpaste on the brush",
        "Brush your teeth",
        "Rinse your mouth"
      ]
    },
    {
      title: "Get ready to go",
      prompt: "Tap the steps in the right order.",
      steps: [
        "Put on shoes",
        "Take your keys or bag",
        "Close the door"
      ]
    }
  ],
    talk: [
    "What do you remember about Paris?",
    "Who did you travel with in Paris?",
    "How did you feel when you saw the Eiffel Tower?"
    ],
    mini: {
      sort: { title: "Food or not food?", prompt: "Tap the things you can eat.", instruction: "Find 2 food choices.", correct: ["Apple", "Soup"], wrong: ["Chair", "Shoes"], success: "You found both foods." },
      pattern: { title: "What comes next?", sequence: ["blue", "red", "blue", "red"], answer: "blue", choices: ["Blue", "Red", "Green"] },
      money: { title: "Pay for a snack", prompt: "The snack costs $3. Which choice pays exactly $3?", answer: "$3", choices: ["$1", "$3", "$5"] }
    }
  },
  {
    name: "Home Helpers",
    brain: [
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Laundry", pair: "wash" }, { text: "Broom", pair: "clean" }, { text: "Washer", pair: "wash" }, { text: "Dustpan", pair: "clean" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Key", pair: "door" }, { text: "Lamp", pair: "light" }, { text: "Door", pair: "door" }, { text: "Switch", pair: "light" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Plant", pair: "water" }, { text: "Mail", pair: "letter" }, { text: "Watering can", pair: "water" }, { text: "Envelope", pair: "letter" }] }
    ],
    life: [
      { title: "Do laundry", prompt: "Tap the steps in the right order.", steps: ["Put clothes in washer", "Add soap", "Start the washer"] },
      { title: "Clean table", prompt: "Tap the steps in the right order.", steps: ["Move dishes", "Wipe the table", "Put cloth away"] },
      { title: "Water a plant", prompt: "Tap the steps in the right order.", steps: ["Fill watering can", "Pour water on soil", "Put can away"] }
    ],
    talk: ["What did you like about Monaco?", "Where did you walk or visit in Monaco?", "How did Monaco feel different from home?"],
    mini: {
      sort: { title: "Cleaning items", prompt: "Tap the things used for cleaning.", instruction: "Find 2 cleaning choices.", correct: ["Broom", "Soap"], wrong: ["Banana", "Hat"], success: "You found the cleaning items." },
      pattern: { title: "What comes next?", sequence: ["green", "green", "blue", "green"], answer: "green", choices: ["Green", "Blue", "Red"] },
      money: { title: "Buy soap", prompt: "Soap costs $4. Which choice pays exactly $4?", answer: "$4", choices: ["$2", "$4", "$6"] }
    }
  },
  {
    name: "Community Day",
    brain: [
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Library", pair: "book" }, { text: "Bus", pair: "ride" }, { text: "Book", pair: "book" }, { text: "Bus stop", pair: "ride" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Doctor", pair: "health" }, { text: "Cashier", pair: "store" }, { text: "Clinic", pair: "health" }, { text: "Register", pair: "store" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Park", pair: "outside" }, { text: "Movie", pair: "theater" }, { text: "Bench", pair: "outside" }, { text: "Ticket", pair: "theater" }] }
    ],
    life: [
      { title: "Ride the bus", prompt: "Tap the steps in the right order.", steps: ["Wait at bus stop", "Show pass or pay", "Sit down safely"] },
      { title: "Visit library", prompt: "Tap the steps in the right order.", steps: ["Choose a book", "Check it out", "Take it home"] },
      { title: "Buy a drink", prompt: "Tap the steps in the right order.", steps: ["Choose drink", "Pay cashier", "Say thank you"] }
    ],
    talk: ["What do you remember about Venice?", "Where did you see water or boats in Venice?", "Who was with you in Venice?"],
    mini: {
      sort: { title: "Community places", prompt: "Tap the places you can visit.", instruction: "Find 2 places.", correct: ["Library", "Park"], wrong: ["Fork", "Pillow"], success: "You found the places." },
      pattern: { title: "What comes next?", sequence: ["red", "blue", "blue", "red"], answer: "blue", choices: ["Blue", "Red", "Green"] },
      money: { title: "Buy a drink", prompt: "The drink costs $2. Which choice pays exactly $2?", answer: "$2", choices: ["$1", "$2", "$5"] }
    }
  },
  {
    name: "Healthy Choices",
    brain: [
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Water", pair: "drink" }, { text: "Shoes", pair: "walk" }, { text: "Cup", pair: "drink" }, { text: "Sidewalk", pair: "walk" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Apple", pair: "fruit" }, { text: "Toothbrush", pair: "teeth" }, { text: "Banana", pair: "fruit" }, { text: "Toothpaste", pair: "teeth" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Pill box", pair: "medicine" }, { text: "Bed", pair: "sleep" }, { text: "Medicine", pair: "medicine" }, { text: "Pillow", pair: "sleep" }] }
    ],
    life: [
      { title: "Wash hands", prompt: "Tap the steps in the right order.", steps: ["Turn on water", "Use soap and scrub", "Rinse and dry"] },
      { title: "Take a walk", prompt: "Tap the steps in the right order.", steps: ["Put on shoes", "Check weather", "Walk safely"] },
      { title: "Drink water", prompt: "Tap the steps in the right order.", steps: ["Get a cup", "Fill with water", "Take a drink"] }
    ],
    talk: ["What did you enjoy in Sorrento?", "What did you see near the water in Sorrento?", "How did you feel during that trip?"],
    mini: {
      sort: { title: "Healthy choices", prompt: "Tap the healthy choices.", instruction: "Find 2 healthy choices.", correct: ["Water", "Walk"], wrong: ["Too much candy", "No sleep"], success: "You found healthy choices." },
      pattern: { title: "What comes next?", sequence: ["blue", "green", "blue", "green"], answer: "blue", choices: ["Blue", "Green", "Red"] },
      money: { title: "Buy fruit", prompt: "Fruit costs $5. Which choice pays exactly $5?", answer: "$5", choices: ["$1", "$3", "$5"] }
    }
  },
  {
    name: "Kitchen Skills",
    brain: [
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Spoon", pair: "soup" }, { text: "Cup", pair: "drink" }, { text: "Soup", pair: "soup" }, { text: "Juice", pair: "drink" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Fridge", pair: "cold" }, { text: "Oven", pair: "hot" }, { text: "Ice", pair: "cold" }, { text: "Pan", pair: "hot" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Napkin", pair: "table" }, { text: "Cereal", pair: "breakfast" }, { text: "Plate", pair: "table" }, { text: "Milk", pair: "breakfast" }] }
    ],
    life: [
      { title: "Make cereal", prompt: "Tap the steps in the right order.", steps: ["Pour cereal", "Add milk", "Use spoon"] },
      { title: "Set table", prompt: "Tap the steps in the right order.", steps: ["Put down plate", "Add fork or spoon", "Add napkin"] },
      { title: "Clean a spill", prompt: "Tap the steps in the right order.", steps: ["Get towel", "Wipe spill", "Throw towel in laundry"] }
    ],
    talk: ["What do you remember about Lisbon?", "Where did you walk or explore in Lisbon?", "What food or snack did you enjoy while traveling?"],
    mini: {
      sort: { title: "Kitchen items", prompt: "Tap the things used in the kitchen.", instruction: "Find 2 kitchen choices.", correct: ["Spoon", "Plate"], wrong: ["Sock", "Book"], success: "You found kitchen items." },
      pattern: { title: "What comes next?", sequence: ["red", "red", "blue", "red"], answer: "red", choices: ["Red", "Blue", "Green"] },
      money: { title: "Buy cereal", prompt: "Cereal costs $6. Which choice pays exactly $6?", answer: "$6", choices: ["$4", "$6", "$8"] }
    }
  },
  {
    name: "Safety Practice",
    brain: [
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Stop sign", pair: "stop" }, { text: "Phone", pair: "call" }, { text: "Stop", pair: "stop" }, { text: "911", pair: "call" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Seat belt", pair: "car" }, { text: "Smoke alarm", pair: "fire" }, { text: "Car", pair: "car" }, { text: "Fire drill", pair: "fire" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Crosswalk", pair: "street" }, { text: "Helmet", pair: "bike" }, { text: "Street", pair: "street" }, { text: "Bicycle", pair: "bike" }] }
    ],
    life: [
      { title: "Cross street", prompt: "Tap the steps in the right order.", steps: ["Stop at curb", "Look both ways", "Cross when safe"] },
      { title: "Car safety", prompt: "Tap the steps in the right order.", steps: ["Sit in seat", "Buckle seat belt", "Keep belt on"] },
      { title: "If lost", prompt: "Tap the steps in the right order.", steps: ["Stay calm", "Find safe helper", "Call family"] }
    ],
    talk: ["What did you like about the Algarve?", "When did you go to the beach or see the water?", "How can you stay safe when traveling?"],
    mini: {
      sort: { title: "Safe choices", prompt: "Tap the safe choices.", instruction: "Find 2 safe choices.", correct: ["Wear seat belt", "Use crosswalk"], wrong: ["Run in street", "Touch hot stove"], success: "You found safe choices." },
      pattern: { title: "What comes next?", sequence: ["green", "red", "green", "red"], answer: "green", choices: ["Green", "Red", "Blue"] },
      money: { title: "Emergency card", prompt: "A card costs $1. Which choice pays exactly $1?", answer: "$1", choices: ["$1", "$2", "$5"] }
    }
  },
  {
    name: "Feelings Day",
    brain: [
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Smile", pair: "happy" }, { text: "Tears", pair: "sad" }, { text: "Happy", pair: "happy" }, { text: "Sad", pair: "sad" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Calm", pair: "relax" }, { text: "Angry", pair: "mad" }, { text: "Deep breath", pair: "relax" }, { text: "Mad face", pair: "mad" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Friend", pair: "kind" }, { text: "Help", pair: "support" }, { text: "Kind words", pair: "kind" }, { text: "Support", pair: "support" }] }
    ],
    life: [
      { title: "Calm down", prompt: "Tap the steps in the right order.", steps: ["Stop and breathe", "Name the feeling", "Ask for help"] },
      { title: "Say sorry", prompt: "Tap the steps in the right order.", steps: ["Look at person", "Say I am sorry", "Try again kindly"] },
      { title: "Share feelings", prompt: "Tap the steps in the right order.", steps: ["Choose feeling", "Use calm words", "Listen to response"] }
    ],
    talk: ["What do you remember about Cordoba?", "What did you see that was beautiful in Cordoba?", "Who helped make the trip fun?"],
    mini: {
      sort: { title: "Feeling words", prompt: "Tap the feeling words.", instruction: "Find 2 feelings.", correct: ["Happy", "Calm"], wrong: ["Table", "Shoe"], success: "You found feeling words." },
      pattern: { title: "What comes next?", sequence: ["blue", "blue", "red", "blue"], answer: "blue", choices: ["Blue", "Red", "Green"] },
      money: { title: "Buy a card", prompt: "A card costs $2. Which choice pays exactly $2?", answer: "$2", choices: ["$1", "$2", "$4"] }
    }
  },
  {
    name: "Weather Day",
    brain: [
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Raincoat", pair: "rain" }, { text: "Sunglasses", pair: "sun" }, { text: "Rain", pair: "rain" }, { text: "Sun", pair: "sun" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Snow", pair: "winter" }, { text: "Shorts", pair: "summer" }, { text: "Gloves", pair: "winter" }, { text: "Warm day", pair: "summer" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Cloud", pair: "sky" }, { text: "Wind", pair: "breeze" }, { text: "Sky", pair: "sky" }, { text: "Breeze", pair: "breeze" }] }
    ],
    life: [
      { title: "Dress for rain", prompt: "Tap the steps in the right order.", steps: ["Check weather", "Put on raincoat", "Take umbrella"] },
      { title: "Sunny day", prompt: "Tap the steps in the right order.", steps: ["Check sun", "Put on sunscreen", "Wear hat"] },
      { title: "Cold day", prompt: "Tap the steps in the right order.", steps: ["Check temperature", "Put on coat", "Wear gloves"] }
    ],
    talk: ["What do you remember about Granada?", "Where did you visit in Granada?", "How did the weather feel when you traveled?"],
    mini: {
      sort: { title: "Rainy day items", prompt: "Tap the rainy day items.", instruction: "Find 2 rainy choices.", correct: ["Umbrella", "Raincoat"], wrong: ["Sunscreen", "Sandals"], success: "You found rainy day items." },
      pattern: { title: "What comes next?", sequence: ["red", "green", "red", "green"], answer: "red", choices: ["Red", "Green", "Blue"] },
      money: { title: "Buy umbrella", prompt: "An umbrella costs $7. Which choice pays exactly $7?", answer: "$7", choices: ["$5", "$7", "$9"] }
    }
  },
  {
    name: "Friendship",
    brain: [
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Wave", pair: "hello" }, { text: "Gift", pair: "birthday" }, { text: "Hello", pair: "hello" }, { text: "Birthday", pair: "birthday" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Listen", pair: "talk" }, { text: "Game", pair: "play" }, { text: "Talk", pair: "talk" }, { text: "Play", pair: "play" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Share", pair: "kind" }, { text: "Phone", pair: "call" }, { text: "Kind", pair: "kind" }, { text: "Call", pair: "call" }] }
    ],
    life: [
      { title: "Greet someone", prompt: "Tap the steps in the right order.", steps: ["Look at person", "Say hello", "Ask a question"] },
      { title: "Take turns", prompt: "Tap the steps in the right order.", steps: ["Wait your turn", "Play your turn", "Let friend go next"] },
      { title: "Call a friend", prompt: "Tap the steps in the right order.", steps: ["Choose contact", "Say hello", "Have a short talk"] }
    ],
    talk: ["What did you like about Barcelona?", "Who did you spend time with in Barcelona?", "What kind thing can you say to someone you travel with?"],
    mini: {
      sort: { title: "Kind actions", prompt: "Tap the kind actions.", instruction: "Find 2 kind choices.", correct: ["Share", "Listen"], wrong: ["Yell", "Push"], success: "You found kind actions." },
      pattern: { title: "What comes next?", sequence: ["green", "blue", "green", "blue"], answer: "green", choices: ["Green", "Blue", "Red"] },
      money: { title: "Buy a small gift", prompt: "A gift costs $4. Which choice pays exactly $4?", answer: "$4", choices: ["$2", "$4", "$5"] }
    }
  },
  {
    name: "Exercise",
    brain: [
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Shoes", pair: "walk" }, { text: "Ball", pair: "throw" }, { text: "Walk", pair: "walk" }, { text: "Throw", pair: "throw" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Music", pair: "dance" }, { text: "Pool", pair: "swim" }, { text: "Dance", pair: "dance" }, { text: "Swim", pair: "swim" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Stretch", pair: "body" }, { text: "Bottle", pair: "water" }, { text: "Body", pair: "body" }, { text: "Water", pair: "water" }] }
    ],
    life: [
      { title: "Go for walk", prompt: "Tap the steps in the right order.", steps: ["Put on shoes", "Choose safe path", "Walk with care"] },
      { title: "Stretch", prompt: "Tap the steps in the right order.", steps: ["Stand still", "Reach arms up", "Relax body"] },
      { title: "Dance break", prompt: "Tap the steps in the right order.", steps: ["Choose music", "Make space", "Dance safely"] }
    ],
    talk: ["What city made you want to walk or move around?", "What music or sounds do you remember from your trips?", "How does your body feel after walking on vacation?"],
    mini: {
      sort: { title: "Movement words", prompt: "Tap the movement words.", instruction: "Find 2 movement choices.", correct: ["Walk", "Dance"], wrong: ["Sleep", "Chair"], success: "You found movement words." },
      pattern: { title: "What comes next?", sequence: ["blue", "red", "green", "blue"], answer: "red", choices: ["Red", "Blue", "Green"] },
      money: { title: "Buy water", prompt: "Water costs $1. Which choice pays exactly $1?", answer: "$1", choices: ["$1", "$3", "$5"] }
    }
  },
  {
    name: "Shopping",
    brain: [
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Cart", pair: "store" }, { text: "Money", pair: "pay" }, { text: "Store", pair: "store" }, { text: "Pay", pair: "pay" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "List", pair: "shop" }, { text: "Receipt", pair: "buy" }, { text: "Shop", pair: "shop" }, { text: "Buy", pair: "buy" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Bag", pair: "carry" }, { text: "Shelf", pair: "items" }, { text: "Carry", pair: "carry" }, { text: "Items", pair: "items" }] }
    ],
    life: [
      { title: "Use a shopping list", prompt: "Tap the steps in the right order.", steps: ["Read list", "Find item", "Put item in cart"] },
      { title: "Pay cashier", prompt: "Tap the steps in the right order.", steps: ["Wait in line", "Pay cashier", "Take receipt"] },
      { title: "Put groceries away", prompt: "Tap the steps in the right order.", steps: ["Bring bags inside", "Put cold food away", "Put bags away"] }
    ],
    talk: ["What did you buy or look at while traveling?", "What is one souvenir or item you remember?", "How do you say thank you when someone helps you on a trip?"],
    mini: {
      sort: { title: "Store items", prompt: "Tap the things you might buy at a store.", instruction: "Find 2 store items.", correct: ["Milk", "Soap"], wrong: ["Cloud", "Doorbell"], success: "You found store items." },
      pattern: { title: "What comes next?", sequence: ["red", "blue", "red", "blue"], answer: "red", choices: ["Red", "Blue", "Green"] },
      money: { title: "Buy milk", prompt: "Milk costs $3. Which choice pays exactly $3?", answer: "$3", choices: ["$2", "$3", "$6"] }
    }
  },
  {
    name: "Time Practice",
    brain: [
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Morning", pair: "breakfast" }, { text: "Night", pair: "bed" }, { text: "Breakfast", pair: "breakfast" }, { text: "Bedtime", pair: "bed" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Clock", pair: "time" }, { text: "Calendar", pair: "date" }, { text: "Time", pair: "time" }, { text: "Date", pair: "date" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Lunch", pair: "noon" }, { text: "Alarm", pair: "wake" }, { text: "Noon", pair: "noon" }, { text: "Wake up", pair: "wake" }] }
    ],
    life: [
      { title: "Morning routine", prompt: "Tap the steps in the right order.", steps: ["Wake up", "Get dressed", "Eat breakfast"] },
      { title: "Bedtime routine", prompt: "Tap the steps in the right order.", steps: ["Put on pajamas", "Brush teeth", "Get in bed"] },
      { title: "Get to appointment", prompt: "Tap the steps in the right order.", steps: ["Check time", "Get ready", "Leave on time"] }
    ],
    talk: ["What do you do in the morning when you travel?", "When do you like to explore a city: morning, afternoon, or evening?", "What helps you get ready for a travel day?"],
    mini: {
      sort: { title: "Morning or night", prompt: "Tap the morning activities.", instruction: "Find 2 morning choices.", correct: ["Breakfast", "Get dressed"], wrong: ["Pajamas", "Bedtime"], success: "You found morning activities." },
      pattern: { title: "What comes next?", sequence: ["green", "red", "red", "green"], answer: "red", choices: ["Red", "Green", "Blue"] },
      money: { title: "Buy calendar", prompt: "A calendar costs $5. Which choice pays exactly $5?", answer: "$5", choices: ["$2", "$5", "$7"] }
    }
  },
  {
    name: "Personal Care",
    brain: [
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Comb", pair: "hair" }, { text: "Soap", pair: "hands" }, { text: "Hair", pair: "hair" }, { text: "Hands", pair: "hands" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Shirt", pair: "clothes" }, { text: "Deodorant", pair: "fresh" }, { text: "Pants", pair: "clothes" }, { text: "Fresh", pair: "fresh" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Shampoo", pair: "shower" }, { text: "Towel", pair: "dry" }, { text: "Shower", pair: "shower" }, { text: "Dry", pair: "dry" }] }
    ],
    life: [
      { title: "Comb hair", prompt: "Tap the steps in the right order.", steps: ["Get comb", "Comb hair", "Put comb away"] },
      { title: "Take shower", prompt: "Tap the steps in the right order.", steps: ["Turn on water", "Wash body", "Dry with towel"] },
      { title: "Choose clothes", prompt: "Tap the steps in the right order.", steps: ["Check weather", "Pick clean clothes", "Get dressed"] }
    ],
    talk: ["What do you pack for a trip?", "What clothes do you like wearing when you travel?", "How do you get ready before leaving the hotel?"],
    mini: {
      sort: { title: "Bathroom items", prompt: "Tap the bathroom items.", instruction: "Find 2 bathroom choices.", correct: ["Soap", "Towel"], wrong: ["Fork", "Remote"], success: "You found bathroom items." },
      pattern: { title: "What comes next?", sequence: ["blue", "green", "green", "blue"], answer: "green", choices: ["Green", "Blue", "Red"] },
      money: { title: "Buy shampoo", prompt: "Shampoo costs $6. Which choice pays exactly $6?", answer: "$6", choices: ["$3", "$6", "$8"] }
    }
  },
  {
    name: "Hobbies",
    brain: [
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Paint", pair: "art" }, { text: "Guitar", pair: "music" }, { text: "Picture", pair: "art" }, { text: "Song", pair: "music" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Puzzle", pair: "pieces" }, { text: "Movie", pair: "screen" }, { text: "Pieces", pair: "pieces" }, { text: "Screen", pair: "screen" }] },
      { title: "Find the pair", prompt: "Tap two cards that go together.", cards: [{ text: "Book", pair: "read" }, { text: "Camera", pair: "photo" }, { text: "Read", pair: "read" }, { text: "Photo", pair: "photo" }] }
    ],
    life: [
      { title: "Start a puzzle", prompt: "Tap the steps in the right order.", steps: ["Open box", "Find edge pieces", "Start puzzle"] },
      { title: "Paint a picture", prompt: "Tap the steps in the right order.", steps: ["Get paper", "Choose colors", "Paint picture"] },
      { title: "Watch movie", prompt: "Tap the steps in the right order.", steps: ["Choose movie", "Sit comfortably", "Press play"] }
    ],
    talk: ["Which trip would you like to talk about today?", "What place would you like to visit again?", "Where would you like to travel next?"],
    mini: {
      sort: { title: "Hobby items", prompt: "Tap the hobby items.", instruction: "Find 2 hobby choices.", correct: ["Puzzle", "Paint"], wrong: ["Toothpaste", "Umbrella"], success: "You found hobby items." },
      pattern: { title: "What comes next?", sequence: ["red", "green", "blue", "red"], answer: "green", choices: ["Green", "Red", "Blue"] },
      money: { title: "Buy paint", prompt: "Paint costs $4. Which choice pays exactly $4?", answer: "$4", choices: ["$1", "$4", "$7"] }
    }
  }
];

const languageDecks = [
  [
    { english: "Water", spanish: "agua", choices: ["agua", "pan", "casa"] },
    { english: "Bread", spanish: "pan", choices: ["sol", "pan", "libro"] },
    { english: "Thank you", spanish: "gracias", choices: ["hola", "gracias", "alto"] }
  ],
  [
    { english: "House", spanish: "casa", choices: ["casa", "leche", "amigo"] },
    { english: "Clean", spanish: "limpio", choices: ["trabajo", "limpio", "frio"] },
    { english: "Work", spanish: "trabajo", choices: ["trabajo", "plato", "noche"] }
  ],
  [
    { english: "Bus", spanish: "autobus", choices: ["autobus", "manzana", "pelo"] },
    { english: "Library", spanish: "biblioteca", choices: ["cliente", "biblioteca", "lluvia"] },
    { english: "Friend", spanish: "amigo", choices: ["jabon", "amigo", "dinero"] }
  ],
  [
    { english: "Apple", spanish: "manzana", choices: ["manzana", "precio", "ayuda"] },
    { english: "Walk", spanish: "caminar", choices: ["caminar", "musica", "toalla"] },
    { english: "Calm", spanish: "tranquilo", choices: ["frio", "tranquilo", "cliente"] }
  ],
  [
    { english: "Milk", spanish: "leche", choices: ["leche", "sol", "hoy"] },
    { english: "Spoon", spanish: "cuchara", choices: ["cuchara", "alto", "venta"] },
    { english: "Plate", spanish: "plato", choices: ["plato", "adios", "pintar"] }
  ],
  [
    { english: "Stop", spanish: "alto", choices: ["alto", "feliz", "libro"] },
    { english: "Help", spanish: "ayuda", choices: ["ayuda", "precio", "bailar"] },
    { english: "Safe", spanish: "seguro", choices: ["seguro", "pan", "casa"] }
  ],
  [
    { english: "Happy", spanish: "feliz", choices: ["feliz", "agua", "cliente"] },
    { english: "Tired", spanish: "cansado", choices: ["trabajo", "cansado", "plato"] },
    { english: "Calm", spanish: "tranquilo", choices: ["tranquilo", "jabon", "sol"] }
  ],
  [
    { english: "Sun", spanish: "sol", choices: ["sol", "leche", "venta"] },
    { english: "Rain", spanish: "lluvia", choices: ["lluvia", "pelo", "precio"] },
    { english: "Cold", spanish: "frio", choices: ["frio", "amigo", "cuchara"] }
  ],
  [
    { english: "Hello", spanish: "hola", choices: ["hola", "noche", "dinero"] },
    { english: "Goodbye", spanish: "adios", choices: ["adios", "agua", "caminar"] },
    { english: "Friend", spanish: "amigo", choices: ["libro", "amigo", "alto"] }
  ],
  [
    { english: "Dance", spanish: "bailar", choices: ["bailar", "toalla", "cliente"] },
    { english: "Music", spanish: "musica", choices: ["musica", "frio", "pan"] },
    { english: "Water", spanish: "agua", choices: ["agua", "pintar", "precio"] }
  ],
  [
    { english: "Money", spanish: "dinero", choices: ["dinero", "sol", "jabon"] },
    { english: "Price", spanish: "precio", choices: ["precio", "amigo", "leche"] },
    { english: "Customer", spanish: "cliente", choices: ["cliente", "hoy", "casa"] }
  ],
  [
    { english: "Morning", spanish: "manana", choices: ["manana", "lluvia", "plato"] },
    { english: "Night", spanish: "noche", choices: ["noche", "seguro", "venta"] },
    { english: "Today", spanish: "hoy", choices: ["hoy", "libro", "feliz"] }
  ],
  [
    { english: "Soap", spanish: "jabon", choices: ["jabon", "cliente", "sol"] },
    { english: "Towel", spanish: "toalla", choices: ["toalla", "dinero", "hola"] },
    { english: "Hair", spanish: "pelo", choices: ["pelo", "ayuda", "manzana"] }
  ],
  [
    { english: "Book", spanish: "libro", choices: ["libro", "frio", "cuchara"] },
    { english: "Music", spanish: "musica", choices: ["musica", "precio", "alto"] },
    { english: "Paint", spanish: "pintar", choices: ["pintar", "agua", "noche"] }
  ]
];

const moneyMathDecks = [
  [
    { title: "Snack change", prompt: "You have $5. A snack costs $3. How much money is left?", answer: "$2", choices: ["$1", "$2", "$4"] },
    { title: "Two items", prompt: "A drink is $2 and chips are $3. How much together?", answer: "$5", choices: ["$4", "$5", "$6"] },
    { title: "Business sale", prompt: "A customer pays $10 for a $7 item. How much change?", answer: "$3", choices: ["$2", "$3", "$5"] }
  ],
  [
    { title: "Save money", prompt: "You save $2 today and $2 tomorrow. How much saved?", answer: "$4", choices: ["$3", "$4", "$5"] },
    { title: "Buy cereal", prompt: "Cereal costs $6. You have $8. How much is left?", answer: "$2", choices: ["$1", "$2", "$3"] },
    { title: "Small purchase", prompt: "A card costs $1 and a sticker costs $2. How much total?", answer: "$3", choices: ["$2", "$3", "$4"] }
  ],
  [
    { title: "Earn money", prompt: "You earn $4, then earn $3 more. How much money?", answer: "$7", choices: ["$6", "$7", "$8"] },
    { title: "Umbrella change", prompt: "An umbrella costs $7. You pay $10. How much change?", answer: "$3", choices: ["$2", "$3", "$4"] },
    { title: "Gift budget", prompt: "You have $5. A gift costs $4. How much is left?", answer: "$1", choices: ["$1", "$2", "$3"] }
  ],
  [
    { title: "Water bottles", prompt: "One water is $1. Two waters cost how much?", answer: "$2", choices: ["$1", "$2", "$3"] },
    { title: "Store math", prompt: "Milk costs $3 and soap costs $4. How much together?", answer: "$7", choices: ["$6", "$7", "$8"] },
    { title: "Calendar change", prompt: "A calendar costs $5. You pay $10. How much change?", answer: "$5", choices: ["$4", "$5", "$6"] }
  ],
  [
    { title: "Care items", prompt: "Soap costs $2 and shampoo costs $6. How much together?", answer: "$8", choices: ["$7", "$8", "$9"] },
    { title: "Art supplies", prompt: "Paint costs $4. You buy two. How much total?", answer: "$8", choices: ["$6", "$8", "$10"] },
    { title: "Lunch budget", prompt: "Lunch costs $6. You have $10. How much is left?", answer: "$4", choices: ["$2", "$4", "$6"] }
  ],
  [
    { title: "Customer order", prompt: "A customer buys 2 items for $3 each. How much total?", answer: "$6", choices: ["$5", "$6", "$8"] },
    { title: "Make change", prompt: "The price is $4. The customer pays $5. How much change?", answer: "$1", choices: ["$1", "$2", "$3"] },
    { title: "Add sales", prompt: "You sell one item for $5 and one for $2. How much money?", answer: "$7", choices: ["$6", "$7", "$8"] }
  ],
  [
    { title: "Two snacks", prompt: "One snack is $2. Two snacks cost how much?", answer: "$4", choices: ["$2", "$4", "$6"] },
    { title: "Save more", prompt: "You have $3 and save $5 more. How much now?", answer: "$8", choices: ["$6", "$8", "$9"] },
    { title: "Spend money", prompt: "You have $9 and spend $4. How much is left?", answer: "$5", choices: ["$4", "$5", "$6"] }
  ],
  [
    { title: "Rainy day buy", prompt: "A raincoat costs $8. You pay $10. How much change?", answer: "$2", choices: ["$1", "$2", "$3"] },
    { title: "Two drinks", prompt: "A drink is $2. Two drinks cost how much?", answer: "$4", choices: ["$3", "$4", "$5"] },
    { title: "Add coins", prompt: "$1 plus $3 equals how much?", answer: "$4", choices: ["$2", "$4", "$5"] }
  ],
  [
    { title: "Gift and card", prompt: "A gift is $4 and a card is $2. How much together?", answer: "$6", choices: ["$5", "$6", "$7"] },
    { title: "Change back", prompt: "The total is $6. You pay $10. How much change?", answer: "$4", choices: ["$3", "$4", "$5"] },
    { title: "Save for gift", prompt: "You saved $5 and need $8. How much more?", answer: "$3", choices: ["$2", "$3", "$4"] }
  ],
  [
    { title: "Water sale", prompt: "You sell 3 waters for $1 each. How much money?", answer: "$3", choices: ["$2", "$3", "$4"] },
    { title: "Buy water", prompt: "Water costs $1. You have $5. How much is left?", answer: "$4", choices: ["$3", "$4", "$5"] },
    { title: "Add dollars", prompt: "$2 plus $6 equals how much?", answer: "$8", choices: ["$7", "$8", "$9"] }
  ],
  [
    { title: "Grocery total", prompt: "Milk is $3 and bread is $2. How much together?", answer: "$5", choices: ["$4", "$5", "$6"] },
    { title: "Pay cashier", prompt: "The total is $5. You pay $10. How much change?", answer: "$5", choices: ["$4", "$5", "$6"] },
    { title: "Business total", prompt: "Two customers pay $4 each. How much money?", answer: "$8", choices: ["$6", "$8", "$10"] }
  ],
  [
    { title: "Morning sale", prompt: "You sell one item for $6 and one for $3. How much total?", answer: "$9", choices: ["$8", "$9", "$10"] },
    { title: "Appointment budget", prompt: "You have $10 and spend $5. How much is left?", answer: "$5", choices: ["$4", "$5", "$6"] },
    { title: "Double dollars", prompt: "$4 plus $4 equals how much?", answer: "$8", choices: ["$6", "$8", "$10"] }
  ],
  [
    { title: "Soap and towel", prompt: "Soap is $2 and a towel is $5. How much together?", answer: "$7", choices: ["$6", "$7", "$8"] },
    { title: "Shampoo change", prompt: "Shampoo costs $6. You pay $10. How much change?", answer: "$4", choices: ["$3", "$4", "$5"] },
    { title: "Care budget", prompt: "You have $8 and spend $3. How much is left?", answer: "$5", choices: ["$4", "$5", "$6"] }
  ],
  [
    { title: "Paint sale", prompt: "Paint costs $4. You sell 2. How much money?", answer: "$8", choices: ["$6", "$8", "$10"] },
    { title: "Book and music", prompt: "A book is $5 and music is $3. How much together?", answer: "$8", choices: ["$7", "$8", "$9"] },
    { title: "Art change", prompt: "Art supplies cost $7. You pay $10. How much change?", answer: "$3", choices: ["$2", "$3", "$4"] }
  ]
];

const businessPracticeDecks = [
  { title: "Our business", prompt: "Our co-packer makes the granola. What does our business focus on?", answer: "Sales and marketing", choices: ["Sales and marketing", "Building cars", "Washing dishes"] },
  { title: "Who is a buyer?", prompt: "Who might buy granola for a store, cafe, or office?", answer: "A buyer", choices: ["A buyer", "A bus driver", "A dentist"] },
  { title: "Sample follow-up", prompt: "A buyer tried a granola sample. What should we do next?", answer: "Follow up kindly", choices: ["Follow up kindly", "Never talk again", "Hide the sample"] },
  { title: "Brand story", prompt: "What helps people remember our granola?", answer: "A clear brand story", choices: ["A clear brand story", "No information", "A messy note"] },
  { title: "Marketing", prompt: "What is marketing?", answer: "Helping people learn about our granola", choices: ["Helping people learn about our granola", "Keeping it secret", "Throwing papers away"] },
  { title: "Sales", prompt: "What is sales?", answer: "Helping buyers decide if granola is a good fit", choices: ["Helping buyers decide if granola is a good fit", "Ignoring buyers", "Changing the weather"] },
  { title: "Co-packer role", prompt: "Who makes the granola for our business?", answer: "Our co-packer", choices: ["Our co-packer", "The buyer", "The delivery truck"] },
  { title: "End customer", prompt: "Who is the end customer?", answer: "The person who eats the granola", choices: ["The person who eats the granola", "The shelf", "The box"] },
  { title: "Buyer question", prompt: "A buyer asks about our granola. What should Zamaan do first?", answer: "Listen carefully", choices: ["Listen carefully", "Talk over them", "Walk away"] },
  { title: "Good follow-up", prompt: "Which follow-up message sounds best?", answer: "Thank you for trying our granola.", choices: ["Thank you for trying our granola.", "Do not answer me.", "I forgot everything."] },
  { title: "Sales meeting", prompt: "Before talking to a buyer, what should we know?", answer: "Our granola story", choices: ["Our granola story", "A random song", "Nothing at all"] },
  { title: "Customer feedback", prompt: "An end customer says they like the granola. What should we say?", answer: "Thank you for the feedback.", choices: ["Thank you for the feedback.", "That does not matter.", "Stop talking."] },
  { title: "Next buyer step", prompt: "After a buyer is interested, what is a good next step?", answer: "Ask about the next order step", choices: ["Ask about the next order step", "Forget their name", "Close the computer"] },
  { title: "Business focus", prompt: "What does Zamaan practice for the granola business?", answer: "Sales, marketing, and buyer care", choices: ["Sales, marketing, and buyer care", "Making shoes", "Fixing phones"] }
];

const pronounPracticeDecks = [
  { title: "My brother", prompt: "Keyaan is Zamaan's ____.", answer: "brother", choices: ["brother", "son", "dad"] },
  { title: "Mom's son", prompt: "Mom says, 'Keyaan is my son.' Who is Keyaan to Mom?", answer: "son", choices: ["son", "brother", "uncle"] },
  { title: "My cousin", prompt: "Marcus is Zamaan's ____.", answer: "cousin", choices: ["cousin", "son", "grandmother"] },
  { title: "Her cousin", prompt: "Jasmine is a girl. For Zamaan, Jasmine is his ____.", answer: "cousin", choices: ["cousin", "brother", "dad"] },
  { title: "Grandmother", prompt: "Zamaan can say, 'She is my grandmother.' Who is she?", answer: "Grandmother", choices: ["Grandmother", "Keyaan", "Harold"] },
  { title: "My grandmothers", prompt: "Zamaan's grandmothers are his ____.", answer: "family", choices: ["family", "buyers", "co-packers"] },
  { title: "My friend", prompt: "Harold is Zamaan's ____.", answer: "friend", choices: ["friend", "son", "mom"] },
  { title: "His friend", prompt: "Aaron is a boy. For Zamaan, Aaron is his ____.", answer: "friend", choices: ["friend", "grandmother", "brother"] },
  { title: "Another friend", prompt: "David is Zamaan's ____.", answer: "friend", choices: ["friend", "son", "dad"] },
  { title: "Our family", prompt: "Zamaan and Keyaan are ____.", answer: "brothers", choices: ["brothers", "customers", "co-packers"] },
  { title: "Mom's children", prompt: "Zamaan and Keyaan are Mom's ____.", answer: "sons", choices: ["sons", "brothers", "buyers"] },
  { title: "I am", prompt: "Zamaan can say, 'I am Mom's ____.'", answer: "son", choices: ["son", "brother", "mom"] },
  { title: "He is", prompt: "Zamaan can say, 'Keyaan is my ____.'", answer: "brother", choices: ["brother", "son", "mom"] },
  { title: "Family or friend", prompt: "Which sentence is right for Zamaan?", answer: "Harold is my friend.", choices: ["Harold is my friend.", "Harold is my son.", "Harold is my grandmother."] }
];

const sentenceFrames = [
  {
    first: "Who + What: I was with ___. We ___.",
    third: "Who + What: Zamaan was with ___. They ___."
  },
  {
    first: "Where + When: I went to ___ in the morning / afternoon / evening.",
    third: "Where + When: Zamaan went to ___ in the morning / afternoon / evening."
  },
  {
    first: "How + Why: I felt ___. I felt that way because ___.",
    third: "How + Why: Zamaan felt ___. He felt that way because ___."
  }
];

const answerStyleHints = {
  first: {
    label: "I / my answer",
    hint: "Example: I went to Paris with Mom.",
    placeholder: "Try 1 or 2 sentences. Example: I went to Paris with Mom."
  },
  third: {
    label: "Zamaan answer",
    hint: "Example: Zamaan went to Paris with Mom.",
    placeholder: "Try 1 or 2 sentences. Example: Zamaan went to Paris with Mom."
  }
};

function getDifficultyLevel() {
  const savedLevel = Number(localStorage.getItem("dailyAdventureDifficulty") || "2");
  return [1, 2, 3].includes(savedLevel) ? savedLevel : 2;
}

function saveDifficultyLevel(level) {
  const normalizedLevel = [1, 2, 3].includes(Number(level)) ? String(level) : "2";
  localStorage.setItem("dailyAdventureDifficulty", normalizedLevel);
}

function isFocusModeEnabled() {
  return localStorage.getItem("dailyAdventureFocusMode") !== "off";
}

function saveFocusMode(enabled) {
  localStorage.setItem("dailyAdventureFocusMode", enabled ? "on" : "off");
}

function getDifficultyLabel() {
  const level = getDifficultyLevel();
  if (level === 1) return "Level 1 - more support";
  if (level === 3) return "Level 3 - more challenge";
  return "Level 2 - current level";
}

function getPlanLabel() {
  return `${todayPlan.name} · ${getDifficultyLabel()}`;
}

function getMoneyMathForDifficulty(baseDeck, level, dayIndex) {
  if (level === 1) {
    const simpleDecks = [
      [
        { title: "One more dollar", prompt: "You have $1 and get $1 more. How much money?", answer: "$2", choices: ["$1", "$2", "$3"] },
        { title: "Small change", prompt: "You have $3. You spend $1. How much is left?", answer: "$2", choices: ["$1", "$2", "$3"] },
        { title: "Two snacks", prompt: "One snack costs $1. Two snacks cost how much?", answer: "$2", choices: ["$1", "$2", "$3"] }
      ],
      [
        { title: "Count dollars", prompt: "$2 plus $1 equals how much?", answer: "$3", choices: ["$2", "$3", "$4"] },
        { title: "Pay exact", prompt: "The item costs $2. Which money pays exactly $2?", answer: "$2", choices: ["$1", "$2", "$5"] },
        { title: "Money left", prompt: "You have $4. You spend $2. How much is left?", answer: "$2", choices: ["$1", "$2", "$3"] }
      ]
    ];
    return simpleDecks[dayIndex % simpleDecks.length];
  }

  if (level === 3) {
    const challengeDecks = [
      [
        { title: "Granola order", prompt: "A buyer orders 2 cases at $6 each. How much total?", answer: "$12", choices: ["$10", "$12", "$14"] },
        { title: "Buyer change", prompt: "The sample pack costs $7. The buyer pays $20. How much change?", answer: "$13", choices: ["$11", "$13", "$15"] },
        { title: "Two-step sale", prompt: "You sell one bag for $5 and two bars for $3 each. How much total?", answer: "$11", choices: ["$8", "$11", "$13"] }
      ],
      [
        { title: "Marketing budget", prompt: "You have $15. You spend $6 on flyers. How much is left?", answer: "$9", choices: ["$7", "$9", "$11"] },
        { title: "Repeat order", prompt: "A cafe buys 3 boxes at $4 each. How much total?", answer: "$12", choices: ["$10", "$12", "$16"] },
        { title: "Savings goal", prompt: "You saved $8 and need $15. How much more do you need?", answer: "$7", choices: ["$5", "$7", "$9"] }
      ]
    ];
    return challengeDecks[dayIndex % challengeDecks.length];
  }

  return baseDeck;
}

function applyExternalQuestionBank(questionBank) {
  if (!questionBank || typeof questionBank !== "object") return;

  const extraDays = Array.isArray(questionBank.curriculum)
    ? questionBank.curriculum
    : Array.isArray(questionBank.days)
      ? questionBank.days
      : [];
  extraDays.forEach((day) => {
    if (day && day.name && Array.isArray(day.brain) && Array.isArray(day.life) && Array.isArray(day.talk) && day.mini) {
      curriculum.push(day);
    }
  });

  if (Array.isArray(questionBank.languageDecks)) {
    questionBank.languageDecks.forEach((deck) => {
      if (Array.isArray(deck) && deck.length) languageDecks.push(deck);
    });
  }

  if (Array.isArray(questionBank.moneyMathDecks)) {
    questionBank.moneyMathDecks.forEach((deck) => {
      if (Array.isArray(deck) && deck.length) moneyMathDecks.push(deck);
    });
  }

  if (Array.isArray(questionBank.businessPracticeDecks)) {
    questionBank.businessPracticeDecks.forEach((question) => {
      if (question && question.title && question.prompt && question.answer && Array.isArray(question.choices)) {
        businessPracticeDecks.push(question);
      }
    });
  }

  if (Array.isArray(questionBank.pronounPracticeDecks)) {
    questionBank.pronounPracticeDecks.forEach((question) => {
      if (question && question.title && question.prompt && question.answer && Array.isArray(question.choices)) {
        pronounPracticeDecks.push(question);
      }
    });
  }
}

const externalQuestionBank = loadExternalQuestionBank();
applyExternalQuestionBank(externalQuestionBank);
const activeDayIndex = curriculumDay % curriculum.length;
const activeCycleLength = curriculum.length;
const activeDayNumber = activeDayIndex + 1;

const todayPlan = curriculum[activeDayIndex];
const todayLanguage = languageDecks[activeDayIndex % languageDecks.length];
const todayMoneyMath = getMoneyMathForDifficulty(moneyMathDecks[activeDayIndex % moneyMathDecks.length], getDifficultyLevel(), activeDayIndex);
const todayBusinessPractice = businessPracticeDecks[activeDayIndex % businessPracticeDecks.length];
const todayPronounPractice = pronounPracticeDecks[activeDayIndex % pronounPracticeDecks.length];

const title = document.querySelector("#page-title");
const todayLabel = document.querySelector("#todayLabel");
const progressCount = document.querySelector("#progressCount");
const progressBar = document.querySelector("#progressBar");
const roundsLeftLabel = document.querySelector("#roundsLeftLabel");
const todayPath = document.querySelector("#todayPath");
const celebration = document.querySelector("#celebration");
const stars = [...document.querySelectorAll(".star")];
const activities = [...document.querySelectorAll(".activity")];
const talkPrompt = document.querySelector("#talkPrompt");
const talkAnswer = document.querySelector("#talkAnswer");
const sentenceExamples = document.querySelector("#sentenceExamples");
const answerStyleButtons = [...document.querySelectorAll("[data-answer-style]")];
const answerStyleHint = document.querySelector("#answerStyleHint");
const languagePrompt = document.querySelector("#languagePrompt");
const languageWord = document.querySelector("#languageWord");
const languageChoices = document.querySelector(".language-choices");
const caregiverToggle = document.querySelector(".caregiver-toggle");
const caregiverPanel = document.querySelector("#caregiver-panel");
const nameInput = document.querySelector("#nameInput");
const difficultyInput = document.querySelector("#difficultyInput");
const focusModeInput = document.querySelector("#focusModeInput");
const largeTextInput = document.querySelector("#largeTextInput");
const highContrastInput = document.querySelector("#highContrastInput");
const extraHintsInput = document.querySelector("#extraHintsInput");
const reduceMotionInput = document.querySelector("#reduceMotionInput");
const replayAudioInput = document.querySelector("#replayAudioInput");
const promptInput = document.querySelector("#promptInput");
const messageInput = document.querySelector("#messageInput");
const pinInput = document.querySelector("#pinInput");
const whatsappPhoneInput = document.querySelector("#whatsappPhoneInput");
const resetProgress = document.querySelector("#resetProgress");
const lockApp = document.querySelector("#lockApp");
const memoryGame = document.querySelector("[data-memory-game]");
const sequenceGame = document.querySelector("[data-sequence-game]");
const miniGames = document.querySelector(".mini-games");
const pinGate = document.querySelector("#pinGate");
const pinMessage = document.querySelector("#pinMessage");
const pinDots = [...document.querySelectorAll("#pinDisplay span")];
const reportSummary = document.querySelector("#reportSummary");
const reportList = document.querySelector("#reportList");
const syncUrlInput = document.querySelector("#syncUrlInput");
const familyCodeInput = document.querySelector("#familyCodeInput");
const familyCodeRevealButton = document.createElement("button");
const syncStatus = document.querySelector("#syncStatus");
const lastSyncStatus = document.querySelector("#lastSyncStatus");
const shareSyncSetup = document.querySelector("#shareSyncSetup");
const copySyncSetup = document.querySelector("#copySyncSetup");
const syncSetupCode = document.querySelector("#syncSetupCode");
const copySyncCode = document.querySelector("#copySyncCode");
const importSyncCode = document.querySelector("#importSyncCode");
const testSync = document.querySelector("#testSync");
const loadParentView = document.querySelector("#loadParentView");
const parentViewStatus = document.querySelector("#parentViewStatus");
const parentViewResults = document.querySelector("#parentViewResults");
const levelBadge = document.querySelector("#levelBadge");
const soundToggle = document.querySelector("#soundToggle");
const toggleExtraGames = document.querySelector("#toggleExtraGames");
const extraGames = document.querySelector("#extraGames");
const gamesDescription = document.querySelector("#gamesDescription");
const movementBreak = document.querySelector("#movementBreak");
const startMovementBreak = document.querySelector("#startMovementBreak");
const skipMovementBreak = document.querySelector("#skipMovementBreak");
const movementTimer = document.querySelector("#movementTimer");
const rewardPanel = document.querySelector(".reward");
const calendarPanel = document.querySelector(".calendar-panel");
const completionPanel = document.querySelector("#completionPanel");
const sendCompletionUpdate = document.querySelector("#sendCompletionUpdate");
const shareCompletionUpdate = document.querySelector("#shareCompletionUpdate");
const hasDailyPage = Boolean(document.querySelector("[data-complete-talk]"));

let memoryPicks = [];
let sequenceStep = 1;
let enteredPin = "";
let selectedAnswerStyle = "first";
let latestParentViewData = null;
let movementInterval = null;
const sortPicks = new Set();
const retryCounts = new Map();
const accessibilityDefaults = {
  largeText: false,
  highContrast: false,
  extraHints: false,
  reduceMotion: false,
  replayAudio: true
};

function save() {
  localStorage.setItem("dailyAdventure", JSON.stringify(state));
}

function saveHistory() {
  localStorage.setItem("dailyAdventureHistory", JSON.stringify(history));
}

function saveLogs() {
  localStorage.setItem("dailyAdventureLogs", JSON.stringify(activityLogs));
}

function isSoundEnabled() {
  return localStorage.getItem("dailyAdventureSound") !== "off";
}

function saveSoundEnabled(enabled) {
  localStorage.setItem("dailyAdventureSound", enabled ? "on" : "off");
}

function getWhatsappPhone() {
  return localStorage.getItem("dailyAdventureWhatsappPhone") || "";
}

function saveWhatsappPhone(value) {
  const digits = String(value || "").replace(/\D/g, "");
  localStorage.setItem("dailyAdventureWhatsappPhone", digits);
}

function getAccessibilitySettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("dailyAdventureAccessibility") || "{}");
    return { ...accessibilityDefaults, ...saved };
  } catch (error) {
    console.error("Daily Adventure: could not read accessibility settings, using defaults.", error);
    return { ...accessibilityDefaults };
  }
}

function saveAccessibilitySettings(settings) {
  localStorage.setItem("dailyAdventureAccessibility", JSON.stringify({
    ...accessibilityDefaults,
    ...settings
  }));
  applyAccessibilitySettings();
}

function applyAccessibilitySettings() {
  const settings = getAccessibilitySettings();
  document.body.classList.toggle("a11y-large-text", settings.largeText);
  document.body.classList.toggle("a11y-high-contrast", settings.highContrast);
  document.body.classList.toggle("a11y-reduce-motion", settings.reduceMotion);
  document.body.classList.toggle("a11y-extra-hints", settings.extraHints);
  document.body.classList.toggle("a11y-replay-audio", settings.replayAudio);

  if (largeTextInput) largeTextInput.checked = settings.largeText;
  const quickLargeText = document.querySelector("#quickLargeText");
  if (quickLargeText) quickLargeText.checked = settings.largeText;
  if (highContrastInput) highContrastInput.checked = settings.highContrast;
  if (extraHintsInput) extraHintsInput.checked = settings.extraHints;
  if (reduceMotionInput) reduceMotionInput.checked = settings.reduceMotion;
  if (replayAudioInput) replayAudioInput.checked = settings.replayAudio;
}

function isExtraHintsEnabled() {
  return getAccessibilitySettings().extraHints;
}

function isReplayAudioEnabled() {
  return getAccessibilitySettings().replayAudio;
}

function getScrollBehavior() {
  return getAccessibilitySettings().reduceMotion ? "auto" : "smooth";
}

function getRetryFeedback(key, hint, correctAnswer) {
  const attempts = (retryCounts.get(key) || 0) + 1;
  retryCounts.set(key, attempts);
  if (attempts === 1 && !isExtraHintsEnabled()) return "Good try. Try again.";
  if (attempts <= (isExtraHintsEnabled() ? 1 : 2)) return `Here is a hint: ${hint}`;
  return `The answer is ${correctAnswer}. Tap it to continue.`;
}

function getRetryAttemptCount(key) {
  return retryCounts.get(key) || 0;
}

function clearRetry(key) {
  retryCounts.delete(key);
}

function getSyncConfig() {
  return {
    url: localStorage.getItem("dailyAdventureSyncUrl") || "",
    familyCode: localStorage.getItem("dailyAdventureFamilyCode") || ""
  };
}

function saveSyncConfig() {
  if (!syncUrlInput || !familyCodeInput) return;
  localStorage.setItem("dailyAdventureSyncUrl", syncUrlInput.value.trim());
  localStorage.setItem("dailyAdventureFamilyCode", familyCodeInput.value.trim());
  updateSyncStatus();
}

function setupFamilyCodeReveal() {
  if (!familyCodeInput || familyCodeRevealButton.isConnected) return;

  const wrapper = document.createElement("div");
  wrapper.className = "secret-input-row";
  familyCodeInput.parentNode.insertBefore(wrapper, familyCodeInput);
  wrapper.appendChild(familyCodeInput);

  familyCodeRevealButton.type = "button";
  familyCodeRevealButton.className = "secret-toggle";
  familyCodeRevealButton.textContent = "Show 👁";
  familyCodeRevealButton.setAttribute("aria-label", "Show family code");
  familyCodeRevealButton.addEventListener("click", () => {
    const willShow = familyCodeInput.type === "password";
    familyCodeInput.type = willShow ? "text" : "password";
    familyCodeRevealButton.textContent = willShow ? "Hide 🙈" : "Show 👁";
    familyCodeRevealButton.setAttribute("aria-label", willShow ? "Hide family code" : "Show family code");
  });

  wrapper.appendChild(familyCodeRevealButton);
}

function updateSyncStatus() {
  if (!syncStatus) return;
  const { url, familyCode } = getSyncConfig();
  syncStatus.textContent = url && familyCode
    ? "Sync is set up. New completed rounds will be sent to the private Sheet."
    : "Sync is not set up yet.";
  updateLastSyncStatus();
}

function updateLastSyncStatus() {
  if (!lastSyncStatus) return;

  const lastSyncedAt = localStorage.getItem("dailyAdventureLastSyncedAt");
  lastSyncStatus.textContent = lastSyncedAt
    ? `Last synced: ${new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }).format(new Date(lastSyncedAt))}`
    : "Last synced: never";
}

function markLastSynced() {
  localStorage.setItem("dailyAdventureLastSyncedAt", new Date().toISOString());
  updateLastSyncStatus();
}

function encodeSetupData(data) {
  return btoa(JSON.stringify(data));
}

function decodeSetupData(value) {
  return JSON.parse(atob(value));
}

function getSetupLink() {
  const syncUrl = syncUrlInput?.value.trim() || getSyncConfig().url;
  const familyCode = familyCodeInput?.value.trim() || getSyncConfig().familyCode;

  if (!syncUrl || !familyCode) {
    if (syncStatus) {
      syncStatus.textContent = "Add the Sync web app URL and family code first. Then send the iPhone setup link.";
    }
    return "";
  }

  const setupData = encodeURIComponent(encodeSetupData({ syncUrl, familyCode }));
  return `${window.location.href.split("#")[0]}#syncSetup=${setupData}`;
}

function getSetupCode() {
  const syncUrl = syncUrlInput?.value.trim() || getSyncConfig().url;
  const familyCode = familyCodeInput?.value.trim() || getSyncConfig().familyCode;

  if (!syncUrl || !familyCode) {
    if (syncStatus) {
      syncStatus.textContent = "Add the Sync web app URL and family code first. Then copy the setup code.";
    }
    return "";
  }

  return encodeSetupData({ syncUrl, familyCode });
}

function saveDecodedSetup(setup) {
  if (!setup.syncUrl || !setup.familyCode) return false;

  localStorage.setItem("dailyAdventureSyncUrl", setup.syncUrl);
  localStorage.setItem("dailyAdventureFamilyCode", setup.familyCode);

  if (syncUrlInput) {
    syncUrlInput.value = setup.syncUrl;
  }
  if (familyCodeInput) {
    familyCodeInput.value = setup.familyCode;
  }

  updateSyncStatus();
  return true;
}

function applyIncomingSyncSetup() {
  const hash = window.location.hash.slice(1);
  if (!hash) return false;

  const params = new URLSearchParams(hash);
  const setupData = params.get("syncSetup");
  if (!setupData) return false;

  try {
    const setup = decodeSetupData(decodeURIComponent(setupData));
    if (!saveDecodedSetup(setup)) return false;
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    return true;
  } catch (error) {
    console.error("Daily Adventure: could not apply incoming sync setup link.", error);
    return false;
  }
}

async function copySetupCode() {
  saveSyncConfig();
  const setupCode = getSetupCode();
  if (!setupCode) return;

  if (syncSetupCode) {
    syncSetupCode.value = setupCode;
  }

  try {
    await copyTextToClipboard(setupCode);
    if (syncStatus) {
      syncStatus.textContent = "Setup code copied. Open the Home Screen app, paste it here, then tap Import setup code.";
    }
  } catch (error) {
    console.error("Daily Adventure: could not copy setup code to clipboard.", error);
    if (syncStatus) {
      syncStatus.textContent = "Setup code is ready. Select it and copy it manually.";
    }
  }
}

function importSetupCode() {
  const setupCode = syncSetupCode?.value.trim();
  if (!setupCode) {
    if (syncStatus) {
      syncStatus.textContent = "Paste the setup code first, then tap Import setup code.";
    }
    return;
  }

  try {
    const setup = decodeSetupData(setupCode);
    if (!saveDecodedSetup(setup)) throw new Error("Missing setup values");
    if (syncStatus) {
      syncStatus.textContent = "Sync settings restored on this Home Screen app.";
    }
  } catch (error) {
    console.error("Daily Adventure: could not import setup code.", error);
    if (syncStatus) {
      syncStatus.textContent = "That setup code did not work. Copy a fresh setup code from Safari.";
    }
  }
}

function sendTestSync() {
  saveSyncConfig();
  const { url, familyCode } = getSyncConfig();

  if (!url || !familyCode) {
    if (syncStatus) {
      syncStatus.textContent = "Add the Sync web app URL and family code first. Then tap Test sync.";
    }
    return;
  }

  const completedAt = new Date().toISOString();
  sendSyncPayload({
    date: todayKey,
    childName: state.name,
    mood: state.mood,
    curriculumDay: activeDayNumber,
    plan: getPlanLabel(),
    section: "Sync Test",
    round: "",
    title: "Caregiver Sync Test",
    prompt: "This is a caregiver test row.",
    answer: "If you see this row, sync is connected.",
    completedAt
  }, "Test sync sent. Check the Daily Adventure Log tab.");
}

function getParentViewUrl() {
  const { url, familyCode } = getSyncConfig();
  if (!url || !familyCode) return "";

  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}mode=parentView&familyCode=${encodeURIComponent(familyCode)}`;
}

async function loadParentViewData() {
  saveSyncConfig();
  const parentUrl = getParentViewUrl();

  if (!parentUrl) {
    if (parentViewStatus) {
      parentViewStatus.textContent = "Add the Sync web app URL and family code first.";
    }
    return;
  }

  if (parentViewStatus) {
    parentViewStatus.textContent = "Loading parent view from the private Sheet...";
  }

  try {
    const response = await fetch(parentUrl, { method: "GET" });
    const data = await response.json();

    if (!data.ok) {
      throw new Error(data.error || "Parent view did not load.");
    }

    latestParentViewData = data;
    renderParentView(data);
    if (parentViewStatus) {
      parentViewStatus.textContent = `Updated ${formatShortDateTime(data.updatedAt)}`;
    }
  } catch (error) {
    console.error("Daily Adventure: could not load parent view.", error);
    if (parentViewStatus) {
      parentViewStatus.textContent = "Could not load parent view. Check the Web App URL, family code, and Apps Script deployment.";
    }
  }
}

function logLearningAttempt(gameName, titleText, promptText, selectedAnswer, correctAnswer, isCorrect, detail = {}) {
  const result = isCorrect ? "Correct" : "Try again";
  const notes = [];
  if (detail.attempts) notes.push(`Attempts: ${detail.attempts}`);
  if (detail.hintShown) notes.push("Hint shown: yes");
  if (detail.answerShown) notes.push("Answer shown: yes");
  if (detail.card) notes.push(`Card: ${detail.card}`);
  sendSyncPayload({
    date: todayKey,
    childName: state.name,
    mood: state.mood,
    curriculumDay: activeDayNumber,
    plan: getPlanLabel(),
    section: "Learning Game Attempt",
    round: "",
    title: `${gameName}: ${titleText}`,
    prompt: promptText,
    answer: [
      `Selected: ${selectedAnswer}`,
      `Correct: ${correctAnswer}`,
      `Result: ${result}`,
      ...notes
    ].join(" | "),
    completedAt: new Date().toISOString()
  }, "Learning game attempt sent to the private Sheet.");
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

async function shareOrCopySetupLink(preferShare = false) {
  saveSyncConfig();
  const setupLink = getSetupLink();
  if (!setupLink) return;

  const message = `Open this on the iPhone to connect Daily Adventure to the private Google Sheet:\n${setupLink}`;

  try {
    if (preferShare && navigator.share) {
      await navigator.share({
        title: "Daily Adventure setup",
        text: message
      });
      if (syncStatus) {
        syncStatus.textContent = "Setup link is ready to send. Choose Messages or another app.";
      }
      return;
    }

    await copyTextToClipboard(message);
    if (syncStatus) {
      syncStatus.textContent = "Setup link copied. Paste it into iMessage, email, or Notes.";
    }
  } catch (error) {
    console.error("Daily Adventure: could not share or copy the setup link.", error);
    if (syncStatus) {
      syncStatus.textContent = "Could not copy automatically. Try Copy setup link again.";
    }
  }
}

function getTodayLogs() {
  if (!activityLogs[todayKey]) {
    activityLogs[todayKey] = [];
  }
  return activityLogs[todayKey];
}

function getCompletedSectionNames() {
  return sectionIds
    .filter((id) => state.rounds[id] >= maxRounds[id])
    .map(labelFor);
}

function getTalkTimeSummaries() {
  return getTodayLogs()
    .filter((entry) => entry.section === "talk")
    .map((entry) => {
      const prompt = String(entry.prompt || "").replace(/\s*Answer style:.*$/i, "").trim();
      const answer = String(entry.answer || "");
      const typedMatch = answer.match(/Answer:\s*(.+)$/);

      return {
        prompt,
        answer: typedMatch && typedMatch[1]
          ? typedMatch[1].trim()
          : "I said my Talk Time answer out loud."
      };
    });
}

function buildCompletionUpdateMessage() {
  const completedSections = getCompletedSectionNames();
  const talkTimeSummaries = getTalkTimeSummaries();
  const talkTimeLines = talkTimeSummaries.flatMap((summary, index) => [
    `Talk Time ${index + 1}:`,
    `Question: ${summary.prompt}`,
    `My answer: ${summary.answer}`
  ]);
  const mood = state.mood || "not picked";
  const dateLabel = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric"
  }).format(new Date());

  return [
    `Hi Mom and Dad, I finished my Daily Adventure today.`,
    ``,
    `Date: ${dateLabel}`,
    `I completed ${getRoundTotal()} of ${totalRounds} rounds.`,
    `Stars earned: ${state.completed.length} of 4`,
    `Mood: ${mood}`,
    `I practiced: ${completedSections.join(", ") || "my daily activities"}.`,
    talkTimeLines.length ? `` : null,
    talkTimeLines.length ? `My Talk Time:` : null,
    ...talkTimeLines,
    ``,
    `I did it!`,
    `Love, ${state.name}`
  ].filter((line) => line !== null).join("\n");
}

async function shareCompletionMessage() {
  const message = buildCompletionUpdateMessage();

  if (navigator.share) {
    await navigator.share({
      title: "Daily Adventure update",
      text: message
    });
    return;
  }

  await copyTextToClipboard(message);
  if (celebration) {
    celebration.textContent = "Update copied. Paste it into WhatsApp or Messages.";
  }
}

function openWhatsappCompletionMessage() {
  if (getRoundTotal() < totalRounds) return;

  const message = encodeURIComponent(buildCompletionUpdateMessage());
  const phone = getWhatsappPhone();
  const whatsappUrl = phone
    ? `whatsapp://send?phone=${phone}&text=${message}`
    : `whatsapp://send?text=${message}`;
  window.location.href = whatsappUrl;
}

function addActivityLog(entry) {
  const savedEntry = {
    ...entry,
    completedAt: new Date().toISOString()
  };

  getTodayLogs().push(savedEntry);
  saveLogs();
  syncActivityLog(savedEntry);
}

function syncActivityLog(entry) {
  const { url, familyCode } = getSyncConfig();
  if (!url || !familyCode) return;

  const payload = {
    familyCode,
    date: todayKey,
    childName: state.name,
    mood: state.mood,
    curriculumDay: activeDayNumber,
    plan: getPlanLabel(),
    section: labelFor(entry.section),
    round: entry.round,
    title: entry.title,
    prompt: entry.prompt,
    answer: entry.answer,
    completedAt: entry.completedAt
  };

  sendSyncPayload(payload, "Last completed round was sent to the private Sheet.");
}

function sendSyncPayload(payload, successMessage) {
  const { url, familyCode } = getSyncConfig();
  if (!url || !familyCode) {
    if (syncStatus) {
      syncStatus.textContent = "Sync is not set up yet.";
    }
    return;
  }

  fetch(url, {
    method: "POST",
    mode: "no-cors",
    body: JSON.stringify({ ...payload, familyCode })
  }).then(() => {
    markLastSynced();
    if (syncStatus) {
      syncStatus.textContent = successMessage;
    }
  }).catch(() => {
    if (syncStatus) {
      syncStatus.textContent = "Could not sync just now. The app saved it on this device.";
    }
  });
}

function getAppPin() {
  return localStorage.getItem("dailyAdventurePin") || "1234";
}

function saveAppPin(pin) {
  localStorage.setItem("dailyAdventurePin", pin);
}

function showPinGate() {
  enteredPin = "";
  updatePinDisplay();
  if (pinMessage) {
    pinMessage.textContent = "";
  }
  document.body.classList.add("locked");
}

function unlockApp() {
  sessionStorage.setItem("dailyAdventureUnlocked", "true");
  document.body.classList.remove("locked");
  const welcomeMessage = `Welcome, ${state.name}. Ready for today's adventure?`;
  if (celebration) {
    celebration.textContent = welcomeMessage;
  }
  speak(welcomeMessage, "welcome");
}

function updatePinDisplay() {
  pinDots.forEach((dot, index) => {
    dot.classList.toggle("filled", index < enteredPin.length);
  });
}

function checkPin() {
  if (enteredPin === getAppPin()) {
    unlockApp();
    return;
  }

  if (pinMessage) {
    pinMessage.textContent = "Try again.";
  }
  speak("Try again.", "incorrect");
  enteredPin = "";
  updatePinDisplay();
}

function resolveVoicePrompt(promptKey) {
  const prompt = voicePrompts[promptKey];
  if (!Array.isArray(prompt)) {
    return prompt;
  }

  const storageKey = `dailyAdventureVoiceIndex-${promptKey}`;
  const currentIndex = Number(localStorage.getItem(storageKey) || "0");
  const safeIndex = Number.isFinite(currentIndex) ? currentIndex : 0;
  const audioPath = prompt[safeIndex % prompt.length];
  localStorage.setItem(storageKey, String(safeIndex + 1));
  return audioPath;
}

function speak(_text, promptKey = "") {
  if (!isSoundEnabled()) return;

  const audioPath = resolveVoicePrompt(promptKey);
  if (!audioPath) {
    return;
  }

  try {
    if (currentVoicePrompt) {
      currentVoicePrompt.pause();
      currentVoicePrompt.currentTime = 0;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    currentVoicePrompt = getHiddenVoicePlayer();
    currentVoicePrompt.removeAttribute("controls");
    currentVoicePrompt.src = audioPath;
    currentVoicePrompt.currentTime = 0;
    currentVoicePrompt.play().catch(() => {});
  } catch (error) {
    // Stay quiet if a natural audio clip cannot play.
  }
}

// Plays one specific clip. If the file is missing or can't play, falls back to a generic voice line.
function speakClip(path, fallbackKey = "") {
  if (!isSoundEnabled()) return;
  if (!path) {
    if (fallbackKey) speak("", fallbackKey);
    return;
  }
  try {
    if (currentVoicePrompt) {
      currentVoicePrompt.pause();
      currentVoicePrompt.currentTime = 0;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    const player = getHiddenVoicePlayer();
    currentVoicePrompt = player;
    const useFallback = () => {
      player.removeEventListener("playing", clearFallback);
      if (fallbackKey) speak("", fallbackKey);
    };
    const clearFallback = () => player.removeEventListener("error", useFallback);
    player.addEventListener("error", useFallback, { once: true });
    player.addEventListener("playing", clearFallback, { once: true });
    player.removeAttribute("controls");
    player.src = path;
    player.currentTime = 0;
    player.play().catch(() => {});
  } catch (error) {
    // Stay quiet if the clip cannot play.
  }
}

function getRoundTotal() {
  return sectionIds.reduce((total, id) => total + state.rounds[id], 0);
}

function completeSection(id) {
  if (!state.completed.includes(id)) {
    state.completed.push(id);
  }
}

function completeRound(id, message, detail = {}) {
  const roundNumber = Math.min(state.rounds[id] + 1, maxRounds[id]);

  if (state.rounds[id] < maxRounds[id]) {
    state.rounds[id] += 1;
  }

  if (state.rounds[id] >= maxRounds[id]) {
    completeSection(id);
  }

  if (id === "talk") bumpStickerCounter("talk");

  addActivityLog({
    section: id,
    round: roundNumber,
    title: detail.title || labelFor(id),
    prompt: detail.prompt || "",
    answer: detail.answer || ""
  });
  save();
  updateProgress();
  updateHistory();
  renderCaregiverReport();
  window.setTimeout(() => {
    const activeActivity = document.querySelector(".activity.active:not([hidden])");
    if (activeActivity) activeActivity.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
  }, 900);
  const doneRounds = getRoundTotal();
  const roundsLeft = Math.max(totalRounds - doneRounds, 0);
  const progressMessage = roundsLeft > 0 ? `${message} ${roundsLeft} round${roundsLeft === 1 ? "" : "s"} left.` : message;
  const mainRoundsComplete = doneRounds === totalRounds;
  const extraComplete = areExtraGamesComplete();
  const progressVoice = mainRoundsComplete
    ? extraComplete ? "finished" : "keepGoing"
    : doneRounds === Math.floor(totalRounds / 2)
      ? "halfwayDone"
      : roundsLeft <= 2
        ? "almostDone"
        : detail.voiceKey || "correct";
  speak(mainRoundsComplete
    ? extraComplete
      ? `Congratulations, ${state.name}. You finished today's adventure.`
      : `Great work, ${state.name}. Your extra practice path is ready. Start the next step.`
    : progressMessage, progressVoice);

  if (mainRoundsComplete && !extraComplete) {
    openExtraPathAfterMainRounds();
  }
}

function nextActivityId() {
  return sectionIds.find((id) => !state.completed.includes(id)) || "talk";
}

function updateGreeting() {
  if (title) {
    title.textContent = `Hi, ${state.name}!`;
  }
  const intro = document.querySelector(".intro");
  if (intro) {
    intro.textContent = `${getTodayTripPalette().emoji} Day ${activeDayNumber} of ${activeCycleLength}: ${todayPlan.name}. Four short sections, then extra games.`;
  }
  if (nameInput) {
    nameInput.value = state.name;
  }
  if (difficultyInput) {
    difficultyInput.value = String(getDifficultyLevel());
  }
  if (focusModeInput) {
    focusModeInput.checked = isFocusModeEnabled();
  }
  if (levelBadge) {
    levelBadge.textContent = `Level ${getDifficultyLevel()}`;
  }
  if (soundToggle) {
    const enabled = isSoundEnabled();
    soundToggle.textContent = enabled ? "Sound on" : "Sound off";
    soundToggle.setAttribute("aria-pressed", String(enabled));
  }
  if (promptInput) {
    promptInput.value = state.talkPrompt;
  }
  if (messageInput) {
    messageInput.value = state.message;
  }
  if (pinInput) {
    pinInput.value = getAppPin();
  }
  if (whatsappPhoneInput) {
    whatsappPhoneInput.value = getWhatsappPhone();
  }
  if (syncUrlInput) {
    syncUrlInput.value = getSyncConfig().url;
  }
  if (familyCodeInput) {
    familyCodeInput.value = getSyncConfig().familyCode;
  }
  updateSyncStatus();
}

function addReplayButton(activity, promptKey, label) {
  if (!activity) return;

  const existing = activity.querySelector(".replay-audio-button");
  if (!isReplayAudioEnabled()) {
    if (existing) existing.remove();
    return;
  }

  const header = activity.querySelector(".activity-header");
  if (!header || existing) return;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "replay-audio-button";
  button.textContent = "Listen";
  button.setAttribute("aria-label", `Replay ${label} instructions`);
  button.addEventListener("click", () => speak(label, promptKey));
  header.appendChild(button);
}

function renderTodayPath(nextId) {
  if (!todayPath) return;

  const doneRounds = getRoundTotal();
  todayPath.innerHTML = sectionIds.map((id, index) => {
    const isDone = state.completed.includes(id);
    const isCurrent = id === nextId && doneRounds < totalRounds;
    const round = Math.min(state.rounds[id] + 1, maxRounds[id]);
    const status = isDone ? "Done" : isCurrent ? `Round ${round} of ${maxRounds[id]}` : "Next";
    const classes = ["path-step"];
    if (isDone) classes.push("done");
    if (isCurrent) classes.push("current");

    return `
      <div class="${classes.join(" ")}">
        <span>${index + 1}</span>
        <strong>${labelFor(id)}</strong>
        <small>${status}</small>
      </div>
    `;
  }).join("");
}

function updateExtraGamesAccess(doneRounds) {
  if (!toggleExtraGames || !extraGames) return;

  const focusMode = isFocusModeEnabled();
  const dailyComplete = doneRounds === totalRounds;
  const locked = focusMode && !dailyComplete;
  const extraComplete = areExtraGamesComplete();

  toggleExtraGames.disabled = locked;
  toggleExtraGames.setAttribute("aria-disabled", String(locked));

  if (locked) {
    const roundsLeft = totalRounds - doneRounds;
    extraGames.hidden = true;
    toggleExtraGames.textContent = "Finish daily rounds first";
    toggleExtraGames.setAttribute("aria-expanded", "false");
    if (gamesDescription) {
      gamesDescription.textContent = `Stay with today's path. ${roundsLeft} round${roundsLeft === 1 ? "" : "s"} left, then extra games unlock.`;
    }
    return;
  }

  toggleExtraGames.textContent = extraGames.hidden
    ? extraComplete ? "Review extra path" : "Start extra path"
    : "Hide extra path";
  if (gamesDescription) {
    gamesDescription.textContent = extraComplete
      ? "Extra practice is complete. Now send Mom and Dad the final update."
      : dailyComplete
        ? "Great work finishing today's 12 rounds. Finish each extra activity one at a time."
        : "Extra games are available because Focus Mode is off. Finish each extra activity one at a time.";
  }
}

function openExtraPathAfterMainRounds() {
  if (!toggleExtraGames || !extraGames || areExtraGamesComplete()) return;
  const openedKey = `dailyAdventureExtraOpened-${todayKey}`;
  if (sessionStorage.getItem(openedKey) === "yes") return;

  extraGames.hidden = false;
  toggleExtraGames.textContent = "Hide extra path";
  toggleExtraGames.setAttribute("aria-expanded", "true");
  renderMiniGames();
  sessionStorage.setItem(openedKey, "yes");

  window.setTimeout(() => {
    extraGames.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
  }, 850);
}

function updateProgress() {
  if (!progressCount || !progressBar || !celebration) return;

  const doneRounds = getRoundTotal();
  const doneSections = state.completed.length;
  const nextId = nextActivityId();
  const roundsLeft = Math.max(totalRounds - doneRounds, 0);
  const mainRoundsComplete = doneRounds === totalRounds;
  const extraComplete = areExtraGamesComplete();
  const extraInProgress = mainRoundsComplete && !extraComplete;

  progressCount.textContent = extraInProgress
    ? `${doneRounds} of ${totalRounds} core rounds`
    : `${doneRounds} of ${totalRounds} rounds`;
  if (roundsLeftLabel) {
    roundsLeftLabel.textContent = mainRoundsComplete
      ? extraComplete ? "Daily adventure complete" : "Extra practice next"
      : `${roundsLeft} round${roundsLeft === 1 ? "" : "s"} left today`;
  }
  progressBar.style.width = `${(doneRounds / totalRounds) * 100}%`;
  renderTodayPath(nextId);
  updateExtraGamesAccess(doneRounds);

  stars.forEach((star, index) => {
    star.classList.toggle("earned", index < doneSections);
  });

  activities.forEach((activity) => {
    const id = activity.dataset.activity;
    const round = Math.min(state.rounds[id] + 1, maxRounds[id]);
    const type = activity.querySelector(".activity-type");
    const isDone = state.completed.includes(id);

    activity.classList.toggle("done", isDone);
    activity.classList.toggle("active", id === nextId);
    activity.hidden = doneRounds === totalRounds || id !== nextId;
    type.textContent = isDone
      ? `${labelFor(id)} complete`
      : `${labelFor(id)} round ${round} of ${maxRounds[id]}`;
  });

  celebration.textContent = mainRoundsComplete
    ? extraComplete
      ? `Congratulations, ${state.name}. ${state.message}`
      : `Great work, ${state.name}. Core path complete. Extra practice is next.`
    : doneRounds > 0
      ? `Good progress. ${roundsLeft} round${roundsLeft === 1 ? "" : "s"} left today.`
      : "Start with Memory. Finish rounds to earn stars and mark the calendar.";

  if (rewardPanel) rewardPanel.hidden = extraInProgress;
  if (calendarPanel) calendarPanel.hidden = extraInProgress;
  if (completionPanel) {
    completionPanel.hidden = !mainRoundsComplete || !extraComplete;
  }

  renderResume();

  if (movementBreak && doneRounds >= 6 && doneRounds < totalRounds) {
    const wasHandled = sessionStorage.getItem(`dailyAdventureMovement-${todayKey}`) === "done";
    movementBreak.hidden = wasHandled;
  }
}

function renderCaregiverReport() {
  if (!reportSummary || !reportList) return;

  const logs = getTodayLogs();
  const doneRounds = getRoundTotal();
  const mood = state.mood ? ` Mood: ${state.mood}.` : "";
  reportSummary.textContent = `${doneRounds} of ${totalRounds} rounds completed. Day ${activeDayNumber} of ${activeCycleLength}: ${getPlanLabel()}.${mood}`;

  if (!logs.length) {
    reportList.innerHTML = "";
    return;
  }

  reportList.innerHTML = logs.map((entry) => {
    const time = new Intl.DateTimeFormat(undefined, {
      hour: "numeric",
      minute: "2-digit"
    }).format(new Date(entry.completedAt));
    const answer = entry.answer
      ? `<span class="report-answer">Answer: ${escapeHtml(entry.answer)}</span>`
      : "";

    return `
      <article class="report-item ${entry.section}">
        <small>${time} · ${labelFor(entry.section)} round ${entry.round}</small>
        <strong>${escapeHtml(entry.title)}</strong>
        <span>${escapeHtml(entry.prompt)}</span>
        ${answer}
      </article>
    `;
  }).join("");
}

function renderParentView(data) {
  if (!parentViewResults) return;

  const today = data.today;
  const weeklyTrend = data.weeklyTrend || {};
  const comparison = data.weeklyComparison || {};
  const dashboard = data.dashboard || {};

  const trend = (current, previous, isPercent) => {
    const now = parseFloat(String(current).replace("%", "")) || 0;
    const before = parseFloat(String(previous).replace("%", "")) || 0;
    const label = `Last week: ${escapeHtml(previous ?? 0)}`;
    if (now > before) return `<span class="dash-trend up">▲ ${label}</span>`;
    if (now < before) return `<span class="dash-trend down">▼ ${label}</span>`;
    return `<span class="dash-trend">${label}</span>`;
  };

  const todayHtml = today
    ? `
      <section class="dash-card dash-today" aria-labelledby="dashTodayTitle">
        <h2 id="dashTodayTitle">Today</h2>
        <p class="dash-big">${escapeHtml(today.rounds)} of ${totalRounds} rounds</p>
        <p class="dash-meta">${escapeHtml(today.status)}${today.mood ? ` · Mood: ${escapeHtml(today.mood)}` : ""}${today.lastCompleted ? ` · Last: ${escapeHtml(today.lastCompleted)}` : ""}</p>
      </section>`
    : `
      <section class="dash-card dash-today" aria-labelledby="dashTodayTitle">
        <h2 id="dashTodayTitle">Today</h2>
        <p class="dash-big">No rounds yet</p>
        <p class="dash-meta">His progress shows here once he finishes a round.</p>
      </section>`;

  const daysHtml = (data.recentDaily || []).length
    ? `<div class="dash-days" aria-label="Last 7 days">${data.recentDaily.map((day) => {
        const date = new Date(`${day.date}T12:00:00`);
        const weekday = Number.isNaN(date.getTime()) ? day.date.slice(5) : date.toLocaleDateString(undefined, { weekday: "short" });
        const status = day.status === "Complete" ? "complete" : "started";
        return `<span class="dash-day ${status}" aria-label="${escapeHtml(weekday)}: ${escapeHtml(day.rounds)} of ${totalRounds} rounds"><strong>${escapeHtml(weekday)}</strong><small>${escapeHtml(day.rounds)}/${totalRounds}</small></span>`;
      }).join("")}</div>`
    : "";

  const weekHtml = `
    <section class="dash-card" aria-labelledby="dashWeekTitle">
      <h2 id="dashWeekTitle">This week</h2>
      <div class="dash-stats">
        <div class="dash-stat"><small>Rounds</small><strong>${escapeHtml(comparison.currentRounds ?? weeklyTrend.rounds ?? 0)}</strong>${trend(comparison.currentRounds, comparison.previousRounds)}</div>
        <div class="dash-stat"><small>Full days</small><strong>${escapeHtml(comparison.currentCompleteDays ?? weeklyTrend.completeDays ?? 0)}</strong>${trend(comparison.currentCompleteDays, comparison.previousCompleteDays)}</div>
        <div class="dash-stat"><small>Accuracy</small><strong>${escapeHtml(comparison.currentAccuracy || dashboard.attemptAccuracy || "0%")}</strong>${trend(comparison.currentAccuracy, comparison.previousAccuracy || "0%")}</div>
        <div class="dash-stat"><small>Talk Time</small><strong>${escapeHtml(weeklyTrend.talkAnswers || 0)}</strong><span class="dash-trend">answers</span></div>
      </div>
      ${daysHtml}
    </section>`;

  const practiceItems = (data.practiceNext || []).slice(0, 3);
  const practiceHtml = practiceItems.length
    ? practiceItems.map((item) => `
      <article class="dash-practice">
        <strong>${escapeHtml(item.skillArea)}</strong>
        <span class="dash-practice-q">${escapeHtml(item.questionText)} <em>${escapeHtml(item.accuracy || "0%")}</em></span>
        <p>${escapeHtml(item.nextPracticeActivity)}</p>
      </article>`).join("")
    : (data.needsPractice || []).length
      ? data.needsPractice.slice(0, 3).map((item) => `
        <article class="dash-practice">
          <strong>${escapeHtml(item.title)}</strong>
          <span class="dash-practice-q">${escapeHtml(item.detail)}</span>
        </article>`).join("")
      : `<p class="dash-empty">Nothing to flag yet. Keep playing and this fills in.</p>`;

  const talkHtml = (data.recentTalk || []).length
    ? data.recentTalk.slice(0, 2).map((item) => `
      <article class="dash-talk">
        <small>${escapeHtml(item.prompt)}</small>
        <p>“${escapeHtml(item.answer || "No typed answer")}”</p>
      </article>`).join("")
    : `<p class="dash-empty">No Talk Time answers yet.</p>`;

  const simpleRows = (items, row) => items.length
    ? `<ul class="dash-rows">${items.map(row).join("")}</ul>`
    : `<p class="dash-empty">Nothing yet.</p>`;

  const detailsHtml = `
    <details class="dash-details">
      <summary>More detail</summary>
      <h3>Games</h3>
      ${simpleRows(data.learningAttempts || [], (item) => `<li><span>${escapeHtml(item.game)}</span><strong>${escapeHtml(item.accuracy)}</strong></li>`)}
      <h3>Skills (last 7 days)</h3>
      ${simpleRows(data.skillTrends || [], (item) => `<li><span>${escapeHtml(item.skill)}</span><strong>${escapeHtml(item.accuracy)}</strong></li>`)}
      <h3>Questions he missed</h3>
      ${simpleRows(data.missedQuestions || [], (item) => `<li><span>${escapeHtml(item.prompt)}</span><strong>${escapeHtml(item.misses)}×</strong></li>`)}
    </details>`;

  parentViewResults.innerHTML = `
    ${todayHtml}
    ${weekHtml}
    <section class="dash-card" aria-labelledby="dashPracticeTitle">
      <h2 id="dashPracticeTitle">Practise at home</h2>
      ${practiceHtml}
    </section>
    <section class="dash-card" aria-labelledby="dashTalkTitle">
      <h2 id="dashTalkTitle">Talk Time</h2>
      ${talkHtml}
    </section>
    ${detailsHtml}
  `;
}


function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatShortDateTime(value) {
  if (!value) return "just now";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "just now";

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(date);
}

function labelFor(id) {
  if (id === "brain") return "Memory Game";
  if (id === "life") return "Life Skill";
  if (id === "language") return "Spanish Cards";
  return "Talk Time";
}

function renderBrainRound() {
  if (!memoryGame) return;

  const round = Math.min(state.rounds.brain, maxRounds.brain - 1);
  const deck = todayPlan.brain[round];
  const activity = document.querySelector('[data-activity="brain"]');
  if (!activity) return;
  addReplayButton(activity, "memoryGame", "Memory Game");

  activity.querySelector("h2").textContent = state.completed.includes("brain") ? "Memory complete" : deck.title;
  activity.querySelector(".prompt").textContent = state.completed.includes("brain")
    ? "You finished all memory rounds for today."
    : deck.prompt;
  activity.querySelector(".feedback").textContent = "";

  memoryGame.innerHTML = seededShuffle(deck.cards, `${todayKey}|brain|${round}`).map((card) => (
    `<button class="game-card" data-pair="${card.pair}">${card.text}</button>`
  )).join("");
  memoryPicks = [];
}

function renderLifeRound() {
  const round = Math.min(state.rounds.life, maxRounds.life - 1);
  const deck = todayPlan.life[round];
  const activity = document.querySelector('[data-activity="life"]');
  if (!activity || !sequenceGame) return;
  addReplayButton(activity, "beforeQuestion", "Life Skill");
  const shuffledSteps = seededShuffle(deck.steps, `${todayKey}|life|${round}`, { avoidOriginalOrder: true });

  activity.querySelector("h2").textContent = state.completed.includes("life") ? "Life skills complete" : deck.title;
  activity.querySelector(".prompt").textContent = state.completed.includes("life")
    ? "You finished all life-skill rounds for today."
    : deck.prompt;
  activity.querySelector(".feedback").textContent = "";

  sequenceGame.innerHTML = shuffledSteps.map((step) => {
    const order = deck.steps.indexOf(step) + 1;
    return `<button class="sequence-choice" data-order="${order}">${step}</button>`;
  }).join("");
  sequenceStep = 1;
}

function renderLanguageRound() {
  if (!languagePrompt || !languageWord || !languageChoices) return;

  const round = Math.min(state.rounds.language, maxRounds.language - 1);
  const deck = todayLanguage[round];
  const activity = document.querySelector('[data-activity="language"]');
  if (!activity) return;
  addReplayButton(activity, "spanishCards", "Spanish Cards");

  const isDone = state.completed.includes("language");

  activity.querySelector("h2").textContent = isDone ? "Spanish cards complete" : "Learn a word";
  languagePrompt.textContent = isDone
    ? "You finished all Spanish cards for today."
    : `Which Spanish word means ${deck.english.toLowerCase()}?`;
  languageWord.textContent = isDone ? "Great work" : deck.english;
  languageChoices.innerHTML = isDone
    ? ""
    : shuffledChoices(deck.choices, `language|${round}`).map((choice) => (
      `<button class="choice language-choice" data-language-choice="${choice}">${choice}</button>`
    )).join("");
  activity.querySelector(".feedback").textContent = "";
}

function renderTalkRound() {
  if (!talkPrompt || !talkAnswer) return;

  const round = Math.min(state.rounds.talk, maxRounds.talk - 1);
  const prompt = round === 0 && state.talkPrompt !== defaultState.talkPrompt
    ? state.talkPrompt
    : todayPlan.talk[round];
  const activity = document.querySelector('[data-activity="talk"]');
  if (!activity) return;
  addReplayButton(activity, "talkTime", "Talk Time");

  activity.querySelector("h2").textContent = state.completed.includes("talk") ? "Talk Time complete" : "Share an answer";
  talkPrompt.textContent = state.completed.includes("talk")
    ? "You finished all Talk Time rounds for today."
    : prompt;
  updateAnswerStyleUi();
  talkAnswer.value = "";
  activity.querySelector(".feedback").textContent = "";
}

function updateAnswerStyleUi() {
  const isTalkDone = state.completed.includes("talk");
  const style = answerStyleHints[selectedAnswerStyle] || answerStyleHints.first;

  answerStyleButtons.forEach((button) => {
    const isSelected = button.dataset.answerStyle === selectedAnswerStyle;
    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  if (answerStyleHint) {
    answerStyleHint.textContent = style.hint;
  }

  if (talkAnswer) {
    talkAnswer.placeholder = style.placeholder;
  }

  if (sentenceExamples) {
    sentenceExamples.innerHTML = isTalkDone
      ? ""
      : sentenceFrames.map((frame) => `<li>${frame[selectedAnswerStyle]}</li>`).join("");
  }
}

function renderDailyRounds() {
  if (!hasDailyPage) return;

  renderBrainRound();
  renderLifeRound();
  renderLanguageRound();
  renderTalkRound();
  attachRoundHandlers();
}

function renderMiniGames() {
  if (!miniGames) return;

  const sortChoices = seededShuffle([...todayPlan.mini.sort.correct, ...todayPlan.mini.sort.wrong], `${todayKey}|sort`);
  const pattern = todayPlan.mini.pattern;
  const moneyMathQuestions = todayMoneyMath;
  const businessPractice = todayBusinessPractice;
  const pronounPractice = todayPronounPractice;
  const conversationCoach = getConversationCoachPrompt();
  const coachSteps = getCoachSteps(conversationCoach);
  const coachStepIndex = getConversationCoachStep(coachSteps.length);
  const coachChatMarkup = buildCoachChatMarkup(coachSteps, coachStepIndex);
  const coachChatHint = coachSteps.length > 1
    ? `Step ${coachStepIndex + 1} of ${coachSteps.length}. Say the blue message, then tap Send Reply.`
    : "Tap Send Reply after saying the blue message.";
  const extraProgress = getExtraProgress();
  const currentExtraStep = getCurrentExtraStep();

  miniGames.innerHTML = `
    ${renderExtraPathHeader(extraProgress, currentExtraStep)}

    <article class="${getExtraGameClass("sort", extraProgress, currentExtraStep)}" data-mini-game="sort" ${getExtraGameHidden("sort", currentExtraStep)}>
      <div class="mini-game-header">
        <span>Sort</span>
        <strong>${todayPlan.mini.sort.title}</strong>
      </div>
      <p>${todayPlan.mini.sort.prompt}</p>
      <div class="tile-grid">
        ${sortChoices.map((choice) => (
          `<button class="tile" data-sort-correct="${todayPlan.mini.sort.correct.includes(choice)}">${choice}</button>`
        )).join("")}
      </div>
      <p class="mini-feedback" aria-live="polite">${todayPlan.mini.sort.instruction}</p>
    </article>

    <article class="${getExtraGameClass("pattern", extraProgress, currentExtraStep)}" data-mini-game="pattern" ${getExtraGameHidden("pattern", currentExtraStep)}>
      <div class="mini-game-header">
        <span>Pattern</span>
        <strong>${pattern.title}</strong>
      </div>
      <div class="pattern-row" aria-label="${pattern.sequence.join(" ")} pattern">
        ${pattern.sequence.map((item) => (
          ["blue", "red", "green", "gold"].includes(String(item).toLowerCase())
            ? `<span class="pattern-dot ${String(item).toLowerCase()}"></span>`
            : `<span class="pattern-dot word">${item}</span>`
        )).join("")}
        <span class="pattern-dot mystery">?</span>
      </div>
      <div class="tile-grid three">
        ${shuffledChoices(pattern.choices, "pattern").map((choice) => (
          `<button class="tile color-choice" data-pattern="${choice.toLowerCase()}">${choice}</button>`
        )).join("")}
      </div>
      <p class="mini-feedback" aria-live="polite">Choose what comes next.</p>
    </article>

    <article class="${getExtraGameClass("money-math", extraProgress, currentExtraStep)}" data-mini-game="money-math" ${getExtraGameHidden("money-math", currentExtraStep)}>
      <div class="mini-game-header">
        <span>Money Math</span>
        <strong>3 quick questions</strong>
      </div>
      <div class="money-math-list">
        ${moneyMathQuestions.map((question, index) => (
          `<div class="money-question" data-money-question="${index}">
            <strong>${index + 1}. ${question.title}</strong>
            <p>${question.prompt}</p>
            <div class="tile-grid three">
              ${shuffledChoices(question.choices, `money|${index}`).map((choice) => (
                `<button class="tile money-math-choice" data-money-question-index="${index}" data-money-math-correct="${choice === question.answer}">${choice}</button>`
              )).join("")}
            </div>
          </div>`
        )).join("")}
      </div>
      <p class="mini-feedback" aria-live="polite">Answer all 3 money questions.</p>
    </article>

    <article class="${getExtraGameClass("business", extraProgress, currentExtraStep)}" data-mini-game="business" ${getExtraGameHidden("business", currentExtraStep)}>
      <div class="mini-game-header">
        <span>Business</span>
        <strong>${businessPractice.title}</strong>
      </div>
      <p>${businessPractice.prompt}</p>
      <div class="tile-grid">
        ${shuffledChoices(businessPractice.choices, "business").map((choice) => (
          `<button class="tile business-choice" data-business-correct="${choice === businessPractice.answer}">${choice}</button>`
        )).join("")}
      </div>
      <p class="mini-feedback" aria-live="polite">Choose the best business action.</p>
    </article>

    <article class="${getExtraGameClass("pronouns", extraProgress, currentExtraStep)}" data-mini-game="pronouns" ${getExtraGameHidden("pronouns", currentExtraStep)}>
      <div class="mini-game-header">
        <span>Family Words</span>
        <strong>${pronounPractice.title}</strong>
      </div>
      <p>${pronounPractice.prompt}</p>
      <div class="tile-grid">
        ${shuffledChoices(pronounPractice.choices, "pronouns").map((choice) => (
          `<button class="tile pronoun-choice" data-pronoun-correct="${choice === pronounPractice.answer}">${choice}</button>`
        )).join("")}
      </div>
      <p class="mini-feedback" aria-live="polite">Choose the family word.</p>
    </article>

    <article class="${getExtraGameClass("conversation-coach", extraProgress, currentExtraStep)} conversation-coach-card" data-mini-game="conversation-coach" ${getExtraGameHidden("conversation-coach", currentExtraStep)}>
      <div class="mini-game-header">
        <span>Conversation Coach</span>
        <strong>${escapeHtml(conversationCoach.title)}</strong>
      </div>
      <div class="coach-chat" aria-label="Conversation Coach chat">
        ${coachChatMarkup}
      </div>
      <div class="coach-actions">
        <button class="tile" data-coach-action="hear">Hear Coach</button>
        <button class="tile" data-coach-action="reply">Send Reply</button>
        <button class="tile" data-coach-action="help">Help Me</button>
        <button class="tile" data-coach-action="next">New Chat</button>
      </div>
      <p class="mini-feedback" aria-live="polite">${escapeHtml(coachChatHint)}</p>
    </article>

    <article class="${getExtraGameClass("pitch", extraProgress, currentExtraStep)} pitch-card" data-mini-game="pitch" ${pitchSession.recordingUrl || pitchSession.phase === "done" ? "" : getExtraGameHidden("pitch", currentExtraStep)}>
      ${buildPitchMarkup()}
    </article>

    ${areExtraGamesComplete()
      ? `<article class="mini-game extra-path-complete">
          <div class="mini-game-header">
            <span>Done</span>
            <strong>Extra practice complete</strong>
          </div>
          <p>Nice focus. Now send Mom and Dad your final update.</p>
        </article>`
      : ""}
  `;

  attachMiniGameHandlers();
}

function getExtraProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(`dailyAdventureExtraProgress-${todayKey}`) || "[]");
    return Array.isArray(saved) ? saved.filter((id) => extraGameOrder.some((game) => game.id === id)) : [];
  } catch (error) {
    console.error("Daily Adventure: could not read extra game progress.", error);
    return [];
  }
}

function saveExtraProgress(progress) {
  localStorage.setItem(`dailyAdventureExtraProgress-${todayKey}`, JSON.stringify(progress));
}

function areExtraGamesComplete() {
  return getExtraProgress().length >= extraGameOrder.length;
}

function getCurrentExtraStep() {
  const progress = getExtraProgress();
  return extraGameOrder.find((game) => !progress.includes(game.id))?.id || "complete";
}

function getExtraGameClass(id, progress, currentStep) {
  const classes = ["mini-game", "extra-path-step"];
  if (progress.includes(id)) classes.push("done");
  if (id === currentStep) classes.push("active");
  return classes.join(" ");
}

function getExtraGameHidden(id, currentStep) {
  return id === currentStep ? "" : "hidden";
}

function renderExtraPathHeader(progress, currentStep) {
  const complete = currentStep === "complete";
  const currentLabel = extraGameOrder.find((game) => game.id === currentStep)?.label || "All done";
  return `
    <div class="extra-path-header">
      <div>
        <span>Extra Path</span>
        <strong>${complete ? "All extra practice complete" : `Next: ${escapeHtml(currentLabel)}`}</strong>
      </div>
      <p>${progress.length} of ${extraGameOrder.length} extra activities complete</p>
      <div class="extra-path-steps">
        ${extraGameOrder.map((game, index) => {
          const done = progress.includes(game.id);
          const active = game.id === currentStep;
          return `
            <span class="extra-path-chip ${done ? "done" : ""} ${active ? "active" : ""}">
              ${index + 1}. ${escapeHtml(game.label)}
            </span>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function completeExtraGame(id, message = "Nice work. The next extra activity is ready.", delayMs = 650) {
  const progress = getExtraProgress();
  if (!progress.includes(id)) {
    progress.push(id);
    saveExtraProgress(progress);
    if (areExtraGamesComplete()) {
      bumpStickerCounter("extrasDays");
      checkStickers();
    }
  }

  window.setTimeout(() => {
    renderMiniGames();
    updateProgress();
    if (areExtraGamesComplete()) {
      speak("All extra practice is complete. Now send Mom and Dad your update.", "sendUpdate");
      if (completionPanel) completionPanel.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
    } else {
      speak(message, "keepGoing");
    }
  }, delayMs);
}

function getConversationCoachIndex() {
  const index = Number(sessionStorage.getItem(`dailyAdventureCoachIndex-${todayKey}`) || "0");
  return Number.isFinite(index) ? index : 0;
}

function setConversationCoachIndex(index) {
  sessionStorage.setItem(`dailyAdventureCoachIndex-${todayKey}`, String(index));
}

// Chat and Ask One Back clips are specific to one question, so if one is missing stay quiet
// instead of playing an unrelated Coach clip. Older single-sentence cards keep their fallback.
function getCoachFallbackKey(step, card) {
  if (step.voiceFile && /\/(chat|askback)-/.test(step.voiceFile)) return "";
  return card.voiceKey || "conversationCoachStart";
}

function getConversationCoachStep(stepCount) {
  const step = Number(sessionStorage.getItem(`dailyAdventureCoachStep-${todayKey}`) || "0");
  if (!Number.isFinite(step) || step < 0) return 0;
  return Math.min(step, Math.max(stepCount - 1, 0));
}

function setConversationCoachStep(step) {
  sessionStorage.setItem(`dailyAdventureCoachStep-${todayKey}`, String(step));
}

function buildCoachChatMarkup(steps, currentIndex) {
  const bot = (text) => `
    <div class="coach-message-row coach-message-row-bot">
      <div class="coach-avatar">C</div>
      <div class="coach-bubble coach-bubble-bot">
        <span>Coach</span>
        <p>${escapeHtml(text)}</p>
      </div>
    </div>`;
  const user = (text) => `
    <div class="coach-message-row coach-message-row-user">
      <div class="coach-bubble coach-bubble-user">
        <span>Zamaan</span>
        <p>${escapeHtml(text)}</p>
      </div>
    </div>`;

  const done = steps.slice(0, currentIndex).map((step) => bot(step.coach) + user(step.say)).join("");
  const current = steps[currentIndex];
  return `${done}${bot(current.coach)}
    <div class="coach-message-row coach-message-row-user coach-suggested-reply">
      <div class="coach-bubble coach-bubble-user">
        <span>${current.ask ? "Zamaan can ask" : "Zamaan can say"}</span>
        <p>${escapeHtml(current.say)}</p>
      </div>
    </div>`;
}

function getConversationCoachPrompt() {
  const offset = curriculumDay % conversationCoachDeck.length;
  const index = (offset + getConversationCoachIndex()) % conversationCoachDeck.length;
  return conversationCoachDeck[index];
}

// ---------- Pitch Practice helpers ----------
// Days 1-5 of each 6-day cycle practise one part. Day 6 is the full timed pitch plus a pretend meeting.
const pitchSession = {
  phase: "ready", // ready | pitching | meeting | done
  partIndex: 0,
  startedAt: 0,
  timerId: 0,
  questionIndex: 0,
  recorder: null,
  stream: null,
  chunks: [],
  recordingUrl: "",
  recordingSeconds: 0,
  isRecording: false,
  micMessage: ""
};

function getPitchDefaultMode() {
  return curriculumDay % (pitchParts.length + 1) === pitchParts.length ? "full" : "part";
}

function getPitchMode() {
  const chosen = sessionStorage.getItem(`dailyAdventurePitchMode-${todayKey}`);
  return ["full", "part", "read"].includes(chosen) ? chosen : getPitchDefaultMode();
}

function setPitchMode(mode) {
  sessionStorage.setItem(`dailyAdventurePitchMode-${todayKey}`, mode);
}

function getTodayPitchPart() {
  return pitchParts[curriculumDay % (pitchParts.length + 1) % pitchParts.length];
}

function getTodayMeetingQuestions() {
  return seededShuffle(pitchMeetingQuestions, `${todayKey}|pitch-meeting`).slice(0, pitchQuestionsPerMeeting);
}

function formatPitchTime(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}

function getPitchElapsed() {
  return pitchSession.startedAt ? (Date.now() - pitchSession.startedAt) / 1000 : 0;
}

function getPitchTimeStatus(seconds) {
  if (seconds < 120) return { tone: "go", text: "Keep going. Nice and slow." };
  if (seconds <= pitchMaxSeconds) return { tone: "good", text: "Great timing!" };
  return { tone: "long", text: "Time to finish up." };
}

function canRecordPitch() {
  return Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
}

async function startPitchRecording() {
  if (!canRecordPitch() || pitchSession.isRecording) return false;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    pitchSession.stream = stream;
    pitchSession.recorder = recorder;
    pitchSession.chunks = [];
    pitchSession.recordStartedAt = Date.now();
    recorder.addEventListener("dataavailable", (event) => {
      if (event.data && event.data.size) pitchSession.chunks.push(event.data);
    });
    recorder.start();
    pitchSession.isRecording = true;
    pitchSession.micMessage = "";
    return true;
  } catch (error) {
    pitchSession.micMessage = "The microphone is off. You can still practise out loud.";
    return false;
  }
}

function stopPitchRecording() {
  return new Promise((resolve) => {
    const recorder = pitchSession.recorder;
    if (!recorder || !pitchSession.isRecording) {
      resolve(false);
      return;
    }
    recorder.addEventListener("stop", () => {
      if (pitchSession.recordingUrl) URL.revokeObjectURL(pitchSession.recordingUrl);
      const blob = new Blob(pitchSession.chunks, { type: recorder.mimeType || "audio/mp4" });
      pitchSession.recordingUrl = URL.createObjectURL(blob);
      pitchSession.recordingSeconds = (Date.now() - (pitchSession.recordStartedAt || Date.now())) / 1000;
      if (pitchSession.stream) pitchSession.stream.getTracks().forEach((track) => track.stop());
      pitchSession.stream = null;
      pitchSession.recorder = null;
      pitchSession.isRecording = false;
      resolve(true);
    }, { once: true });
    recorder.stop();
  });
}

function playPitchRecording() {
  if (!pitchSession.recordingUrl) return;
  if (currentVoicePrompt) {
    currentVoicePrompt.pause();
  }
  const player = getHiddenVoicePlayer();
  currentVoicePrompt = player;
  player.src = pitchSession.recordingUrl;
  player.currentTime = 0;
  player.play().catch(() => {});
}

function clearPitchTimer() {
  if (pitchSession.timerId) window.clearInterval(pitchSession.timerId);
  pitchSession.timerId = 0;
}

function updatePitchTimerUi() {
  const elapsed = getPitchElapsed();
  const clock = document.getElementById("pitchClock");
  const fill = document.getElementById("pitchTimeFill");
  const status = document.getElementById("pitchTimeStatus");
  if (clock) clock.textContent = `${formatPitchTime(elapsed)} / ${formatPitchTime(pitchTargetSeconds)}`;
  if (fill) fill.style.width = `${Math.min(100, (elapsed / pitchTargetSeconds) * 100)}%`;
  const timeStatus = getPitchTimeStatus(elapsed);
  if (fill) fill.dataset.tone = timeStatus.tone;
  if (status) {
    status.textContent = timeStatus.text;
    status.dataset.tone = timeStatus.tone;
  }
}

function resetPitchSession() {
  clearPitchTimer();
  pitchSession.phase = "ready";
  pitchSession.partIndex = 0;
  pitchSession.startedAt = 0;
  pitchSession.questionIndex = 0;
}

function buildPausedLinesMarkup(lines) {
  return lines.map((line, index) => (
    `<p class="pitch-line">${escapeHtml(line)}</p>${index < lines.length - 1 ? '<span class="pitch-pause" aria-label="pause">pause</span>' : ""}`
  )).join("");
}

function buildPitchLinesMarkup(part) {
  return `<div class="pitch-lines">${buildPausedLinesMarkup(part.lines)}</div>`;
}

function buildSpeechMarkup() {
  return `<div class="pitch-speech">${pitchSpeech.map((section) => `
    <section class="pitch-speech-section">
      <h3>${escapeHtml(section.heading)}</h3>
      ${section.paragraphs.map((paragraph) => `<div class="pitch-speech-paragraph">${buildPausedLinesMarkup(paragraph)}</div>`).join("")}
    </section>`).join("")}</div>`;
}

function buildPitchRecordControls(showRecord) {
  if (!canRecordPitch()) return "";
  const recordButton = showRecord
    ? `<button class="tile pitch-record ${pitchSession.isRecording ? "is-recording" : ""}" data-pitch-action="record">${pitchSession.isRecording ? "Stop recording" : "Record me"}</button>`
    : "";
  const playButton = pitchSession.recordingUrl && !pitchSession.isRecording
    ? `<button class="tile" data-pitch-action="playback">Listen to me</button>`
    : "";
  return recordButton + playButton;
}

function buildPitchModeSwitch(mode) {
  const option = (id, label) => `<button class="pitch-mode ${mode === id ? "selected" : ""}" data-pitch-action="mode-${id}" aria-pressed="${mode === id}">${label}</button>`;
  return `
    <div class="pitch-mode-switch" role="group" aria-label="Pitch practice type">
      ${option("read", "My story")}
      ${option("part", "One part")}
      ${option("full", "Full pitch")}
    </div>`;
}

function buildPitchMarkup() {
  const mode = getPitchMode();
  const header = (label) => `
    <div class="mini-game-header">
      <span>Pitch Practice</span>
      <strong>${escapeHtml(label)}</strong>
    </div>`;
  const micNote = pitchSession.micMessage ? `<p class="pitch-note">${escapeHtml(pitchSession.micMessage)}</p>` : "";

  if (mode === "read") {
    return `
      ${header("Read my story")}
      ${buildPitchModeSwitch(mode)}
      <p class="pitch-coach">This is your story, in your own words. Read it to remember it. Your pitch comes from it.</p>
      ${buildSpeechMarkup()}
      <div class="pitch-actions">
        <button class="tile pitch-primary" data-pitch-action="read-done">I read it!</button>
      </div>
      <p class="mini-feedback" aria-live="polite">Take a breath at each pause.</p>`;
  }

  if (mode === "part") {
    const part = getTodayPitchPart();
    const partNumber = pitchParts.indexOf(part) + 1;
    return `
      ${header(`Part ${partNumber} of ${pitchParts.length}: ${part.title}`)}
      ${buildPitchModeSwitch(mode)}
      <p class="pitch-coach">${escapeHtml(part.coach)}</p>
      ${buildPitchLinesMarkup(part)}
      <div class="pitch-actions">
        <button class="tile" data-pitch-action="hear">Hear Coach</button>
        ${buildPitchRecordControls(true)}
        <button class="tile pitch-primary" data-pitch-action="part-done">I said it!</button>
      </div>
      ${micNote}
      <p class="mini-feedback" aria-live="polite">Say each line out loud. Go slow and look up.</p>`;
  }

  const segments = pitchParts.map((part, index) => {
    const classes = ["pitch-segment"];
    if (pitchSession.phase !== "ready" && index < pitchSession.partIndex) classes.push("done");
    if (pitchSession.phase === "meeting" || pitchSession.phase === "done") classes.push("done");
    if (pitchSession.phase === "pitching" && index === pitchSession.partIndex) classes.push("active");
    return `<span class="${classes.join(" ")}">${index + 1}. ${escapeHtml(part.title)}</span>`;
  }).join("");

  if (pitchSession.phase === "ready") {
    return `
      ${header("Full pitch: The Granola Kid")}
      ${buildPitchModeSwitch(mode)}
      <p class="pitch-coach">Pretend you just met someone new. Say your whole pitch, one part at a time.</p>
      <div class="pitch-segments">${segments}</div>
      <p class="pitch-goal">Goal: 2 to 3 minutes</p>
      <div class="pitch-actions">
        <button class="tile pitch-primary" data-pitch-action="start">Start my pitch</button>
        ${buildPitchRecordControls(false)}
      </div>
      ${micNote}
      <p class="mini-feedback" aria-live="polite">${canRecordPitch() ? "The app will record you so you can listen after." : "Tap Start when you are ready."}</p>`;
  }

  if (pitchSession.phase === "pitching") {
    const part = pitchParts[pitchSession.partIndex];
    const isLast = pitchSession.partIndex >= pitchParts.length - 1;
    return `
      ${header(`Part ${pitchSession.partIndex + 1} of ${pitchParts.length}: ${part.title}`)}
      <div class="pitch-timer">
        <strong id="pitchClock" class="pitch-clock">${formatPitchTime(getPitchElapsed())} / ${formatPitchTime(pitchTargetSeconds)}</strong>
        <div class="pitch-time-track" aria-hidden="true"><span id="pitchTimeFill"></span></div>
        <p id="pitchTimeStatus" class="pitch-time-status"></p>
      </div>
      <div class="pitch-segments">${segments}</div>
      ${buildPitchLinesMarkup(part)}
      <div class="pitch-actions">
        <button class="tile pitch-primary" data-pitch-action="next-part">${isLast ? "I finished!" : "Next part"}</button>
      </div>
      ${pitchSession.isRecording ? `<p class="pitch-note pitch-recording-dot">Recording</p>` : micNote}`;
  }

  if (pitchSession.phase === "meeting") {
    const questions = getTodayMeetingQuestions();
    const question = questions[pitchSession.questionIndex];
    return `
      ${header(`Pretend meeting: question ${pitchSession.questionIndex + 1} of ${questions.length}`)}
      <p class="pitch-coach">Great pitch! Now the person you met has a question.</p>
      <div class="coach-chat" aria-label="Pretend meeting">
        <div class="coach-message-row coach-message-row-bot">
          <div class="coach-avatar">?</div>
          <div class="coach-bubble coach-bubble-bot"><span>Person you met</span><p>${escapeHtml(question.coach)}</p></div>
        </div>
        <div class="coach-message-row coach-message-row-user coach-suggested-reply">
          <div class="coach-bubble coach-bubble-user"><span>Zamaan can say</span><p>${escapeHtml(question.say)}</p></div>
        </div>
      </div>
      <div class="pitch-actions">
        <button class="tile" data-pitch-action="hear-question">Hear question</button>
        <button class="tile pitch-primary" data-pitch-action="answered">I answered</button>
      </div>
      <p class="mini-feedback" aria-live="polite">Say the blue answer out loud.</p>`;
  }

  // done
  return `
    ${header("Pitch complete!")}
    <p class="pitch-coach">You did your whole pitch and answered their questions. Great job, Granola Kid!</p>
    <p class="pitch-goal">Your time: ${formatPitchTime(pitchSession.finalSeconds || 0)}</p>
    <div class="pitch-actions">
      ${buildPitchRecordControls(false)}
      <button class="tile" data-pitch-action="again">Try again</button>
    </div>`;
}

function attachPitchHandlers() {
  if (pitchSession.phase === "pitching") {
    clearPitchTimer();
    updatePitchTimerUi();
    pitchSession.timerId = window.setInterval(updatePitchTimerUi, 250);
  }

  document.querySelectorAll("[data-mini-game='pitch'] [data-pitch-action]").forEach((button) => {
    button.addEventListener("click", async () => {
      const game = button.closest(".mini-game");
      const feedback = game.querySelector(".mini-feedback");
      const action = button.dataset.pitchAction;

      if (action === "mode-part" || action === "mode-full" || action === "mode-read") {
        if (pitchSession.isRecording) await stopPitchRecording();
        resetPitchSession();
        setPitchMode(action.replace("mode-", ""));
        renderMiniGames();
        return;
      }

      if (action === "read-done") {
        bumpStickerCounter("pitchPractice");
        checkStickers();
        logLearningAttempt("Pitch Practice", "Read my story", "Read my story", "Read story", "My story", true, {
          card: "Read my story"
        });
        if (feedback) feedback.textContent = "Great reading! Your story is a strong one.";
        completeExtraGame("pitch", "Pitch Practice is finished.");
        return;
      }

      if (action === "hear") {
        speakClip(getTodayPitchPart().voiceFile, "conversationCoachBusiness");
        return;
      }

      if (action === "record") {
        if (pitchSession.isRecording) {
          await stopPitchRecording();
        } else {
          await startPitchRecording();
        }
        renderMiniGames();
        return;
      }

      if (action === "playback") {
        playPitchRecording();
        if (feedback) feedback.textContent = "Listen to yourself. What did you do well?";
        return;
      }

      if (action === "part-done") {
        bumpStickerCounter("pitchPractice");
        checkStickers();
        if (pitchSession.isRecording) await stopPitchRecording();
        const part = getTodayPitchPart();
        logLearningAttempt("Pitch Practice", part.title, part.coach, "Practised pitch part", part.lines.join(" "), true, {
          card: `Part ${pitchParts.indexOf(part) + 1} of ${pitchParts.length}`
        });
        if (feedback) feedback.textContent = "Great job! That part sounded strong.";
        completeExtraGame("pitch", "Pitch Practice is finished.");
        return;
      }

      if (action === "start") {
        resetPitchSession();
        pitchSession.phase = "pitching";
        pitchSession.startedAt = Date.now();
        await startPitchRecording();
        renderMiniGames();
        return;
      }

      if (action === "next-part") {
        if (pitchSession.partIndex < pitchParts.length - 1) {
          pitchSession.partIndex += 1;
          renderMiniGames();
          return;
        }
        pitchSession.finalSeconds = getPitchElapsed();
        clearPitchTimer();
        if (pitchSession.isRecording) await stopPitchRecording();
        logLearningAttempt("Pitch Practice", "Full pitch", "Say the whole Granola Kid pitch", `Finished in ${formatPitchTime(pitchSession.finalSeconds)}`, "2:00 to 3:00", pitchSession.finalSeconds >= 60, {
          card: "Full pitch"
        });
        bumpStickerCounter("pitchFull");
        checkStickers();
        pitchSession.phase = "meeting";
        pitchSession.questionIndex = 0;
        renderMiniGames();
        const question = getTodayMeetingQuestions()[0];
        speakClip(question.voiceFile, "conversationCoachBusiness");
        return;
      }

      if (action === "hear-question") {
        const question = getTodayMeetingQuestions()[pitchSession.questionIndex];
        speakClip(question.voiceFile, "conversationCoachBusiness");
        return;
      }

      if (action === "answered") {
        const questions = getTodayMeetingQuestions();
        const question = questions[pitchSession.questionIndex];
        logLearningAttempt("Pitch Practice", "Pretend meeting", question.coach, "Answered buyer question", question.say, true, {
          card: "Pretend meeting"
        });
        if (pitchSession.questionIndex < questions.length - 1) {
          pitchSession.questionIndex += 1;
          renderMiniGames();
          speakClip(questions[pitchSession.questionIndex].voiceFile, "conversationCoachBusiness");
          return;
        }
        pitchSession.phase = "done";
        renderMiniGames();
        speak("", "conversationCoachNice");
        completeExtraGame("pitch", "Pitch Practice is finished.", 2500);
        return;
      }

      if (action === "again") {
        resetPitchSession();
        renderMiniGames();
      }
    });
  });
}

function attachRoundHandlers() {
  document.querySelectorAll("[data-memory-game] .game-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (state.completed.includes("brain")) return;

      const activity = card.closest(".activity");
      const feedback = activity.querySelector(".feedback");

      if (card.classList.contains("matched") || memoryPicks.includes(card)) return;

      card.classList.add("selected");
      memoryPicks.push(card);

      if (memoryPicks.length < 2) {
        feedback.textContent = "Pick one more card.";
        speak("Pick one more card.", "pickOneMoreCard");
        return;
      }

      const [first, second] = memoryPicks;
      const isMatch = first.dataset.pair === second.dataset.pair;
      const roundIndex = Math.min(state.rounds.brain, maxRounds.brain - 1);
      const deck = todayPlan.brain[roundIndex];

      if (isMatch) {
        clearRetry(`memory-${roundIndex}`);
        first.classList.add("matched");
        second.classList.add("matched");
        const isLast = state.rounds.brain + 1 >= maxRounds.brain;
        const message = isLast ? "Memory section finished." : "That's a pair. New cards are ready.";
        feedback.textContent = message;
        completeRound("brain", message, {
          title: deck.title,
          prompt: `${deck.prompt} Matched: ${first.textContent} and ${second.textContent}.`
        });
        window.setTimeout(renderDailyRounds, 700);
      } else {
        first.classList.add("wrong");
        second.classList.add("wrong");
        const pairs = {};
        deck.cards.forEach((item) => {
          pairs[item.pair] = [...(pairs[item.pair] || []), item.text];
        });
        const answer = Object.values(pairs)[0].join(" and ");
        feedback.textContent = getRetryFeedback(`memory-${roundIndex}`, "Look for two things that are used together.", answer);
        speak(feedback.textContent, "incorrect");
        window.setTimeout(() => {
          first.classList.remove("selected", "wrong");
          second.classList.remove("selected", "wrong");
        }, 700);
      }

      memoryPicks = [];
    });
  });

  document.querySelectorAll("[data-sequence-game] .sequence-choice").forEach((button) => {
    button.addEventListener("click", () => {
      if (state.completed.includes("life")) return;

      const activity = button.closest(".activity");
      const feedback = activity.querySelector(".feedback");
      const order = Number(button.dataset.order);
      const roundIndex = Math.min(state.rounds.life, maxRounds.life - 1);
      const deck = todayPlan.life[roundIndex];

      if (button.classList.contains("selected")) return;

      if (order === sequenceStep) {
        clearRetry(`life-${roundIndex}`);
        button.classList.add("selected");
        button.dataset.picked = String(sequenceStep);
        sequenceStep += 1;

        if (sequenceStep > deck.steps.length) {
          const isLast = state.rounds.life + 1 >= maxRounds.life;
          const message = isLast ? "Life skills section finished." : "You put the steps in order. New steps are ready.";
          feedback.textContent = message;
          completeRound("life", message, {
            title: deck.title,
            prompt: deck.steps.join(" → ")
          });
          window.setTimeout(renderDailyRounds, 700);
        } else {
          feedback.textContent = `Good. Now find step ${sequenceStep}.`;
          speak(`Good. Now find step ${sequenceStep}.`, "nextStep");
        }
        return;
      }

      button.classList.add("wrong");
      feedback.textContent = getRetryFeedback(`life-${roundIndex}`, `Start with: ${deck.steps[0]}.`, deck.steps[sequenceStep - 1]);
      speak(feedback.textContent, "incorrect");
      window.setTimeout(resetSequenceGame, 800);
    });
  });

  document.querySelectorAll("[data-language-game] .language-choice").forEach((button) => {
    button.addEventListener("click", () => {
      if (state.completed.includes("language")) return;

      const activity = button.closest(".activity");
      const feedback = activity.querySelector(".feedback");
      const roundIndex = Math.min(state.rounds.language, maxRounds.language - 1);
      const deck = todayLanguage[roundIndex];
      const retryKey = `language-${roundIndex}`;
      const isCorrect = button.dataset.languageChoice === deck.spanish;

      activity.querySelectorAll(".language-choice").forEach((choice) => {
        choice.classList.remove("correct", "wrong");
      });

      if (!isCorrect) {
        button.classList.add("wrong");
        feedback.textContent = getRetryFeedback(retryKey, `It starts with ${deck.spanish.charAt(0).toUpperCase()}.`, deck.spanish);
        const attempts = getRetryAttemptCount(retryKey);
        logLearningAttempt("Spanish Cards", deck.english, `Which Spanish word means ${deck.english.toLowerCase()}?`, button.dataset.languageChoice, deck.spanish, false, {
          attempts,
          hintShown: attempts >= 2,
          answerShown: attempts >= 3,
          card: `${deck.english} = ${deck.spanish}`
        });
        speak(feedback.textContent, "incorrect");
        return;
      }

      const attempts = getRetryAttemptCount(retryKey) + 1;
      logLearningAttempt("Spanish Cards", deck.english, `Which Spanish word means ${deck.english.toLowerCase()}?`, button.dataset.languageChoice, deck.spanish, true, {
        attempts,
        hintShown: attempts > 2,
        answerShown: attempts > 3,
        card: `${deck.english} = ${deck.spanish}`
      });
      clearRetry(retryKey);
      button.classList.add("correct");
      const isLast = state.rounds.language + 1 >= maxRounds.language;
      const message = isLast ? "Spanish cards finished." : "Correct. New Spanish card is ready.";
      feedback.textContent = `${deck.english} means ${deck.spanish}.`;
      completeRound("language", message, {
        title: "Spanish Card",
        prompt: `${deck.english} = ${deck.spanish}`,
        answer: deck.spanish
      });
      window.setTimeout(renderDailyRounds, 700);
    });
  });
}

function updateHistory() {
  history.days[todayKey] = {
    completed: getRoundTotal() === totalRounds,
    rounds: getRoundTotal(),
    mood: state.mood,
    plan: getPlanLabel(),
    day: activeDayNumber,
    updatedAt: new Date().toISOString()
  };
  saveHistory();
  renderCalendar();
  renderResume();
  checkStickers();
}

function renderCalendar() {
  const calendar = document.querySelector("#calendarGrid");
  if (!calendar) return;

  const days = [];
  const now = new Date();
  for (let i = 13; i >= 0; i -= 1) {
    const date = new Date(now);
    date.setDate(now.getDate() - i);
    const key = getLocalDateKey(date);
    const record = history.days[key];
    days.push({ date, key, record });
  }

  calendar.innerHTML = days.map(({ date, key, record }) => {
    const label = new Intl.DateTimeFormat(undefined, { weekday: "short" }).format(date);
    const day = date.getDate();
    const status = record?.completed ? "done" : record?.rounds ? "started" : "";
    const rounds = record?.rounds || 0;
    return `
      <div class="calendar-day ${status}" aria-label="${label} ${day}, ${rounds} of ${totalRounds} rounds">
        <span>${label}</span>
        <strong>${day}</strong>
        <small>${rounds}/${totalRounds}</small>
      </div>
    `;
  }).join("");
}

if (todayLabel) {
  todayLabel.textContent = `${new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric"
  }).format(new Date())} · Day ${activeDayNumber} of ${activeCycleLength}`;
}

const checkInSummary = document.querySelector("#checkInSummary");
const checkInSummaryText = document.querySelector("#checkInSummaryText");
const checkInPicker = document.querySelector("#checkInPicker");
const changeMoodButton = document.querySelector("#changeMoodButton");
let isEditingMood = false;

function renderCheckIn() {
  if (!checkInSummary || !checkInPicker) return;
  const showSummary = Boolean(state.mood) && !isEditingMood;
  checkInSummary.hidden = !showSummary;
  checkInPicker.hidden = showSummary;
  if (showSummary && checkInSummaryText) {
    checkInSummaryText.textContent = `Feeling: ${state.mood}`;
  }
}

document.querySelectorAll(".mood-button").forEach((button) => {
  button.classList.toggle("selected", button.dataset.mood === state.mood);
  button.addEventListener("click", () => {
    state.mood = button.dataset.mood;
    document.querySelectorAll(".mood-button").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    isEditingMood = false;
    save();
    updateHistory();
    speak(`You chose ${state.mood}.`, `mood${state.mood}`);
    renderCheckIn();
  });
});

if (changeMoodButton) {
  changeMoodButton.addEventListener("click", () => {
    isEditingMood = true;
    renderCheckIn();
  });
}

renderCheckIn();

document.querySelectorAll("[data-pin-key]").forEach((button) => {
  button.addEventListener("click", () => {
    if (enteredPin.length >= 8) return;
    enteredPin += button.dataset.pinKey;
    if (pinMessage) {
      pinMessage.textContent = "";
    }
    updatePinDisplay();

    if (enteredPin.length === getAppPin().length) {
      window.setTimeout(checkPin, 120);
    }
  });
});

const pinClear = document.querySelector("[data-pin-clear]");
if (pinClear) {
  pinClear.addEventListener("click", () => {
    enteredPin = "";
    if (pinMessage) {
      pinMessage.textContent = "";
    }
    updatePinDisplay();
  });
}

const pinBack = document.querySelector("[data-pin-back]");
if (pinBack) {
  pinBack.addEventListener("click", () => {
    enteredPin = enteredPin.slice(0, -1);
    if (pinMessage) {
      pinMessage.textContent = "";
    }
    updatePinDisplay();
  });
}

function attachMiniGameHandlers() {
  attachPitchHandlers();
  sortPicks.clear();

  document.querySelectorAll("[data-mini-game='sort'] .tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const game = tile.closest(".mini-game");
      const feedback = game.querySelector(".mini-feedback");
      const isCorrect = tile.dataset.sortCorrect === "true";
      const correctAnswer = todayPlan.mini.sort.correct.join(" or ");

      logLearningAttempt("Sort", todayPlan.mini.sort.title, todayPlan.mini.sort.prompt, tile.textContent, correctAnswer, isCorrect);
      if (isCorrect) {
        clearRetry("sort");
        tile.classList.add("selected", "correct");
        sortPicks.add(tile.textContent);
        feedback.textContent = sortPicks.size === todayPlan.mini.sort.correct.length
          ? todayPlan.mini.sort.success
          : "Yes. Find one more.";
        speak(feedback.textContent, "correct");
        if (sortPicks.size === todayPlan.mini.sort.correct.length) {
          completeExtraGame("sort", "Sort is finished. The next extra activity is ready.");
        }
      } else {
        tile.classList.add("wrong");
        feedback.textContent = getRetryFeedback("sort", "Think about what the question is asking you to group.", correctAnswer);
        speak(feedback.textContent, "incorrect");
        window.setTimeout(() => tile.classList.remove("wrong"), 700);
      }
    });
  });

  document.querySelectorAll("[data-mini-game='pattern'] .tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const game = tile.closest(".mini-game");
      const feedback = game.querySelector(".mini-feedback");
      const isCorrect = tile.dataset.pattern === todayPlan.mini.pattern.answer;

      logLearningAttempt("Pattern", todayPlan.mini.pattern.title, "Choose the next color.", tile.textContent, capitalize(todayPlan.mini.pattern.answer), isCorrect);
      game.querySelectorAll(".tile").forEach((item) => item.classList.remove("correct", "wrong"));
      tile.classList.add(isCorrect ? "correct" : "wrong");
      if (isCorrect) clearRetry("pattern");
      feedback.textContent = isCorrect
        ? `Yes. ${capitalize(todayPlan.mini.pattern.answer)} comes next.`
        : getRetryFeedback("pattern", "Look at what repeats.", capitalize(todayPlan.mini.pattern.answer));
      speak(feedback.textContent, isCorrect ? "correct" : "incorrect");
      if (isCorrect) {
        completeExtraGame("pattern", "Pattern is finished. The next extra activity is ready.");
      }
    });
  });

  document.querySelectorAll("[data-mini-game='money-math'] .tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const game = tile.closest(".mini-game");
      const feedback = game.querySelector(".mini-feedback");
      const question = tile.closest(".money-question");
      const questionIndex = Number(tile.dataset.moneyQuestionIndex);
      const currentQuestion = todayMoneyMath[questionIndex];
      const isCorrect = tile.dataset.moneyMathCorrect === "true";

      logLearningAttempt("Money Math", currentQuestion.title, currentQuestion.prompt, tile.textContent, currentQuestion.answer, isCorrect);
      question.querySelectorAll(".tile").forEach((item) => item.classList.remove("correct", "wrong"));
      tile.classList.add(isCorrect ? "correct" : "wrong");
      if (isCorrect) {
        clearRetry(`money-${questionIndex}`);
        question.dataset.answered = "true";
      }

      const answeredCount = game.querySelectorAll(".money-question[data-answered='true']").length;
      feedback.textContent = isCorrect
        ? answeredCount === todayMoneyMath.length
          ? "Nice money math. You answered all 3."
          : `Correct. ${currentQuestion.answer} is right.`
        : getRetryFeedback(`money-${questionIndex}`, "Count the dollars one step at a time.", currentQuestion.answer);
      speak(feedback.textContent, isCorrect ? "moneyMath" : "incorrect");
      if (answeredCount === todayMoneyMath.length) {
        completeExtraGame("money-math", "Money Math is finished. The next extra activity is ready.");
      }
    });
  });

  document.querySelectorAll("[data-mini-game='business'] .tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const game = tile.closest(".mini-game");
      const feedback = game.querySelector(".mini-feedback");
      const isCorrect = tile.dataset.businessCorrect === "true";

      logLearningAttempt("Business", todayBusinessPractice.title, todayBusinessPractice.prompt, tile.textContent, todayBusinessPractice.answer, isCorrect);
      game.querySelectorAll(".tile").forEach((item) => item.classList.remove("correct", "wrong"));
      tile.classList.add(isCorrect ? "correct" : "wrong");
      if (isCorrect) clearRetry("business");
      feedback.textContent = isCorrect
        ? "Good business choice."
        : getRetryFeedback("business", "Think about the helpful action for a buyer or customer.", todayBusinessPractice.answer);
      speak(feedback.textContent, isCorrect ? "businessPractice" : "incorrect");
      if (isCorrect) {
        completeExtraGame("business", "Business practice is finished. The next extra activity is ready.");
      }
    });
  });

  document.querySelectorAll("[data-mini-game='pronouns'] .tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const game = tile.closest(".mini-game");
      const feedback = game.querySelector(".mini-feedback");
      const isCorrect = tile.dataset.pronounCorrect === "true";

      logLearningAttempt("Family Words", todayPronounPractice.title, todayPronounPractice.prompt, tile.textContent, todayPronounPractice.answer, isCorrect);
      game.querySelectorAll(".tile").forEach((item) => item.classList.remove("correct", "wrong"));
      tile.classList.add(isCorrect ? "correct" : "wrong");
      if (isCorrect) clearRetry("family-words");
      feedback.textContent = isCorrect
        ? "Good family word."
        : getRetryFeedback("family-words", "Think about who the person is to Zamaan.", todayPronounPractice.answer);
      speak(feedback.textContent, isCorrect ? "familyWords" : "incorrect");
      if (isCorrect) {
        completeExtraGame("pronouns", "Family Words is finished. The next extra activity is ready.");
      }
    });
  });

  document.querySelectorAll("[data-mini-game='conversation-coach'] [data-coach-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const game = button.closest(".mini-game");
      const feedback = game.querySelector(".mini-feedback");
      const chat = game.querySelector(".coach-chat");
      const coachPrompt = getConversationCoachPrompt();
      const coachSteps = getCoachSteps(coachPrompt);
      const stepIndex = getConversationCoachStep(coachSteps.length);
      const step = coachSteps[stepIndex];
      const isLastStep = stepIndex >= coachSteps.length - 1;
      const action = button.dataset.coachAction;

      if (action === "hear") {
        feedback.textContent = "Listen to Coach, then say the blue reply.";
        speakClip(step.voiceFile, getCoachFallbackKey(step, coachPrompt));
        return;
      }

      if (action === "help") {
        feedback.textContent = "Try saying the blue message out loud.";
        addCoachBotBubble(chat, `Try saying: ${step.say}`);
        speak(feedback.textContent, "conversationCoachSentence");
        return;
      }

      if (action === "reply") {
        logLearningAttempt("Conversation Coach", coachPrompt.title, step.coach, step.ask ? "Asked a question back" : "Practiced sentence", step.say, true, {
          card: `${coachPrompt.topic} (step ${stepIndex + 1} of ${coachSteps.length})`
        });

        if (!isLastStep) {
          // Keep the chat going: show Zamaan's reply, then Coach's next turn.
          setConversationCoachStep(stepIndex + 1);
          const nextStep = coachSteps[stepIndex + 1];
          renderMiniGames();
          speakClip(nextStep.voiceFile, getCoachFallbackKey(nextStep, coachPrompt));
          return;
        }

        feedback.textContent = step.ask
          ? "Great question! Asking one back is how real conversations work."
          : "Nice reply. That sounded like a real conversation.";
        addCoachUserBubble(chat, step.say);
        window.setTimeout(() => {
          addCoachBotBubble(chat, step.ask ? "Great question! Want another chat?" : "Nice sentence. Want another one?");
        }, 250);
        if (step.ask) {
          speakClip(`audio/personality/askback-nice-${(getConversationCoachIndex() % 2) + 1}.mp3`, "");
          // Give the longer "great question" clip time to finish before the next prompt.
          completeExtraGame("conversation-coach", "Conversation Coach is finished.", 3800);
        } else {
          speak(feedback.textContent, "conversationCoachNice");
          completeExtraGame("conversation-coach", "Conversation Coach is finished.");
        }
        return;
      }

      setConversationCoachIndex(getConversationCoachIndex() + 1);
      setConversationCoachStep(0);
      renderMiniGames();
      speak("Okay. Let's try another one.", "conversationCoachNext");
    });
  });
}

function addCoachBotBubble(chat, text) {
  if (!chat) return;
  chat.insertAdjacentHTML("beforeend", `
    <div class="coach-message-row coach-message-row-bot">
      <div class="coach-avatar">C</div>
      <div class="coach-bubble coach-bubble-bot">
        <span>Coach</span>
        <p>${escapeHtml(text)}</p>
      </div>
    </div>
  `);
  chat.scrollTop = chat.scrollHeight;
}

function addCoachUserBubble(chat, text) {
  if (!chat) return;
  const suggestedReply = chat.querySelector(".coach-suggested-reply");
  if (suggestedReply) suggestedReply.remove();
  chat.insertAdjacentHTML("beforeend", `
    <div class="coach-message-row coach-message-row-user">
      <div class="coach-bubble coach-bubble-user">
        <span>Zamaan</span>
        <p>${escapeHtml(text)}</p>
      </div>
    </div>
  `);
  chat.scrollTop = chat.scrollHeight;
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

if (soundToggle) {
  soundToggle.addEventListener("click", () => {
    const enabled = !isSoundEnabled();
    saveSoundEnabled(enabled);
    soundToggle.textContent = enabled ? "Sound on" : "Sound off";
    soundToggle.setAttribute("aria-pressed", String(enabled));
    if (enabled) speak("Sound is on.", "soundOn");
  });
}

if (toggleExtraGames && extraGames) {
  toggleExtraGames.addEventListener("click", () => {
    if (toggleExtraGames.disabled) return;
    const willOpen = extraGames.hidden;
    extraGames.hidden = !willOpen;
    toggleExtraGames.textContent = willOpen ? "Hide extra games" : "Play more";
    toggleExtraGames.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) speak("Nice work. Your extra games are ready now.", "extraGames");
  });
}

function finishMovementBreak(message) {
  if (movementInterval) window.clearInterval(movementInterval);
  movementInterval = null;
  sessionStorage.setItem(`dailyAdventureMovement-${todayKey}`, "done");
  if (movementBreak) movementBreak.hidden = true;
  if (movementTimer) movementTimer.textContent = "";
  speak(message, "keepGoing");
}

if (startMovementBreak) {
  startMovementBreak.addEventListener("click", () => {
    let secondsLeft = 120;
    startMovementBreak.disabled = true;
    if (movementTimer) movementTimer.textContent = "2:00 remaining";
    speak("Movement break started. Stand up, stretch, and move.", "workoutBreak");
    movementInterval = window.setInterval(() => {
      secondsLeft -= 1;
      const minutes = Math.floor(secondsLeft / 60);
      const seconds = String(secondsLeft % 60).padStart(2, "0");
      if (movementTimer) movementTimer.textContent = `${minutes}:${seconds} remaining`;
      if (secondsLeft <= 0) {
        startMovementBreak.disabled = false;
        finishMovementBreak("Nice movement break. Ready for the next round.");
      }
    }, 1000);
  });
}

if (skipMovementBreak) {
  skipMovementBreak.addEventListener("click", () => {
    finishMovementBreak("Okay. Keep going with your adventure.");
  });
}

if (sendCompletionUpdate) {
  sendCompletionUpdate.addEventListener("click", () => {
    speak("You did it. Now you can send Mom and Dad your update.", "sendUpdate");
    openWhatsappCompletionMessage();
  });
}

if (shareCompletionUpdate) {
  shareCompletionUpdate.addEventListener("click", async () => {
    try {
      await shareCompletionMessage();
    } catch (error) {
      console.error("Daily Adventure: could not share the completion update.", error);
      if (celebration) {
        celebration.textContent = "Could not share just now. Try WhatsApp again.";
      }
    }
  });
}

const completeTalkButton = document.querySelector("[data-complete-talk]");
if (completeTalkButton) {
  completeTalkButton.addEventListener("click", () => {
  if (state.completed.includes("talk")) return;

  const answer = talkAnswer.value.trim();
  const prompt = talkPrompt.textContent;
  const answerStyle = answerStyleHints[selectedAnswerStyle] || answerStyleHints.first;
  const isLast = state.rounds.talk + 1 >= maxRounds.talk;
  const message = answer
    ? isLast ? "Thank you for sharing. Talk Time is finished." : "Thank you for sharing. New question is ready."
    : isLast ? "Talk Time is finished." : "New Talk Time question is ready.";
  document.querySelector('[data-activity="talk"] .feedback').textContent = message;
  completeRound("talk", message, {
    title: "Talk Time",
    prompt: `${prompt} Answer style: ${answerStyle.label}.`,
    answer: answer
      ? `Style: ${answerStyle.label} | Answer: ${answer}`
      : `Style: ${answerStyle.label} | Said out loud or skipped typing.`
  });
  window.setTimeout(renderDailyRounds, 500);
  });
}

answerStyleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedAnswerStyle = button.dataset.answerStyle || "first";
    updateAnswerStyleUi();
    speak(selectedAnswerStyle === "third"
      ? "Zamaan answer."
      : "I and my answer.", selectedAnswerStyle === "third" ? "thirdPersonReminder" : "firstPersonReminder");
  });
});

if (caregiverToggle && caregiverPanel) {
  caregiverToggle.addEventListener("click", () => {
    const isOpen = caregiverToggle.getAttribute("aria-expanded") === "true";
    caregiverToggle.setAttribute("aria-expanded", String(!isOpen));
    caregiverPanel.hidden = isOpen;
    if (isOpen === false) {
      renderCaregiverReport();
    }
  });
} else if (caregiverPanel) {
  caregiverPanel.hidden = false;
}

const saveSettings = document.querySelector("#saveSettings");
const saveConfirmation = document.querySelector("#saveConfirmation");
let saveConfirmationTimeout = null;

function showSaveConfirmation() {
  if (!saveConfirmation) return;
  window.clearTimeout(saveConfirmationTimeout);
  saveConfirmation.hidden = false;
  saveConfirmationTimeout = window.setTimeout(() => {
    saveConfirmation.hidden = true;
  }, 4000);
}

if (saveSettings) {
  saveSettings.addEventListener("click", () => {
    state.name = nameInput?.value.trim() || "Zamaan";
    if (difficultyInput) {
      saveDifficultyLevel(difficultyInput.value);
    }
    if (focusModeInput) {
      saveFocusMode(focusModeInput.checked);
    }
    saveAccessibilitySettings({
      largeText: Boolean(largeTextInput?.checked),
      highContrast: Boolean(highContrastInput?.checked),
      extraHints: Boolean(extraHintsInput?.checked),
      reduceMotion: Boolean(reduceMotionInput?.checked),
      replayAudio: replayAudioInput ? replayAudioInput.checked : true
    });
    state.talkPrompt = promptInput?.value.trim() || defaultState.talkPrompt;
    state.message = messageInput?.value.trim() || defaultState.message;
    saveAppPin(pinInput?.value.replace(/\D/g, "").slice(0, 8) || "1234");
    if (whatsappPhoneInput) {
      saveWhatsappPhone(whatsappPhoneInput.value);
    }
    saveSyncConfig();
    save();
    updateGreeting();
    if (hasDailyPage) {
      updateProgress();
      renderDailyRounds();
    }
    if (celebration) {
      celebration.textContent = "Settings saved.";
    }
    if (parentViewStatus) {
      parentViewStatus.textContent = "Settings saved.";
    }
    showSaveConfirmation();
    speak("Settings saved.", "settingsSaved");
    renderCaregiverReport();
  });
}

if (shareSyncSetup) {
  shareSyncSetup.addEventListener("click", () => {
    shareOrCopySetupLink(true);
  });
}

if (copySyncSetup) {
  copySyncSetup.addEventListener("click", () => {
    shareOrCopySetupLink(false);
  });
}

if (copySyncCode) {
  copySyncCode.addEventListener("click", copySetupCode);
}

if (importSyncCode) {
  importSyncCode.addEventListener("click", importSetupCode);
}

if (testSync) {
  testSync.addEventListener("click", sendTestSync);
}

if (loadParentView) {
  loadParentView.addEventListener("click", loadParentViewData);
}


if (lockApp) {
  lockApp.addEventListener("click", () => {
    sessionStorage.removeItem("dailyAdventureUnlocked");
    if (caregiverToggle && caregiverPanel) {
      caregiverToggle.setAttribute("aria-expanded", "false");
      caregiverPanel.hidden = true;
    }
    showPinGate();
  });
}

if (resetProgress) {
  resetProgress.addEventListener("click", () => {
  state.completed = [];
  state.rounds = { brain: 0, life: 0, language: 0, talk: 0 };
  if (talkAnswer) {
    talkAnswer.value = "";
  }
  document.querySelectorAll(".feedback").forEach((feedback) => {
    feedback.textContent = "";
  });
  document.querySelectorAll(".choice, .game-card, .sequence-choice, .tile").forEach((choice) => {
    choice.classList.remove("correct", "wrong", "selected", "matched");
    choice.removeAttribute("data-picked");
  });
  document.querySelectorAll(".mini-feedback").forEach((feedback) => {
    feedback.textContent = feedback.closest("[data-mini-game='sort']")
      ? todayPlan.mini.sort.instruction
      : feedback.closest("[data-mini-game='pattern']")
        ? "Choose what comes next."
        : "Pick the exact amount.";
  });
  memoryPicks = [];
  sequenceStep = 1;
  sortPicks.clear();
  localStorage.removeItem(`dailyAdventureExtraProgress-${todayKey}`);
  sessionStorage.removeItem(`dailyAdventureCoachIndex-${todayKey}`);
  delete history.days[todayKey];
  delete activityLogs[todayKey];
  save();
  saveHistory();
  saveLogs();
  if (hasDailyPage) {
    renderDailyRounds();
    renderMiniGames();
    updateProgress();
  }
  renderCalendar();
  renderCaregiverReport();
  speak("Today's progress has been reset.", "progressReset");
  });
}

function resetSequenceGame() {
  sequenceStep = 1;
  document.querySelectorAll("[data-sequence-game] .sequence-choice").forEach((button) => {
    button.classList.remove("selected", "wrong");
    button.removeAttribute("data-picked");
  });
}


// ---------- Resume card, streak and stamps ----------
const streakTitles = [[30, "World Wanderer"], [14, "Globetrotter"], [7, "Traveler"], [3, "Explorer"]];

function getStreak() {
  const cursor = new Date();
  const todayDone = Boolean(history.days[getLocalDateKey(cursor)]?.completed);
  if (!todayDone) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  for (let i = 0; i < 400; i += 1) {
    const record = history.days[getLocalDateKey(cursor)];
    if (!record || !record.completed) break;
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return { count, todayDone };
}

function streakTitleFor(count) {
  const match = streakTitles.find(([days]) => count >= days);
  return match ? match[1] : "";
}

function renderResume() {
  const card = document.querySelector("#resumeCard");
  if (!card) return;

  const kicker = document.querySelector("#resumeKicker");
  const heading = document.querySelector("#resume-title");
  const detail = document.querySelector("#resumeDetail");
  const button = document.querySelector("#resumeButton");
  const bar = document.querySelector("#segmentBar");
  const chip = document.querySelector("#streakChip");
  const stampBox = document.querySelector("#stampEarned");
  const stamp = document.querySelector("#dayStamp");
  const stampMessage = document.querySelector("#stampMessage");

  const doneRounds = getRoundTotal();
  const mainDone = doneRounds >= totalRounds;
  const extraDone = areExtraGamesComplete();
  const nextId = nextActivityId();
  const streak = getStreak();

  card.classList.toggle("is-done", mainDone);

  if (bar) {
    bar.setAttribute("aria-label", `${doneRounds} of ${totalRounds} rounds finished today`);
    bar.innerHTML = sectionIds.map((id) => {
      const cells = Array.from({ length: maxRounds[id] }, (_, index) => {
        const isDone = index < state.rounds[id];
        const isCurrent = !mainDone && id === nextId && index === state.rounds[id];
        return `<span class="seg${isDone ? " done" : ""}${isCurrent ? " current" : ""}"></span>`;
      }).join("");
      return `<span class="seg-group">${cells}</span>`;
    }).join("");
  }

  if (chip) {
    chip.hidden = streak.count < 1;
    const count = document.querySelector("#streakCount");
    const label = document.querySelector("#streakLabel");
    if (count) count.textContent = String(streak.count);
    if (label) label.textContent = streak.count === 1 ? "day done" : "days in a row";
    chip.title = streakTitleFor(streak.count);
  }

  if (stampBox) stampBox.hidden = !mainDone;
  if (mainDone && stamp) {
    const dateLabel = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(new Date());
    stamp.innerHTML = `<span class="stamp-arc">${escapeHtml(todayPlan.name)}</span><strong>${escapeHtml(dateLabel)}</strong><span class="stamp-day">Day ${activeDayNumber}</span>`;
    const rank = streakTitleFor(streak.count);
    const inARow = streak.count > 1 ? ` ${streak.count} days in a row.` : " First stamp of your streak.";
    const article = /^[AEIOU]/.test(rank) ? "an" : "a";
    if (stampMessage) stampMessage.textContent = `Stamp earned!${inARow}${rank ? ` You are ${article} ${rank}.` : ""}`;
  }

  if (!button) return;
  if (mainDone && extraDone) {
    kicker.textContent = "All finished";
    heading.textContent = "Adventure complete";
    detail.textContent = `${state.name}, you finished everything today.`;
    button.textContent = "See my progress";
    button.dataset.target = "calendar";
  } else if (mainDone) {
    kicker.textContent = "12 of 12 rounds done";
    heading.textContent = "Great work today";
    detail.textContent = "Extra games are open if you want more.";
    button.textContent = "Play extra games";
    button.dataset.target = "extra";
  } else {
    const round = Math.min(state.rounds[nextId] + 1, maxRounds[nextId]);
    kicker.textContent = doneRounds > 0 ? "Pick up where you left off" : "Today's adventure";
    heading.textContent = labelFor(nextId);
    detail.textContent = `Round ${round} of ${maxRounds[nextId]}. ${doneRounds} of ${totalRounds} done.`;
    button.textContent = doneRounds > 0 ? "Continue" : "Start";
    button.dataset.target = "activity";
  }
}

const resumeButtonEl = document.querySelector("#resumeButton");
if (resumeButtonEl) {
  resumeButtonEl.addEventListener("click", () => {
    const target = resumeButtonEl.dataset.target;
    let element = null;
    if (target === "extra") {
      if (extraGames && extraGames.hidden && toggleExtraGames && !toggleExtraGames.disabled) toggleExtraGames.click();
      element = extraGames && !extraGames.hidden ? extraGames : document.querySelector(".game-shelf");
    } else if (target === "calendar") {
      element = document.querySelector(".calendar-panel");
    } else {
      element = document.querySelector(".activity.active:not([hidden])") || document.querySelector(".activity-layout");
    }
    if (element) element.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
  });
}

// ---------- Quick settings ----------
// ---------- Sticker book ----------
// Stickers are saved on this phone. Most are worked out from the day history, so stickers he
// has already earned appear straight away. Talk Time and Pitch Practice use small counters.
const stickerList = [
  { id: "first-day", emoji: "🌟", title: "First full day", how: "Finish all 12 rounds in one day." },
  { id: "streak-3", emoji: "🔥", title: "3 days in a row", how: "Finish 3 days in a row." },
  { id: "streak-7", emoji: "🏅", title: "7 days in a row", how: "Finish 7 days in a row." },
  { id: "streak-14", emoji: "🌍", title: "14 days in a row", how: "Finish 14 days in a row." },
  { id: "week-5", emoji: "📅", title: "Super week", how: "Finish 5 days in one week." },
  { id: "extras", emoji: "✨", title: "Extra mile", how: "Finish all the extra games in one day." },
  { id: "pitch-first", emoji: "🎤", title: "First pitch practice", how: "Practise your Granola Kid pitch." },
  { id: "pitch-pro", emoji: "🏆", title: "Pitch Pro", how: "Say your whole pitch with the timer." },
  { id: "talk-10", emoji: "💬", title: "Great talker", how: "Answer 10 Talk Time questions." },
  { id: "feelings-7", emoji: "😊", title: "Feelings check", how: "Pick how you feel on 7 days." },
  { id: "trips-5", emoji: "🧳", title: "Traveller", how: "Finish 5 different trip days." },
  { id: "trips-10", emoji: "🗺️", title: "World explorer", how: "Finish 10 different trip days." }
];

function getStickerStore() {
  const stored = safeParseJSON(localStorage.getItem("dailyAdventureStickers"), {});
  return {
    earned: stored.earned && typeof stored.earned === "object" ? stored.earned : {},
    counters: stored.counters && typeof stored.counters === "object" ? stored.counters : {}
  };
}

function saveStickerStore(store) {
  try { localStorage.setItem("dailyAdventureStickers", JSON.stringify(store)); } catch (error) { /* ignore */ }
}

function bumpStickerCounter(name, amount = 1) {
  const store = getStickerStore();
  store.counters[name] = (Number(store.counters[name]) || 0) + amount;
  saveStickerStore(store);
}

function getStickerStats() {
  const days = history.days || {};
  const keys = Object.keys(days).sort();
  const completedKeys = keys.filter((key) => days[key]?.completed);
  let longest = 0;
  let run = 0;
  let previous = null;
  completedKeys.forEach((key) => {
    const date = new Date(`${key}T12:00:00`);
    run = previous && Math.round((date - previous) / 86400000) === 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
    previous = date;
  });
  let bestWeek = 0;
  completedKeys.forEach((key) => {
    const start = new Date(`${key}T12:00:00`);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);
    const count = completedKeys.filter((other) => {
      const date = new Date(`${other}T12:00:00`);
      return date >= start && date <= end;
    }).length;
    bestWeek = Math.max(bestWeek, count);
  });
  const trips = new Set(completedKeys.map((key) => String(days[key].plan || "").split(" · ")[0]).filter(Boolean));
  const moods = keys.filter((key) => days[key]?.mood).length;
  const store = getStickerStore();
  return {
    completed: completedKeys.length,
    longestStreak: longest,
    bestWeek,
    trips: trips.size,
    moods,
    talk: Number(store.counters.talk) || 0,
    pitchPractice: Number(store.counters.pitchPractice) || 0,
    pitchFull: Number(store.counters.pitchFull) || 0,
    extrasDays: Number(store.counters.extrasDays) || 0
  };
}

function isStickerMet(id, stats) {
  switch (id) {
    case "first-day": return stats.completed >= 1;
    case "streak-3": return stats.longestStreak >= 3;
    case "streak-7": return stats.longestStreak >= 7;
    case "streak-14": return stats.longestStreak >= 14;
    case "week-5": return stats.bestWeek >= 5;
    case "extras": return stats.extrasDays >= 1;
    case "pitch-first": return stats.pitchPractice >= 1 || stats.pitchFull >= 1;
    case "pitch-pro": return stats.pitchFull >= 1;
    case "talk-10": return stats.talk >= 10;
    case "feelings-7": return stats.moods >= 7;
    case "trips-5": return stats.trips >= 5;
    case "trips-10": return stats.trips >= 10;
    default: return false;
  }
}

function checkStickers() {
  const store = getStickerStore();
  const stats = getStickerStats();
  const fresh = stickerList.filter((sticker) => !store.earned[sticker.id] && isStickerMet(sticker.id, stats));
  if (!fresh.length) return;
  const now = new Date().toISOString();
  fresh.forEach((sticker) => { store.earned[sticker.id] = now; });
  saveStickerStore(store);
  renderStickerBook();
  if (!hasDailyPage) return;
  const first = fresh[0];
  const more = fresh.length > 1 ? ` and ${fresh.length - 1} more` : "";
  const existing = document.getElementById("stickerNotice");
  if (existing) existing.remove();
  const show = (triesLeft) => {
    // Wait for any other banner (such as "Fresh questions") to be dismissed first.
    if (document.querySelector(".notice-banner") && triesLeft > 0) {
      window.setTimeout(() => show(triesLeft - 1), 1000);
      return;
    }
    showNotice("stickerNotice", `New sticker! ${first.emoji} ${first.title}${more}`, "See it", () => {
      document.querySelector("#stickerBook")?.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
    });
  };
  show(120);
}

function renderStickerBook() {
  const grid = document.querySelector("#stickerGrid");
  if (!grid) return;
  const store = getStickerStore();
  const earnedCount = stickerList.filter((sticker) => store.earned[sticker.id]).length;
  const count = document.querySelector("#stickerCount");
  if (count) count.textContent = `${earnedCount} of ${stickerList.length} stickers collected.`;
  const dateFormat = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" });
  grid.innerHTML = stickerList.map((sticker) => {
    const earnedAt = store.earned[sticker.id];
    if (earnedAt) {
      return `
        <article class="sticker earned">
          <span class="sticker-face" aria-hidden="true">${sticker.emoji}</span>
          <strong>${escapeHtml(sticker.title)}</strong>
          <small>${escapeHtml(dateFormat.format(new Date(earnedAt)))}</small>
        </article>`;
    }
    return `
      <article class="sticker locked">
        <span class="sticker-face" aria-hidden="true">?</span>
        <strong>${escapeHtml(sticker.title)}</strong>
        <small>${escapeHtml(sticker.how)}</small>
      </article>`;
  }).join("");
}

// ---------- Trip colours ----------
// "Today's trip" colours follow the day's name, using words in it such as "Venice" or "Lemon".
// New question sets bring new day names, so unknown names fall back to a steady pick from the
// general palettes. Every accent keeps white text above 4.5:1 contrast.
const tripPalettes = {
  paris: { emoji: "🗼", accent: "#6b3fa0", strong: "#4e2a7a", soft: "#ece3f7", bg: "#f6f1fb", line: "#e0d3ef", ink: "#1f1430", muted: "#5d4d70" },
  venice: { emoji: "🚤", accent: "#0b5d8c", strong: "#07456a", soft: "#dcebf5", bg: "#eef6fb", line: "#cddfec", ink: "#0b2233", muted: "#486275" },
  sorrento: { emoji: "🍋", accent: "#5c6b0f", strong: "#434f08", soft: "#f2f2c4", bg: "#fbfbe9", line: "#e4e4b8", ink: "#232a05", muted: "#5b6236" },
  lisbon: { emoji: "🚋", accent: "#1d4f91", strong: "#143a6d", soft: "#fff0bf", bg: "#fff9e8", line: "#efe2b5", ink: "#13213a", muted: "#5a5a48" },
  algarve: { emoji: "🏖️", accent: "#a84a0c", strong: "#7f3707", soft: "#fde3cc", bg: "#fff5ec", line: "#f2d8c2", ink: "#2f1606", muted: "#6d5040" },
  sales: { emoji: "⭐", accent: "#8a4b12", strong: "#683508", soft: "#f6e4c8", bg: "#fbf5ea", line: "#e6d6bb", ink: "#2b1a0c", muted: "#6b5440" },
  barcelona: { emoji: "🌞", accent: "#b3261e", strong: "#8a1a14", soft: "#fde2df", bg: "#fff4f2", line: "#f2d3cf", ink: "#2e0f0c", muted: "#6e4a46" },
  ocean: { emoji: "🌊", accent: "#006a75", strong: "#004f58", soft: "#d6eef1", bg: "#eef8f9", line: "#c8e2e5", ink: "#0b2a2e", muted: "#48666a" },
  forest: { emoji: "🌲", accent: "#2e6b30", strong: "#1f5022", soft: "#dcecd8", bg: "#f1f7ef", line: "#cfe0c9", ink: "#14260f", muted: "#4d6448" },
  sunset: { emoji: "🌅", accent: "#b0304a", strong: "#87203a", soft: "#fbe0e4", bg: "#fff4f0", line: "#f1d2c8", ink: "#2e1016", muted: "#6e4a50" }
};

const tripKeywords = [
  ["paris", "paris"], ["eiffel", "paris"], ["venice", "venice"], ["canal", "venice"], ["sorrento", "sorrento"],
  ["lemon", "sorrento"], ["italy", "sorrento"], ["lisbon", "lisbon"], ["tram", "lisbon"], ["algarve", "algarve"],
  ["beach", "algarve"], ["sales", "sales"], ["granola", "sales"], ["business", "sales"], ["shopping", "sales"],
  ["barcelona", "barcelona"], ["spain", "barcelona"], ["monaco", "sunset"], ["kitchen", "sunset"], ["friend", "sunset"],
  ["weather", "venice"], ["water", "venice"], ["exercise", "forest"], ["healthy", "forest"], ["hobbies", "forest"],
  ["feeling", "paris"], ["safety", "algarve"], ["morning", "lisbon"], ["time", "ocean"], ["community", "ocean"]
];

function getTripPaletteKey(dayName) {
  const name = String(dayName || "").toLowerCase();
  const match = tripKeywords.find(([word]) => name.includes(word));
  if (match) return match[1];
  const fallback = ["ocean", "forest", "sunset", "paris", "venice"];
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return fallback[hash % fallback.length];
}

function getTodayTripPalette() {
  return tripPalettes[getTripPaletteKey(todayPlan?.name)];
}

function getTripCssVars(palette) {
  return {
    "--bg": palette.bg, "--surface-soft": palette.soft, "--line": palette.line,
    "--ink": palette.ink, "--muted": palette.muted,
    "--accent": palette.accent, "--accent-strong": palette.strong, "--accent-soft": palette.soft,
    "--blue": palette.accent, "--blue-soft": palette.soft, "--plum": palette.strong, "--plum-soft": palette.soft
  };
}

function setTripCssVars(enabled) {
  const root = document.documentElement;
  const vars = getTripCssVars(getTodayTripPalette());
  Object.keys(vars).forEach((name) => {
    if (enabled) root.style.setProperty(name, vars[name]);
    else root.style.removeProperty(name);
  });
  if (enabled) {
    try { localStorage.setItem("dailyAdventureTripVars", JSON.stringify(vars)); } catch (error) { /* ignore */ }
  }
}

// ---------- Colour themes ----------
// Zamaan picks one with the Colours button on the home screen. Saved on this phone.
const appThemes = [
  { id: "trip", label: "Today's trip", color: "", soft: "" },
  { id: "blue", label: "Adventure Blue", color: "#1f4e9c", soft: "#e2ebf9" },
  { id: "granola", label: "Granola", color: "#8a4b12", soft: "#f6e4c8" },
  { id: "ocean", label: "Ocean", color: "#006a75", soft: "#d6eef1" },
  { id: "sunset", label: "Sunset", color: "#b0304a", soft: "#fbe0e4" },
  { id: "forest", label: "Forest", color: "#2e6b30", soft: "#dcecd8" }
];

function getAppTheme() {
  const saved = localStorage.getItem("dailyAdventureTheme");
  return appThemes.some((theme) => theme.id === saved) ? saved : "trip";
}

function applyAppTheme(themeId) {
  const theme = appThemes.find((item) => item.id === themeId) || appThemes[0];
  const isTrip = theme.id === "trip";
  setTripCssVars(isTrip);
  if (theme.id === "blue" || isTrip) {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = theme.id;
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", isTrip ? getTodayTripPalette().accent : theme.color);
}

function renderThemeSwatches() {
  const holder = document.querySelector("#themeSwatches");
  if (!holder) return;
  const current = getAppTheme();
  const trip = getTodayTripPalette();
  holder.innerHTML = appThemes.map((theme) => {
    const color = theme.id === "trip" ? trip.accent : theme.color;
    const soft = theme.id === "trip" ? trip.soft : theme.soft;
    const label = theme.id === "trip" ? `${trip.emoji} Today's trip` : theme.label;
    return `
    <button class="theme-swatch${theme.id === "trip" ? " theme-swatch-trip" : ""}" type="button" data-theme-choice="${theme.id}" aria-pressed="${theme.id === current}" style="--swatch:${color};--swatch-soft:${soft}">
      <span class="theme-dot" aria-hidden="true"></span>
      <span>${escapeHtml(label)}</span>
    </button>`;
  }).join("");
}

applyAppTheme(getAppTheme());

const themeButton = document.querySelector("#themeButton");
const themePicker = document.querySelector("#themePicker");
if (themeButton && themePicker) {
  renderThemeSwatches();
  themeButton.addEventListener("click", () => {
    const open = themePicker.hidden;
    themePicker.hidden = !open;
    themeButton.setAttribute("aria-expanded", String(open));
  });
  themePicker.addEventListener("click", (event) => {
    const choice = event.target.closest("[data-theme-choice]");
    if (!choice) return;
    localStorage.setItem("dailyAdventureTheme", choice.dataset.themeChoice);
    applyAppTheme(choice.dataset.themeChoice);
    renderThemeSwatches();
    const title = document.querySelector("#themePickerTitle");
    if (title) {
      title.textContent = choice.dataset.themeChoice === "trip"
        ? "Trip colours on! They change with each day's trip."
        : `${appThemes.find((theme) => theme.id === choice.dataset.themeChoice)?.label || "New"} colours on!`;
    }
  });
}

const quickSettingsButton = document.querySelector("#quickSettingsButton");
const quickSettingsPanel = document.querySelector("#quickSettings");
if (quickSettingsButton && quickSettingsPanel) {
  const setQuickSettings = (open) => {
    quickSettingsPanel.hidden = !open;
    quickSettingsButton.setAttribute("aria-expanded", String(open));
  };
  quickSettingsButton.addEventListener("click", (event) => {
    event.stopPropagation();
    setQuickSettings(quickSettingsPanel.hidden);
  });
  document.addEventListener("click", (event) => {
    if (!quickSettingsPanel.hidden && !event.target.closest(".quick-settings-wrap")) setQuickSettings(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !quickSettingsPanel.hidden) {
      setQuickSettings(false);
      quickSettingsButton.focus();
    }
  });
  const quickLarge = document.querySelector("#quickLargeText");
  if (quickLarge) {
    quickLarge.addEventListener("change", () => {
      saveAccessibilitySettings({ ...getAccessibilitySettings(), largeText: quickLarge.checked });
    });
  }
}

// ---------- Notices: new questions, new app version ----------
const APP_VERSION = "2026-12-29-stickers";

function showNotice(id, message, actionLabel, onAction) {
  if (document.getElementById(id)) return;
  const notice = document.createElement("div");
  notice.className = "notice-banner";
  notice.id = id;
  notice.setAttribute("role", "status");
  const text = document.createElement("span");
  text.textContent = message;
  notice.appendChild(text);
  const action = document.createElement("button");
  action.type = "button";
  action.textContent = actionLabel;
  action.addEventListener("click", () => {
    notice.remove();
    if (onAction) onAction();
  });
  notice.appendChild(action);
  document.body.appendChild(notice);
}

function showNewQuestionsNotice() {
  if (!hasDailyPage || !externalQuestionBank || !externalQuestionBank.version) return;
  let seen = null;
  try { seen = localStorage.getItem("dailyAdventureBankSeen"); } catch (error) { seen = null; }
  if (seen === String(externalQuestionBank.version)) return;
  showNotice("newQuestionsNotice", `Fresh questions are here, ${state.name}!`, "Got it", () => {
    try { localStorage.setItem("dailyAdventureBankSeen", String(externalQuestionBank.version)); } catch (error) { /* ignore */ }
  });
}

async function checkForUpdates() {
  if (!navigator.onLine || document.getElementById("updateNotice")) return;
  try {
    const stamp = Date.now();
    const [versionResponse, bankResponse] = await Promise.all([
      fetch(`version.json?t=${stamp}`, { cache: "no-store" }),
      fetch(`question-bank.json?t=${stamp}`, { cache: "no-store" })
    ]);
    const latest = versionResponse.ok ? await versionResponse.json() : null;
    const bank = bankResponse.ok ? await bankResponse.json() : null;
    const appChanged = latest && latest.version && latest.version !== APP_VERSION;
    const bankChanged = bank && bank.version && externalQuestionBank && externalQuestionBank.version
      && String(bank.version) !== String(externalQuestionBank.version);
    if (appChanged || bankChanged) {
      showNotice("updateNotice", appChanged ? "A new version is ready." : "New questions are ready.", "Refresh", () => window.location.reload());
    }
  } catch (error) {
    console.error("Daily Adventure: could not check for updates.", error);
  }
}

if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch((error) => {
      console.error("Daily Adventure: offline mode could not start.", error);
    });
  });
}
window.setTimeout(checkForUpdates, 4000);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") checkForUpdates();
});

const syncSetupApplied = applyIncomingSyncSetup();

applyAccessibilitySettings();
setupFamilyCodeReveal();
updateGreeting();
if (hasDailyPage) {
  renderDailyRounds();
  renderMiniGames();
  updateProgress();
  updateHistory();
}
renderCaregiverReport();
showNewQuestionsNotice();
renderStickerBook();
window.setTimeout(checkStickers, 1200);

if (loadParentView) {
  const { url, familyCode } = getSyncConfig();
  if (url && familyCode) {
    loadParentViewData();
  }
}

if (syncSetupApplied && celebration) {
  celebration.textContent = "Sync settings were added on this device.";
}

if (sessionStorage.getItem("dailyAdventureUnlocked") !== "true") {
  showPinGate();
}
