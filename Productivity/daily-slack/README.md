# daily-slack

A daily triage that starts from Slack: summarise the last day, pick what to act on, do it with your
approval, and say what to change.

## What it does

1. **plan** (read only): summarises your direct messages, mentions and threads from the last
   `lookback-hours` hours, and lists the action items for you. Each item gets a kind (`code-review`,
   `doc`, `jira`, `other`), a priority (P0 to P3) and the source URL.
2. **choose** (gate): you pick the items to handle: all, by priority, or one by one.
3. **act** (one agent step per picked item, up to three at a time), by kind:
   - `code-review`: reviews the pull request on GitHub and **asks you before posting** the review;
   - `doc`: drafts the ADR or RFC as a **new Google Doc**, not shared with anyone;
   - `jira`: proposes the ticket update and **asks you before changing it**;
   - `other`: writes a short recommendation and changes nothing.
4. **feedback** (gate): shows what was done. Answer `done` to finish, or `restart` to plan again with
   the items still open, which are passed to the next run as `carry-over`.

It runs every day on similar work, so it carries what came before: the plan step is given the items
the last completed run found (`{{last-run…}}`), and every agent step is told what the takeaways of the
last three completed runs say to carry forward (`learn: true`; Chief writes a takeaway when a run
completes, and you can turn takeaways off for it with `takeaway: false`).

Every write a step performs is listed in its result (`side_effects`). Creating the Google Doc is the
one write that happens without a question first.

## Inputs

| Input | Type | Default | Meaning |
|---|---|---|---|
| `lookback-hours` | number | 24 | How far back to read direct messages, mentions and threads |
| `carry-over` | (set by Chief) | empty | Items left open when a run is restarted from the feedback gate. Leave it empty |

## Requirements

- **Chief:** 0.6.0 or later. The template uses `for-each`, `learn` and `{{last-run…}}`; earlier
  versions refuse the file on import.
- **Agent CLI:** Claude Code (`agent: claude-code`); the plan step asks for the `sonnet` model. You can
  change `agent:` to another CLI Chief supports, and drop or change `model:` to one that CLI offers.
- **MCP servers**, connected in your agent CLI for the folder the workflow runs in (check with
  `chief mcp list --workflow daily-slack`):
  - `slack` for the plan step;
  - `github`, `atlassian` (Jira) and `google-drive` for the act step. If you do not use one of them,
    remove it from the act step's `mcp:` list, or the run stops with an error naming it.
- **Scripts:** none.
- **Budget:** warns at USD 2 and stops to ask at USD 4 (only CLIs that report cost are limited).

## Verified

Last run for real on 2026-12-02 with a pre-release build of Chief 0.5.2 and Claude Code 2.1.326, using the model the template names or the CLI's default. Against a real Slack workspace through the claude.ai Slack connector: the plan step, then stopped at the **choose** gate (8 items found). The steps after the gate, which act on what you pick, were not run for this check, so nothing was written. Cost: $0.45.

Version 1.1.0 (`for-each`, `learn: true` and the previous run's items in the plan step) passes
`chief workflow validate` on Chief 0.6.0 but has not been run for real yet.

## How to import

In Chief's Designer, choose **Import**: on the **From templates** tab, pick **daily-slack** under
Productivity. Its folder is `Productivity/daily-slack`, and its file is:

```text
https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Productivity/daily-slack/daily-slack.yaml
```

From the command line:

```sh
chief workflow import https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Productivity/daily-slack/daily-slack.yaml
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
