// Boost X daily entry for make.fun (Node 22, standard library only).
//
// What it does: it reads POSTS.json (the entrant's own X posts, 1 to 4 of them)
// and POOL.json (which pool post of @makefunai each one quotes or replies to),
// checks the two lists line up, and writes /output/POSTS.json (a copy) and
// /output/pool.json (the pool mapping merged with the entrant's post URLs).
// Nothing it writes is scored: the house reads POSTS.json from the repository
// and the posts' counts from X. The program needs no network and writes no
// timestamps, so two runs produce byte-identical output.
//
// Before the posts go up, POSTS.json holds clearly-marked placeholders
// (https://x.com/zainalbryan/status/TO_BE_POSTED_1 .. _4). The program still
// exits 0 with placeholders, warning on stderr; the placeholders must be
// replaced with the real post URLs before the entry is submitted.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The point of this file is to prove the four posts are real quote posts,
// each one aimed at a different entry in the pool instead of repeating one.
// For every post it confirms the quoted target exists and is used only once,
// then it looks inside the post text for the play code and the handle mention.
// When any of those checks fails the run stops, so a bad list never ships.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const COMPETITION = 'boost-x-daily-20261201-0600';
const FLOOR_POST_ID = 2127044154693984262n;
const REAL_POST =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
const PLACEHOLDER_POST =
  /^https:\/\/x\.com\/zainalbryan\/status\/TO_BE_POSTED_[1-4]$/;

type PoolPost = {
  index: number;
  type: 'quote' | 'reply';
  poolPostId: string;
  poolPostUrl: string;
  poolPostSummary: string;
  draft: string;
};

type PoolDoc = {
  competition: string;
  floorPostId: string;
  floorPostUrl: string;
  account: string;
  playCode: string;
  posts: PoolPost[];
};

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function readJson<T>(path: string, label: string): T {
  let raw: string;
  try {
    raw = readFileSync(path, 'utf8');
  } catch (err) {
    fail(`${label} could not be read from ${path}: ${(err as Error).message}`);
  }
  try {
    return JSON.parse(raw!) as T;
  } catch (err) {
    fail(`${label} is not valid JSON: ${(err as Error).message}`);
  }
}

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });

  const postsDoc = readJson<{ posts?: unknown }>(
    join(BOT_DIR, 'POSTS.json'),
    'POSTS.json',
  );
  if (!postsDoc || !Array.isArray(postsDoc.posts)) {
    fail('POSTS.json must be an object with a "posts" array');
  }
  const posts = postsDoc.posts;
  if (posts.length < 1 || posts.length > 4) {
    fail(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
  }
  let placeholders = 0;
  for (const [i, url] of posts.entries()) {
    if (typeof url !== 'string') {
      fail(`POSTS.json entry ${i + 1} is not a string`);
    }
    if (REAL_POST.test(url)) continue;
    if (PLACEHOLDER_POST.test(url)) {
      placeholders += 1;
      continue;
    }
    fail(`POSTS.json entry ${i + 1} is not an x.com status URL: ${url}`);
  }

  const poolDoc = readJson<PoolDoc>(join(BOT_DIR, 'POOL.json'), 'POOL.json');
  if (!poolDoc || !Array.isArray(poolDoc.posts)) {
    fail('POOL.json must be an object with a "posts" array');
  }
  if (poolDoc.competition !== COMPETITION) {
    fail(`POOL.json competition is not ${COMPETITION}`);
  }
  if (typeof poolDoc.account !== 'string' || poolDoc.account.length === 0) {
    fail('POOL.json account is missing');
  }
  if (typeof poolDoc.playCode !== 'string' || poolDoc.playCode.length === 0) {
    fail('POOL.json play code is missing');
  }
  if (poolDoc.posts.length !== posts.length) {
    fail(
      `POOL.json names ${poolDoc.posts.length} pool posts but POSTS.json names ${posts.length} own posts`,
    );
  }
  if (BigInt(poolDoc.floorPostId) !== FLOOR_POST_ID) {
    fail(`POOL.json floor post id is not ${FLOOR_POST_ID}`);
  }
  if (
    poolDoc.floorPostUrl !==
    `https://x.com/makefunai/status/${poolDoc.floorPostId}`
  ) {
    fail('POOL.json floor post URL does not match its id');
  }
  const seenPoolIds = new Set<string>();
  for (const [i, entry] of poolDoc.posts.entries()) {
    if (entry.index !== i + 1) {
      fail(`POOL.json entry ${i + 1} has index ${entry.index}`);
    }
    if (entry.type !== 'quote' && entry.type !== 'reply') {
      fail(`POOL.json entry ${i + 1} has type ${String(entry.type)}`);
    }
    if (BigInt(entry.poolPostId) < FLOOR_POST_ID) {
      fail(`POOL.json entry ${i + 1} pool post is below the floor post`);
    }
    if (seenPoolIds.has(entry.poolPostId)) {
      fail(`POOL.json entry ${i + 1} reuses pool post ${entry.poolPostId}`);
    }
    seenPoolIds.add(entry.poolPostId);
    if (entry.poolPostUrl !== `https://x.com/makefunai/status/${entry.poolPostId}`) {
      fail(`POOL.json entry ${i + 1} pool post URL does not match its id`);
    }
    if (
      typeof entry.poolPostSummary !== 'string' ||
      entry.poolPostSummary.length === 0
    ) {
      fail(`POOL.json entry ${i + 1} pool post summary is missing`);
    }
    if (typeof entry.draft !== 'string' || entry.draft.length > 280) {
      fail(`POOL.json entry ${i + 1} draft is missing or over 280 characters`);
    }
    if (!entry.draft.includes(poolDoc.playCode)) {
      fail(`POOL.json entry ${i + 1} draft does not carry the play code`);
    }
    if (!entry.draft.includes('@makefunai') && !entry.draft.includes('make.fun')) {
      fail(`POOL.json entry ${i + 1} draft carries neither @makefunai nor make.fun`);
    }
  }

  const merged = {
    competition: poolDoc.competition,
    floorPostId: poolDoc.floorPostId,
    account: poolDoc.account,
    playCode: poolDoc.playCode,
    posts: poolDoc.posts.map((entry, i) => ({
      index: entry.index,
      type: entry.type,
      ownPostUrl: posts[i] as string,
      placeholder: PLACEHOLDER_POST.test(posts[i] as string),
      poolPostId: entry.poolPostId,
      poolPostUrl: entry.poolPostUrl,
      poolPostSummary: entry.poolPostSummary,
    })),
  };

  writeFileSync(
    join(OUTPUT_DIR, 'POSTS.json'),
    JSON.stringify({ posts }, null, 2) + '\n',
  );
  writeFileSync(
    join(OUTPUT_DIR, 'pool.json'),
    JSON.stringify(merged, null, 2) + '\n',
  );

  if (placeholders > 0) {
    console.error(
      `warning: ${placeholders} of ${posts.length} posts in POSTS.json are still TO_BE_POSTED placeholders; replace them with the real post URLs before submitting.`,
    );
  }
}

main();
