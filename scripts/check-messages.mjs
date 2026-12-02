// Fails when hi-Latn.json is missing keys or uses different placeholders than en.json.
// Run in CI: npm run check:messages
import { readFileSync } from "node:fs";

const load = (name) => JSON.parse(readFileSync(new URL(`../src/messages/${name}.json`, import.meta.url), "utf8"));
const flatten = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) =>
    typeof v === "string" ? [[prefix + k, v]] : flatten(v, `${prefix}${k}.`),
  );

const en = new Map(flatten(load("en")));
const hi = new Map(flatten(load("hi-Latn")));
const slots = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");

const problems = [];
for (const [key, text] of en) {
  if (!hi.has(key)) problems.push(`missing in hi-Latn: ${key}`);
  else if (slots(text) !== slots(hi.get(key))) problems.push(`placeholders differ: ${key}`);
}
for (const key of hi.keys()) if (!en.has(key)) problems.push(`extra in hi-Latn: ${key}`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Messages OK: ${en.size} keys, same placeholders in both languages.`);
