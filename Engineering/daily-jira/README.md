# daily-jira

A daily triage of your Jira tickets: find what is waiting on you, pick what to handle, and act on it
with your approval.

## What it does

1. **plan** (read only): lists tickets assigned to you that changed in the last `lookback-hours`
   hours, tickets that mention you, and tickets of yours that are blocked or waiting for your input.
   Each item gets a kind (`jira`, `doc`, `other`), a priority (P0 to P3) and a URL.
2. **choose** (gate): you pick the items to handle: one by one, by priority, or all.
3. **act** (one agent step per picked item, up to three at a time): reads the ticket and its recent
   comments and proposes the next step (a comment, a status change or a description update). It
   **asks you before changing anything**, with the exact text as the proposal.
4. **feedback** (gate): shows what was done. Answer `done` to finish, or `restart` to plan again with
   the items still open, which are passed to the next run as `carry-over`.

Every write a step performs is listed in its result (`side_effects`).

## Inputs

| Input | Type | Default | Meaning |
|---|---|---|---|
| `lookback-hours` | number | 24 | How far back to look for changed tickets and mentions |
| `carry-over` | (set by Chief) | empty | Items left open when a run is restarted from the feedback gate. Leave it empty |

## Requirements

- **Agent CLI:** Claude Code (`agent: claude-code`); the plan step asks for the `sonnet` model. You can
  change `agent:` to another CLI Chief supports, and drop or change `model:` to one that CLI offers.
- **MCP server:** `atlassian` (Jira), connected in your agent CLI for the folder the workflow runs in.
  Check with `chief mcp list --workflow daily-jira`. Both agent steps are restricted to this server.
- **Scripts:** none.
- **Budget:** warns at USD 2 and stops to ask at USD 4 (only CLIs that report cost are limited).

## How to import

In the Chief Designer, choose **Import**, then paste this link:

```text
https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Engineering/daily-jira/daily-jira.yaml
```

or download [`daily-jira.yaml`](daily-jira.yaml) and choose the file from disk. The GitHub page link
(`https://github.com/ccwukong/chief-workflow-templates/blob/main/Engineering/daily-jira/daily-jira.yaml`) works too; Chief converts it to the raw file.

From the command line:

```sh
chief workflow import https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Engineering/daily-jira/daily-jira.yaml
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
