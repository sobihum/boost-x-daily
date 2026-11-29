// Boost X Daily — hand the four @sobihum quote posts to the grader.
// The entry is the posts themselves; this program only copies POSTS.json
// from the repository into the output directory, byte for byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POSTS.json");
const text = readFileSync(source, "utf8");

const posts = JSON.parse(text) as { posts: string[] };
if (!Array.isArray(posts.posts) || posts.posts.length === 0) {
  throw new Error("POSTS.json must list at least one post URL");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), text);
console.log(`Wrote ${posts.posts.length} post URLs to ${join(outDir, "POSTS.json")}`);
