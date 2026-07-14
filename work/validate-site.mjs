import { access, readFile } from "node:fs/promises";
import { extname, resolve } from "node:path";

const root = process.cwd();
const html = await readFile(resolve(root, "index.html"), "utf8");
const references = [
  ...html.matchAll(/(?:href|src|data-image)="([^"]+)"/g),
]
  .map((match) => match[1])
  .filter((value) => !/^(?:https?:|#|mailto:|tel:)/.test(value));

const missing = [];
for (const reference of new Set(references)) {
  const clean = reference.split("?")[0].split("#")[0];
  if (!clean || !extname(clean)) continue;
  try {
    await access(resolve(root, clean));
  } catch {
    missing.push(clean);
  }
}

const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
const duplicateIds = [...ids].filter(
  (id) => [...html.matchAll(new RegExp(`\\sid="${id}"`, "g"))].length > 1,
);

if (missing.length || duplicateIds.length) {
  if (missing.length) console.error(`Missing local files: ${missing.join(", ")}`);
  if (duplicateIds.length) console.error(`Duplicate ids: ${duplicateIds.join(", ")}`);
  process.exit(1);
}

console.log(`Validated ${new Set(references).size} local references and ${ids.size} unique ids.`);
