#!/usr/bin/env node
// Checks the layout and contents of this repository. Run with `npm run validate`.
// Prints every problem found, grouped by file, and exits with 1 if there is any.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import { buildIndex, indexText } from "./build-index.mjs";
import { CATEGORIES } from "./categories.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));

const ROOT_FILES = [
  "README.md",
  "index.json",
  "mcp-presets.json",
  "LICENSE",
  "DISCLAIMER.md",
  "CONTRIBUTING.md",
  "package.json",
  "package-lock.json",
  ".gitignore",
];
const ROOT_DIRS = [".github", "scripts"];
// Present in a local checkout but never committed.
const IGNORED = new Set([".git", "node_modules", ".DS_Store"]);

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// Top-level keys Chief accepts in a workflow. Chief rejects any other key.
const WORKFLOW_KEYS = new Set(["name", "description", "agent", "budget", "inputs", "input-fields", "nodes", "edges", "repo", "trigger", "learn", "takeaway", "keep-runs"]);
const README_HEADINGS = [
  "## What it does",
  "## Inputs",
  "## Requirements",
  "## Verified",
  "## How to import",
  "## Publisher",
  "## Support",
  "## Use at your own risk",
];
// `--max-age-days 30`: also fail a template whose Verified date is older than that (the weekly check).
const ageAt = process.argv.indexOf("--max-age-days");
const MAX_AGE_DAYS = ageAt >= 0 ? Number(process.argv[ageAt + 1]) : null;
if (ageAt >= 0 && !(MAX_AGE_DAYS > 0)) { console.error("--max-age-days needs a number of days above 0"); process.exit(2); }

// `## [1.0.0] — 2026-11-29` (an em dash or a hyphen between version and date).
const CHANGELOG_ENTRY = /^## \[(\d+\.\d+\.\d+)\] [—-] (\d{4}-\d{2}-\d{2})\s*$/gm;

const problems = new Map(); // file (relative) -> list of messages
function fail(path, message) {
  const key = relative(ROOT, path) || ".";
  if (!problems.has(key)) problems.set(key, []);
  problems.get(key).push(message);
}

const entries = (dir) => readdirSync(dir).filter((e) => !IGNORED.has(e)).sort();
const isDir = (p) => statSync(p).isDirectory();
const read = (p) => readFileSync(p, "utf8");

/** Link targets in a Markdown file, normalised: no leading "./", no trailing "/", no anchor. */
function linkTargets(markdown) {
  const out = new Set();
  for (const m of markdown.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    out.add(m[1].replace(/#.*$/, "").replace(/^\.\//, "").replace(/\/+$/, ""));
  }
  return out;
}

/** The body under each `## ` heading, keyed by the heading line. */
function sections(markdown) {
  const out = new Map();
  let current = null;
  for (const line of markdown.split("\n")) {
    if (/^## /.test(line)) {
      current = line.trim();
      out.set(current, "");
    } else if (/^# /.test(line)) {
      current = null;
    } else if (current) {
      out.set(current, out.get(current) + line + "\n");
    }
  }
  return out;
}

function isRealDate(s) {
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

// ── root ───────────────────────────────────────────────────────────────
for (const entry of entries(ROOT)) {
  const path = join(ROOT, entry);
  if (CATEGORIES.includes(entry)) {
    if (!isDir(path)) fail(path, `"${entry}" must be a category folder`);
  } else if (ROOT_DIRS.includes(entry)) {
    if (!isDir(path)) fail(path, `"${entry}" must be a folder`);
  } else if (ROOT_FILES.includes(entry)) {
    if (isDir(path)) fail(path, `"${entry}" must be a file`);
  } else {
    fail(path, `not allowed at the top level. Templates go in a category folder: ${CATEGORIES.join(", ")}`);
  }
}
for (const file of ["README.md", "LICENSE", "DISCLAIMER.md", "CONTRIBUTING.md"]) {
  if (!existsSync(join(ROOT, file))) fail(join(ROOT, file), "missing");
}

const rootReadmePath = join(ROOT, "README.md");
const rootLinks = existsSync(rootReadmePath) ? linkTargets(read(rootReadmePath)) : new Set();

// ── categories and templates ───────────────────────────────────────────
const templates = []; // { category, name }
for (const category of CATEGORIES) {
  const catDir = join(ROOT, category);
  if (!existsSync(catDir) || !isDir(catDir)) continue;

  const catReadmePath = join(catDir, "README.md");
  const catLinks = existsSync(catReadmePath) ? linkTargets(read(catReadmePath)) : new Set();
  if (!existsSync(catReadmePath)) fail(catReadmePath, "missing: every category folder has a README.md listing its templates");

  for (const entry of entries(catDir)) {
    const path = join(catDir, entry);
    if (entry === "README.md") continue;
    if (!isDir(path)) {
      fail(path, "not allowed here: a category folder holds only README.md and template folders");
      continue;
    }
    templates.push({ category, name: entry });
    checkTemplate(category, entry, path);
    if (existsSync(catReadmePath) && !catLinks.has(entry)) fail(catReadmePath, `does not list the template "${entry}" (expected a link to ${entry}/)`);
    if (existsSync(rootReadmePath) && !rootLinks.has(`${category}/${entry}`)) {
      fail(rootReadmePath, `the templates table does not list ${category}/${entry} (expected a link to ${category}/${entry}/)`);
    }
  }
}

// Links in the root README that point at a template folder which does not exist.
for (const target of rootLinks) {
  const [category, name, ...rest] = target.split("/");
  if (CATEGORIES.includes(category) && name && rest.length === 0 && !templates.some((t) => t.category === category && t.name === name)) {
    fail(rootReadmePath, `links to ${target}/, which is not a template folder`);
  }
}

function checkTemplate(category, name, dir) {
  if (!KEBAB.test(name)) fail(dir, `template folder name "${name}" must be lower-case kebab-case (for example "daily-review")`);

  const expected = [`${name}.yaml`, "README.md", "CHANGELOG.md"];
  const present = entries(dir);
  for (const file of expected) if (!present.includes(file)) fail(join(dir, file), "missing");
  for (const file of present) {
    if (!expected.includes(file)) fail(join(dir, file), `not allowed: a template folder contains exactly ${expected.join(", ")}`);
  }

  const yamlPath = join(dir, `${name}.yaml`);
  if (existsSync(yamlPath)) checkWorkflow(name, yamlPath);
  const readmePath = join(dir, "README.md");
  if (existsSync(readmePath)) checkReadme(readmePath);
  const changelogPath = join(dir, "CHANGELOG.md");
  if (existsSync(changelogPath)) checkChangelog(changelogPath);
}

function checkWorkflow(name, path) {
  const doc = YAML.parseDocument(read(path));
  if (doc.errors.length) {
    for (const e of doc.errors) fail(path, `YAML does not parse: ${e.message.split("\n")[0]}`);
    return;
  }
  const wf = doc.toJS();
  if (!wf || typeof wf !== "object" || Array.isArray(wf)) {
    fail(path, "the workflow must be a YAML mapping (name, nodes, edges, ...)");
    return;
  }
  if (wf.name !== name) fail(path, `name is ${JSON.stringify(wf.name)}; it must equal the folder name "${name}"`);
  if (!Array.isArray(wf.nodes) || wf.nodes.length === 0) fail(path, "nodes must be a non-empty list");
  for (const key of Object.keys(wf)) {
    if (!WORKFLOW_KEYS.has(key)) {
      fail(path, `unknown top-level key "${key}": Chief rejects it. Put template metadata (version, author) in README.md and CHANGELOG.md`);
    }
  }
}

function checkReadme(path) {
  const text = read(path);
  if (!/^# \S/m.test(text)) fail(path, "needs a title line (# <template name>)");
  const found = sections(text);
  for (const heading of README_HEADINGS) {
    if (!found.has(heading)) fail(path, `missing the heading "${heading}"`);
    else if (!found.get(heading).trim()) fail(path, `the section "${heading}" is empty`);
  }
  // When the template last ran for real: a date, and with --max-age-days, a recent one.
  const verified = found.get("## Verified");
  if (verified?.trim()) {
    const date = verified.match(/\b(\d{4}-\d{2}-\d{2})\b/)?.[1];
    if (!date || !isRealDate(date)) fail(path, 'the section "## Verified" needs the date the template last ran for real, as YYYY-MM-DD');
    else if (MAX_AGE_DAYS !== null) {
      const days = Math.floor((Date.now() - Date.parse(`${date}T00:00:00Z`)) / 86_400_000);
      if (days > MAX_AGE_DAYS) fail(path, `last verified on ${date}, ${days} days ago: run it for real again and update "## Verified" (the limit is ${MAX_AGE_DAYS} days)`);
    }
  }
}

function checkChangelog(path) {
  const text = read(path);
  const versions = [...text.matchAll(CHANGELOG_ENTRY)];
  if (versions.length === 0) {
    fail(path, 'needs at least one entry headed "## [x.y.z] — YYYY-MM-DD"');
    return;
  }
  for (const [, version, date] of versions) {
    if (!isRealDate(date)) fail(path, `entry ${version} has an invalid date "${date}"`);
  }
}

// ── the index ──────────────────────────────────────────────────────────
// index.json is what Chief reads to list the templates. It is generated, so it is compared with what the
// folders say rather than checked field by field.
const indexPath = join(ROOT, "index.json");
if (!existsSync(indexPath)) fail(indexPath, "missing: run `npm run index` and commit the file");
else if (read(indexPath) !== indexText(buildIndex(ROOT, CATEGORIES))) fail(indexPath, "out of date: it does not match the template folders. Run `npm run index` and commit the result");

// ── MCP presets ────────────────────────────────────────────────────────
// mcp-presets.json is what Chief's Settings › MCP servers lists as recommended servers (Chief 0.7 and later). Chief
// runs only the agent CLI's own `mcp add` with these values, so every field that reaches an argv is checked here as
// Chief checks it: a slip would show up as a refused list in every Chief.
const presetsPath = join(ROOT, "mcp-presets.json");
if (existsSync(presetsPath)) {
  let doc;
  try { doc = JSON.parse(read(presetsPath)); } catch (e) { fail(presetsPath, `not valid JSON: ${e.message}`); }
  if (doc) {
    if (doc.version !== 1) fail(presetsPath, "`version` must be 1");
    if (!Array.isArray(doc.presets) || !doc.presets.length) fail(presetsPath, "`presets` must be a non-empty list");
    const seen = new Set();
    const text = (x) => typeof x === "string" && x.trim().length > 0;
    for (const [i, p] of (Array.isArray(doc.presets) ? doc.presets : []).entries()) {
      const at = `preset ${i + 1}${text(p?.id) ? ` (${p.id})` : ""}`;
      if (!text(p?.id) || !KEBAB.test(p.id)) fail(presetsPath, `${at}: \`id\` must be lower-case kebab-case`);
      else if (seen.has(p.id)) fail(presetsPath, `${at}: the id is used twice`);
      else seen.add(p.id);
      if (!text(p?.name) || !text(p?.description)) fail(presetsPath, `${at}: needs a \`name\` and a \`description\``);
      if (p?.homepage !== undefined && !/^https:\/\//.test(p.homepage)) fail(presetsPath, `${at}: \`homepage\` must be an https link`);
      if (p?.transport === "stdio") {
        if (!text(p.command)) fail(presetsPath, `${at}: a stdio server needs a \`command\``);
        if (p.args !== undefined && !(Array.isArray(p.args) && p.args.every((a) => typeof a === "string"))) fail(presetsPath, `${at}: \`args\` must be a list of text`);
      } else if (p?.transport === "http") {
        if (!text(p.url) || !/^https:\/\//.test(p.url)) fail(presetsPath, `${at}: an http server needs an https \`url\``);
      } else fail(presetsPath, `${at}: \`transport\` must be "stdio" or "http"`);
      for (const v of Array.isArray(p?.values) ? p.values : []) {
        if (!text(v?.name) || !/^[A-Za-z_][A-Za-z0-9_-]*$/.test(v.name) || !text(v?.label) || (v.kind !== "env" && v.kind !== "header")) fail(presetsPath, `${at}: each value needs a \`name\`, a \`label\` and a \`kind\` ("env" or "header")`);
        if (v?.format !== undefined && !(text(v.format) && v.format.includes("{value}"))) fail(presetsPath, `${at}: a value's \`format\` must contain {value}`);
      }
      if (p?.values !== undefined && !Array.isArray(p.values)) fail(presetsPath, `${at}: \`values\` must be a list`);
    }
  }
}

// ── report ─────────────────────────────────────────────────────────────
if (problems.size) {
  let count = 0;
  for (const [file, messages] of [...problems].sort(([a], [b]) => a.localeCompare(b))) {
    console.error(`\n${file}`);
    for (const m of messages) console.error(`  - ${m}`);
    count += messages.length;
  }
  console.error(`\n${count} problem${count === 1 ? "" : "s"} found.`);
  process.exit(1);
}
console.log(`OK: ${templates.length} template${templates.length === 1 ? "" : "s"} in ${CATEGORIES.length} categories checked.`);
