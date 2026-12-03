# daily-github

A daily triage of your GitHub: find what needs you, pick what to handle, and act on it with your approval.

## What it does

1. **plan** (read only): looks through GitHub for the last `lookback-hours` hours and lists pull
   requests where your review is requested, your pull requests with new review comments or failing
   checks, and issues or discussions that mention you. Each item gets a kind (`code-review`, `fix`,
   `reply`, `other`), a priority (P0 to P3) and a URL.
2. **choose** (gate): you pick the items to handle: one by one, by priority, or all.
3. **act** (one agent step per picked item, up to three at a time): reviews a pull request or drafts a
   reply, and **asks you before posting** anything, with the full text as the proposal. For `fix` and
   `other` it only explains what should be done and changes nothing.
4. **feedback** (gate): shows what was done. Answer `done` to finish, or `restart` to plan again with
   the items still open, which are passed to the next run as `carry-over`.

It runs every day on similar work, so it carries what came before: the plan step is given the items
the last completed run found (`{{last-run…}}`), and every agent step is told what the takeaways of the
last three completed runs say to carry forward (`learn: true`; Chief writes a takeaway when a run
completes, and you can turn takeaways off for it with `takeaway: false`).

Every write a step performs is listed in its result (`side_effects`).

## Inputs

| Input | Type | Default | Meaning |
|---|---|---|---|
| `lookback-hours` | number | 24 | How far back to look for review requests, comments and mentions |
| `carry-over` | (set by Chief) | empty | Items left open when a run is restarted from the feedback gate. Leave it empty |

## Requirements

- **Chief:** 0.6.0 or later. The template uses `for-each`, `learn` and `{{last-run…}}`; earlier
  versions refuse the file on import.
- **Agent CLI:** Claude Code (`agent: claude-code`); the plan step asks for the `sonnet` model. You can
  change `agent:` to another CLI Chief supports, and drop or change `model:` to one that CLI offers.
- **MCP server:** `github`, connected in your agent CLI for the folder the workflow runs in. Check with
  `chief mcp list --workflow daily-github`. Both agent steps are restricted to this server.
- **Scripts:** none.
- **Budget:** warns at USD 2 and stops to ask at USD 4 (only CLIs that report cost are limited).

## Verified

Last run for real on 2026-12-02 with a pre-release build of Chief 0.5.2 and Claude Code 2.1.326, using the model the template names or the CLI's default. Against real GitHub through a GitHub MCP server: the plan step, then stopped at the **choose** gate (10 items found). The steps after the gate were not run for this check, so nothing was written. Cost: $0.09.

Version 1.1.0 (`for-each`, `learn: true` and the previous run's items in the plan step) passes
`chief workflow validate` on Chief 0.6.0 but has not been run for real yet.

## How to import

In Chief's Designer, choose **Import**: on the **From templates** tab, pick **daily-github** under
Engineering. Its folder is `Engineering/daily-github`, and its file is:

```text
https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Engineering/daily-github/daily-github.yaml
```

From the command line:

```sh
chief workflow import https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Engineering/daily-github/daily-github.yaml
```

Importing shows you the workflow; nothing runs until you start it.

## Publisher

- Name: Chief maintainers
- GitHub: @ccwukong
- Contact: [GitHub issues on this repository](https://github.com/ccwukong/chief-workflow-templates/issues)

## Support

Best effort, through [GitHub issues](https://github.com/ccwukong/chief-workflow-templates/issues) on this repository. There is no
SLA and no promise of a reply or a fix within any time. When you report a problem, include your Chief
version, the agent CLI and its version, the step that failed and its error, with any personal data and
secrets removed.

## Use at your own risk

This template runs an agent with access to the services listed under Requirements. Read the workflow
file before you run it: its prompts, the MCP servers each step may use, and what it may change. You run
it at your own discretion and are responsible for what it does with your accounts and data. See
[DISCLAIMER.md](../../DISCLAIMER.md).
