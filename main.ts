import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function fail(message: string): never {
  process.stderr.write(`main.ts: ${message}\n`);
  process.exit(1);
}

function statusIdOf(address: unknown): string {
  if (typeof address !== "string") {
    fail("each entry of posts must be a string");
  }
  const found = address.match(
    /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/|[^/\s]+\/status\/)(\d+)(?:[/?#].*)?$/,
  );
  if (found === null) {
    fail(`not an X post address: ${address}`);
  }
  return found[1];
}

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const sourcePath = join(botDir, "POSTS.json");

  let raw: Buffer;
  try {
    raw = readFileSync(sourcePath);
  } catch {
    fail(`cannot read ${sourcePath}`);
  }

  if (raw.length === 0) {
    fail("POSTS.json is empty");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    fail('POSTS.json must be an object with a "posts" array');
  }

  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail('POSTS.json must contain a "posts" array');
  }
  if (posts.length < 1 || posts.length > 4) {
    fail("posts must have between 1 and 4 entries");
  }

  const seen = new Set<string>();
  for (const address of posts) {
    const id = statusIdOf(address);
    if (seen.has(id)) {
      fail(`duplicate post address for status ${id}`);
    }
    seen.add(id);
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "POSTS.json"), raw);
}

main();
