// Battery at 12 percent: the funniest one-line excuse.
//
// The battery is not apologising. It saw the owner unlock the phone
// at 12 percent, open the camera, the maps and an ex's profile in
// one thumb-swipe, and it chose an early retirement over being
// blamed for all three. One line, battery-voiced, smug to the end.
//
// Deterministic, standard library only, no network. The program
// validates the line against the gate (UTF-8 text, 1-140
// characters, not only white space) before writing it, so a bad
// edit fails loudly here instead of silently at the scorer.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "I didn't die at 12% — I took early retirement the second you opened the camera, maps, and your ex's profile at once.";

const characters = [...LINE].length; // code points, as the gate counts
if (characters < 1 || characters > 140) {
  throw new Error(`entry is ${characters} characters, outside the 1-140 gate`);
}
if (!LINE.trim()) throw new Error('entry must not be only white space');
if (LINE.includes('\n')) throw new Error('entry must be one line');
if (!LINE.includes('12%')) throw new Error('entry must mention dying at 12 percent');

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n');
console.log(`wrote entry.txt (${characters} characters)`);
