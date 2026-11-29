// This entry hands the grader four quote posts made from a single X account.
// Each quote replies to a different recent post from the make.fun account.
// Every quote mentions that account and carries one of the daily play codes.
// The posts themselves are the submission; this script only delivers their addresses.
// It reads the list of post addresses from POSTS.json in the repository folder.
// It copies that file into the output folder without changing a single byte.
// The copy is checked first: the list must contain at least one address.
// The destination folder is created when it does not already exist.
// After writing, the script reports how many addresses it handed over.
// Only the Node standard library is used, so the run needs no network access.
// To try it locally, run it from this folder with Node and point it at a fresh output folder.
// The source folder comes from MAKEFUN_BOT_DIR and falls back to the current directory.
// The destination folder comes from MAKEFUN_OUTPUT_DIR and falls back to /output.
// Both settings are plain environment variables, so no flags or arguments are needed.
// The program loads POSTS.json and makes sure it parses as a JSON list.
// It refuses an empty list, since a submission with no posts would be meaningless.
// When the destination is missing, the program creates it, including any parent folders.
// The file is then written out exactly as read, with no reformatting or reordering.
// Only node:fs and node:path are imported, keeping the whole tool dependency-free.
// A successful run ends with a short log line stating how many URLs were written.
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
