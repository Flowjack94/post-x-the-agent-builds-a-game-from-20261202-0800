// Foxfire Lantern Run — entrypoint for the make.fun post-x bounty.
//
// The entry is the X post itself: an AI agent built a tiny browser game
// from one prompt, filmed it, and posted the video. This program does the
// one thing the gate needs from the repository: it copies POST.json, the
// file naming that post, from the repository root to /output, where the
// house reads it and fetches the post's public counts. Nothing this
// program writes about the post is scored — the house reads the post
// itself. Node 22, standard library only; no network, no clock, no
// files outside the repository, so two runs write the same bytes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`could not copy POST.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
