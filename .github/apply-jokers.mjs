// Applies a joker update (sent from the page as a GitHub issue) to the JOKERS array in index.html.
// Usage: node apply-jokers.mjs <event.json> <index.html>
import {readFileSync, writeFileSync} from "node:fs";

const [eventPath, pagePath] = process.argv.slice(2);
const body = JSON.parse(readFileSync(eventPath, "utf8")).issue.body || "";
const update = JSON.parse(body.slice(body.indexOf("{"), body.lastIndexOf("}") + 1));
if (update.type !== "alias-joker-update") throw new Error("Not a joker update");

const clean = v => {
  if (typeof v !== "string") throw new Error("A joker must be text");
  const text = v.replace(/\s+/g, " ").trim();
  if (!text || text.length > 120) throw new Error("A joker must have 1-120 characters");
  return text;
};
const arr = v => {
  if (v === undefined) return [];
  if (!Array.isArray(v)) throw new Error("Bad update format");
  return v;
};

const page = readFileSync(pagePath, "utf8");
const found = page.match(/(const JOKERS=)(\[[\s\S]*?\r?\n\]);/);
if (!found) throw new Error("JOKERS array not found");
const eol = found[2].includes("\r\n") ? "\r\n" : "\n";
let jokers = JSON.parse(found[2]);

for (const pair of arr(update.change)) {
  const from = pair[0], to = clean(pair[1]), i = jokers.indexOf(from);
  if (i < 0 || from === to) continue;
  if (jokers.includes(to)) jokers.splice(i, 1);
  else jokers[i] = to;
}
const gone = new Set(arr(update.remove));
jokers = jokers.filter(v => !gone.has(v));
for (const v of arr(update.add).map(clean)) if (!jokers.includes(v)) jokers.push(v);
if (!jokers.length) throw new Error("The joker list cannot be empty");

// "<" is escaped so a joker can never close the script tag
const lines = jokers.map(v => JSON.stringify(v).replace(/</g, "\\u003c"));
const text = `[${eol}${lines.join("," + eol)}${eol}]`;
writeFileSync(pagePath, page.replace(found[0], () => `${found[1]}${text};`));
console.log(`${jokers.length} jokers`);
