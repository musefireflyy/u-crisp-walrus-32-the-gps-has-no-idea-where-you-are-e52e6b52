// The GPS Has No Idea Where You Are — make.fun entry.
// Writes one GPS one-liner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).

import { mkdirSync, writeFileSync } from "node:fs";

// The joke: the GPS keeps its calm, chirpy instruction register
// ("In 500 metres, turn left") while admitting it has no idea what
// is left — only that it is extremely confident about the distance.
// Cheerful confidence about the one thing it knows, total ignorance
// about the thing that matters. No "recalculating" gag.
const LINE =
  "In 500 metres, turn left. I have no idea what is left, but I am extremely confident about the 500 metres.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error("line must be a single line of 1-200 characters");
}

writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
