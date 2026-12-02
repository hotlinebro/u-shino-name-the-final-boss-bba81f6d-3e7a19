// Name the Final Boss — make.fun entry (program/v1).
// Writes one original final-boss name, nothing else, to /output/entry.txt.
// Gate: UTF-8 text, 1-60 chars. Judge (glm-5.3-flash) weighs, in order:
// original 1-3 word boss name, epic when spoken aloud, memorable,
// fits the last encounter, fresh rather than familiar fantasy/sci-fi parts.
//
// "Grave of Tomorrows": the last encounter as the burial of every
// future — scale (all tomorrows), menace, and a fresh image no familiar
// fantasy/sci-fi blend uses. 3 words, 19 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const NAME = "Grave of Tomorrows";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
console.log(`Wrote entry: ${NAME}`);
