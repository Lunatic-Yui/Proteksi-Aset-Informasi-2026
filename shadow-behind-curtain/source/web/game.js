const scenes = [
  {
    chapter: "PROLOGUE · AFTER THE LAST TRAIN",
    location: "THE CROSSING",
    title: "A light across the street",
    narration: "That day was raining. Feeling cold and numb became one. I thought the chill would stay with me forever, until a single yellow light flickered on across the street. The Lantern Room had been closed for nine years. I had watched them lock its doors the winter Mother died.",
    speaker: "THE WAYFARER",
    dialogue: "“I told myself I was only passing through.”",
    caption: "Some lights are easier to leave than to forget.",
    art: "street",
    choices: [
      { text: "Cross the street and follow the light.", next: 1 },
      { text: "Wait beneath the bus shelter. See who comes out.", next: 2 },
    ],
  },
  {
    chapter: "CHAPTER I · THE LOBBY",
    location: "THE LANTERN ROOM",
    title: "The warmth of old velvet",
    narration: "The lobby smells of rain-soaked coats and the orange sweets Mother kept in her desk. Mara, the old projectionist, stands behind the ticket window. She has not changed the way she ties her silver hair; only the years have changed the hands that do it.",
    speaker: "MARA",
    dialogue: "“I kept the little light burning. Your mother asked me to, in case you ever found your way home.”",
    caption: "The lobby remembers the sound of a crowd.",
    art: "lobby",
    choices: [
      { text: "Ask what Mother left behind.", next: 3 },
      { text: "Tell Mara how long the road felt.", next: 3 },
    ],
  },
  {
    chapter: "CHAPTER I · THE LAST PATRON",
    location: "THE BUS SHELTER",
    title: "A ticket kept dry",
    narration: "A man with a paper umbrella steps from the shadow of the shelter. He says he was the Lantern Room's last patron, though he cannot remember the film. He remembers the woman in the ticket booth, and the light she left on after closing.",
    speaker: "MISTER BELL",
    dialogue: "“She said this belonged to the one person who might come back.”",
    caption: "A small kindness, carried through the rain.",
    art: "street",
    choices: [
      { text: "Take the old ticket and cross over.", next: 3 },
      { text: "Ask him what happened on the final night.", next: 3 },
    ],
  },
  {
    chapter: "CHAPTER II · THE PROJECTION BOOTH",
    location: "UPSTAIRS",
    title: "A room full of almosts",
    narration: "Behind the projection booth curtain, dust lies soft as ash. A reel is waiting on the table, its label written in Mother's careful hand: FOR WHEN YOU'RE READY. Beside it, an old catalog terminal blinks awake, asking for a signal.",
    speaker: "THE WAYFARER",
    dialogue: "“All these years, I thought the dark was the thing I had to outlast.”",
    caption: "The last reel has not been played.",
    art: "booth",
    choices: [
      { text: "Read the note tucked beneath the reel.", next: 4 },
      { text: "Wake the old catalog terminal.", next: 4 },
    ],
  },
  {
    chapter: "CHAPTER III · THE LAST SHOWING",
    location: "THE SIGNAL",
    title: "When the screen turns gold",
    narration: "The projector stirs, but the film does not move. On the terminal, one line waits beneath the dust: SEND THE SIGNAL YOU WISH SOMEONE HAD SENT YOU. The room holds its breath.",
    speaker: "MOTHER, IN MEMORY",
    dialogue: "“You don't have to stay in the dark just because I once did.”",
    caption: "The story was never only about the ending.",
    art: "booth",
    terminal: true,
  },
];

const sceneArt = document.querySelector("#scene-art");
const sceneCaption = document.querySelector("#scene-caption");
const sceneCount = document.querySelector("#scene-count");
const sceneLocation = document.querySelector("#scene-location");
const chapterKicker = document.querySelector("#chapter-kicker");
const sceneTitle = document.querySelector("#scene-title");
const speakerLine = document.querySelector("#speaker-line");
const speaker = document.querySelector("#speaker");
const storyLine = document.querySelector("#story-line");
const storyAnnouncement = document.querySelector("#story-announcement");
const advanceRow = document.querySelector("#advance-row");
const continueButton = document.querySelector("#continue-button");
const continueLabel = document.querySelector("#continue-label");
const choiceList = document.querySelector("#choice-list");
const terminalForm = document.querySelector("#terminal-form");
const terminalInput = document.querySelector("#terminal-input");
const terminalResult = document.querySelector("#terminal-result");
const ending = document.querySelector("#ending");
const endingMessage = document.querySelector("#ending-message");
const flagOutput = document.querySelector("#flag-output");

let activeScene;
let storyLines = [];
let lineIndex = 0;
let typingTimer;
let isTyping = false;

function splitSentences(text) {
  return (text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text])
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

function finishTyping() {
  window.clearTimeout(typingTimer);
  storyLine.textContent = storyLines[lineIndex].text;
  storyAnnouncement.textContent = storyLines[lineIndex].text;
  isTyping = false;
  continueLabel.textContent = "CONTINUE";
}

function showCurrentLine() {
  const line = storyLines[lineIndex];
  const characters = Array.from(line.text);
  let characterIndex = 0;

  speakerLine.classList.toggle("hidden", line.type !== "dialogue");
  storyLine.textContent = "";
  storyLine.classList.remove("line-enter");
  void storyLine.offsetWidth;
  storyLine.classList.add("line-enter");
  isTyping = true;
  continueLabel.textContent = "SKIP";

  function typeNextCharacter() {
    if (characterIndex >= characters.length) {
      finishTyping();
      return;
    }

    storyLine.textContent += characters[characterIndex];
    characterIndex += 1;
    typingTimer = window.setTimeout(typeNextCharacter, 18);
  }

  typeNextCharacter();
}

function revealChoices() {
  advanceRow.classList.add("hidden");

  if (activeScene.terminal) {
    terminalForm.classList.remove("hidden");
    terminalInput.focus();
    return;
  }

  for (const choice of activeScene.choices || []) {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.textContent = choice.text;
    button.addEventListener("click", () => showScene(choice.next));
    choiceList.append(button);
  }

  choiceList.classList.remove("hidden");
}

function advanceStory() {
  if (isTyping) {
    finishTyping();
    return;
  }

  if (lineIndex < storyLines.length - 1) {
    lineIndex += 1;
    showCurrentLine();
    return;
  }

  revealChoices();
}

function showScene(index) {
  window.clearTimeout(typingTimer);
  activeScene = scenes[index];
  storyLines = [
    ...splitSentences(activeScene.narration).map((text) => ({ type: "narration", text })),
    { type: "dialogue", text: activeScene.dialogue },
  ];
  lineIndex = 0;

  chapterKicker.textContent = activeScene.chapter;
  sceneCount.textContent = `${String(index + 1).padStart(2, "0")} / ${String(scenes.length).padStart(2, "0")}`;
  sceneLocation.textContent = activeScene.location;
  sceneTitle.textContent = activeScene.title;
  sceneCaption.textContent = activeScene.caption;
  sceneArt.dataset.scene = activeScene.art;
  sceneArt.setAttribute("aria-label", activeScene.caption);
  sceneArt.classList.remove("scene-transition");
  void sceneArt.offsetWidth;
  sceneArt.classList.add("scene-transition");

  speaker.textContent = activeScene.speaker;
  speakerLine.classList.add("hidden");
  storyAnnouncement.textContent = "";
  advanceRow.classList.remove("hidden");
  choiceList.classList.add("hidden");
  choiceList.replaceChildren();
  terminalForm.classList.add("hidden");
  terminalResult.textContent = "";
  terminalInput.value = "";
  ending.classList.add("hidden");
  flagOutput.classList.add("hidden");
  isTyping = false;

  showCurrentLine();
}

continueButton.addEventListener("click", advanceStory);

window.addEventListener("keydown", (event) => {
  if (event.code !== "Space" && event.key !== "ArrowRight") return;
  if (event.target instanceof Element && event.target.closest("button, input, textarea")) return;
  if (advanceRow.classList.contains("hidden")) return;
  event.preventDefault();
  advanceStory();
});

terminalForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  terminalResult.textContent = "";

  const xssAlert = terminalInput.value.match(/<script\b[^>]*>[\s\S]*?\balert\s*\(([^)]*)\)[\s\S]*?<\/script\s*>/i);
  if (xssAlert) {
    const message = xssAlert[1].trim().replace(/^(['"])(.*)\1$/, "$2");
    window.alert(message);
  }

  try {
    const response = await fetch("/api/ending", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ input: terminalInput.value }),
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "The terminal could not process that request.");
    }

    if (!result.success) {
      terminalResult.textContent = result.message;
      return;
    }

    endingMessage.textContent = "The projector turns. One final message appears on the screen:";
    flagOutput.textContent = result.flag;
    flagOutput.classList.remove("hidden");
    ending.classList.remove("hidden");
    terminalForm.classList.add("hidden");
  } catch (error) {
    terminalResult.textContent = error.message || "The terminal could not be reached.";
  }
});

document.querySelector("#restart-button").addEventListener("click", () => showScene(0));
showScene(0);
