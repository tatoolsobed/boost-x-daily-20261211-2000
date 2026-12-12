import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STATUS_LINK =
  /^https:\/\/(?:(?:www|mobile)\.)?(?:x|twitter)\.com\/(?:i\/web\/status|[^/\s]+\/status)\/(\d+)(?:[?#]\S*)?$/;

function fail(message: string): never {
  process.stderr.write(`posts-check: ${message}\n`);
  process.exit(1);
}

function statusIdOf(candidate: unknown, position: number): string {
  if (typeof candidate !== "string") {
    fail(`posts[${position}] is not a string`);
  }
  const found = STATUS_LINK.exec(candidate);
  if (found === null) {
    fail(`posts[${position}] is not a well-formed X post URL: ${candidate}`);
  }
  return found[1];
}

function checkedIds(raw: Buffer): string[] {
  if (raw.byteLength === 0) {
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
  const list = (parsed as Record<string, unknown>).posts;
  if (!Array.isArray(list)) {
    fail('"posts" must be an array');
  }
  if (list.length < 1 || list.length > 4) {
    fail(`"posts" must hold 1 to 4 entries, found ${list.length}`);
  }
  const ids = list.map((entry, index) => statusIdOf(entry, index));
  if (new Set(ids).size !== ids.length) {
    fail("two posts share the same status id");
  }
  return ids;
}

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(sourceDir, "POSTS.json");

let bytes: Buffer;
try {
  bytes = readFileSync(sourcePath);
} catch {
  fail(`cannot read ${sourcePath}`);
}

checkedIds(bytes);

mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "POSTS.json"), bytes);
