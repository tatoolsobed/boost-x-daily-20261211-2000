import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POST_URL =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/|[^/\s]+\/status\/)(\d+)(?:[?#].*)?$/;

function bail(reason: string): never {
  console.error(`boost-entry: ${reason}`);
  process.exit(1);
}

function idFromPost(value: unknown): string {
  if (typeof value !== "string") {
    bail("every posts entry must be a string URL");
  }
  const match = POST_URL.exec(value);
  if (match === null) {
    bail(`malformed X post URL: ${value}`);
  }
  return match[1];
}

function run(): void {
  const inputDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const inputPath = join(inputDir, "POSTS.json");

  let payload: Buffer;
  try {
    payload = readFileSync(inputPath);
  } catch {
    bail(`could not read ${inputPath}`);
  }

  if (payload.length === 0) {
    bail("POSTS.json is empty (zero bytes)");
  }

  let document: unknown;
  try {
    document = JSON.parse(payload.toString("utf8"));
  } catch {
    bail("POSTS.json does not contain valid JSON");
  }

  if (document === null || typeof document !== "object" || Array.isArray(document)) {
    bail('POSTS.json must be a JSON object holding a "posts" array');
  }

  const entries = (document as { posts?: unknown }).posts;
  if (!Array.isArray(entries)) {
    bail('the "posts" field must be an array');
  }
  if (entries.length < 1 || entries.length > 4) {
    bail(`expected between 1 and 4 posts, found ${entries.length}`);
  }

  const knownIds = new Set<string>();
  for (const entry of entries) {
    const id = idFromPost(entry);
    if (knownIds.has(id)) {
      bail(`status id ${id} appears more than once`);
    }
    knownIds.add(id);
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), payload);
}

run();
