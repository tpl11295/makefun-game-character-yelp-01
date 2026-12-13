import * as fs from "node:fs";

// The villain's Yelp review of the player who controls him.
// He delivered the betrayal's motive in a monologue; the player skipped
// the cutscene, then went online to ask why the betrayal happened.
const RATING = "One star.";
const SETUP =
  "He skips every cutscene, then asks the internet why I betrayed him.";
const PUNCH = "I explained it. Twice. In a monologue.";

const review = [RATING, SETUP, PUNCH].join(" ");

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", review, "utf8");
