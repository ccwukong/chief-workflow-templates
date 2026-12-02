# feature-to-jira

Take one feature from its written requirements to agreed Jira tickets: review the requirements with
their author until both of you sign them off, then plan the feature as one epic, its stories and their
subtasks on the Jira board you name, revise them with your team, and estimate.

Nobody but you opens Chief. The author answers where the requirements are discussed, and the team
comments on the tickets in Jira. While the run waits for them it checks on a timer and uses nothing in
between, so a review that takes days is one run.

## What it does

1. **board** (read only): opens the Jira board you linked and reports its project, what a ticket needs
   to appear on it, and the project's issue types.
2. **right-board** (gate): shows you that project and board. Approve if it is the right one; reject to
   stop before anything else happens.
3. **requirements** (a loop, at most 6 rounds before Chief asks whether to continue):
   - **review** (read only) reads the requirements and their discussion and drafts your feedback and
     questions.
   - **mine** (gate): you edit or approve the draft, or say what to change in it.
   - **post** posts the approved text, exactly as approved, where the requirements are discussed.
   - **reply** (wait): checks once an hour, for up to 5 days, whether the author has answered. The
     loop ends when the author has said plainly that the requirements are final.
4. **sign-off** (gate): you sign the requirements off yourself.
5. **outline** (a loop): **draft** (read only) writes the breakdown as text, one epic for the feature,
   a story for each key component, and subtasks under each story. **plan-ok** (gate): you approve it or
   say what to change.
6. **create** creates the approved tickets in the board's project, and sets what the board requires so
   they appear on it.
7. **team-review** (a loop, at most 8 rounds before Chief asks):
   - **comments** (wait): checks every 2 hours, for up to 7 days, for a comment on the epic, its
     stories or their subtasks that has not been dealt with.
   - **revise** acts on the comments.
   - **agreed** (gate): you say whether the team has agreed. If not, it waits for more comments.
8. **estimate** sets story points on every story and a priority on every story and subtask.

What it changes outside the run:

- **post** adds a message to the requirements' discussion, after you approved its exact text.
- **create** creates one epic, stories and subtasks in Jira, after you approved the outline.
- **revise writes without asking.** It edits, splits, merges, adds and removes stories and subtasks
  under the epic, and answers comments in the tickets. It does so because it runs once per round of
  team comments and you are asked at the **agreed** gate straight after; what it changed is shown there.
- **estimate writes without asking.** It sets story points and priorities and adds a one-line comment
  to each story. It is the last step and is meant to finish the plan unattended; check the result on
  the board.

Every write a step performs is listed in its result (`side_effects`).

## Inputs

| Input | Type | Default | Meaning |
|---|---|---|---|
| `requirements` | text, required | empty | Link to the page or ticket that describes the one feature |
| `board` | text, required | empty | Link to the Jira board the tickets must appear on. Its project is where they are created |
| `discussion` | text | `the comments of the requirements page` | Where the requirements are discussed, in plain words, for example `the comments of PROJ-12` |

## Requirements

- **Chief:** a version later than 0.5.0. The template uses the `loop` and `wait` steps and `when`,
  which Chief 0.5.0 does not have; it refuses the file on import.
- **Chief must be running** while the run waits: the app, or `chief serve`. If it is not, the next
  check happens when it starts again.
- **Agent CLI:** Claude Code (`agent: claude-code`); the two checks ask for the `haiku` model. You can
  change `agent:` to another CLI Chief supports, and drop or change `model:` to one that CLI offers.
- **MCP server:** `atlassian` (Jira and Confluence), connected in your agent CLI for the folder the
  workflow runs in. Check with `chief mcp list --workflow feature-to-jira`. Every agent step is
  restricted to this server. If the requirements are discussed somewhere else, add that server to the
  `review`, `post` and `reply` steps.
- **Your Jira account** must be allowed to create epics, stories and subtasks in the board's project,
  and to set story points and priority.
- **Scripts:** none.
- **Cost:** each check is one small agent call. Waiting a full week for the team is about 84 calls
  (one every 2 hours); a check reads the comments of every ticket under the epic, so it grows with
  the number of tickets. Lengthen `every:` to spend less.

## Verified

Last run for real on 2026-12-02 with a pre-release build of Chief 0.5.2 and Claude Code 2.1.326, using the model the template names or the CLI's default. Against a real Confluence page and Jira board through the Atlassian connector: the board step, the board gate (approved), and the first review round, then stopped at the gate before anything is posted (15 open points found). Nothing was posted or created. Cost: $1.74.

## How to import

In Chief, open **Workflows › Design**, choose **Import**, and on the **From templates** tab pick
**feature-to-jira** under Engineering (`Engineering/feature-to-jira`).

From the command line:

```sh
chief workflow import https://raw.githubusercontent.com/ccwukong/chief-workflow-templates/main/Engineering/feature-to-jira/feature-to-jira.yaml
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

This template runs an agent with access to the services listed under Requirements, and two of its
steps change Jira tickets without asking first. Read the workflow file before you run it: its prompts,
the MCP servers each step may use, and what it may change. Try it on a test project first. You run it
at your own discretion and are responsible for what it does with your accounts and data. See
[DISCLAIMER.md](../../DISCLAIMER.md).
