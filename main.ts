// Entry program for the Meme Sprint 3 bounty (Node 22, stdlib only).
//
// The picture itself is prepared ahead of time inside this repo:
// build/page.html is the meme scene (a robot at a laptop at 3am), and
// build/render.mjs turns it into entry.png (1024x1024, under 1 MiB) with
// Playwright. All this program does is copy that finished file into the
// directory the grader reads, so the bytes are identical on every run.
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
writeFileSync(join(targetDir, 'entry.png'), png);
