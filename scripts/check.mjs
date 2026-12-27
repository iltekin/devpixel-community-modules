// Checks modules without running them: node scripts/check.mjs modules/<id> [more folders]
// The DevPixel app's own test (ModuleTester, ModuleSharing) covers the rest: keep the rules in step.
import { appendFileSync, lstatSync, readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import vm from "node:vm";

const FILES = ["manifest.json", "module.js", "icon.svg", "preview.png"];
const LIMIT = { "manifest.json": 30_000, "module.js": 200_000, "icon.svg": 5_000, "preview.png": 300_000 };
const FIELDS = ["name", "author", "version", "description", "category", "icon", "refreshInterval", "inputs", "actions", "showByItself"];
const TYPES = ["string", "secret", "color", "bool", "int", "enum"];
const SECRET = /sk-[\w-]{16,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|AIza[\w-]{30,}|AKIA[A-Z0-9]{16}|[?&](api_?key|appid|token|secret|access_token)=[\w-]{8,}/i;
const text = (v, max) => typeof v === "string" && v.trim().length > 0 && v.length <= max;
const color = (v) => typeof v === "string" && /^#[0-9A-Fa-f]{6}$/.test(v);

/** The one form icon.svg has, made from the manifest. ModuleSymbol.file in the app writes the same. */
export const iconFile = ({ color, path }) => `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" rx="23" fill="${color}"/>`
  + `<svg x="20" y="20" width="56" height="56" viewBox="0 0 24 24"><path fill="#ffffff" fill-rule="evenodd" d="${path.trim()}"/></svg></svg>\n`;

export function check(folder) {
  const errors = [], hosts = new Set(), say = (t) => errors.push(t);
  const id = basename(resolve(folder));
  if (!/^[a-z0-9][a-z0-9-]{0,39}$/.test(id)) say("The folder's name must be lowercase letters, digits and dashes, at most 40.");
  const there = readdirSync(folder);
  for (const f of there) if (!FILES.includes(f)) say(`${f} doesn't belong here. A module has only ${FILES.join(", ")}.`);
  for (const f of FILES) {
    if (!there.includes(f)) { say(`${f} is missing.`); continue; }
    const s = lstatSync(join(folder, f));
    if (!s.isFile()) say(`${f} is not a plain file.`);
    else if (s.size > LIMIT[f]) say(`${f} is larger than ${LIMIT[f] / 1000} kB.`);
  }
  if (FILES.some((f) => !there.includes(f))) return { id, errors, hosts: [], manifest: null };

  let m = null;
  try { m = JSON.parse(readFileSync(join(folder, "manifest.json"), "utf8")); } catch (e) { say(`manifest.json is not valid JSON: ${e.message}`); }
  if (m && (typeof m !== "object" || Array.isArray(m))) { say("manifest.json must be an object."); m = null; }
  if (m) manifest(m, say);

  const js = readFileSync(join(folder, "module.js"), "utf8");
  try { new vm.Script(js, { filename: "module.js" }); } catch (e) { say(`module.js: ${e.name}: ${e.message}`); }
  for (const f of ["render", "preview"]) if (!new RegExp(`\\bfunction\\s+${f}\\s*\\(`).test(js)) say(`module.js must define \`function ${f}(config)\`.`);
  if (m?.actions?.length && !/\bfunction\s+handleAction\s*\(/.test(js)) say("The manifest has actions, so module.js must define `function handleAction(id)`.");
  if (m?.showByItself && !/\bfunction\s+news\s*\(/.test(js)) say("The manifest has \"showByItself\", so module.js must define `function news(config)`.");
  if (/\beval\s*\(|new\s+Function\b/.test(js)) say("module.js must not use eval or new Function.");
  if (SECRET.test(js) || SECRET.test(JSON.stringify(m))) say("There seems to be a key or password in the files. Declare a \"secret\" input instead.");
  if (js.split("\n").some((l) => l.length > 600 && !/base64|["'`][A-Za-z0-9+/=]{500,}["'`]/.test(l))) say("module.js has lines of more than 600 characters. Shared code must be readable, not minified.");
  for (const [, scheme, host] of js.matchAll(/\b(https?):\/\/([A-Za-z0-9.-]+)/g)) {
    hosts.add(host.toLowerCase());
    if (scheme === "http" && !/^(localhost|127\.|10\.|192\.168\.|[\w-]+\.local$)/.test(host)) say(`http://${host} doesn't work in the app. Use https.`);
  }

  if (m && iconIsValid(m.icon) && readFileSync(join(folder, "icon.svg"), "utf8") !== iconFile(m.icon)) say("icon.svg doesn't match \"icon\" in the manifest. Let the app write it with share_module.");

  const png = readFileSync(join(folder, "preview.png"));
  if (png.length < 24 || png.toString("latin1", 1, 4) !== "PNG") say("preview.png is not a PNG.");
  else if (png.readUInt32BE(16) !== 576 || png.readUInt32BE(20) !== 144) say("preview.png must be the picture the app makes, 576×144.");
  return { id, errors, hosts: [...hosts].sort(), manifest: m };
}

/**
 * The author is the GitHub account that opened the pull request. A module that is here already keeps its author,
 * because others may repair it. `before` is that module's folder on main.
 */
export function authorError(author, opener, before) {
  let kept = null;
  try { kept = JSON.parse(readFileSync(join(before, "manifest.json"), "utf8")).author; } catch { /* a new module */ }
  const wanted = kept ?? opener;
  return !wanted || author === wanted ? null : `"author" must be "${wanted}", ${kept ? "the author this module already has" : "the GitHub username that opened this pull request"}.`;
}

const iconIsValid = (i) => color(i?.color) && typeof i.path === "string" && i.path.length <= 4000 && /^\s*[Mm][MmLlHhVvCcSsQqTtAaZz0-9eE+\-.,\s]+$/.test(i.path);

function manifest(m, say) {
  for (const k of Object.keys(m)) if (!FIELDS.includes(k)) say(`The app doesn't know "${k}" in the manifest.`);
  if (!text(m.name, 24)) say("\"name\" must have 1 to 24 characters.");
  if (!text(m.author, 40)) say("\"author\" must have 1 to 40 characters.");
  if (!text(m.description, 140)) say("\"description\" must have 1 to 140 characters.");
  if (!text(m.category, 24)) say("\"category\" is missing, such as Science, Finance, Travel, Sports or Fun.");
  if (m.version !== undefined && !text(m.version, 20)) say("\"version\" must be a short text.");
  if (typeof m.refreshInterval !== "number" || !(m.refreshInterval >= 0.2)) say("\"refreshInterval\" must be at least 0.2.");
  if (!iconIsValid(m.icon))
    say("\"icon\" must have a \"color\" such as #2F5BD7 and a \"path\", the d of an SVG path on a 24×24 grid.");
  if (!Array.isArray(m.inputs)) say("\"inputs\" must be a list; it may be empty.");
  const keys = new Set();
  for (const i of Array.isArray(m.inputs) ? m.inputs : []) {
    const at = `Input "${i?.key}": `;
    if (!text(i?.key, 40) || !text(i?.label, 60)) { say(at + "it needs a key and a label."); continue; }
    if (keys.has(i.key)) say(at + "the key is used twice.");
    keys.add(i.key);
    if (!TYPES.includes(i.type)) say(at + `the type must be one of ${TYPES.join(", ")}.`);
    if (i.type === "secret" && i.default) say(at + "a secret must not have a default.");
    if (i.type === "color" && !color(i.default)) say(at + "the default must be a colour such as #38BDF8.");
    if (i.type === "enum" && !(Array.isArray(i.options) && i.options.includes(i.default))) say(at + "it needs options and a default that is one of them.");
  }
  if (m.actions !== undefined && !(Array.isArray(m.actions) && m.actions.length <= 5 && m.actions.every((a) => text(a?.id, 40) && text(a?.label, 40)))) say("\"actions\" must be a list of at most 5, each with an id and a label.");
  const news = m.showByItself;
  if (news !== undefined && !(text(news?.label, 40) && typeof news.every === "number" && news.every >= 10 && news.every <= 86400)) say("\"showByItself\" needs a \"label\" of 1 to 40 characters and \"every\", 10 to 86400 seconds.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  // --changed <file>: the paths a pull request touches. It may only touch one module.
  const at = process.argv.indexOf("--changed");
  let folders = process.argv.slice(2), failed = false, report = "";
  if (at > 0) {
    const root = process.argv[at + 2] ?? ".", paths = readFileSync(process.argv[at + 1], "utf8").split("\n").filter(Boolean);
    const modules = new Set(paths.map((p) => p.match(/^modules\/([^/]+)\//)?.[1]).filter(Boolean)), other = paths.filter((p) => !/^modules\/[^/]+\//.test(p));
    if (modules.size > 1) { failed = true; report += `This pull request changes ${modules.size} modules. Please send one at a time.\n\n`; }
    if (modules.size && other.length) { failed = true; report += `Please leave files outside the module's folder as they are: ${other.map((p) => `\`${p}\``).join(", ")}\n\n`; }
    folders = [...modules].filter((id) => { try { return lstatSync(join(root, "modules", id)).isDirectory(); } catch { return false; } }).map((id) => join(root, "modules", id));
  }
  for (const folder of folders) {
    const { id, errors, hosts, manifest: m } = check(folder);
    // PR_OPENER is set by the workflow; the script itself lies in the checkout of main.
    const wrong = m && process.env.PR_OPENER && authorError(m.author, process.env.PR_OPENER, join(dirname(fileURLToPath(import.meta.url)), "..", "modules", id));
    if (wrong) errors.push(wrong);
    if (errors.length) failed = true;
    report += `## ${id}\n\n${errors.length ? errors.map((e) => `- ❌ ${e}`).join("\n") : "✅ Everything is in order."}\n\nIt asks these addresses: ${hosts.length ? hosts.map((h) => `\`${h}\``).join(", ") : "none"}\n\n`
      + (m?.inputs?.some?.((i) => i?.type === "secret") ? "It asks the user for a key.\n\n" : "")
      + (m?.showByItself ? `It can come to the display by itself: ${JSON.stringify(m.showByItself.label ?? "")}\n\n` : "");
  }
  console.log(report || "No module to check.");
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
  process.exit(failed ? 1 : 0);
}
