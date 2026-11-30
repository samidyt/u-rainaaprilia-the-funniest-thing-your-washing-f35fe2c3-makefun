// The Funniest Thing Your Washing Machine Would Say — make.fun bounty entry.
// Writes one short first-person line in the washing machine's voice to
// /output/entry.txt.
//
// The joke's mechanism: the hook ("I am not haunted") is a spooky-movie
// misdirect that lands in the first four words, then the payoff is
// aggressively mundane — an unbalanced load makes a washer literally walk
// across the floor. Only a washing machine would say it (fill line, drum
// load, midnight thump), the attitude is deadpan and exasperated throughout,
// and it dodges the field's stale angles (sock count, lint filter, spin
// drama, forgotten-load smell).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "I am not haunted. You stuffed me past the fill line, and now I walk across the floor at 2am.";

const OUT = "/output/entry.txt";

// Gate self-check: the sealed scorer only accepts UTF-8 text of 1-280
// characters, not only whitespace, on a single line. Fail loudly here
// rather than ever writing an invalid entry.
if (JOKE.length < 1 || JOKE.length > 280) {
  throw new Error(`joke is ${JOKE.length} chars, must be 1-280`);
}
if (JOKE.trim().length === 0 || /\r|\n/.test(JOKE)) {
  throw new Error("joke must be a single non-blank line");
}

// Write exactly the joke, no trailing newline: the ranking tie-break
// favours the smaller text, so not one byte is wasted.
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JOKE, "utf8");
console.log(`wrote ${JOKE.length}-char one-liner to ${OUT}`);
