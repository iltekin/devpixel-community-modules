// Writes what the DevPixel app reads: node scripts/site.mjs <new folder>
// index.json lists every module. The files of a module lie under the hash of
// their contents, so an address never changes its contents and may be cached.
// The app reads this in CommunityModules.swift: keep the two in step.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { check } from "./check.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), ".."), out = process.argv[2];
if (!out) { console.error("Usage: node scripts/site.mjs <new folder>"); process.exit(1); }
mkdirSync(out);
const sha = (data) => createHash("sha256").update(data).digest("hex");

const modules = readdirSync(join(root, "modules"), { withFileTypes: true }).filter((d) => d.isDirectory()).sort((a, b) => a.name.localeCompare(b.name, "en")).flatMap((d) => {
  const folder = join(root, "modules", d.name), { id, errors, hosts, manifest: m } = check(folder);
  if (errors.length) { console.error(`${id} is left out: ${errors.join(" ")}`); return []; }
  const files = Object.fromEntries(["manifest.json", "module.js", "preview.png"].map((f) => [f, sha(readFileSync(join(folder, f)))]));
  const path = `modules/${id}/${sha(Object.values(files).join()).slice(0, 16)}`;
  mkdirSync(join(out, path), { recursive: true });
  for (const f of Object.keys(files)) copyFileSync(join(folder, f), join(out, path, f));
  return [{ id, name: m.name, author: m.author, description: m.description, category: m.category, icon: { color: m.icon.color, path: m.icon.path },
    keys: m.inputs.filter((i) => i.type === "secret").map((i) => i.label), hosts, ...(m.tr && { tr: { name: m.tr.name, description: m.tr.description } }), path, sha256: files }];
});
writeFileSync(join(out, "index.json"), JSON.stringify({ format: 1, modules }) + "\n");
writeFileSync(join(out, "index.html"), `<!doctype html><html lang="en"><meta charset="utf-8"><title>DevPixel community modules</title><meta http-equiv="refresh" content="0;url=https://github.com/iltekin/devpixel-community-modules"><a href="https://github.com/iltekin/devpixel-community-modules">DevPixel community modules</a></html>\n`);
console.log(`${modules.length} modules in ${out}`);
