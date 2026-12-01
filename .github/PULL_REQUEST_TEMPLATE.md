## Template

<!-- Category and name, for example Productivity/weekly-report. New template or change to an existing one? -->

## What it does

<!-- One or two sentences. -->

## Checklist

See [CONTRIBUTING.md](../CONTRIBUTING.md) for each item.

- [ ] This pull request adds or changes exactly one template.
- [ ] The folder is `<Category>/<template-name>/` in an existing category, and the name is lower-case kebab-case.
- [ ] The folder contains exactly `<template-name>.yaml`, `README.md` and `CHANGELOG.md`.
- [ ] The workflow's `name:` equals the folder name; there is no metadata (version, author) in the YAML.
- [ ] The template imports into Chief without errors (`chief workflow import <file>`). Warnings, if any, are listed below.
- [ ] I have run the template at least once.
- [ ] No secrets, tokens, passwords, API keys or personal data in the prompts, input defaults or comments.
- [ ] Agent steps that need no connected service have `mcp: []`; the others list only the servers they need.
- [ ] Steps that write to a service ask first, or the README says plainly that they do not.
- [ ] Any script a step runs is explained in the README: what it is, where to get it, what it reads and writes, and its `sandbox:` access.
- [ ] The README has the sections What it does, Inputs, Requirements, How to import, Publisher, Support and Use at your own risk.
- [ ] CHANGELOG.md has a new `## [x.y.z] — YYYY-MM-DD` entry for this change.
- [ ] The template is listed in the root README table and in its category README.
- [ ] `npm run index` was run and `index.json` is committed with the change.
- [ ] `npm run validate` passes.
- [ ] I support this template as its publisher, on the terms in its README.
- [ ] I contribute this template under the Apache License 2.0 and have the right to do so.

## Import warnings

<!-- Paste any warnings from `chief workflow import`, or write "none". -->
