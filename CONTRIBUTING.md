# Contributing a template

Anyone can submit a template. Every submission is a pull request, and a maintainer reviews it before
it is merged. Nothing reaches the `main` branch without that review.

## The short version

1. Fork this repository and create a branch.
2. Add one template folder, `<Category>/<template-name>/`, with exactly three files (below).
3. Add the template to the table in the root [README.md](README.md) and to its category's README.md.
4. Run `npm ci && npm run index` to add it to [index.json](index.json), the list Chief shows in its
   Import dialog, and commit that file.
5. Check that it imports into Chief, and run `npm run validate`.
6. Open a pull request and fill in the checklist.

## Where a template goes

Templates live in one of these category folders:

| Category | For |
|---|---|
| `Productivity` | Everyday work: messages, catching up, follow-ups |
| `Lifestyle` | Life outside work: travel, food, home, hobbies |
| `Education` | Learning and teaching |
| `Engineering` | Software work: code review, tickets, repository chores |
| `Research` | Finding things out and writing it up |
| `Finance` | Money and markets: company figures, budgets, investment methods (never advice) |

If none fits, say so in the pull request. Do not create a new top-level folder; the validator rejects
it, and a new category is the maintainers' decision.

## Naming

- The folder name is the template's name, in lower-case kebab-case: letters, digits and single
  dashes, for example `weekly-report`.
- The workflow's `name:` is exactly the folder name.
- The workflow file is `<template-name>.yaml`.
- The name is unique across all categories, because Chief stores workflows by name.

## The three files

A template folder contains exactly these files and nothing else.

### `<template-name>.yaml`: the workflow

- A Chief workflow as described in
  [Chief's workflow guide](https://github.com/ccwukong/chief/blob/main/docs/workflow-guide.md).
- It must import into Chief without errors (see "Check it imports into Chief").
- Chief rejects unknown keys. Template metadata such as the version or the author goes in README.md
  and CHANGELOG.md, never in the YAML.
- Put `mcp: []` on agent steps that need no connected service, and list only the servers a step needs
  on the others.
- Declare inputs with `input-fields`, with a label and description, so the Run form asks for them in
  words.
- An agent step that writes to a service must ask first (say so in its prompt), unless the README says
  plainly that it writes without asking, and why.
- **No secrets, tokens, passwords, API keys, or personal data** anywhere: not in prompts, not in input
  defaults, not in comments. Not your email address, your company's channel names, or real ticket
  numbers. Use inputs for anything that differs between people.
- Scripts: a template folder holds only the three files, so a template cannot ship a script file. If a
  step runs a script the person must already have (`type: script`), the README must say what the
  script is, where to get it, what it reads and writes, and why it needs any `sandbox:` access.

### `README.md`: what it does and who stands behind it

It starts with a title line (`# <template-name>`) and a sentence on what the template is for, followed
by these sections, with these exact headings:

| Heading | What it must say |
|---|---|
| `## What it does` | Each step in order, and everything the template may change or create outside the run |
| `## Inputs` | Every input: name, type, default, and meaning |
| `## Requirements` | The agent CLI (and model, if it names one), every MCP server or connected service, any scripts and what they do, and anything else it needs |
| `## How to import` | The template's folder (`<Category>/<template-name>`) for the Designer's **From templates** tab, its raw file link, and the `chief workflow import` command |
| `## Publisher` | Your name, your GitHub handle, and how to contact you |
| `## Support` | Your support terms, for example "best effort through GitHub issues, no SLA" |
| `## Use at your own risk` | That the person runs it at their own risk and should read it first, with a link to [DISCLAIMER.md](DISCLAIMER.md) |
| `## Verified` | When it last ran for real: the date (YYYY-MM-DD), the Chief and agent CLI versions, what it ran against (end to end, or up to which gate, and that nothing was written past it), and what it cost. A template that writes may stop at the gate before its first write. The validator requires the section and its date; a weekly check (`npm run verified`) fails for any template last verified more than 30 days ago |

Any template in this repository can be used as a model.

### `CHANGELOG.md`: what changed

[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format, with
[Semantic Versioning](https://semver.org/spec/v2.0.0.html). At least one entry, headed like this:

```markdown
## [1.0.0] — 2026-11-29

### Added

- First version.
```

## Changing an existing template

- Every change to a template adds a new entry at the top of its CHANGELOG.md with a higher version and
  the date: a patch version for wording and fixes, a minor version for a new optional input or step, a
  major version for anything that changes what an existing user gets (removed or renamed inputs, new
  services, new writes).
- Changes to someone else's template need the publisher's agreement in the pull request, unless the
  publisher has stopped responding and a maintainer decides otherwise.

## Publishers support their own templates

The publisher named in a template's README owns its support: answering issues about it and keeping it
working with current versions of Chief. The maintainers review submissions and keep the repository in
order; they do not support individual templates. A template that is broken and unsupported may be
removed.

## One template per pull request

A pull request adds or changes one template. Changes to the root README and the category README that
list it belong in the same pull request. Fixes to the repository itself (the validator, these
standards) go in their own pull request.

## Check it imports into Chief

Import the template into a throwaway Chief home, so your own workflows are not touched:

```sh
export CHIEF_HOME="$(mktemp -d)" CHIEF_NO_SEED=1
chief workflow validate <Category>/<template-name>/<template-name>.yaml
chief workflow import <Category>/<template-name>/<template-name>.yaml
```

Both must succeed. Mention any warnings in the pull request. Run the template at least once for real
before you submit it.

## Run the validator

The validator checks the repository layout, the three files, the workflow's `name`, the README
headings, the changelog entries, that the template is listed in both READMEs, and that `index.json`
matches the template folders.

`index.json` is the one file Chief reads to list the templates, by category, in its Import dialog. It
is generated from the folders and each workflow's `description`: run `npm run index` after adding,
renaming or removing a template or changing its description, and never edit it by hand. CI runs it on every
pull request, and a pull request cannot be merged while it fails.

It needs Node.js 22 or later:

```sh
npm ci
npm run validate
```

It prints each problem under the file it is about and exits with 1 if there is any.

## Review

A maintainer reviews every pull request before it is merged. The review checks the template against
these standards, reads its prompts and any scripts for what they can reach and change, and may ask for
changes. A review is not an audit and not a guarantee; see [DISCLAIMER.md](DISCLAIMER.md). Maintainers
may decline a template without giving a detailed reason, for example when it duplicates another one,
asks for more access than it needs, or targets a service in a way its terms do not allow.

## License

This repository is licensed under the [Apache License 2.0](LICENSE). By opening a pull request you
agree that your template is contributed under the Apache License 2.0 (section 5 of the license), and
you confirm that you have the right to contribute it.
