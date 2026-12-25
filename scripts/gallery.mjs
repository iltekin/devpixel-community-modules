// Writes the list in the README and the icons next to it. Runs after every merge.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { check } from "./check.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const safe = (t) => String(t).replace(/[&<>"|]/g, (c) => `&#${c.charCodeAt(0)};`).replace(/[\r\n]+/g, " ").replace(/([\\`*_[\]@])/g, "\\$1");
const found = readdirSync(join(root, "modules"), { withFileTypes: true }).filter((d) => d.isDirectory())
  .map((d) => check(join(root, "modules", d.name))).filter((m) => m.errors.length === 0)
  .sort((a, b) => a.manifest.name.localeCompare(b.manifest.name, "en"));

rmSync(join(root, "icons"), { recursive: true, force: true });
if (found.length) mkdirSync(join(root, "icons"));
for (const { id, manifest: { icon } } of found) {
  writeFileSync(join(root, "icons", `${id}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" rx="23" fill="${icon.color}"/>`
    + `<svg x="20" y="20" width="56" height="56" viewBox="0 0 24 24"><path fill="#fff" fill-rule="evenodd" d="${icon.path.trim()}"/></svg></svg>\n`);
}
const list = found.length === 0 ? "None yet. Yours could be the first." : "| | Module | On the display |\n| --- | --- | --- |\n" + found.map(({ id, manifest: m }) =>
  `| <img src="icons/${id}.svg" width="48" alt=""> | **[${safe(m.name)}](modules/${id})** by ${safe(m.author)}<br>${safe(m.description)}<br><sub>${safe(m.category)} · \`${id}\`</sub> | <img src="modules/${id}/preview.png" width="288" alt="${safe(m.name)} on the display"> |`).join("\n");
const file = join(root, "README.md"), readme = readFileSync(file, "utf8");
writeFileSync(file, readme.replace(/(<!-- modules:start -->\n)[\s\S]*?(\n<!-- modules:end -->)/, (_, a, b) => a + list + b));
console.log(`${found.length} modules`);
