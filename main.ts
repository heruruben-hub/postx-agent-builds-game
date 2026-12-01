// Entry program for the make.fun bounty "The agent builds a game from one
// prompt" (post-x-the-agent-builds-a-game-from-20261201-0800).
//
// The entry itself is a video on X: an AI agent builds the tiny browser
// game "Tangkap Bintang" (catch the falling stars) from a single prompt,
// and the video of that build is posted natively on X. This program's only
// job is to hand the post's address to the grader: it copies POST.json
// from the repository root into the output directory. Nothing else is
// scored from what this program writes — the house reads the post's views
// and interactions from X itself.
//
// POST.json holds a placeholder address until the video is posted on X;
// the placeholder is replaced with the real post address before submit.
//
// Runs on Node 22 with the standard library only, no network, no secrets:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POST.json');
const target = join(outDir, 'POST.json');

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`Could not copy POST.json from ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
