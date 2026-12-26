// Entry for the make.fun "1 Prompt Art" short-post bounty (Node 22, standard
// library only). The entry is the X post itself: a native video about
// 1 Prompt Art, posted publicly with "#1PromptArt https://1prompt.art" and a
// make.fun play code in its text. POST.json at the repository root names that
// post; this program validates the address and copies POST.json to the output
// directory, where the house reads it and then reads the post's own counts.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// https://x.com/<handle>/status/<id> (twitter.com, www./mobile. and
// /i/web/status/<id> forms also pass; a query or fragment is read past).
const POST_URL =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[A-Za-z0-9_]{1,15}|i\/web)\/status\/(\d+)(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`POST.json: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(join(BOT_DIR, 'POST.json'), 'utf8');
} catch (err) {
  fail(`could not be read from ${BOT_DIR}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch (err) {
  fail(`is not valid JSON: ${(err as Error).message}`);
}

const url = (parsed as { url?: unknown } | null)?.url;
if (typeof url !== 'string' || url.length === 0) {
  fail('must be a JSON object with a non-empty string "url"');
}
const match = POST_URL.exec(url as string);
if (!match) {
  fail(`"url" is not an X post address (https://x.com/<handle>/status/<id>): ${url}`);
}
if (match[1] === '0') {
  console.error('POST.json: warning: placeholder status id 0 — replace with the real post before submitting');
}

// X status ids are snowflakes: the top bits encode the creation time as
// milliseconds since the Twitter epoch (1288834974657). Decoding the id lets
// us reject a post made outside the contest window without any network call.
// The placeholder id 0 has no meaningful timestamp, so it keeps the warning
// behaviour above and skips this check.
const TWITTER_EPOCH_MS = 1288834974657n;
const WINDOW_START_MS = Date.parse('2026-12-24T01:28:14Z');
const WINDOW_END_MS = Date.parse('2026-12-27T01:30:00Z');

let postTimeIso: string | null = null;
if (match[1] !== '0') {
  const postTimeMs = Number((BigInt(match[1]) >> 22n) + TWITTER_EPOCH_MS);
  postTimeIso = new Date(postTimeMs).toISOString();
  if (postTimeMs < WINDOW_START_MS || postTimeMs > WINDOW_END_MS) {
    fail(
      `post ${match[1]} was created at ${postTimeIso}, outside the contest ` +
        `window 2026-12-24T01:28:14Z to 2026-12-27T01:30:00Z`,
    );
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POST.json'), raw!);
console.log(
  `POST.json copied to ${join(OUTPUT_DIR, 'POST.json')}: ${url}` +
    (postTimeIso ? ` (post created ${postTimeIso} UTC, inside contest window)` : ''),
);
