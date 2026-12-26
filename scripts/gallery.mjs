// Writes the list in the README. Runs after every merge.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { check } from "./check.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const safe = (t) => String(t).replace(/[&<>"|]/g, (c) => `&#${c.charCodeAt(0)};`).replace(/[\r\n]+/g, " ").replace(/([\\`*_[\]@])/g, "\\$1");
// The author is a GitHub username.
const profile = (name) => /^[A-Za-z0-9-]{1,39}$/.test(name) ? `<a href="https://github.com/${name}">${name}</a>` : safe(name);
const found = readdirSync(join(root, "modules"), { withFileTypes: true }).filter((d) => d.isDirectory())
  .map((d) => check(join(root, "modules", d.name))).filter((m) => m.errors.length === 0)
  .sort((a, b) => a.manifest.name.localeCompare(b.manifest.name, "en"));

const list = found.length === 0 ? "None yet. Yours could be the first." : "| | Module | On the display |\n| --- | --- | --- |\n" + found.map(({ id, manifest: m }) =>
  `| <img src="modules/${id}/icon.svg" width="48" alt=""> | **[${safe(m.name)}](modules/${id})**<br>${safe(m.description)}<br><sub>${safe(m.category)} · \`${id}\` · ${profile(m.author)}</sub> | <img src="modules/${id}/preview.png" width="288" alt="${safe(m.name)} on the display"> |`).join("\n");
const file = join(root, "README.md"), readme = readFileSync(file, "utf8");
writeFileSync(file, readme.replace(/(<!-- modules:start -->\n)[\s\S]*?(\n<!-- modules:end -->)/, (_, a, b) => a + list + b));
console.log(`${found.length} modules`);
