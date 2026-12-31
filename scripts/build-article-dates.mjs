/**
 * Writes lib/article-dates.json: when each article was first published on the
 * site and when its text last changed, both read from the git history.
 *
 * The articles only carry the date of the historical source (e.g. 1904), which
 * is not a publication date for this site. Run after committing new articles:
 *   npm run seo:dates
 *
 * Articles already present in the first commit have no known publication date,
 * so they get only `modified`.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";

const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8", maxBuffer: 1 << 28 });

const PATTERN = /(?:^|\/)data\/([a-z-]+)\/([a-z-]+)(\.en)?\.json$/;
const keyOf = (match, id) => `${match[3] ? "en/" : ""}${match[1]}/${match[2]}/${id}`;
const commits = git("log", "--reverse", "--format=%H %cs").trim().split("\n");
const state = new Map();
const blobs = new Map();
const byHash = new Map(); // an article moved to another collection keeps its date
let first = true;

for (const line of commits) {
  const [commit, date] = line.split(" ");
  let sawData = false;
  for (const row of git("ls-tree", "-r", commit).trim().split("\n")) {
    const [meta, file] = row.split("\t");
    const match = file.match(PATTERN);
    if (!match) continue;
    sawData = true;
    const blob = meta.split(" ")[2];
    if (blobs.get(file) === blob) continue;
    blobs.set(file, blob);

    let data;
    try {
      data = JSON.parse(git("cat-file", "blob", blob));
    } catch {
      continue;
    }
    for (const article of Array.isArray(data?.articles) ? data.articles : []) {
      const key = keyOf(match, article.id);
      const hash = createHash("sha1")
        .update(JSON.stringify([article.title, article.content]))
        .digest("hex");
      const known = state.get(key);
      if (!known) {
        const record = byHash.get(hash) ?? {
          hash,
          published: first ? undefined : date,
          modified: date,
        };
        state.set(key, { ...record });
        byHash.set(hash, record);
      } else if (known.hash !== hash) {
        known.hash = hash;
        known.modified = date;
      }
    }
  }
  if (sawData) first = false;
}

// Keep only what the site serves now.
const live = new Set();
for (const row of git("ls-tree", "-r", "HEAD").trim().split("\n")) {
  const [meta, file] = row.split("\t");
  const blob = meta.split(" ")[2];
  const match = file.match(/^public\/data\/([a-z-]+)\/([a-z-]+)(\.en)?\.json$/);
  if (!match) continue;
  const data = JSON.parse(git("cat-file", "blob", blob));
  for (const article of Array.isArray(data?.articles) ? data.articles : []) {
    live.add(keyOf(match, article.id));
  }
}

const output = Object.fromEntries(
  [...state].filter(([key]) => live.has(key)).sort(([a], [b]) => a.localeCompare(b)).map(([key, { published, modified }]) => [
    key,
    published ? { published, modified } : { modified },
  ]),
);
writeFileSync("lib/article-dates.json", `${JSON.stringify(output, null, 1)}\n`);
console.log(`${live.size} articles`);
