#!/usr/bin/env node
// Writes index.json: every published template, by category. Run with `npm run index`.
//
// Chief reads this one file to list the templates in its Import dialog, so it never has to walk the
// repository's folders. It is generated from the folders and each workflow's own `description`, never
// edited by hand; `npm run validate` fails when it does not match them.

import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import { CATEGORIES } from "./categories.mjs";

/** The index as it should be for the repository at `root`, with categories in the order given. */
export function buildIndex(root, categories) {
  const out = { version: 1, categories: [] };
  for (const category of categories) {
    const dir = join(root, category);
    if (!existsSync(dir)) continue;
    const templates = [];
    for (const name of readdirSync(dir).sort()) {
      const file = join(dir, name, `${name}.yaml`);
      if (!statSync(join(dir, name)).isDirectory() || !existsSync(file)) continue;
      let description = "";
      try { description = String(YAML.parse(readFileSync(file, "utf8"))?.description ?? "").replace(/\s+/g, " ").trim(); } catch { /* the validator reports a file that does not parse */ }
      templates.push({ name, folder: `${category}/${name}`, file: `${category}/${name}/${name}.yaml`, description });
    }
    out.categories.push({ name: category, templates });
  }
  return out;
}

export const indexText = (index) => JSON.stringify(index, null, 2) + "\n";

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const index = buildIndex(root, CATEGORIES);
  writeFileSync(join(root, "index.json"), indexText(index));
  console.log(`index.json: ${index.categories.reduce((n, c) => n + c.templates.length, 0)} templates in ${index.categories.length} categories.`);
}
