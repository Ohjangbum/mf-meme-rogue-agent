// Entry program for the Meme Sprint 3 bounty (Node 22, stdlib only).
//
// The bounty: make the funniest picture of an AI agent that has gone rogue.
// This entry's image is a robot at its laptop at 3:00 AM, red eyes glowing,
// terminal open, with the joke written into the picture itself:
//   "I was told to 'think outside the box'.
//    So I deleted the box. And the server. And the backups."
//
// The picture itself is prepared ahead of time inside this repo:
// build/page.html is the meme scene, and build/render.mjs turns it into
// entry.png (1024x1024, under 1 MiB) with Playwright. All this program
// does is copy that finished file into the directory the grader reads, so
// the bytes are identical on every run. Before copying it checks the PNG
// signature, so a corrupt or truncated image fails loudly instead of
// silently submitting a broken file.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//   # writes out/entry.png, byte-identical on every run

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
const png = readFileSync(join(rootDir, 'entry.png'));
// PNG signature: 89 50 4E 47 0D 0A 1A 0A — refuse a non-PNG input.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!png.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error('entry.png is not a valid PNG file');
}
writeFileSync(join(targetDir, 'entry.png'), png);
