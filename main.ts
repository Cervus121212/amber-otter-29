// Boost-x daily entry: hand in the list of quote posts.
// Reads POSTS.json next to this file, validates it, and copies it
// into MAKEFUN_OUTPUT_DIR for the grader.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(data.posts) || data.posts.length === 0) {
  throw new Error("POSTS.json must contain a non-empty posts array");
}
if (data.posts.length > 4) {
  throw new Error("at most 4 posts may be handed in");
}

const seen = new Set<string>();
for (const post of data.posts) {
  if (typeof post !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`not an X post URL: ${String(post)}`);
  }
  if (seen.has(post)) throw new Error(`duplicate post: ${post}`);
  seen.add(post);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify(data, null, 2) + "\n");
console.log(`wrote ${data.posts.length} posts to ${outDir}`);
